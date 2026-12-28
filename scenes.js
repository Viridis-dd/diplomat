/* 外交官之路 · 五幕大国外交
 * 所有情景、选项与评价维度均在前端本地完成，不需要后端或 AI 接口。
 */

window.DIPLOMAT_CONFIG = {
  title: '外交官之路',
  subtitle: '五幕大国外交',
  theme: '全面推进中国特色大国外交',
  defaultSiteUrl: 'https://viridis-dd.github.io/diplomat/',
  weights: {
    stance: 25,
    strategy: 20,
    openness: 20,
    people: 15,
    eloquence: 20
  },
  dimensions: [
    {
      key: 'stance',
      name: '立场坚定',
      short: '立场',
      color: '#d8b26f',
      description: '维护国家利益，坚持原则，不卑不亢'
    },
    {
      key: 'strategy',
      name: '策略智慧',
      short: '策略',
      color: '#e0a45f',
      description: '审时度势，刚柔并济，劝和促谈'
    },
    {
      key: 'openness',
      name: '开放胸怀',
      short: '开放',
      color: '#7fb7a6',
      description: '合作共赢，真正的多边主义，全球视野'
    },
    {
      key: 'people',
      name: '人民情怀',
      short: '人民',
      color: '#d98f7d',
      description: '外交为民，生命至上，负责任大国担当'
    },
    {
      key: 'eloquence',
      name: '表达风范',
      short: '表达',
      color: '#93a9d6',
      description: '回应有力，有理有据，得体自信'
    }
  ],
  titles: {
    community: {
      key: 'community',
      title: '人类命运共同体践行者',
      kicker: '隐藏结局 · 以行动作答',
      hidden: true,
      desc: '从发布会到气候峰会，你选择以事实说话、以对话搭桥、以合作聚力、以行动担当。你把人类命运共同体的理念，写进了每一步选择。'
    },
    hexagon: {
      key: 'hexagon',
      title: '六边形大国外交青年',
      kicker: '隐藏结局 · 五维全面在线',
      hidden: true,
      desc: '立场、策略、开放、情怀、表达全面在线。你在复杂局面中保持平衡，展现出新时代青年外交官的综合素养。'
    },
    spokesperson: {
      key: 'spokesperson',
      title: '金牌发言人',
      kicker: '外交风格 · 聚光灯下的表达',
      hidden: false,
      desc: '立场鲜明、表达有力。你懂得在聚光灯下把原则讲清楚，也懂得让话语抵达人心。'
    },
    negotiator: {
      key: 'negotiator',
      title: '谈判桌智者',
      kicker: '外交风格 · 僵局中的破题者',
      hidden: false,
      desc: '立场坚定、策略灵活。你善于在复杂僵局中寻找对话的支点，让各方坐到同一张桌前。'
    },
    coordinator: {
      key: 'coordinator',
      title: '全球治理协调者',
      kicker: '外交风格 · 胸怀天下的行动派',
      hidden: false,
      desc: '胸怀天下、务实协调。你善于把中国主张融入全球治理议程，在合作中扩大共同利益。'
    },
    guardian: {
      key: 'guardian',
      title: '有温度的国家守护者',
      kicker: '外交风格 · 原则与温度并存',
      hidden: false,
      desc: '原则坚定、心系人民。你用行动证明，大国外交既有维护国家利益的硬度，也有守护同胞的温度。'
    },
    communicator: {
      key: 'communicator',
      title: '国际传播使者',
      kicker: '外交风格 · 让世界读懂中国',
      hidden: false,
      desc: '开放自信、善于沟通。你懂得用国际社会听得懂、愿意听的方式，讲述真实、立体的中国。'
    },
    youth: {
      key: 'youth',
      title: '新时代青年外交官',
      kicker: '外交风格 · 在路上，也在成长',
      hidden: false,
      desc: '五维均衡、富有潜质。你在大国外交的多个现场展现了青年的担当，也在每一次选择中积累成长。'
    }
  },
  pairTitles: {
    'stance,eloquence': 'spokesperson',
    'stance,strategy': 'negotiator',
    'strategy,openness': 'coordinator',
    'stance,people': 'guardian',
    'openness,eloquence': 'communicator'
  },
  declarationPhrases: {
    stance: '坚定立场、维护原则',
    strategy: '审时度势、善谋善断',
    openness: '开放包容、合作共赢',
    people: '心系同胞、外交为民',
    eloquence: '以理服人、以情动人'
  },
  strengthNotes: {
    stance: '你能够在原则问题上站稳立场，关键时刻不回避、不含糊。',
    strategy: '你善于审时度势，在多方诉求中找到推动对话的切入点。',
    openness: '你能够从合作共赢和全球视野出发，把中国主张转化为共同语言。',
    people: '你把人民放在心中最高位置，让外交决策有了温度与分量。',
    eloquence: '你的表达既有分寸又有力量，能够把复杂议题讲清楚、讲入心。'
  },
  adviceNotes: {
    stance: '面对质疑时，可以更鲜明地阐明底线与原则，让立场更加清晰。',
    strategy: '遇到复杂局面，不妨多准备一套方案，在坚持与灵活之间留出回旋空间。',
    openness: '在守住原则的前提下，可以多给合作与对话留一些空间，让共识更容易形成。',
    people: '做决策时多问问“这对普通人意味着什么”，会让外交更有温度。',
    eloquence: '发言时尝试先给结论、再给事实，用更凝练的表达增强说服力。'
  },
  overallNotes: {
    high: '你交出了一份相当出色的外交答卷。',
    good: '你的表现稳健而有亮点，已经展现出青年外交官的素养。',
    growing: '这趟外交之旅留下了不少思考空间。外交不是一次答题，而是在原则、分寸与人民之间长期磨炼。再走一次，你会看到不同的风景。'
  }
};

