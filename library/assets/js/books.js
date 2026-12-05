/*
 * 拾页书房 · 书目数据
 * 新增一本书：复制下方任意对象，替换内容并把封面放进 assets/covers/。
 * 字段说明见项目根目录 README.md。
 */
window.LIBRARY_BOOKS = [
  {
    id: "gamified-teaching",
    title: "游戏化教学法",
    subtitle: "把游戏带进课堂，而不是把课堂变成游戏",
    originalTitle: "",
    author: "尚俊杰、曲茜美 主编",
    authorNote: "北京大学教育学院教育游戏团队",
    translator: "",
    publisher: "高等教育出版社",
    published: "2019",
    edition: "第 1 版",
    pages: 200,
    isbn: "978-7-04-050221-3",
    price: "¥42.00",
    binding: "平装",
    language: "中文",
    format: "PDF",
    fileNote: "198 页 PDF",
    accent: "#1f7a78",
    accentSoft: "#e1f0ed",
    cover: "./assets/covers/gamified-teaching.webp",
    featured: false,
    tags: ["游戏化学习", "教学设计", "教师发展", "教育游戏", "中文原创"],
    blurb: "北大教育游戏团队写给一线教师的游戏化教学操作手册。",
    summary: [
      "这本书来自北京大学教育学院教育游戏团队，也是同名国家精品在线开放课程的配套教材。它把“游戏化教学”拆成两条可操作的路径：一是把游戏当作教学活动中的工具，二是把整节课设计成一场游戏。",
      "书中从游戏的教育价值与学习科学依据讲起，按准备、导入、新授、练习、总结、复习等环节给出方法与案例，并讨论探究式学习、翻转课堂、合作学习中的游戏化设计，最后落到教师指导、评价与未来展望。它适合想把游戏带进课堂、又不想牺牲教学目标的老师。"
    ],
    audience: "中小学教师、教师培训者、课程设计者，以及正在做教育游戏产品的从业者。",
    readingPrompt: "如果明天要上一节课，你会在哪个环节先试一个最小的游戏化改动？",
    takeaways: [
      "游戏化不是加积分和奖励，而是用目标、规则、反馈、挑战重构学习体验。",
      "两种基本用法：把游戏嵌入教学环节，或者把教学活动整体设计成游戏。",
      "不同教学环节需要不同的游戏化策略：导入重吸引，练习重反馈，复习重提取。",
      "游戏化应与探究式学习、翻转课堂、合作学习结合，而不是另起炉灶。",
      "评价既看参与和动机，也要看学习结果，避免“热闹但没学会”。"
    ],
    toc: [
      "第 1 章 认识游戏化教学",
      "第 2 章 游戏化教学准备",
      "第 3 章 不同教学环节中的游戏化教学",
      "第 4 章 探究、翻转与合作学习中的游戏化",
      "第 5 章 指导、评价与未来展望",
      "案例章 一线教师的游戏化课堂"
    ],
    buyLinks: [
      {
        label: "高等教育出版社",
        note: "出版社产品页 · 定价与版本信息",
        url: "https://xuanshu.hep.com.cn/front/book/findBookDetails?bookId=5b4a2d55f18f967ee7f3735e"
      },
      {
        label: "京东",
        note: "按 ISBN 搜索纸质书",
        url: "https://search.jd.com/Search?keyword=9787040502213&enc=utf-8"
      },
      {
        label: "豆瓣读书",
        note: "版本、书评与二手渠道",
        url: "https://book.douban.com/isbn/9787040502213/"
      }
    ]
  },
  {
    id: "understanding-kids-play",
    title: "理解孩子、玩耍与互动设计",
    subtitle: "如何做出孩子真正热爱的游戏",
    originalTitle: "Understanding Kids, Play, and Interactive Design: How to Create Games Children Love",
    author: "Mark Schlichting",
    authorNote: "Living Books 系列创作者",
    translator: "",
    publisher: "Let's Play Press",
    published: "2016",
    edition: "初版",
    pages: 416,
    isbn: "978-0-9969185-1-0",
    price: "",
    binding: "平装 / 电子书",
    language: "英文",
    format: "PDF",
    fileNote: "416 页 PDF",
    accent: "#5b356f",
    accentSoft: "#f0e8f3",
    cover: "./assets/covers/understanding-kids-play.webp",
    featured: true,
    featuredNote: "把“玩”当作一件正经事。",
    tags: ["儿童教育", "游戏设计", "玩耍研究", "交互设计", "儿童发展", "用户研究"],
    blurb: "一位儿童互动媒体先驱，写给设计者的“玩耍王国”导览。",
    summary: [
      "Mark Schlichting 是 Living Books 等经典儿童互动媒体的创作者。本书把几十年的一线经验与儿童发展、游戏研究结合起来，讨论孩子为什么玩、如何玩，以及数字产品怎样进入他们的“游戏王国”。",
      "从视觉、声音、角色、界面到用户测试，作者给出大量可操作的设计原则和案例；同时反复强调：先理解孩子，再谈技术。它适合儿童 App、游戏、动画和交互玩具的设计者，也适合希望更懂孩子的大人。"
    ],
    audience: "儿童游戏与 App 设计者、交互设计师、动画与童书创作者、教育产品团队，以及想理解孩子玩耍行为的父母和老师。",
    readingPrompt: "观察一个孩子玩耍十分钟，记录他什么时候最投入、什么时候退出。",
    takeaways: [
      "游戏是儿童理解世界、练习能力与建立关系的方式，不是学习的对立面。",
      "好的儿童界面要符合发展阶段，而不是把成人界面简单“缩小”。",
      "声音、角色、幽默与可探索性共同构成“邀请玩耍”的体验。",
      "用户测试要观察孩子的真实行为，而不是只问“你喜欢吗”。",
      "设计者要尊重孩子的自主性，避免操控、过度刺激与隐性消费。",
      "先理解玩耍，再设计技术；技术只是通往玩耍的媒介。"
    ],
    toc: [
      "第 1 章 玩耍的力量",
      "第 2 章 发出玩耍的邀请",
      "第 3 章 视觉魔法",
      "第 4 章 声音魔法",
      "第 5 章 孩子如何学习",
      "第 6 章 年龄与阶段",
      "第 7 章 性别与玩耍模式",
      "第 8 章 界面与数字游乐场",
      "第 9 章 角色、化身与智能体",
      "第 10 章 设计流程与用户测试"
    ],
    buyLinks: [
      {
        label: "Routledge / CRC Press",
        note: "2019 年 Routledge 版本 · 出版社页面",
        url: "https://www.routledge.com/Understanding-Kids-Play-and-Interactive-Design-How-to-Create-Games-Children/Schlichting/p/book/9780367075255"
      },
      {
        label: "Google Books",
        note: "预览与版本信息",
        url: "https://books.google.com/books?vid=ISBN9780367075255"
      },
      {
        label: "Amazon",
        note: "按 ISBN 搜索纸质书与电子版",
        url: "https://www.amazon.com/s?k=9780367075255"
      }
    ]
  },
  {
    id: "how-learning-works",
    title: "聪明教学 7 原理",
    subtitle: "基于学习科学的教学策略",
    originalTitle: "How Learning Works: Seven Research-Based Principles for Smart Teaching",
    author: "Susan A. Ambrose 等",
    authorNote: "Susan A. Ambrose、Michael W. Bridges、Michele DiPietro、Marsha C. Lovett、Marie K. Norman",
    translator: "",
    publisher: "Jossey-Bass",
    published: "2010",
    edition: "第 1 版",
    pages: 328,
    isbn: "978-0-470-48410-4",
    price: "",
    binding: "精装 / 电子书",
    language: "英文",
    format: "PDF",
    fileNote: "328 页 PDF",
    accent: "#5e8f31",
    accentSoft: "#eaf1df",
    cover: "./assets/covers/how-learning-works.webp",
    featured: false,
    tags: ["学习科学", "教学法", "认知心理学", "高等教育", "教师发展"],
    blurb: "把学习科学变成教师可诊断、可执行的教学原则。",
    summary: [
      "本书把学习科学的研究浓缩为七条教学原则：学生的已有知识、知识组织方式、动机、掌握程度、练习与反馈、发展性与课堂氛围、自主学习。每一章都从一个真实教学困境出发，解释背后的认知机制，再给出可执行的教学策略和案例。",
      "它不是某一门学科的教学法，而是一套帮助教师诊断“学生为什么学不会”的分析框架，特别适合高校教师、培训者和课程设计者。"
    ],
    audience: "高校教师、课程设计者、教师发展中心工作者、企业培训师，以及任何需要把复杂知识教给别人的人。",
    readingPrompt: "回想你最近一次“讲了但学生没懂”，问题卡在已有知识、动机，还是反馈？",
    takeaways: [
      "先前知识既可能是桥梁，也可能是障碍，教学前要先诊断。",
      "专家式的知识组织不是天生，需要用概念框架与对比帮助学生建立结构。",
      "动机 = 价值 × 期望 × 环境支持，三者缺一不可。",
      "从新手到熟手需要成分技能、整合、练习和反馈，不能只靠“多讲一遍”。",
      "目标导向的练习加上及时、具体的反馈，比增加课时更有效。",
      "课堂氛围与学生发展阶段会直接影响学习行为；自主学习需要被教。"
    ],
    toc: [
      "第 1 章 学生已有知识如何影响学习",
      "第 2 章 学生组织知识的方式如何影响学习",
      "第 3 章 哪些因素激励学生",
      "第 4 章 学生如何发展精通",
      "第 5 章 什么样的练习与反馈促进学习",
      "第 6 章 学生发展与课堂氛围为什么重要",
      "第 7 章 学生如何成为自主学习者"
    ],
    buyLinks: [
      {
        label: "Wiley",
        note: "出版社检索页 · 第 1 版与第 2 版",
        url: "https://www.wiley.com/en-us/search?term=9780470484104"
      },
      {
        label: "Google Books",
        note: "预览与馆藏信息",
        url: "https://books.google.com/books?vid=ISBN9780470484104"
      },
      {
        label: "中文版 · 豆瓣",
        note: "华东师范大学出版社，庞维国等译",
        url: "https://book.douban.com/isbn/9787561795965/"
      },
      {
        label: "Amazon",
        note: "按 ISBN 搜索纸质书与电子版",
        url: "https://www.amazon.com/s?k=9780470484104"
      }
    ]
  },
  {
    id: "designing-games-children",
    title: "儿童游戏设计",
    subtitle: "从发展阶段到可用性与商业落地",
    originalTitle: "Designing Games for Children: Developmental, Usability, and Design Considerations for Making Games for Kids",
    author: "Carla Fisher",
    authorNote: "儿童媒体与教育游戏设计研究者",
    translator: "",
    publisher: "Focal Press / Routledge",
    published: "2015",
    edition: "第 1 版",
    pages: 276,
    isbn: "978-0-415-72917-8",
    price: "",
    binding: "平装 / 电子书",
    language: "英文",
    format: "PDF",
    fileNote: "277 页 PDF",
    accent: "#d2692f",
    accentSoft: "#f8e9df",
    cover: "./assets/covers/designing-games-children.webp",
    featured: false,
    tags: ["儿童教育", "游戏设计", "用户研究", "教育产品", "交互设计"],
    blurb: "一本从立项、设计、测试到营销的儿童游戏全流程指南。",
    summary: [
      "这是一本从“做一款儿童游戏”的完整流程出发的实用指南：先理解孩子在不同年龄阶段的认知、动作、社交和情绪发展，再把需求转化为游戏机制、界面、教程和测试方案。",
      "书中覆盖游戏设计文档、制作与外包、商业模式、竞品分析、儿童用户测试、跨平台交互、教育游戏、电子书、多人游戏、数据追踪和家庭营销。作者 Carla Fisher 有儿童媒体与教育游戏的一线经验，内容不炫技，强调可执行的方法和对儿童体验的尊重。"
    ],
    audience: "儿童游戏与教育产品的制作人、设计师、开发者、市场人员，以及需要管理儿童游戏项目的团队负责人。",
    readingPrompt: "先别想玩法。写清楚这款游戏要服务哪个年龄段、哪种发展需求。",
    takeaways: [
      "儿童游戏的设计起点是发展阶段，不是成人游戏的简化版。",
      "用户测试要观察儿童的真实操作与情绪，而非依赖口头反馈。",
      "教程、脚手架和失败反馈是儿童体验的一部分，需要专门设计。",
      "商业目标、学习目标与儿童体验必须同时被放进设计文档。",
      "不同平台（触屏、主机、移动）会改变交互方式与注意力设计。",
      "教育游戏要避免“糖衣炮弹”：游戏机制必须服务于学习目标。"
    ],
    toc: [
      "第 1 章 什么是游戏，什么是游戏设计",
      "第 2 章 游戏设计文档与制作流程",
      "第 3 章 商业模式与竞品分析",
      "第 4 章 儿童发展：0–12 岁",
      "第 5 章 青少年与公众对游戏的看法",
      "第 6 章 和儿童一起做用户测试",
      "第 7 章 设计准则与跨平台交互",
      "第 8 章 教育游戏、电子书与多人游戏",
      "第 9 章 数据、营销与发布"
    ],
    buyLinks: [
      {
        label: "Routledge",
        note: "出版社页面 · 纸质书与电子书",
        url: "https://www.routledge.com/Designing-Games-for-Children-Developmental-Usability-and-Design-Considerations-for-Making-Games-for-Kids/Fisher/p/book/9780415729178"
      },
      {
        label: "Google Books",
        note: "预览与馆藏信息",
        url: "https://books.google.com/books?vid=ISBN9780415729178"
      },
      {
        label: "Amazon",
        note: "按 ISBN 搜索纸质书与电子版",
        url: "https://www.amazon.com/s?k=9780415729178"
      }
    ]
  },
  {
    id: "mindset",
    title: "终身成长",
    subtitle: "重新定义成功的思维模式",
    originalTitle: "Mindset: The New Psychology of Success",
    author: "Carol S. Dweck",
    authorNote: "卡罗尔·德韦克，斯坦福大学心理学教授",
    translator: "",
    publisher: "Ballantine Books",
    published: "2006 / 2016 更新版",
    edition: "Updated Edition",
    pages: 320,
    isbn: "978-0-345-47232-8",
    price: "",
    binding: "平装 / 电子书",
    language: "英文",
    format: "EPUB",
    fileNote: "EPUB 电子书",
    accent: "#14538c",
    accentSoft: "#e4edf7",
    cover: "./assets/covers/mindset.webp",
    featured: false,
    tags: ["成长型思维", "心理学", "教育", "亲子沟通", "自我成长"],
    blurb: "固定型思维与成长型思维，如何悄悄改写我们的选择。",
    summary: [
      "斯坦福心理学家 Carol Dweck 用数十年的研究说明：人们对自己能力的基本信念，会深刻影响他们如何面对挑战、失败和努力。固定型思维相信能力天生不变，因此害怕暴露不足；成长型思维相信能力可以发展，因此更愿意尝试、坚持和调整策略。",
      "书中把这一框架应用到教育、职场、体育、亲密关系和亲子沟通中，也提醒读者警惕“假成长型思维”——只口头相信努力，却不改变反馈与评价方式。"
    ],
    audience: "教师、父母、管理者、教练，以及任何想重新理解“能力从何而来”的读者。",
    readingPrompt: "注意你下一次遇到困难时的第一反应：是“我不擅长”，还是“我还没找到方法”？",
    takeaways: [
      "夸“聪明”容易强化固定型思维，夸“策略与努力”更有利于成长。",
      "成长型思维不是盲目乐观，而是相信能力可以通过有效努力发展。",
      "失败提供信息，不定义身份；关键是如何解释和回应失败。",
      "组织文化中的“天才崇拜”会抑制学习、协作与创新。",
      "警惕“假成长型思维”：只称赞努力，却不给策略、反馈和挑战。",
      "改变思维需要环境、反馈和长期练习，不只是读一句口号。"
    ],
    toc: [
      "第 1 章 两种心态",
      "第 2 章 心态如何运作",
      "第 3 章 能力与成就的真相",
      "第 4 章 体育：冠军的心态",
      "第 5 章 商业：心态与领导力",
      "第 6 章 关系：爱里的心态",
      "第 7 章 父母、老师与教练",
      "第 8 章 改变心态"
    ],
    buyLinks: [
      {
        label: "Penguin Random House",
        note: "出版社页面 · 更新版",
        url: "https://www.penguinrandomhouse.com/books/44330/mindset-by-carol-s-dweck-phd/"
      },
      {
        label: "Google Books",
        note: "预览与版本信息",
        url: "https://books.google.com/books?vid=ISBN9780345472328"
      },
      {
        label: "中文版 · 豆瓣",
        note: "江西人民出版社，楚祎楠译",
        url: "https://book.douban.com/isbn/9787210096528/"
      },
      {
        label: "Amazon",
        note: "按 ISBN 搜索纸质书与电子版",
        url: "https://www.amazon.com/s?k=9780345472328"
      }
    ]
  },
  {
    id: "make-it-stick",
    title: "认知天性",
    subtitle: "让学习轻而易举的心理学规律",
    originalTitle: "Make It Stick: The Science of Successful Learning",
    author: "Peter C. Brown、Henry L. Roediger III、Mark A. McDaniel",
    authorNote: "两位认知科学家与一位写作者的合作",
    translator: "",
    publisher: "Belknap Press / Harvard University Press",
    published: "2014",
    edition: "第 1 版",
    pages: 313,
    isbn: "978-0-674-72901-8",
    price: "",
    binding: "精装 / 电子书",
    language: "英文",
    format: "PDF",
    fileNote: "328 页 PDF",
    accent: "#2a6f9e",
    accentSoft: "#e3eef5",
    cover: "./assets/covers/make-it-stick.webp",
    featured: false,
    tags: ["学习科学", "记忆", "认知心理学", "学习策略", "自我成长"],
    blurb: "反复阅读为什么会骗过你？真正有效的学习往往不那么舒服。",
    summary: [
      "为什么反复阅读和划线常常无效？三位认知科学家用大量实验说明：真正让知识留下来的，是提取练习、间隔重复、交错练习和拥抱困难。书中通过飞行员、医学生、运动员等真实故事，解释“熟悉感”如何伪装成“学会了”。",
      "作者给出可以立即使用的策略：合上书回忆、把练习分散到多天、混合不同类型题目、用自己的话解释、及时纠正错误。它既写给备考的学生，也写给希望持续学习的成年人。"
    ],
    audience: "学生、备考者、教师、培训师，以及所有希望把书真正读进脑子里的人。",
    readingPrompt: "合上书，用三分钟写出你刚读过的这一章。",
    takeaways: [
      "提取练习比重复阅读更有效：先努力回忆，再核对答案。",
      "间隔与交错会让记忆更牢、迁移更强，哪怕当下感觉更吃力。",
      "感觉越轻松的学习，长期效果往往越差；适当的“合意困难”是必要的。",
      "别把“学习风格”当借口，方法比偏好更重要。",
      "反馈要及时，错误要被看见和修正，而不是被掩盖。",
      "把“我知道”换成“我能不看资料讲出来”。"
    ],
    toc: [
      "第 1 章 学习被误解了",
      "第 2 章 要记住，先提取",
      "第 3 章 混合你的练习",
      "第 4 章 拥抱困难",
      "第 5 章 避免“知道的错觉”",
      "第 6 章 超越学习风格",
      "第 7 章 提升你的能力",
      "第 8 章 让知识留下来"
    ],
    buyLinks: [
      {
        label: "Harvard University Press",
        note: "出版社页面 · 纸质书与电子版",
        url: "https://www.hup.harvard.edu/books/9780674729018"
      },
      {
        label: "Google Books",
        note: "预览与馆藏信息",
        url: "https://books.google.com/books?vid=ISBN9780674729018"
      },
      {
        label: "中文版 · 豆瓣",
        note: "中信出版集团，中文版译名《认知天性》",
        url: "https://book.douban.com/isbn/9787508694672/"
      },
      {
        label: "Amazon",
        note: "按 ISBN 搜索纸质书与电子版",
        url: "https://www.amazon.com/s?k=9780674729018"
      }
    ]
  },
  {
    id: "gamification-fieldbook",
    title: "游戏，让学习高效",
    subtitle: "把游戏化从想法推进到落地",
    originalTitle: "The Gamification of Learning and Instruction Fieldbook: Ideas into Practice",
    author: "Karl M. Kapp、Lucas Blair、Rich Mesch",
    authorNote: "陈阵 译",
    translator: "陈阵",
    publisher: "机械工业出版社",
    published: "2017",
    edition: "第 1 版",
    pages: 309,
    isbn: "978-7-111-57657-0",
    price: "¥59.00",
    binding: "平装",
    language: "中文",
    format: "PDF",
    fileNote: "372 页 PDF",
    accent: "#1e7f8e",
    accentSoft: "#e0f0f1",
    cover: "./assets/covers/gamification-fieldbook.webp",
    featured: false,
    tags: ["游戏化学习", "教学设计", "企业培训", "教育游戏", "案例实践"],
    blurb: "带清单、模板和案例的游戏化项目实践手册。",
    summary: [
      "这本书是《The Gamification of Learning and Instruction》的实践手册，面向企业培训、课程设计和教育产品团队。它不满足于解释“为什么游戏化有效”，而是把项目拆成可执行的步骤：判断是否该用游戏、选择游戏/游戏化/模拟仿真、写立项问题、搭建反馈与挑战、设计叙事、争取预算、管理开发、制作原型、测试和上线。",
      "书中包含大量清单、模板和案例，适合需要把游戏化从想法推进到落地的人。"
    ],
    audience: "企业培训负责人、课程设计师、教育产品经理、游戏化项目管理者，以及需要向决策层论证学习项目价值的人。",
    readingPrompt: "如果预算只够做一件事，你会先做原型，还是先做完整课程？",
    takeaways: [
      "先判断学习问题是否适合游戏化，不要为了游戏而游戏。",
      "游戏、游戏化、模拟仿真解决的是不同问题，要按目标选择。",
      "反馈、挑战、故事和结构是交互式学习体验的基础构件。",
      "用业务指标和对照数据证明项目价值，而不是只谈参与度。",
      "原型与用户测试应尽早开始，别等开发完成。",
      "游戏化要防止学员“钻系统空子”，机制必须与学习目标对齐。"
    ],
    toc: [
      "第 1 章 如何阅读和使用这本实践手册",
      "第 2 章 启用交互式学习体验的理由",
      "第 3 章 游戏、游戏化、模拟仿真：如何选择",
      "第 4 章 项目立项之初的关键问题",
      "第 5 章 基础构件：反馈、挑战与故事",
      "第 6 章 叙事、情景、故事",
      "第 7 章 管理开发过程",
      "第 8 章 教学游戏与游戏化学习项目",
      "第 9 章 模拟仿真",
      "第 10 章 上线、评估与复盘"
    ],
    buyLinks: [
      {
        label: "京东",
        note: "按 ISBN 搜索纸质书",
        url: "https://search.jd.com/Search?keyword=9787111576570&enc=utf-8"
      },
      {
        label: "当当",
        note: "按 ISBN 搜索纸质书",
        url: "http://search.dangdang.com/?key=9787111576570"
      },
      {
        label: "豆瓣读书",
        note: "版本、书评与二手渠道",
        url: "https://book.douban.com/isbn/9787111576570/"
      }
    ]
  },
  {
    id: "ai-games",
    title: "AI 驱动的教育游戏",
    subtitle: "以亲社会游戏培养 21 世纪技能",
    originalTitle: "Artificial Intelligence—Based Games as Novel Holistic Educational Environments to Teach 21st Century Skills",
    author: "Spyros Papadimitriou、Maria Virvou",
    authorNote: "希腊比雷埃夫斯大学信息学系",
    translator: "",
    publisher: "Springer",
    published: "2025",
    edition: "第 1 版",
    pages: 309,
    isbn: "978-3-031-77463-8",
    price: "",
    binding: "精装 / 电子书",
    language: "英文",
    format: "PDF",
    fileNote: "327 页 PDF",
    accent: "#16365d",
    accentSoft: "#e5ebf4",
    cover: "./assets/covers/ai-games.webp",
    featured: false,
    tags: ["人工智能", "教育游戏", "21世纪技能", "自适应学习", "学术研究"],
    blurb: "当 AI、游戏叙事与 21 世纪技能被放进同一个设计框架。",
    summary: [
      "本书把人工智能、教育游戏与 21 世纪技能培养放进同一个设计框架，提出 EPATHLO（Ethos–Pathos–Logos）教育游戏体系。作者从亚里士多德的修辞三要素出发，讨论如何让游戏同时建立信任、激发情感并训练理性，并以一个面向编程学习的亲社会冒险游戏为例，展示 AI 如何根据学习者状态动态调整任务与叙事。",
      "书中兼顾理论、系统架构、游戏设计、跨游戏数据复用、隐私合规与课堂评估，适合研究教育游戏、自适应学习与 AI 教育应用的人作为方法参考。"
    ],
    audience: "教育技术研究者、AI 教育产品设计者、教育游戏开发者、学习科学方向的研究生，以及关注自适应学习系统的人。",
    readingPrompt: "把学习目标、游戏机制和 AI 适配点分别写成一列，看看它们是否真的对齐。",
    takeaways: [
      "教育游戏的竞争力不只在“好玩”，而在把价值认同、情感卷入和理性训练整合成完整体验。",
      "AI 的价值是动态适配：根据学习者的知识状态、行为数据与反馈调整难度、提示和剧情。",
      "EPATHLO 以编程学习为场景，把抽象概念嵌入可操作、可叙事的游戏任务。",
      "评估要同时看硬技能（知识、编程）与软技能（协作、问题解决、伦理判断）。",
      "自适应教育游戏必须认真处理学生建模、数据互操作与 GDPR 隐私合规。",
      "研究与产品之间的桥梁，是清晰的学习目标与可解释的数据。"
    ],
    toc: [
      "第 1 章 通过亲社会教育游戏培养 21 世纪技能",
      "第 2 章 娱乐游戏与教育游戏：AI 集成的文献回顾",
      "第 3 章 个性化教育游戏中的用户、玩家与学生建模",
      "第 4 章 模糊逻辑在教育与游戏中的应用",
      "第 5 章 EPATHLO 教育游戏套件与模糊推理",
      "第 6 章 跨游戏的学习数据复用与互操作",
      "第 7 章 用模糊推理创作智能教育游戏",
      "第 8 章 在智能冒险游戏中练习编程软技能",
      "第 9 章 GDPR 与自适应教育游戏",
      "第 10 章 贡献、讨论与未来问题"
    ],
    buyLinks: [
      {
        label: "SpringerLink",
        note: "出版社电子版 · 章节预览与 DOI",
        url: "https://link.springer.com/book/10.1007/978-3-031-77464-5"
      },
      {
        label: "Google Books",
        note: "预览与馆藏信息",
        url: "https://books.google.com/books?vid=ISBN9783031774638"
      },
      {
        label: "Amazon",
        note: "按 ISBN 搜索纸质书与电子版",
        url: "https://www.amazon.com/s?k=9783031774638"
      }
    ]
  },
  {
    id: "mindstorms",
    title: "因计算机而强大",
    subtitle: "计算机如何改变我们的思考与学习",
    originalTitle: "Mindstorms: Children, Computers, and Powerful Ideas",
    author: "Seymour Papert",
    authorNote: "西摩·佩珀特，LOGO 语言与建构主义学习理论先驱",
    translator: "",
    publisher: "Basic Books",
    published: "1980 / 2020 再版",
    edition: "2020 年版",
    pages: 288,
    isbn: "978-1-5416-7512-4",
    price: "",
    binding: "平装 / 电子书",
    language: "英文",
    format: "PDF",
    fileNote: "259 页 PDF",
    accent: "#c7a400",
    accentSoft: "#fbf3cf",
    cover: "./assets/covers/mindstorms.webp",
    featured: false,
    tags: ["建构主义", "编程教育", "儿童教育", "教育技术", "学习科学"],
    blurb: "让孩子去编程电脑，而不是让电脑来编程孩子。",
    summary: [
      "Papert 在这本经典中提出：孩子不该被电脑“编程”，而应该用电脑去编程、去创造。他从自己童年玩齿轮的经历讲起，说明“可被思考的对象”如何帮助孩子建立强大的知识结构；进而介绍 LOGO 语言、海龟几何和“微世界”，让数学从抽象规则变成可以动手探索的实验。",
      "这本书是建构主义与创客教育的思想源头，也提醒今天的编程教育：技术不是目标，让孩子获得表达、思考和自主学习的能力才是。"
    ],
    audience: "编程教育工作者、创客教育实践者、教育技术研究者、儿童产品设计者，以及关心“技术如何改变学习”的读者。",
    readingPrompt: "你正在设计的“学习工具”，是在给孩子答案，还是在给孩子一个可探索的世界？",
    takeaways: [
      "儿童通过建造外部作品来建构内部知识，这就是 constructionism。",
      "电脑应该是孩子的表达媒介，而不是自动授课机器。",
      "“微世界”提供安全、可控、可探索的知识环境，让抽象概念变得可操作。",
      "海龟几何把抽象数学变成身体可感的动作与图形。",
      "技术教育要警惕“技术中心主义”，回到真正值得思考的大想法。",
      "学习困难常常来自缺乏合适的材料和入口，而非能力不足。"
    ],
    toc: [
      "导论 儿童的电脑",
      "第 1 章 电脑与电脑文化",
      "第 2 章 数学恐惧症：对学习的恐惧",
      "第 3 章 海龟几何：为学习而生的数学",
      "第 4 章 电脑语言与人类语言",
      "第 5 章 微世界：知识的孵化器",
      "第 6 章 以小见大：把大想法切成心智可握的尺寸",
      "第 7 章 LOGO 的根：皮亚杰与 AI",
      "第 8 章 学习社会的图景",
      "尾声 数学的无意识"
    ],
    buyLinks: [
      {
        label: "Hachette Book Group",
        note: "Basic Books 2020 年版 · 出版社页面",
        url: "https://www.hachettebookgroup.com/titles/seymour-papert/mindstorms/9781541675124/"
      },
      {
        label: "Google Books",
        note: "预览与版本信息",
        url: "https://books.google.com/books?vid=ISBN9781541675124"
      },
      {
        label: "中文版 · 豆瓣",
        note: "新星出版社，梁栋译",
        url: "https://book.douban.com/isbn/9787513332279/"
      },
      {
        label: "Amazon",
        note: "按 ISBN 搜索纸质书与电子版",
        url: "https://www.amazon.com/s?k=9781541675124"
      }
    ]
  },
  {
    id: "visible-learning",
    title: "可见的学习（教师版）",
    subtitle: "最大程度地促进学习",
    originalTitle: "Visible Learning for Teachers: Maximizing Impact on Learning",
    author: "John Hattie",
    authorNote: "约翰·哈蒂，教育研究者",
    translator: "",
    publisher: "Routledge",
    published: "2012",
    edition: "第 1 版",
    pages: 296,
    isbn: "978-0-415-69015-7",
    price: "",
    binding: "平装 / 电子书",
    language: "英文",
    format: "PDF",
    fileNote: "281 页 PDF",
    accent: "#2160a6",
    accentSoft: "#e2ecf8",
    cover: "./assets/covers/visible-learning.webp",
    featured: false,
    tags: ["学习科学", "教学法", "教育研究", "教育评价", "教师发展"],
    blurb: "把 900 多项元分析，翻译成课堂上看得见的行动。",
    summary: [
      "John Hattie 基于 900 多项元分析，把“什么真正影响学习”转化为可见的教学行动。书中用效应量比较不同因素，指出反馈、师生关系、清晰目标和元认知策略往往比班级规模、设备等更关键。",
      "结构上，它跟随一堂课的流程：备课、开课、学习推进、反馈、收尾，再落到教师与校长的“思维框架”。适合想把经验判断与证据结合起来的教师、校长和教研者，但也要带着方法意识阅读：效应量不是万能答案。"
    ],
    audience: "中小学教师、校长、教研员、教师教育研究者，以及希望理解“证据本位教学”的读者。",
    readingPrompt: "如果让学生自己说出“我离目标还差什么”，课堂会有什么不同？",
    takeaways: [
      "让学习“可见”：教师清楚学生已经知道什么，学生清楚自己要到哪里。",
      "反馈是影响最大的因素之一，但必须具体、及时、可行动。",
      "师生关系与信任是学习的底层条件，不是额外的“软技能”。",
      "直接教学与建构式学习并非二选一，要看学习目标与所处阶段。",
      "教师的心智框架决定他们如何使用证据、看待失败与调整教学。",
      "效应量需结合情境解读，避免把复杂教学简化成排行榜。"
    ],
    toc: [
      "第 1 章 可见的学习",
      "第 2 章 观点的来源",
      "第 3 章 教师：教育过程的主要参与者",
      "第 4 章 备课",
      "第 5 章 开课",
      "第 6 章 课堂推进：学习",
      "第 7 章 课堂推进：反馈的位置",
      "第 8 章 收尾",
      "第 9 章 教师、校长与系统的思维框架"
    ],
    buyLinks: [
      {
        label: "Routledge",
        note: "出版社页面 · 纸质书与电子书",
        url: "https://www.routledge.com/Visible-Learning-for-Teachers-Maximizing-Impact-on-Learning/Hattie/p/book/9780415690157"
      },
      {
        label: "Google Books",
        note: "预览与馆藏信息",
        url: "https://books.google.com/books?vid=ISBN9780415690157"
      },
      {
        label: "中文版 · 豆瓣",
        note: "教育科学出版社，金莺莲等译",
        url: "https://book.douban.com/isbn/9787504189226/"
      },
      {
        label: "Amazon",
        note: "按 ISBN 搜索纸质书与电子版",
        url: "https://www.amazon.com/s?k=9780415690157"
      }
    ]
  },
  {
    id: "teach-like-a-champion",
    title: "像冠军一样教学 3.0",
    subtitle: "让学生走向大学与未来的 63 个课堂技术",
    originalTitle: "Teach Like a Champion 3.0: 63 Techniques That Put Students on the Path to College",
    author: "Doug Lemov",
    authorNote: "道格·莱莫夫，Uncommon Schools 教学研究者",
    translator: "",
    publisher: "Jossey-Bass",
    published: "2021",
    edition: "第 3 版",
    pages: 514,
    isbn: "978-1-119-71261-9",
    price: "",
    binding: "平装 / 电子书",
    language: "英文",
    format: "PDF",
    fileNote: "610 页 PDF",
    accent: "#1d6b5a",
    accentSoft: "#e0f0eb",
    cover: "./assets/covers/teach-like-a-champion.webp",
    featured: false,
    tags: ["课堂教学", "教学法", "教师发展", "课堂管理", "教育实践"],
    blurb: "把优秀教师的课堂，拆成 63 个可以练习的动作。",
    summary: [
      "这本教学技术手册收录 63 个具体、可观察、可练习的课堂动作，从备课、提问、检查理解，到课堂节奏、行为期待和师生信任。3.0 版加入认知科学与公平议题，把“高期望”拆成学生能感知的细节：如何等待、如何追问、如何让每个学生都开口、如何用错误推动学习。",
      "它不是理念宣言，而像一本教学动作词典：每个技术都说明适用场景、常见误区和练习方法，适合教师、师训者和课堂研究者反复查阅。"
    ],
    audience: "中小学教师、教师培训者、学校管理者、课堂研究者，以及正在寻找可操作教学方法的师范生。",
    readingPrompt: "挑一个你明天就会用到的课堂动作，练习它，而不是读完就忘。",
    takeaways: [
      "教学由可练习的微动作组成，具体的技术比抽象口号更有力量。",
      "检查理解不能依赖“大家懂了吗”，要让学生实际展示。",
      "高期望需要脚手架和支持，而不是降低标准或放弃学生。",
      "提问要覆盖全班，等待时间与追问能显著提高参与质量。",
      "课堂常规把注意力从管理转移到学习，让复杂课堂变得可预测。",
      "温暖与严格可以同时存在，关系是学习能够发生的基础。"
    ],
    toc: [
      "第 1 章 五个主题：心智模型与有目的的执行",
      "第 2 章 备课",
      "第 3 章 检查理解",
      "第 4 章 学术精神",
      "第 5 章 课程结构",
      "第 6 章 节奏",
      "第 7 章 通过提问提高参与比例",
      "第 8 章 通过写作提高参与比例",
      "第 9 章 通过讨论提高参与比例",
      "第 10 章 程序与常规",
      "第 11 章 高行为期待",
      "第 12 章 建立学生动机与信任"
    ],
    buyLinks: [
      {
        label: "Wiley",
        note: "出版社页面 · 纸质书与电子版",
        url: "https://www.wiley.com/en-us/Teach+Like+a+Champion+3+0%3A+63+Techniques+That+Put+Students+on+the+Path+to+College-p-9781119712619"
      },
      {
        label: "Google Books",
        note: "预览与馆藏信息",
        url: "https://books.google.com/books?vid=ISBN9781119712619"
      },
      {
        label: "中文版 · 豆瓣",
        note: "中国青年出版社，王友鸿译",
        url: "https://book.douban.com/isbn/9787515373287/"
      },
      {
        label: "Amazon",
        note: "按 ISBN 搜索纸质书与电子版",
        url: "https://www.amazon.com/s?k=9781119712619"
      }
    ]
  }
];
