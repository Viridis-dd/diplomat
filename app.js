(function () {
  'use strict';

  const CONFIG = window.DIPLOMAT_CONFIG;
  const SCENES = window.DIPLOMAT_SCENES;
  const DIM_ORDER = CONFIG.dimensions.map((dimension) => dimension.key);
  const DIMENSIONS = Object.fromEntries(CONFIG.dimensions.map((dimension) => [dimension.key, dimension]));
  const WEIGHTS = CONFIG.weights;
  const LETTERS = ['A', 'B', 'C'];
  const MAX_SCORES = computeMaxScores();

  const app = document.getElementById('app');
  const modalRoot = document.getElementById('modal-root');
  const toastEl = document.getElementById('toast');

  const state = {
    view: 'home',
    sceneIndex: 0,
    pendingOption: null,
    scores: emptyScores(),
    history: [],
    nickname: readNickname(),
    orders: makeOrders(),
    result: null
  };

  let flowLockUntil = 0;
  let toastTimer = null;
  let modalOpen = false;
  let lastFocused = null;
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------ */
  /* Utilities                                                           */
  /* ------------------------------------------------------------------ */

  function emptyScores() {
    const scores = {};
    DIM_ORDER.forEach((key) => {
      scores[key] = 0;
    });
    return scores;
  }

  function computeMaxScores() {
    const max = emptyScores();
    SCENES.forEach((scene) => {
      DIM_ORDER.forEach((key) => {
        const values = scene.options.map((option) => option.scores[key] || 0);
        max[key] += Math.max.apply(null, values);
      });
    });
    return max;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function maybe(value) {
    return value ? value : '';
  }

  function readNickname() {
    try {
      return (window.localStorage.getItem('diplomat.nickname') || '').slice(0, 12);
    } catch (error) {
      return '';
    }
  }

  function saveNickname(name) {
    try {
      if (name) {
        window.localStorage.setItem('diplomat.nickname', name);
      } else {
        window.localStorage.removeItem('diplomat.nickname');
      }
    } catch (error) {
      /* file:// 或隐私模式下 localStorage 可能不可用，不影响游戏。 */
    }
  }

  function currentScene() {
    return SCENES[state.sceneIndex];
  }

  function shuffleCopy(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = copy[i];
      copy[i] = copy[j];
      copy[j] = temp;
    }
    return copy;
  }

  function makeOrders() {
    return SCENES.map((scene) => shuffleCopy(scene.options.map((_, index) => index)));
  }

  function optionOrder() {
    const sceneOrders = state.orders[state.sceneIndex];
    if (Array.isArray(sceneOrders)) {
      return sceneOrders;
    }
    const scene = currentScene();
    return scene.options.map((_, index) => index);
  }

  function getShareUrl() {
    try {
      const url = new URL(window.location.href);
      if (
        (url.protocol === 'http:' || url.protocol === 'https:') &&
        !/^(localhost|127\.0\.0\.1)$/i.test(url.hostname)
      ) {
        return url.origin + url.pathname;
      }
    } catch (error) {
      /* 使用默认 Pages 地址 */
    }
    return CONFIG.defaultSiteUrl;
  }

  function roman(number) {
    return ['I', 'II', 'III', 'IV', 'V'][number - 1] || String(number);
  }

  function safeFilename(value) {
    return String(value).replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, '-').slice(0, 40) || '外交档案';
  }

  /* ------------------------------------------------------------------ */
  /* Icons and shared markup                                             */
  /* ------------------------------------------------------------------ */

  function icon(name) {
    const paths = {
      star: '<circle cx="24" cy="24" r="19"/><path d="M24 5l5.2 13.8L43 24l-13.8 5.2L24 43l-5.2-13.8L5 24l13.8-5.2z"/>',
      mic:
        '<rect x="18" y="5" width="12" height="22" rx="6"/><path d="M11 22a13 13 0 0 0 26 0"/><path d="M24 35v8M16 43h16"/><path d="M24 11v10"/>',
      dialogue:
        '<path d="M7 10h21a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H19l-7 5v-5H7a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4Z"/><path d="M32 18h9a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4h-3v5l-6-5h-3a4 4 0 0 1-4-4v-2"/>',
      plane: '<path d="M6 25 42 8 30 42l-6-13-13-4Z"/><path d="M24 29 42 8"/>',
      train:
        '<rect x="11" y="6" width="26" height="26" rx="7"/><path d="M15 21h18"/><path d="M17 13h14"/><path d="M15 32l-4 7M33 32l4 7M9 42h30"/><circle cx="17" cy="27" r="1.2" fill="currentColor"/><circle cx="31" cy="27" r="1.2" fill="currentColor"/>',
      leaf:
        '<circle cx="24" cy="24" r="18"/><path d="M16 34c-3-10 3-17 17-19-1 11-6 18-15 20"/><path d="M17 33c3-6 7-10 12-13"/>'
    };
    return (
      '<svg class="icon" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (paths[name] || paths.star) +
      '</svg>'
    );
  }

  function brandMarkup() {
    return (
      '<div class="brand" aria-label="' +
      escapeHtml(CONFIG.title) +
      '">' +
      '<span class="brand-mark">' +
      icon('star') +
      '</span>' +
      '<span class="brand-text"><strong>' +
      escapeHtml(CONFIG.title) +
      '</strong><small>' +
      escapeHtml(CONFIG.brandEn || 'DIPLOMAT&rsquo;S PATH') +
      '</small></span>' +
      '</div>'
    );
  }

  function topbar(rightMarkup) {
    return (
      '<header class="topbar">' +
      brandMarkup() +
      (rightMarkup ? '<div class="top-right">' + rightMarkup + '</div>' : '') +
      '</header>'
    );
  }

  function aboutButton() {
    return '<button class="top-link" type="button" data-action="open-about">教学说明</button>';
  }

  function progressMarkup(sceneIndex) {
    const segments = SCENES.map(
      (_, index) =>
        '<span class="progress-seg' +
        (index < sceneIndex ? ' is-done' : '') +
        (index === sceneIndex ? ' is-current' : '') +
        '"></span>'
    ).join('');
    return (
      '<div class="progress-wrap" aria-label="进度：第' +
      (sceneIndex + 1) +
      '幕，共' +
      SCENES.length +
      '幕">' +
      '<div class="progress" aria-hidden="true">' +
      segments +
      '</div>' +
      '<span class="progress-label">' +
      escapeHtml(SCENES[sceneIndex].act) +
      ' / 共' +
      SCENES.length +
      '幕</span>' +
      '</div>'
    );
  }

  function footerMarkup() {
    return (
      '<footer class="footer">' +
      '<p>本作品为课程学习用情景模拟，情节为虚构综合情境，人物、对白与选项不代表官方表述。</p>' +
      '<p class="footer-meta">' +
      escapeHtml(CONFIG.title) +
      ' · 全面推进中国特色大国外交 · ' +
      SCENES.length +
      '幕互动</p>' +
      '</footer>'
    );
  }

  /* ------------------------------------------------------------------ */
  /* Home                                                                */
  /* ------------------------------------------------------------------ */

  function renderHome() {
    const nickname = escapeHtml(state.nickname);
    app.innerHTML =
      '<main class="screen screen-home" id="main">' +
      '<div class="container">' +
      topbar(aboutButton()) +
      '<section class="home-grid">' +
      '<div class="hero-copy">' +
      '<p class="eyebrow"><span class="eyebrow-rule"></span>' +
      escapeHtml(CONFIG.theme) +
      '</p>' +
      '<h1 class="hero-title">' +
      escapeHtml(CONFIG.heroLead) +
      '<span>' +
      escapeHtml(CONFIG.heroAccent) +
      '</span></h1>' +
      '<p class="hero-subtitle">' +
      escapeHtml(CONFIG.heroSubtitle) +
      '</p>' +
      '<p class="hero-desc">' +
      escapeHtml(CONFIG.heroDesc) +
      '</p>' +
      '<div class="hero-meta" aria-label="游戏信息">' +
      '<span><b>' +
      SCENES.length +
      '</b> 幕现场</span>' +
      '<span><b>' +
      SCENES.length +
      '</b> 次抉择</span>' +
      '<span><b>≈2</b> 分钟</span>' +
      '</div>' +
      '</div>' +
      '<aside class="start-card" aria-label="开始游戏">' +
      '<div class="card-topline"><span class="mini-seal">外交档案</span><span class="card-code">DIPLOMATIC FILE / ' +
      String(SCENES.length).padStart(2, '0') +
      '</span></div>' +
      '<h2>准备好了吗，<br><em>铁路外交官？</em></h2>' +
      '<p class="start-desc">四次选择，为这条铁路写下你的外交答卷。</p>' +
      '<div class="field">' +
      '<label for="nickname">外交官代号 <span>选填</span></label>' +
      '<input id="nickname" type="text" maxlength="12" autocomplete="off" spellcheck="false" placeholder="例如：小刘协调员" value="' +
      nickname +
      '" />' +
      '</div>' +
      '<button class="btn btn-primary btn-block" type="button" data-action="start">开始出发 <span aria-hidden="true">→</span></button>' +
      '<p class="card-micro">约 2 分钟 · 无需登录 · 结果仅保存在本机</p>' +
      '</aside>' +
      '</section>' +
      '<section class="home-ribbon" aria-label="四幕概览">' +
      SCENES.map(
        (scene, index) =>
          '<div class="ribbon-item"><span class="ribbon-num">' +
          roman(index + 1) +
          '</span><span class="ribbon-name">' +
          escapeHtml(scene.title) +
          '</span></div>'
      ).join('') +
      '</section>' +
      footerMarkup() +
      '</div>' +
      '</main>';
  }

  /* ------------------------------------------------------------------ */
  /* Scene screens                                                       */
  /* ------------------------------------------------------------------ */

  function sceneTopbar(scene) {
    return topbar(
      '<span class="top-chapter">' +
        escapeHtml(scene.act) +
        ' / 共' +
        SCENES.length +
        '幕</span>'
    );
  }

  function renderIntro() {
    const scene = currentScene();
    app.innerHTML =
      '<main class="screen screen-scene" id="main">' +
      '<div class="container">' +
      sceneTopbar(scene) +
      progressMarkup(state.sceneIndex) +
      '<header class="scene-heading">' +
      '<div class="scene-icon">' +
      icon(scene.icon) +
      '</div>' +
      '<div class="scene-heading-copy">' +
      '<p class="eyebrow">' +
      escapeHtml(scene.act) +
      ' · ' +
      escapeHtml(scene.chapter) +
      '</p>' +
      '<h1 class="screen-title">' +
      escapeHtml(scene.title) +
      '</h1>' +
      '<p class="scene-location">' +
      escapeHtml(scene.location) +
      '</p>' +
      '</div>' +
      '</header>' +
      '<div class="case-chip"><span class="case-dot"></span>' +
      escapeHtml(scene.caseLabel) +
      '</div>' +
      '<article class="story-panel">' +
      scene.situation.map((paragraph) => '<p>' + escapeHtml(paragraph) + '</p>').join('') +
      '<div class="mission"><span>你的任务</span><strong>' +
      escapeHtml(scene.mission) +
      '</strong></div>' +
      '</article>' +
      '<div class="actions"><button class="btn btn-primary btn-wide" type="button" data-action="to-choice">进入抉择 <span aria-hidden="true">→</span></button></div>' +
      '<p class="inline-note">教学情境改编 · 非真实对话记录 · 选项顺序每局随机</p>' +
      '</div>' +
      '</main>';
  }

  function renderChoice() {
    const scene = currentScene();
    app.innerHTML =
      '<main class="screen screen-scene" id="main">' +
      '<div class="container">' +
      sceneTopbar(scene) +
      progressMarkup(state.sceneIndex) +
      '<header class="step-head">' +
      '<p class="step-kicker"><span>' +
      escapeHtml(scene.act) +
      ' · ' +
      escapeHtml(scene.title) +
      '</span><span>本幕抉择</span></p>' +
      '<h1 class="screen-title">' +
      escapeHtml(scene.prompt) +
      '</h1>' +
      '<p class="step-lead">' +
      escapeHtml(scene.lead) +
      '</p>' +
      '</header>' +
      '<div class="options" role="group" aria-label="本幕选项">' +
      optionOrder()
        .map((optionIndex, displayIndex) => {
          const option = scene.options[optionIndex];
          return (
            '<button class="option" type="button" data-action="choose-option" data-index="' +
            optionIndex +
            '" style="--i:' +
            displayIndex +
            '">' +
            '<span class="option-key">' +
            LETTERS[displayIndex] +
            '</span>' +
            '<span class="option-body"><strong>' +
            escapeHtml(option.title) +
            '</strong><span>' +
            escapeHtml(option.text) +
            '</span></span>' +
            '<span class="option-arrow" aria-hidden="true">→</span>' +
            '</button>'
          );
        })
        .join('') +
      '</div>' +
      '<p class="inline-note">选项顺序每局随机 · 没有标准答案，只有取舍</p>' +
      '</div>' +
      '</main>';
  }

  function renderFeedback() {
    const scene = currentScene();
    const option = scene.options[state.pendingOption];
    const isLast = state.sceneIndex === SCENES.length - 1;
    app.innerHTML =
      '<main class="screen screen-scene" id="main">' +
      '<div class="container">' +
      sceneTopbar(scene) +
      progressMarkup(state.sceneIndex) +
      '<header class="step-head">' +
      '<p class="step-kicker"><span>' +
      escapeHtml(scene.act) +
      ' · 现场回响</span><span>' +
      (isLast ? '最后一幕' : '本幕完成') +
      '</span></p>' +
      '<h1 class="screen-title">你的选择，正在产生回响。</h1>' +
      '</header>' +
      '<article class="echo-panel">' +
      '<div class="echo-selected">' +
      '<div class="echo-line"><span class="label">你的选择</span><strong>' +
      escapeHtml(option.title) +
      '</strong></div>' +
      '<div class="echo-line"><span class="label">你的答案</span><blockquote>' +
      escapeHtml(option.text) +
      '</blockquote></div>' +
      '</div>' +
      '<div class="echo-outcome">' +
      '<p>' +
      escapeHtml(option.outcome) +
      '</p><p>' +
      escapeHtml(option.review) +
      '</p>' +
      '</div>' +
      '<div class="echo-knowledge"><span class="label">' +
      escapeHtml(scene.knowledge.title) +
      '</span><div class="chips">' +
      scene.knowledge.terms
        .map((term) => '<span class="chip">' + escapeHtml(term) + '</span>')
        .join('') +
      '</div></div>' +
      '</article>' +
      '<div class="actions actions-split">' +
      '<button class="text-link" type="button" data-action="back-choice">← 重新选择</button>' +
      '<button class="btn btn-primary" type="button" data-action="next">' +
      (isLast ? '查看我的外交档案' : '进入下一幕') +
      ' <span aria-hidden="true">→</span></button>' +
      '</div>' +
      '</div>' +
      '</main>';
  }

  /* ------------------------------------------------------------------ */
  /* Result                                                              */
  /* ------------------------------------------------------------------ */

  function normalizeScores() {
    const dims = {};
    DIM_ORDER.forEach((key) => {
      dims[key] = Math.max(
        0,
        Math.min(100, Math.round((state.scores[key] / MAX_SCORES[key]) * 100))
      );
    });
    return dims;
  }

  function sortedDims(dims) {
    return [...DIM_ORDER].sort(
      (a, b) => dims[b] - dims[a] || DIM_ORDER.indexOf(a) - DIM_ORDER.indexOf(b)
    );
  }

  function chooseTitle(dims, overall, sorted) {
    const minimum = Math.min.apply(null, DIM_ORDER.map((key) => dims[key]));
    const community = CONFIG.titleThresholds.community;
    if (overall >= community.overall && minimum >= community.minimum) {
      return CONFIG.titles.community;
    }
    if (overall < CONFIG.youthThreshold) {
      return CONFIG.titles.youth;
    }
    const pair = [sorted[0], sorted[1]]
      .sort((a, b) => DIM_ORDER.indexOf(a) - DIM_ORDER.indexOf(b))
      .join(',');
    return CONFIG.titles[CONFIG.pairTitles[pair] || 'youth'];
  }

  function buildResult() {
    const dims = normalizeScores();
    const overall = Math.round(
      DIM_ORDER.reduce((sum, key) => sum + dims[key] * WEIGHTS[key], 0) / 100
    );
    const sorted = sortedDims(dims);
    const topKey = sorted[0];
    const secondKey = sorted[1];
    const lowKey = sorted[sorted.length - 1];
    const title = chooseTitle(dims, overall, sorted);
    const note =
      overall >= CONFIG.overallThresholds.high
        ? CONFIG.overallNotes.high
        : overall >= CONFIG.overallThresholds.good
          ? CONFIG.overallNotes.good
          : CONFIG.overallNotes.growing;
    let advice;
    if (topKey === lowKey) {
      advice =
        '四个维度发展均衡，没有明显短板。继续保持这份清醒与热忱，你的外交之路会走得更远。';
    } else {
      advice =
        '在“' +
        DIMENSIONS[lowKey].name +
        '”上还有提升空间。' +
        CONFIG.adviceNotes[lowKey];
    }
    const strength =
      '你在“' +
      DIMENSIONS[topKey].name +
      '”上表现突出（' +
      dims[topKey] +
      ' 分）。' +
      CONFIG.strengthNotes[topKey];
    const declaration =
      '我愿以' +
      CONFIG.declarationPhrases[topKey] +
      '，以' +
      CONFIG.declarationPhrases[secondKey] +
      '，在全面推进中国特色大国外交的征程上，写下属于青年一代的答卷。';
    const nickname = state.nickname.trim() || '青年外交官';
    let highlight = null;
    state.history.forEach((entry) => {
      const score = entry.option.scores[topKey] || 0;
      if (!highlight || score > (highlight.option.scores[topKey] || 0)) {
        highlight = entry;
      }
    });
    const knowledgeTerms = [];
    SCENES.forEach((scene) => {
      scene.knowledge.terms.forEach((term) => {
        if (!knowledgeTerms.includes(term)) {
          knowledgeTerms.push(term);
        }
      });
    });
    return {
      dims,
      overall,
      sorted,
      topKey,
      secondKey,
      lowKey,
      title,
      note,
      strength,
      advice,
      declaration,
      nickname,
      highlight,
      knowledgeTerms
    };
  }

  function renderRadar(dims) {
    const viewWidth = 360;
    const viewHeight = 310;
    const cx = 180;
    const cy = 142;
    const radius = 82;
    const labelRadius = 108;
    const angles = DIM_ORDER.map(
      (_, index) => ((-90 + (360 / DIM_ORDER.length) * index) * Math.PI) / 180
    );
    const point = (distance, index) => [
      cx + Math.cos(angles[index]) * distance,
      cy + Math.sin(angles[index]) * distance
    ];

    const rings = [0.25, 0.5, 0.75, 1]
      .map((scale) => {
        const points = angles
          .map((_, index) =>
            point(radius * scale, index)
              .map((value) => value.toFixed(1))
              .join(',')
          )
          .join(' ');
        return (
          '<polygon points="' +
          points +
          '" class="radar-grid' +
          (scale === 1 ? ' radar-outer' : '') +
          '"/>'
        );
      })
      .join('');

    const axes = angles
      .map((_, index) => {
        const [x, y] = point(radius, index);
        return (
          '<line x1="' +
          cx +
          '" y1="' +
          cy +
          '" x2="' +
          x.toFixed(1) +
          '" y2="' +
          y.toFixed(1) +
          '" class="radar-axis"/>'
        );
      })
      .join('');

    const dataPoints = DIM_ORDER.map((key, index) => {
      const [x, y] = point(radius * Math.max(0.03, dims[key] / 100), index);
      return x.toFixed(1) + ',' + y.toFixed(1);
    }).join(' ');

    const dots = DIM_ORDER.map((key, index) => {
      const [x, y] = point(radius * Math.max(0.03, dims[key] / 100), index);
      return (
        '<circle cx="' +
        x.toFixed(1) +
        '" cy="' +
        y.toFixed(1) +
        '" r="3.3" class="radar-dot" style="fill:' +
        DIMENSIONS[key].color +
        '"/>'
      );
    }).join('');

    const labels = DIM_ORDER.map((key, index) => {
      const [x, y] = point(labelRadius, index);
      const cos = Math.cos(angles[index]);
      const sin = Math.sin(angles[index]);
      const anchor = Math.abs(cos) < 0.2 ? 'middle' : cos > 0 ? 'start' : 'end';
      let nameY;
      if (sin < -0.6) {
        nameY = y - 8;
      } else if (sin > 0.6) {
        nameY = y + 18;
      } else {
        nameY = y + 4;
      }
      return (
        '<text x="' +
        x.toFixed(1) +
        '" y="' +
        nameY.toFixed(1) +
        '" text-anchor="' +
        anchor +
        '" class="radar-label"><tspan x="' +
        x.toFixed(1) +
        '">' +
        DIMENSIONS[key].name +
        '</tspan><tspan x="' +
        x.toFixed(1) +
        '" dy="16" class="radar-score">' +
        dims[key] +
        '</tspan></text>'
      );
    }).join('');

    return (
      '<svg class="radar" viewBox="0 0 ' +
      viewWidth +
      ' ' +
      viewHeight +
      '" role="img" aria-label="四维画像雷达图">' +
      rings +
      axes +
      '<polygon points="' +
      dataPoints +
      '" class="radar-data"/>' +
      dots +
      labels +
      '</svg>'
    );
  }

  function renderDimensionBars(dims) {
    return DIM_ORDER.map(
      (key, index) =>
        '<div class="dim-row">' +
        '<div class="dim-row-head"><span class="dim-name"><i style="background:' +
        DIMENSIONS[key].color +
        '"></i>' +
        DIMENSIONS[key].name +
        '</span><span class="dim-score">' +
        dims[key] +
        '</span></div>' +
        '<div class="dim-track" aria-hidden="true"><span class="dim-fill" style="--w:' +
        dims[key] +
        '%;--c:' +
        DIMENSIONS[key].color +
        ';--delay:' +
        index * 70 +
        'ms"></span></div>' +
        '<p class="dim-desc">' +
        DIMENSIONS[key].description +
        '</p>' +
        '</div>'
    ).join('');
  }

  function renderAccordions() {
    return state.history
      .map((entry, index) => {
        const scene = SCENES[entry.sceneIndex];
        return (
          '<article class="accordion">' +
          '<h3 class="accordion-heading">' +
          '<button class="accordion-trigger" type="button" data-action="toggle-accordion" aria-expanded="false" aria-controls="acc-panel-' +
          index +
          '" id="acc-trigger-' +
          index +
          '">' +
          '<span class="acc-act">' +
          escapeHtml(scene.act) +
          '</span>' +
          '<span class="acc-title">' +
          escapeHtml(scene.title) +
          '</span>' +
          '<span class="acc-chevron" aria-hidden="true"></span>' +
          '</button>' +
          '</h3>' +
          '<div class="accordion-panel" id="acc-panel-' +
          index +
          '" role="region" aria-labelledby="acc-trigger-' +
          index +
          '" hidden>' +
          '<div class="acc-block"><span class="label">你的选择</span>' +
          '<p class="acc-choice-title">' +
          escapeHtml(entry.option.title) +
          '</p>' +
          '<blockquote>' +
          escapeHtml(entry.option.text) +
          '</blockquote></div>' +
          '<div class="acc-block"><span class="label">现场回响</span><p>' +
          escapeHtml(entry.option.outcome) +
          '</p></div>' +
          '<div class="acc-block"><span class="label">点评</span><p>' +
          escapeHtml(entry.option.review) +
          '</p></div>' +
          '<div class="acc-block acc-knowledge"><span class="label">' +
          escapeHtml(scene.knowledge.title) +
          '</span><div class="chips">' +
          scene.knowledge.terms
            .map((term) => '<span class="chip">' + escapeHtml(term) + '</span>')
            .join('') +
          '</div></div>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  function renderResult() {
    const result = state.result || buildResult();
    const highlightScene = result.highlight
      ? SCENES[result.highlight.sceneIndex]
      : null;
    app.innerHTML =
      '<main class="screen screen-result" id="main">' +
      '<div class="container">' +
      topbar(aboutButton()) +
      '<section class="result-hero">' +
      '<div class="result-copy">' +
      '<p class="eyebrow">DIPLOMATIC FILE · 外交档案</p>' +
      '<p class="result-kicker' +
      (result.title.hidden ? ' is-hidden' : '') +
      '">' +
      escapeHtml(result.title.kicker) +
      '</p>' +
      '<h1 class="result-title">' +
      escapeHtml(result.title.title) +
      '</h1>' +
      '<p class="result-desc">' +
      escapeHtml(result.title.desc) +
      '</p>' +
      '<p class="result-person">外交官代号 · <strong>' +
      escapeHtml(result.nickname) +
      '</strong></p>' +
      '</div>' +
      '<div class="score-seal" style="--score:' +
      result.overall +
      '" role="img" aria-label="综合表现 ' +
      result.overall +
      ' 分">' +
      '<div class="score-inner"><span>' +
      result.overall +
      '</span><small>综合表现</small></div>' +
      '</div>' +
      '</section>' +
      '<section class="panel panel-dims">' +
      '<div class="panel-head"><p class="eyebrow">FOUR DIMENSIONS</p><h2>四维画像</h2></div>' +
      '<div class="dimension-layout">' +
      '<div class="radar-wrap">' +
      renderRadar(result.dims) +
      '</div>' +
      '<div class="dimension-bars">' +
      renderDimensionBars(result.dims) +
      '</div>' +
      '</div>' +
      '</section>' +
      '<section class="panel panel-comment">' +
      '<div class="panel-head"><p class="eyebrow">COMMENTARY</p><h2>给你的评语</h2></div>' +
      '<p class="comment-lead">' +
      escapeHtml(result.note) +
      '</p>' +
      '<div class="comment-grid">' +
      '<div class="comment-item"><span class="label">你的优势</span><p>' +
      escapeHtml(result.strength) +
      '</p></div>' +
      '<div class="comment-item"><span class="label">继续打磨</span><p>' +
      escapeHtml(result.advice) +
      '</p></div>' +
      '</div>' +
      '<figure class="highlight-quote">' +
      '<figcaption><span class="label">高光抉择</span>' +
      (highlightScene
        ? '<span>' + escapeHtml(highlightScene.act) + ' · ' + escapeHtml(highlightScene.title) + '</span>'
        : '') +
      '</figcaption>' +
      '<blockquote>' +
      (result.highlight ? escapeHtml(result.highlight.option.text) : '') +
      '</blockquote>' +
      '</figure>' +
      '<div class="declaration-card"><span class="label">我的外交宣言</span><p>' +
      escapeHtml(result.declaration) +
      '</p></div>' +
      '</section>' +
      '<section class="result-review">' +
      '<div class="section-head"><div><p class="eyebrow">FOUR SCENES</p><h2>四幕回放</h2></div><button class="text-link" type="button" data-action="toggle-all">展开全部</button></div>' +
      '<div class="accordion-list">' +
      renderAccordions() +
      '</div>' +
      '</section>' +
      '<section class="panel panel-keywords">' +
      '<div class="panel-head"><p class="eyebrow">TAKEAWAYS</p><h2>带走这些关键词</h2></div>' +
      '<div class="chips">' +
      result.knowledgeTerms.map((term) => '<span class="chip">' + escapeHtml(term) + '</span>').join('') +
      '</div>' +
      '</section>' +
      '<div class="result-actions">' +
      '<button class="btn btn-primary" type="button" data-action="poster">生成外交档案海报</button>' +
      '<button class="btn btn-secondary" type="button" data-action="copy">复制总结</button>' +
      '<button class="btn btn-secondary" type="button" data-action="replay">再来一次</button>' +
      '</div>' +
      '<div class="result-home-row"><button class="text-link" type="button" data-action="home">返回首页</button></div>' +
      footerMarkup() +
      '</div>' +
      '</main>';
  }

  /* ------------------------------------------------------------------ */
  /* Poster and clipboard                                                */
  /* ------------------------------------------------------------------ */

  function wrapCanvasText(ctx, text, maxWidth) {
    const lines = [];
    let line = '';
    Array.from(String(text)).forEach((character) => {
      if (character === '\n') {
        lines.push(line);
        line = '';
        return;
      }
      const test = line + character;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = character;
      } else {
        line = test;
      }
    });
    if (line) {
      lines.push(line);
    }
    return lines;
  }

  function drawWrapped(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const lines = wrapCanvasText(ctx, text, maxWidth);
    if (lines.length > maxLines) {
      lines.length = maxLines;
      let last = lines[maxLines - 1];
      while (ctx.measureText(last + '…').width > maxWidth && last.length > 1) {
        last = last.slice(0, -1);
      }
      lines[maxLines - 1] = last + '…';
    }
    lines.forEach((line, index) => {
      ctx.fillText(line, x, y + index * lineHeight);
    });
    return y + (Math.max(lines.length, 1) - 1) * lineHeight;
  }

  function drawRoundRect(ctx, x, y, width, height, radius) {
    const r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + width - r, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + r);
    ctx.lineTo(x + width, y + height - r);
    ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
    ctx.lineTo(x + r, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function buildPosterDataUrl(result) {
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1440;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const M = 92;
    const serif =
      '"Noto Serif SC","Source Han Serif SC","Songti SC","STSong","SimSun",serif';
    const sans =
      '"Noto Sans SC","PingFang SC","Microsoft YaHei","Hiragino Sans GB",sans-serif';

    const background = ctx.createLinearGradient(0, 0, W, H);
    background.addColorStop(0, '#06182b');
    background.addColorStop(0.55, '#0a223c');
    background.addColorStop(1, '#071a2f');
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(890, 110, 20, 890, 110, 580);
    glow.addColorStop(0, 'rgba(216,178,111,.18)');
    glow.addColorStop(1, 'rgba(216,178,111,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.strokeStyle = 'rgba(216,178,111,.14)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(930, 100, 270, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(930, 100, 380, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = 'rgba(216,178,111,.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(46, 46, W - 92, H - 92);
    ctx.strokeStyle = 'rgba(244,239,228,.08)';
    ctx.lineWidth = 2;
    ctx.strokeRect(62, 62, W - 124, H - 124);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#d8b26f';
    ctx.font = '600 28px ' + sans;
    ctx.fillText(CONFIG.title + ' · 四幕互动', M, 132);
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(244,239,228,.55)';
    ctx.font = '500 22px ' + sans;
    ctx.fillText('DIPLOMATIC FILE / ' + String(SCENES.length).padStart(2, '0'), W - M, 132);

    ctx.strokeStyle = 'rgba(216,178,111,.26)';
    ctx.beginPath();
    ctx.moveTo(M, 164);
    ctx.lineTo(W - M, 164);
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#d8b26f';
    ctx.font = '500 28px ' + sans;
    ctx.fillText(result.title.kicker, M, 226);

    ctx.fillStyle = '#f4efe4';
    let titleSize = 86;
    ctx.font = '700 ' + titleSize + 'px ' + serif;
    while (ctx.measureText(result.title.title).width > W - 2 * M && titleSize > 54) {
      titleSize -= 4;
      ctx.font = '700 ' + titleSize + 'px ' + serif;
    }
    ctx.fillText(result.title.title, M, 330);

    ctx.fillStyle = 'rgba(216,178,111,.95)';
    ctx.font = '500 30px ' + sans;
    ctx.fillText('外交官代号 · ' + result.nickname, M, 388);

    ctx.strokeStyle = 'rgba(216,178,111,.2)';
    ctx.beginPath();
    ctx.moveTo(M, 424);
    ctx.lineTo(W - M, 424);
    ctx.stroke();

    ctx.fillStyle = '#d8b26f';
    ctx.font = '600 76px ' + serif;
    const scoreText = String(result.overall);
    ctx.fillText(scoreText, M, 520);
    const scoreWidth = ctx.measureText(scoreText).width;
    ctx.fillStyle = 'rgba(244,239,228,.65)';
    ctx.font = '500 26px ' + sans;
    ctx.fillText('综合表现 / 100', M + scoreWidth + 22, 500);

    ctx.fillStyle = 'rgba(244,239,228,.82)';
    ctx.font = '400 27px ' + sans;
    drawWrapped(ctx, result.title.desc, M, 575, W - 2 * M, 42, 3);

    ctx.fillStyle = '#f4efe4';
    ctx.font = '600 36px ' + serif;
    ctx.fillText('四维画像', M, 742);
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(244,239,228,.45)';
    ctx.font = '500 20px ' + sans;
    ctx.fillText('FOUR DIMENSIONS', W - M, 740);
    ctx.textAlign = 'left';

    const barsStartY = 790;
    const trackX = M + 172;
    const trackWidth = W - M - 74 - trackX;
    DIM_ORDER.forEach((key, index) => {
      const rowY = barsStartY + index * 54;
      ctx.fillStyle = 'rgba(244,239,228,.9)';
      ctx.font = '500 25px ' + sans;
      ctx.fillText(DIMENSIONS[key].name, M, rowY + 17);
      ctx.fillStyle = 'rgba(244,239,228,.12)';
      drawRoundRect(ctx, trackX, rowY + 4, trackWidth, 10, 5);
      ctx.fill();
      ctx.fillStyle = DIMENSIONS[key].color;
      drawRoundRect(
        ctx,
        trackX,
        rowY + 4,
        Math.max(8, (trackWidth * result.dims[key]) / 100),
        10,
        5
      );
      ctx.fill();
      ctx.textAlign = 'right';
      ctx.fillStyle = '#f4efe4';
      ctx.font = '600 24px ' + sans;
      ctx.fillText(String(result.dims[key]), W - M, rowY + 20);
      ctx.textAlign = 'left';
    });

    ctx.strokeStyle = 'rgba(216,178,111,.22)';
    ctx.beginPath();
    ctx.moveTo(M, 1060);
    ctx.lineTo(W - M, 1060);
    ctx.stroke();

    ctx.fillStyle = '#d8b26f';
    ctx.font = '500 26px ' + sans;
    ctx.fillText('我的外交宣言', M, 1108);
    ctx.fillStyle = '#f4efe4';
    ctx.font = '500 31px ' + serif;
    const declarationEnd = drawWrapped(
      ctx,
      result.declaration,
      M,
      1158,
      W - 2 * M,
      46,
      3
    );

    if (declarationEnd < 1268 && result.highlight) {
      ctx.fillStyle = 'rgba(216,178,111,.9)';
      ctx.font = '500 28px ' + serif;
      ctx.fillText('“' + result.highlight.option.title + '”', M, 1288);
    }

    ctx.strokeStyle = 'rgba(216,178,111,.22)';
    ctx.beginPath();
    ctx.moveTo(M, 1340);
    ctx.lineTo(W - M, 1340);
    ctx.stroke();
    ctx.fillStyle = 'rgba(244,239,228,.55)';
    ctx.font = '500 22px ' + sans;
    ctx.fillText(getShareUrl(), M, 1374);
    ctx.textAlign = 'right';
    ctx.fillText('全面推进中国特色大国外交', W - M, 1374);
    ctx.textAlign = 'left';

    return canvas.toDataURL('image/png');
  }

  function buildShareText(result) {
    const dims = DIM_ORDER.map(
      (key) => DIMENSIONS[key].name + ' ' + result.dims[key]
    ).join(' · ');
    return (
      '【' +
      CONFIG.title +
      ' · ' +
      CONFIG.heroSubtitle +
      '】\n' +
      '我的外交官称号：' +
      result.title.title +
      '\n' +
      '综合表现：' +
      result.overall +
      ' / 100\n' +
      '四维画像：' +
      dims +
      '\n' +
      '我的外交宣言：' +
      result.declaration +
      '\n' +
      (result.highlight
        ? '高光抉择：' + result.highlight.option.text + '\n'
        : '') +
      '来试试这场高铁外交模拟：' +
      getShareUrl()
    );
  }

  /* ------------------------------------------------------------------ */
  /* Modals                                                              */
  /* ------------------------------------------------------------------ */

  function openModal(html) {
    lastFocused = document.activeElement;
    modalRoot.innerHTML = html;
    document.body.classList.add('modal-open');
    modalOpen = true;
    const focusTarget =
      modalRoot.querySelector('[data-autofocus]') ||
      modalRoot.querySelector('button, a[href]');
    if (focusTarget) {
      window.setTimeout(() => {
        try {
          focusTarget.focus();
        } catch (error) {
          /* 忽略无法聚焦的情况 */
        }
      }, 20);
    }
  }

  function closeModal() {
    if (!modalOpen) {
      return;
    }
    modalRoot.innerHTML = '';
    document.body.classList.remove('modal-open');
    modalOpen = false;
    if (lastFocused && typeof lastFocused.focus === 'function') {
      try {
        lastFocused.focus({ preventScroll: true });
      } catch (error) {
        /* 忽略 */
      }
    }
    lastFocused = null;
  }

  function openAbout() {
    openModal(
      '<div class="modal-backdrop" data-backdrop="true">' +
        '<div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="about-title">' +
        '<button class="modal-close" type="button" data-action="close-modal" data-autofocus aria-label="关闭教学说明"><span aria-hidden="true">×</span></button>' +
        '<p class="eyebrow">ABOUT THE SIMULATION</p>' +
        '<h2 class="modal-title" id="about-title">关于这场外交模拟</h2>' +
        '<div class="modal-body">' +
        '<p>《高铁外交记》是一份课程学习用的互动情景作品，围绕“全面推进中国特色大国外交”展开。你将以中方项目协调员的身份，走进一条跨境高铁从筹备到回望的四个外交环节，每个环节做出一次选择。</p>' +
        '<h3>你会经历什么</h3>' +
        '<p>对等协商、回应质疑、兼顾民生、总结示范。四次选择会从平等协商、合作共赢、民心相通、命运与共四个维度被记录，最终生成一份属于你的“外交官档案”。</p>' +
        '<h3>虚构情境与教学化改编</h3>' +
        '<p>游戏采用虚构综合情境，围绕共建“一带一路”中的平等协商、合作共赢、民心相通与命运共同体理念进行教学化改编。为便于课堂讨论，游戏不对应任何具体国家、具体工程或真实事件，也不呈现具体金额、日期、工程数据和真实人物对白；人物、情节与选项均为教学简化，不代表真实谈判记录或官方表述。</p>' +
        '<h3>关于数据</h3>' +
        '<p>本页面是纯静态网页，没有后台，不收集、不上传个人信息。你的选择和评价只在这个浏览器中计算；代号仅保存在本机浏览器中。</p>' +
        '</div>' +
        '<button class="btn btn-primary" type="button" data-action="close-modal">我知道了</button>' +
        '</div>' +
        '</div>'
    );
  }

  function openPoster() {
    if (!state.result) {
      return;
    }
    let dataUrl;
    try {
      dataUrl = buildPosterDataUrl(state.result);
    } catch (error) {
      showToast('海报生成失败，请尝试使用“复制总结”。');
      return;
    }
    const result = state.result;
    openModal(
      '<div class="modal-backdrop" data-backdrop="true">' +
        '<div class="modal-card modal-poster" role="dialog" aria-modal="true" aria-labelledby="poster-title">' +
        '<button class="modal-close" type="button" data-action="close-modal" data-autofocus aria-label="关闭海报预览"><span aria-hidden="true">×</span></button>' +
        '<p class="eyebrow">SHARE YOUR FILE</p>' +
        '<h2 class="modal-title" id="poster-title">你的外交档案海报</h2>' +
        '<div class="poster-preview"><img src="' +
        dataUrl +
        '" alt="外交档案海报：' +
        escapeHtml(result.title.title) +
        '" /></div>' +
        '<div class="poster-actions">' +
        '<a class="btn btn-primary" href="' +
        dataUrl +
        '" download="' +
        escapeHtml(CONFIG.title) +
        '-' +
        safeFilename(result.title.title) +
        '.png">保存海报</a>' +
        '<button class="btn btn-secondary" type="button" data-action="close-modal">返回档案</button>' +
        '</div>' +
        '<p class="modal-hint">手机端也可以长按图片保存到相册。</p>' +
        '</div>' +
        '</div>'
    );
  }

  /* ------------------------------------------------------------------ */
  /* Feedback                                                            */
  /* ------------------------------------------------------------------ */

  function showToast(message) {
    if (!toastEl) {
      return;
    }
    window.clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }

  async function copySummary() {
    if (!state.result) {
      return;
    }
    const text = buildShareText(state.result);
    try {
      await navigator.clipboard.writeText(text);
      showToast('已复制你的外交档案摘要');
      return;
    } catch (error) {
      /* 回退到兼容模式 */
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-1000px';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (error) {
      copied = false;
    }
    textarea.remove();
    showToast(copied ? '已复制你的外交档案摘要' : '复制失败，请尝试生成海报保存。');
  }

  /* ------------------------------------------------------------------ */
  /* Game flow                                                           */
  /* ------------------------------------------------------------------ */

  function resetRun(keepNickname) {
    state.sceneIndex = 0;
    state.pendingOption = null;
    state.scores = emptyScores();
    state.history = [];
    state.orders = makeOrders();
    state.result = null;
    if (!keepNickname) {
      state.nickname = '';
    }
  }

  function runFlow(callback) {
    const now = Date.now();
    if (now < flowLockUntil) {
      return;
    }
    flowLockUntil = now + 400;
    callback();
  }

  function startGame() {
    const input = app.querySelector('#nickname');
    const nickname = input ? input.value.trim().slice(0, 12) : '';
    state.nickname = nickname;
    saveNickname(nickname);
    resetRun(true);
    state.view = 'intro';
    render();
  }

  function chooseOption(index) {
    const options = currentScene().options;
    if (!Number.isInteger(index) || !options[index]) {
      return;
    }
    state.pendingOption = index;
    state.view = 'feedback';
    render();
  }

  function commitScene() {
    const scene = currentScene();
    const option = scene.options[state.pendingOption];
    if (!option) {
      return;
    }
    DIM_ORDER.forEach((key) => {
      state.scores[key] += option.scores[key] || 0;
    });
    state.history.push({
      sceneIndex: state.sceneIndex,
      option
    });
    if (state.sceneIndex < SCENES.length - 1) {
      state.sceneIndex += 1;
      state.pendingOption = null;
      state.view = 'intro';
    } else {
      state.result = buildResult();
      state.view = 'result';
    }
  }

  function backToChoice() {
    state.pendingOption = null;
    state.view = 'choice';
    render();
  }

  function replay() {
    const nickname = state.nickname;
    resetRun(true);
    state.nickname = nickname;
    state.view = 'intro';
    render();
  }

  function goHome() {
    resetRun(true);
    state.view = 'home';
    render();
  }

  /* ------------------------------------------------------------------ */
  /* Rendering and events                                                */
  /* ------------------------------------------------------------------ */

  function syncBodyScene() {
    if (state.view === 'home') {
      document.body.dataset.scene = 'home';
      document.title = CONFIG.title + ' · ' + CONFIG.subtitle;
    } else if (state.view === 'result') {
      document.body.dataset.scene = 'result';
      document.title = (state.result ? state.result.title.title + ' · ' : '') + CONFIG.title;
    } else {
      document.body.dataset.scene = String(state.sceneIndex);
      const scene = currentScene();
      document.title =
        scene.act + ' · ' + scene.title + ' | ' + CONFIG.title;
    }
  }

  function render() {
    if (state.view === 'feedback' && state.pendingOption === null) {
      state.view = 'choice';
    }
    syncBodyScene();
    if (state.view === 'home') {
      renderHome();
    } else if (state.view === 'intro') {
      renderIntro();
    } else if (state.view === 'choice') {
      renderChoice();
    } else if (state.view === 'feedback') {
      renderFeedback();
    } else if (state.view === 'result') {
      renderResult();
    }
    window.scrollTo(0, 0);
    const heading = app.querySelector('h1');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      try {
        heading.focus({ preventScroll: true });
      } catch (error) {
        /* 忽略 */
      }
    }
  }

  function syncToggleAllLabel() {
    const toggleAll = app.querySelector('[data-action="toggle-all"]');
    if (!toggleAll) {
      return;
    }
    const triggers = Array.from(app.querySelectorAll('[data-action="toggle-accordion"]'));
    const allOpen =
      triggers.length > 0 &&
      triggers.every((trigger) => trigger.getAttribute('aria-expanded') === 'true');
    toggleAll.textContent = allOpen ? '收起全部' : '展开全部';
  }

  function toggleAccordion(trigger, open) {
    const panel = document.getElementById(trigger.getAttribute('aria-controls'));
    if (!panel) {
      return;
    }
    trigger.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    const accordion = trigger.closest('.accordion');
    if (accordion) {
      accordion.classList.toggle('is-open', open);
    }
  }

  function handleAppClick(event) {
    const target = event.target instanceof Element ? event.target.closest('[data-action]') : null;
    if (!target || !app.contains(target)) {
      return;
    }
    const action = target.dataset.action;

    if (action === 'open-about') {
      openAbout();
      return;
    }
    if (action === 'toggle-accordion') {
      const open = target.getAttribute('aria-expanded') !== 'true';
      toggleAccordion(target, open);
      syncToggleAllLabel();
      return;
    }
    if (action === 'toggle-all') {
      const triggers = Array.from(app.querySelectorAll('[data-action="toggle-accordion"]'));
      const allOpen =
        triggers.length > 0 &&
        triggers.every((trigger) => trigger.getAttribute('aria-expanded') === 'true');
      triggers.forEach((trigger) => toggleAccordion(trigger, !allOpen));
      syncToggleAllLabel();
      return;
    }
    if (action === 'copy') {
      copySummary();
      return;
    }
    if (action === 'poster') {
      openPoster();
      return;
    }

    if (action === 'start') {
      runFlow(startGame);
      return;
    }
    if (action === 'to-choice') {
      runFlow(() => {
        state.view = 'choice';
        render();
      });
      return;
    }
    if (action === 'choose-option') {
      const index = Number(target.dataset.index);
      runFlow(() => chooseOption(index));
      return;
    }
    if (action === 'back-choice') {
      runFlow(backToChoice);
      return;
    }
    if (action === 'next') {
      runFlow(() => {
        commitScene();
        render();
      });
      return;
    }
    if (action === 'replay') {
      runFlow(replay);
      return;
    }
    if (action === 'home') {
      runFlow(goHome);
    }
  }

  function handleDocumentKeydown(event) {
    if (event.key === 'Escape' && modalOpen) {
      closeModal();
      return;
    }
    if (modalOpen && event.key === 'Tab') {
      const focusable = Array.from(
        modalRoot.querySelectorAll(
          'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
      return;
    }
    if (
      state.view === 'home' &&
      event.key === 'Enter' &&
      !event.isComposing &&
      event.target &&
      event.target.id === 'nickname'
    ) {
      event.preventDefault();
      runFlow(startGame);
    }
  }

  app.addEventListener('click', handleAppClick);
  modalRoot.addEventListener('click', (event) => {
    const close = event.target instanceof Element ? event.target.closest('[data-action="close-modal"]') : null;
    if (close) {
      closeModal();
      return;
    }
    if (event.target instanceof Element && event.target.hasAttribute('data-backdrop')) {
      closeModal();
    }
  });
  document.addEventListener('keydown', handleDocumentKeydown);

  /* ------------------------------------------------------------------ */
  /* Boot                                                                */
  /* ------------------------------------------------------------------ */

  document.body.classList.toggle('reduce-motion', prefersReducedMotion);
  render();
})();