window.DIPLOMAT_SCENES = [
  {
    id: 'press',
    act: '第一幕',
    chapter: '聚光灯下',
    en: 'THE PRESS ROOM',
    title: '新闻发布会',
    icon: 'mic',
    location: '国际新闻中心 · 新闻发布厅',
    caseLabel: '参考案例 · 共建“一带一路”合作实践',
    situation: [
      '国际论坛闭幕后的新闻发布厅，灯光聚焦。',
      '一名外媒记者举手提问：“有观点认为，中国的基础设施合作让一些国家背上沉重债务，这是不是一种新的扩张？”',
      '台下闪光灯连成一片。作为中方发言人，你只有一次回应机会。'
    ],
    mission: '稳住立场，也把事实讲清楚。',
    actionPrompt: '你决定怎样回应？',
    actionLead: '先定行动策略。没有标准答案，只有取舍。',
    speechPrompt: '话筒已经递到你面前。请选择你的开场表态：',
    speechLead: '同一场发布会，不同的措辞，会带来不同的回响。',
    actionOptions: [
      {
        title: '先摆事实，再讲原则',
        text: '不急着反驳，拿出合作项目带来的就业、税收和互联互通变化，再阐明中方原则。',
        scores: { stance: 8, strategy: 9, openness: 8, people: 6, eloquence: 7 },
        harmony: true,
        tag: '事实为基',
        outcome: '你放慢语速，先列出合作项目带来的就业、税收和互联互通变化。台下快门声渐渐稀疏，记者开始低头记录。',
        review: '用事实回应质疑，比情绪化对抗更有力量。你既守住立场，也展现了开放自信。'
      },
      {
        title: '当场正告，鲜明回击',
        text: '立即正告对方，所谓“债务陷阱”完全是别有用心的抹黑。',
        scores: { stance: 9, strategy: 4, openness: 4, people: 3, eloquence: 5 },
        harmony: false,
        tag: '立场鲜明',
        outcome: '你的语气强硬，现场气氛骤然紧张。部分记者认为你在回避具体问题，追问声更大了。',
        review: '立场鲜明值得肯定，但如果缺少事实支撑，容易被对方带进情绪对抗的框架。'
      },
      {
        title: '礼貌回避，会后再说',
        text: '表示今天不回答这个问题，建议记者会后查阅材料。',
        scores: { stance: 4, strategy: 4, openness: 4, people: 2, eloquence: 3 },
        harmony: false,
        tag: '回避',
        outcome: '你露出礼貌的微笑，但记者的追问被搁置。发布会结束后，相关问题仍停留在新闻标题里。',
        review: '回避并未消除质疑，反而把叙述空间让给了对方。'
      }
    ],
    speechOptions: [
      {
        text: '“共建‘一带一路’坚持共商共建共享，给各国人民带来的好处，正在一个个项目里落地。我们欢迎各国共同参与、共同受益。”',
        motto: '用事实讲好中国故事',
        scores: { stance: 7, strategy: 8, openness: 9, people: 7, eloquence: 9 },
        harmony: true,
        tag: '开放自信',
        echo: '这句话既有原则，也给合作留出空间。台下的提问节奏慢了下来。',
        review: '表达清晰、姿态开放，把回应落到了合作共赢上。'
      },
      {
        text: '“所谓‘债务陷阱’，完全是别有用心的政治操弄。我们坚决反对任何抹黑！”',
        motto: '以鲜明态度回击抹黑',
        scores: { stance: 9, strategy: 3, openness: 3, people: 3, eloquence: 4 },
        harmony: false,
        tag: '强硬',
        echo: '强硬的措辞赢得部分掌声，也让一些中立听众皱起了眉头。',
        review: '态度鲜明，但“坚决反对”之后缺少事实与建设性主张，容易显得只有对抗、没有方案。'
      },
      {
        text: '“今天的发布会时间有限，这个问题我们以后再说。”',
        motto: '回避争议',
        scores: { stance: 3, strategy: 2, openness: 3, people: 2, eloquence: 2 },
        harmony: false,
        tag: '回避',
        echo: '你匆匆结束了这个话题。记者们交换眼神，显然并不满意。',
        review: '回避表态会削弱沟通效果，也错过了讲好中国故事的机会。'
      }
    ],
    knowledge: {
      title: '知识卡 · 讲好中国故事',
      points: [
        '共建“一带一路”秉持共商共建共享原则，坚持开放、绿色、廉洁理念，努力实现高标准、惠民生、可持续目标。',
        '面对误解与质疑，既要在原则问题上立场坚定，也要善于用事实和建设性方案讲好中国故事。',
        '中国坚持对外开放的基本国策，推动建设开放型世界经济，以自身发展为世界提供新机遇。'
      ],
      terms: ['共商共建共享', '讲好中国故事']
    }
  },
  {
    id: 'talk',
    act: '第二幕',
    chapter: '谈判桌',
    en: 'THE NEGOTIATION TABLE',
    title: '斡旋谈判',
    icon: 'dialogue',
    location: '北京 · 三方会谈厅',
    caseLabel: '参考案例 · 2023年3月沙特伊朗北京对话',
    situation: [
      '两个中东国家的代表团在北京坐到了同一张谈判桌前。',
      '连续三轮磋商仍卡在互信问题上，气氛凝重。一方代表突然转向你：“中方一直主张对话，那你们到底站在哪一边？”另一方的目光也投了过来。',
      '一句话，可能让会谈继续，也可能让谈判桌重新冷下来。'
    ],
    mission: '让对话继续下去。',
    actionPrompt: '你会怎么处理“选边”压力？',
    actionLead: '先定行动策略。没有标准答案，只有取舍。',
    speechPrompt: '面对双方代表，你的公开表态是：',
    speechLead: '斡旋的艺术，往往藏在“怎么说”里。',
    actionOptions: [
      {
        title: '不选边站队，主动搭台',
        text: '分别做双方工作，提出继续对话的议程与平台，把“选边压力”拉回“如何让谈判继续”。',
        scores: { stance: 8, strategy: 10, openness: 9, people: 7, eloquence: 7 },
        harmony: true,
        tag: '劝和促谈',
        outcome: '你没有掉进“选边”的二选一，而是把问题拉回“如何让谈判继续”。双方沉默片刻，同意就停火与互信措施继续磋商。',
        review: '关键不是替当事方作决定，而是创造对话条件。不干涉内政、劝和促谈，是大国斡旋的分寸所在。'
      },
      {
        title: '公开选边，施压一方',
        text: '公开支持其中一方，要求另一方作出让步，以显示中方态度。',
        scores: { stance: 8, strategy: 4, openness: 4, people: 4, eloquence: 5 },
        harmony: false,
        tag: '选边',
        outcome: '被施压的一方脸色沉了下来，认为中方的“公正调解”变了味。会谈气氛降到冰点。',
        review: '选边站队或许能短期显示态度，却会削弱调解公信力，也违背不干涉内政原则。'
      },
      {
        title: '暂停休会，静待时机',
        text: '建议双方暂停会谈，等局势更明朗后再重启对话。',
        scores: { stance: 5, strategy: 4, openness: 5, people: 4, eloquence: 4 },
        harmony: false,
        tag: '观望',
        outcome: '会场安静下来。双方同意休会，但一线斡旋机会也在等待中流失。',
        review: '必要的耐心不等于放弃主动。关键节点上，大国应当主动搭台，而不是把难题往后推。'
      }
    ],
    speechOptions: [
      {
        text: '“中方始终站在和平对话一边，不谋求地缘私利。只要双方愿意谈，我们愿意继续提供平台。”',
        motto: '为和平对话搭桥',
        scores: { stance: 8, strategy: 9, openness: 9, people: 6, eloquence: 9 },
        harmony: true,
        tag: '和平桥梁',
        echo: '这句话让两方都找到了台阶，会谈得以继续。',
        review: '把“站在哪一边”转化为“站在和平一边”，体现了独立自主的和平外交政策和真正的多边主义。'
      },
      {
        text: '“中方支持某一方的主张，希望另一方拿出诚意。”',
        motto: '公开选边施压',
        scores: { stance: 6, strategy: 2, openness: 2, people: 3, eloquence: 4 },
        harmony: false,
        tag: '选边',
        echo: '会场一阵骚动，刚才还愿意坐下的一方起身离席。',
        review: '公开选边会损伤中立调解者的形象，也无法为双方提供可持续的安全感。'
      },
      {
        text: '“这是你们之间的事，谈不成只能由你们自己负责。”',
        motto: '把问题留给当事方',
        scores: { stance: 4, strategy: 2, openness: 3, people: 2, eloquence: 3 },
        harmony: false,
        tag: '推责',
        echo: '你把责任推了回去，双方的期待落空。',
        review: '大国斡旋需要责任担当。表态可以含蓄，但不能逃避推动和平的责任。'
      }
    ],
    knowledge: {
      title: '知识卡 · 劝和促谈',
      points: [
        '中国坚持独立自主的和平外交政策，坚持不干涉别国内政，主张通过对话协商解决分歧。',
        '2023年3月，在中国的斡旋下，沙特伊朗在北京举行对话，同意恢复外交关系。这是全球安全倡议的一次生动实践，展现了中国作为负责任大国的担当。',
        '真正的多边主义强调国际上的事由大家共同商量着办，世界前途命运由各国共同掌握。'
      ],
      terms: ['独立自主的和平外交政策', '全球安全倡议']
    }
  },
  {
    id: 'evacuation',
    act: '第三幕',
    chapter: '归途',
    en: 'THE ROAD HOME',
    title: '撤侨行动',
    icon: 'plane',
    location: '某国 · 边境临时安置点',
    caseLabel: '参考案例 · 也门撤侨、苏丹撤侨等领事保护行动',
    situation: [
      '某国局势骤然升级，机场关闭、通信中断。',
      '数十名中国公民滞留在边境城市的临时安置点，其中有老人、孩子和务工人员。使馆应急电话一个接一个响起。',
      '与此同时，当地还有外国公民面临危险，部分国家尚未派出撤离力量。'
    ],
    mission: '把所有同胞安全带回家。',
    actionPrompt: '作为现场协调人，你优先采取什么行动？',
    actionLead: '先定行动策略。没有标准答案，只有取舍。',
    speechPrompt: '面向等待消息的同胞和媒体，你会怎样说？',
    speechLead: '在焦灼的等待中，一句话就是一份信心。',
    actionOptions: [
      {
        title: '立即动员，生命至上',
        text: '启动应急机制，协调陆路通道与包机，优先转移中国公民，并在力所能及范围内协助他国公民。',
        scores: { stance: 8, strategy: 9, openness: 9, people: 10, eloquence: 7 },
        harmony: true,
        tag: '外交为民',
        outcome: '应急队连夜出发，车队、临时宿营地、医疗点与撤离名单迅速建立起来。次日清晨，第一批同胞踏上归途。',
        review: '把同胞生命安全放在第一位，是“外交为民”最直接的体现；在自身条件允许时帮助他国公民，展现负责任大国担当。'
      },
      {
        title: '谨慎评估，等待窗口',
        text: '先等待使馆进一步评估局势，避免贸然行动带来风险。',
        scores: { stance: 6, strategy: 5, openness: 4, people: 4, eloquence: 4 },
        harmony: false,
        tag: '谨慎',
        outcome: '评估在谨慎推进，但时间一点点过去，安置点的补给开始紧张。',
        review: '风险研判很重要，但危机处置必须与时间赛跑，谨慎不能变成拖延。'
      },
      {
        title: '借助第三国运力',
        text: '联系第三国撤离力量，请对方顺带协助中国公民撤离。',
        scores: { stance: 4, strategy: 4, openness: 6, people: 5, eloquence: 4 },
        harmony: false,
        tag: '依赖他国',
        outcome: '你得到了一些答复，但运力优先安排他国公民，许多人仍然滞留。',
        review: '国际合作可以借助，但保护本国公民的责任不能外包。'
      }
    ],
    speechOptions: [
      {
        text: '“人民至上，生命至上。祖国不会放弃任何一位同胞，我们正在接大家回家。”',
        motto: '接每一位同胞回家',
        scores: { stance: 8, strategy: 7, openness: 6, people: 10, eloquence: 8 },
        harmony: true,
        tag: '温暖坚定',
        echo: '广播里的话音落下，人群中响起掌声。有人抱着孩子红了眼眶。',
        review: '真诚、坚定、有温度的表态，比华丽辞藻更能安抚人心。'
      },
      {
        text: '“请大家保持耐心，等待进一步通知，不要前往机场。”',
        motto: '等待更稳妥的时机',
        scores: { stance: 5, strategy: 6, openness: 4, people: 5, eloquence: 5 },
        harmony: false,
        tag: '谨慎',
        echo: '人群安静了一些，但不安仍未消散。',
        review: '提示安全有必要，但缺少“我们正在行动”的承诺，难以传递信心。'
      },
      {
        text: '“中国公民请自行评估风险，尽快通过陆路撤离。”',
        motto: '让同胞自行撤离',
        scores: { stance: 3, strategy: 3, openness: 3, people: 2, eloquence: 3 },
        harmony: false,
        tag: '推责',
        echo: '电话那头沉默了，许多家庭不知所措。',
        review: '撤侨是国家的责任，让同胞“自求多福”与外交为民相背离。'
      }
    ],
    knowledge: {
      title: '知识卡 · 外交为民',
      points: [
        '中国外交坚持以人民为中心，践行外交为民，把海外同胞的安危冷暖放在心上。',
        '2015年也门撤侨、2023年苏丹撤侨等行动中，中国政府和中国军队全力保护海外同胞安全，也向其他国家公民伸出援手。',
        '人类命运共同体理念强调，各国人民命运与共，面对共同挑战应当同舟共济。'
      ],
      terms: ['外交为民', '人类命运共同体']
    }
  },
  {
    id: 'development',
    act: '第四幕',
    chapter: '共建之路',
    en: 'THE BELT AND ROAD',
    title: '发展合作',
    icon: 'train',
    location: '某发展中国家 · 海港城市',
    caseLabel: '参考案例 · 中老铁路等共建“一带一路”合作项目',
    situation: [
      '一个发展中国家希望修建一条连接港口与内地的铁路，带动沿线就业与贸易。',
      '但项目投资大、回报周期长，当地社会对债务、环境与征地问题心存顾虑。',
      '你拿出的方案，将影响这个国家的未来，也将检验你对“一带一路”的理解。'
    ],
    mission: '让合作真正惠及当地。',
    actionPrompt: '你会提出怎样的合作方案？',
    actionLead: '先定行动策略。没有标准答案，只有取舍。',
    speechPrompt: '在项目签约后的记者会上，你的发言是：',
    speechLead: '怎样讲述合作，决定了合作能以怎样的方式被理解。',
    actionOptions: [
      {
        title: '共商共建，算好民生账',
        text: '以共商共建共享为原则，统筹融资、建设、运营、人才培养与环境保护，听取当地社区意见。',
        scores: { stance: 8, strategy: 10, openness: 10, people: 9, eloquence: 7 },
        harmony: true,
        tag: '共商共建',
        outcome: '你带来了一份不只算工程账、也算民生账的方案。当地官员说，这是他们第一次看到把环境与青年培训写进同一份合作计划。',
        review: '高质量共建“一带一路”，既要算经济账，也要算民生账、长远账。共商共建共享要落到项目全周期。'
      },
      {
        title: '商业贷款，市场运作',
        text: '直接提供贷款，由中方企业负责建设，其余问题交给市场。',
        scores: { stance: 6, strategy: 6, openness: 6, people: 4, eloquence: 4 },
        harmony: false,
        tag: '市场导向',
        outcome: '项目很快启动，但当地社区对征地与就业安排仍有疑问，合作的社会基础不够牢固。',
        review: '市场化合作有其合理性，但若忽视当地关切与长期运营，容易把好事办得不够好。'
      },
      {
        title: '附加条件，再谈合作',
        text: '要求对方先接受一揽子政治与制度条件，再提供资金和技术。',
        scores: { stance: 4, strategy: 3, openness: 2, people: 2, eloquence: 3 },
        harmony: false,
        tag: '附加条件',
        outcome: '对方代表面露难色，谈判陷入僵持。',
        review: '附加政治条件违背相互尊重、平等互利原则，也偏离不干涉内政的外交传统。'
      }
    ],
    speechOptions: [
      {
        text: '“我们希望这条铁路不仅连通两座城市，也连通当地青年的未来。项目会创造就业、培训技术人才，并做好生态保护。”',
        motto: '让合作惠及当地人民',
        scores: { stance: 8, strategy: 8, openness: 9, people: 10, eloquence: 9 },
        harmony: true,
        tag: '共同发展',
        echo: '掌声在会场响起。当地媒体用“共建”而不是“债务”作为报道标题。',
        review: '把合作讲成共同发展、讲成民生改善，才能赢得人心。'
      },
      {
        text: '“这是中国标准、中国方案，按我们的要求执行即可。”',
        motto: '以中国标准推进项目',
        scores: { stance: 6, strategy: 4, openness: 2, people: 2, eloquence: 4 },
        harmony: false,
        tag: '强势',
        echo: '现场安静了几秒，有记者低声议论。',
        review: '大国合作不是“我说了算”。平等协商、尊重对方国情，是共商共建共享的题中之义。'
      },
      {
        text: '“只要接受我们的条件，资金和技术都不是问题。”',
        motto: '以条件换取合作',
        scores: { stance: 4, strategy: 3, openness: 2, people: 2, eloquence: 3 },
        harmony: false,
        tag: '附加条件',
        echo: '对方代表的笑僵在脸上，签约仪式被推迟。',
        review: '合作必须以相互尊重为前提，附加条件只会损害互信。'
      }
    ],
    knowledge: {
      title: '知识卡 · 共商共建共享',
      points: [
        '共建“一带一路”秉持共商共建共享原则，坚持开放、绿色、廉洁理念，努力实现高标准、惠民生、可持续目标。',
        '中老铁路等标志性项目改善了当地基础设施，也为沿线地区带来发展机遇。',
        '全球发展倡议坚持发展优先、以人民为中心，聚焦减贫、粮食安全、发展筹资、气候变化和绿色发展、互联互通等重点领域。',
        '中国坚持正确义利观，讲信义、重情义、扬正义、树道义，在同发展中国家合作中兼顾自身利益与伙伴国利益。'
      ],
      terms: ['共商共建共享', '正确义利观', '全球发展倡议']
    }
  },
  {
    id: 'climate',
    act: '第五幕',
    chapter: '共同家园',
    en: 'OUR SHARED HOME',
    title: '全球治理',
    icon: 'leaf',
    location: '国际会议中心 · 气候峰会',
    caseLabel: '参考案例 · 气候变化《巴黎协定》与中国“双碳”目标',
    situation: [
      '全球气候峰会进入一般性辩论。',
      '一个受海平面上升威胁的小岛国代表直言：“发达国家应承担更大责任，中国作为大国也应作出更多承诺。”',
      '会场外的走廊里，各方正在围绕资金、技术和减排目标激烈磋商。'
    ],
    mission: '在共同责任与本国国情之间找到平衡。',
    actionPrompt: '你如何回应“承担更多责任”的呼声？',
    actionLead: '先定行动策略。没有标准答案，只有取舍。',
    speechPrompt: '轮到你走上发言席：',
    speechLead: '同一个地球，需要一句让人愿意一起行动的话。',
    actionOptions: [
      {
        title: '守原则，也担责任',
        text: '坚持共同但有区别的责任原则，落实“双碳”目标，同时通过南南合作支持发展中国家应对气候变化。',
        scores: { stance: 9, strategy: 9, openness: 10, people: 8, eloquence: 7 },
        harmony: true,
        tag: '担当',
        outcome: '你既阐明了中国的行动方案，也回应了小岛国的关切。多边磋商的僵局出现松动。',
        review: '应对气候变化是人类的共同事业，但责任分配必须考虑历史责任和发展阶段。中国既做好自己的事，也尽己所能帮助伙伴。'
      },
      {
        title: '拒绝新承诺，守住发展权',
        text: '拒绝作出任何新承诺，强调中国仍然是发展中国家。',
        scores: { stance: 6, strategy: 4, openness: 3, people: 4, eloquence: 4 },
        harmony: false,
        tag: '防御',
        outcome: '发展中国家代表很失望，认为中方在推卸责任。',
        review: '维护发展权益是正当的，但一味拒绝承诺，容易被误解为不愿承担大国责任，也不利于团结发展中国家。'
      },
      {
        title: '高调承诺，超出国情',
        text: '为了赢得掌声，承诺远超自身发展阶段的目标。',
        scores: { stance: 6, strategy: 3, openness: 7, people: 4, eloquence: 6 },
        harmony: false,
        tag: '冒进',
        outcome: '全场鼓掌，但随行团队立刻低声提醒：融资、技术和产业转型都难以按这一时间表兑现。',
        review: '国际承诺必须量力而行、言而有信。脱离国情的“高调承诺”无法带来真正可持续的治理成果。'
      }
    ],
    speechOptions: [
      {
        text: '“地球是我们共同的家园。中国愿同各方一道，坚持共同但有区别的责任，推动共建清洁美丽的世界。”',
        motto: '共建清洁美丽的世界',
        scores: { stance: 7, strategy: 8, openness: 10, people: 7, eloquence: 9 },
        harmony: true,
        tag: '命运与共',
        echo: '发言被同声传译成多种语言，几位代表点头记录。',
        review: '用全人类共同价值凝聚共识，把中国主张放进全球治理的坐标系里，表达既有格局又有分寸。'
      },
      {
        text: '“谁排放得多，谁就应当承担全部责任。”',
        motto: '把责任推给排放者',
        scores: { stance: 5, strategy: 3, openness: 3, people: 4, eloquence: 4 },
        harmony: false,
        tag: '归责',
        echo: '会场出现窃窃私语，部分发展中国家代表皱眉。',
        review: '历史责任应被正视，但全球治理需要合作而非指责，简单归责无助于扩大共识。'
      },
      {
        text: '“气候问题离我们还有距离，当前更重要的是经济发展。”',
        motto: '先发展再谈气候',
        scores: { stance: 3, strategy: 2, openness: 2, people: 2, eloquence: 2 },
        harmony: false,
        tag: '回避',
        echo: '不少代表面露失望神色，中方气候行动的积极形象受到损害。',
        review: '气候变化是全人类面临的共同挑战，绿色低碳发展已成为不可逆趋势。回避责任会让我们失去话语主动。'
      }
    ],
    knowledge: {
      title: '知识卡 · 共同家园',
      points: [
        '推动构建人类命运共同体，要求坚持共商共建共享的全球治理观，弘扬和平、发展、公平、正义、民主、自由的全人类共同价值。',
        '中国力争2030年前实现碳达峰、2060年前实现碳中和。',
        '中国坚持共同但有区别的责任、公平、各自能力原则，通过南南合作帮助发展中国家提升应对气候变化能力，推动构建公平合理、合作共赢的全球气候治理体系。'
      ],
      terms: ['人类命运共同体', '全人类共同价值']
    }
  }
];
