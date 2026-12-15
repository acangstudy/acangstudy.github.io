// 课件目录数据：以后新增网页或讲义时，只需在数组最前面追加一项并运行 ./publish.sh 即可自动上线
window.STUDY_HUB_CONFIG = {
  siteTitle: "我的随身学习空间",
  siteSubtitle: "互动刷题 · 竖屏讲义 · 随时点开即学",
  updatedAt: "2026-12-15"
};

window.STUDY_COURSES = [
  {
    id: "minna-l20-22-exam-hack",
    code: "14",
    category: "⚡ 考前20分钟急救",
    badge: "纯应试秒判 · 20题速刷",
    accent: "rose",
    title: "《大家的日语》L20–22 考前20分钟应试急救包（秒判口诀 + 12避坑卡 + 20题真题同款）",
    desc: "专为考前零基础急救打造：交互式「だ/な/の/砍だ」秒判机、12张考场高频陷阱闪卡、20道真题同款四选一（含自动错题急救卡与日语朗读），适配手机夜间模式。",
    date: "2026-12-15",
    tags: ["L20-22考前急救", "应试秒判", "12避坑卡", "20题速刷", "错题汇总"],
    appUrl: "./courses/minna-l20-22-exam-hack/",
    appLabel: "立即开启 20分钟急救",
    pdfs: []
  },
  {
    id: "day-1214",
    code: "13",
    category: "🔥 12/14 周一 · 补考前夜",
    badge: "已盲审 · 先回忆再看答案",
    accent: "amber",
    title: "12/14 周一 · 补考前夜：先回忆再看答案（漢字补考 + L21・22 单词 + 13 题默写）",
    desc: "针对「读得懂、想不起来」专门设计：单词卡先开口再看答案，默写题自己敲假名；漢字关直连 kanji-u11-15 模擬A。保底 40 分钟，硬封顶 75 分钟。",
    date: "2026-12-13",
    tags: ["12/15双考", "主动回忆", "L21・22单词", "13题默写", "已盲审"],
    appUrl: "./courses/day-1214/",
    appLabel: "进入 12/14 先回忆再看答案",
    pdfs: []
  },
  {
    id: "kanji-u11-15",
    code: "12",
    category: "🔥 12/15 补考急救",
    badge: "12/15 汉字补考 · 盲审重修",
    accent: "amber",
    title: "12/15 补考急救 · 漢字テスト U11～15（65词＋3套40分真题同款卷）",
    desc: "专为 12/15（周二）汉字补考盲审重修：修复原归档「歩/売」字形解说错误、消除模擬C重复题与同音词歧义，升级高清日语朗读、65词闪卡、假名速刷与无裁切竖屏讲义 PDF。",
    date: "2026-12-13",
    tags: ["12/15补考", "漢字U11-15", "3套40分模拟卷", "65词闪卡", "已盲审"],
    appUrl: "./courses/kanji-u11-15/",
    appLabel: "进入 漢字 U11-15 补考冲刺",
    pdfs: [{ label: "漢字 U11～15 补考急救讲义（模擬A+65词速查表）PDF", url: "./courses/kanji-u11-15/handout.pdf" }]
  },
  {
    id: "day-1213",
    code: "11",
    category: "每日滚动日期页",
    badge: "12/13 周日止拖延校准",
    accent: "indigo",
    title: "12/13 周日止拖延校准课 · L16 标星15词 ＋ L16–19 清坑 ＋ L20 收官",
    desc: "反拖延 3 分钟开机税＋硬封顶 75 分钟：L16 标星 15 词反义配对点读 + L16–19 6 组错题精准清零 + L20 普通形收官 + 记忆库 Top 6 老坑与下周考情预热（独立盲审通过）。",
    date: "2026-12-13",
    tags: ["3分钟开机税", "L16标星15词", "L16-19清坑", "L20收官", "18道验收题"],
    appUrl: "./courses/day-1213/",
    appLabel: "进入 12/13 周日校准课",
    pdfs: [{ label: "12/13 周日止拖延校准讲义（18题+答案）PDF", url: "./courses/day-1213/handout.pdf" }]
  },
  {
    id: "day-1211",
    code: "10",
    category: "每日滚动日期页",
    badge: "12/11 周五轻量通关",
    accent: "emerald",
    title: "12/11 周五轻量推进课 · L16 收官 ＋ L17 ない形 ＋ 6 题清坑",
    desc: "周五止焦虑保底线：保底只做 L16 收官(2–5关) ＋ 第3关 6 道清坑题（约 45m）就算大获全胜；精力够再冲 L17 ない形，L18–L20 顺延周末消化（独立盲审通过）。",
    date: "2026-12-11",
    tags: ["L16收官", "L17ない形", "昨日错题清坑", "18道验收题", "周五保底"],
    appUrl: "./courses/day-1211/",
    appLabel: "进入 12/11 轻量推进课",
    pdfs: [{ label: "12/11 周五轻量推进讲义（18题+答案）PDF", url: "./courses/day-1211/handout.pdf" }]
  },
  {
    id: "minna-l14",
    code: "L14",
    category: "大家的日语 L14-20 精讲",
    badge: "L14 · て形诞生",
    accent: "indigo",
    title: "L14 动词「て形」诞生记 · 请求、进行与主动帮忙",
    desc: "ます形 3 类划分 + 8 个特殊Ⅱ类词 + て形 5 大音变口诀与「行きます→行って」特例，配 8 词互动音变芯片、2 段生活微对话、16 核心词闪卡与 12 道验收题（独立盲审通过）。",
    date: "2026-12-10",
    tags: ["L14", "て形音变", "てください", "ています", "ましょうか"],
    appUrl: "./courses/minna-l14/",
    appLabel: "精读 L14 课件",
    pdfs: [{ label: "L14 动词て形精讲 · 手机竖屏讲义 PDF", url: "./courses/minna-l14/handout.pdf" }]
  },
  {
    id: "minna-l15",
    code: "L15",
    category: "大家的日语 L14-20 精讲",
    badge: "L15 · 允许禁止状态",
    accent: "emerald",
    title: "L15 「て形」王牌应用 · 允许、禁止与长期状态",
    desc: "吃透 てもいいですか、てはいけません 与 持续状态 っています，重点攻克「知っています→知りません」及附着点助词 に，配 16 词闪卡与 12 题（独立盲审通过）。",
    date: "2026-12-10",
    tags: ["L15", "てもいい", "てはいけません", "知りません", "助词に"],
    appUrl: "./courses/minna-l15/",
    appLabel: "精读 L15 课件",
    pdfs: [{ label: "L15 允许禁止与状态 · 手机竖屏讲义 PDF", url: "./courses/minna-l15/handout.pdf" }]
  },
  {
    id: "minna-l16",
    code: "L16",
    category: "大家的日语 L14-20 精讲",
    badge: "L16 · て形当胶水",
    accent: "amber",
    title: "L16 「て形」当胶水 · 串联动作、形容词与名词",
    desc: "动作串联 V1てV2てV3ます、てから、い形去い＋くて（特例よくて）、な形/名＋で、N1はN2が形容词，以及 乗ります(に) vs 降ります(を) 辨析（独立盲审通过）。",
    date: "2026-12-10",
    tags: ["L16", "动作串联", "てから", "くて/で", "乗ります/降ります"],
    appUrl: "./courses/minna-l16/",
    appLabel: "精读 L16 课件",
    pdfs: [{ label: "L16 て形当胶水 · 手机竖屏讲义 PDF", url: "./courses/minna-l16/handout.pdf" }]
  },
  {
    id: "minna-l17",
    code: "L17",
    category: "大家的日语 L14-20 精讲",
    badge: "L17 · ない形与义务",
    accent: "indigo",
    title: "L17 动词「ない形」· 请别做、必须做与不必做",
    desc: "ます形 3 秒变 ない形（い→わ 铁律 + あります→ない + 来ます→こない），吃透 ないでください、なければなりません、なくてもいいです 与 まで vs までに（独立盲审通过）。",
    date: "2026-12-10",
    tags: ["L17", "ない形", "ないでください", "なければなりません", "まで/までに"],
    appUrl: "./courses/minna-l17/",
    appLabel: "精读 L17 课件",
    pdfs: [{ label: "L17 ない形与义务 · 手机竖屏讲义 PDF", url: "./courses/minna-l17/handout.pdf" }]
  },
  {
    id: "minna-l18",
    code: "L18",
    category: "大家的日语 L14-20 精讲",
    badge: "L18 · 辞书形原形",
    accent: "emerald",
    title: "L18 动词「辞书形（原形）」· 会做、爱好与在做…之前",
    desc: "ます形还原辞书形，打通 日本語ができます vs 日本語を話すことができます、趣味は～ことです、以及「まえに 永远用辞书形」铁律（独立盲审通过）。",
    date: "2026-12-10",
    tags: ["L18", "辞书形", "ことができます", "趣味は～ことです", "まえに"],
    appUrl: "./courses/minna-l18/",
    appLabel: "精读 L18 课件",
    pdfs: [{ label: "L18 辞书形与能力爱好 · 手机竖屏讲义 PDF", url: "./courses/minna-l18/handout.pdf" }]
  },
  {
    id: "minna-l19",
    code: "L19",
    category: "大家的日语 L14-20 精讲",
    badge: "L19 · た形与经历",
    accent: "amber",
    title: "L19 动词「た形」· 曾经…、又…又…与变得…",
    desc: "て形镜像变 た形（て→た／で→だ），掌握 たことがあります（区别具体过去时间）、たり～たりします、以及 く／に＋なります（いい→よく／きれい→きれいに）（独立盲审通过）。",
    date: "2026-12-10",
    tags: ["L19", "た形", "たことがあります", "たり〜たりします", "なります"],
    appUrl: "./courses/minna-l19/",
    appLabel: "精读 L19 课件",
    pdfs: [{ label: "L19 た形与经历变化 · 手机竖屏讲义 PDF", url: "./courses/minna-l19/handout.pdf" }]
  },
  {
    id: "minna-l20",
    code: "L20",
    category: "大家的日语 L14-20 精讲",
    badge: "L20 · 普通形收官",
    accent: "indigo",
    title: "L20 「普通形」终极收官 · 四大门派四态 + 白板 13 句型",
    desc: "合体 L14–L19 全部变形！四大门派四态总表 + 4 个高频陷阱 + 白板 13 句型四口袋普通形 + 朋友口语规则与 12/18 作文文体统一红线（独立盲审通过）。",
    date: "2026-12-10",
    tags: ["L20", "普通形四态", "白板13句型", "朋友口语", "作文文体"],
    appUrl: "./courses/minna-l20/",
    appLabel: "精读 L20 课件",
    pdfs: [{ label: "L20 普通形全制霸 · 手机竖屏讲义 PDF", url: "./courses/minna-l20/handout.pdf" }]
  },
  {
    id: "day-1210",
    code: "08",
    category: "每日滚动日期页",
    badge: "12/10 图书馆自习",
    accent: "indigo",
    title: "12/10 图书馆自习课 · 白板 13 句型普通形深度通关 + L21 联动",
    desc: "上午不去学校、直奔图书馆自习：用「四口袋剪尾巴法」打通语校 L13–L19 白板全部 13 条句型普通形(16题) + な形/名词四态补洞(8题) + 接进 L21 と思います(8题) + 记忆库高频错题回炉(8题)（独立盲审通过）。",
    date: "2026-12-10",
    tags: ["白板13句型普通形", "四口袋剪尾巴", "な形名词补洞", "L21と思います", "40道验收题"],
    appUrl: "./courses/day-1210/",
    appLabel: "进入 12/10 图书馆自习课",
    pdfs: [
      {
        label: "12/10 白板13句型普通形+L21 · 手机竖屏讲义 PDF",
        url: "./courses/day-1210/handout.pdf"
      }
    ]
  },
  {
    id: "day-1209",
    code: "07",
    category: "每日滚动日期页",
    badge: "12/09 考单词+L21",
    accent: "emerald",
    title: "12/09 滚动日期页 · 考前救命词 + 形容词四态捡回 + て形用途 + L21入门",
    desc: "上午考 L19.20 单词 15 分钟听读救命；下午 4 关按 45%结转+40%新进度+15%错题组装：形容词/名词四态捡回(12题) + て形6大用途地图(6题) + L21 普通形＋と思います(8题) + 高频错题回炉(8题)（独立盲审通过）。",
    date: "2026-12-09",
    tags: ["考前救命词", "形容词四态", "て形用途地图", "L21と思います", "34道验收题"],
    appUrl: "./courses/day-1209/",
    appLabel: "进入 12/09 滚动日期页",
    pdfs: [
      {
        label: "12/09 形容词四态+て形+L21 · 手机竖屏讲义 PDF",
        url: "./courses/day-1209/handout.pdf"
      }
    ]
  },
  {
    id: "day-1206",
    code: "06",
    category: "每日3小时闯关",
    badge: "推倒重制 · 零视频自足版",
    accent: "indigo",
    title: "普通形四态 & 原形变形 · 零视频手把手自足通关课",
    desc: "不依赖任何外部视频！交互式「五十音5层电梯」打通原形↔ます形双视角 + 四大门派普通形四态微台阶(52题) + 12/09必考L19/20全43词点读默写 + 记忆库8道错题清零（独立盲审通过）。",
    date: "2026-12-07",
    tags: ["零视频深讲", "五十音5层电梯", "普通形四态", "60道微台阶题", "L19+L20全43词"],
    appUrl: "./courses/day-1206/",
    appLabel: "进入零视频自足通关课",
    pdfs: [
      {
        label: "普通形四态 & L19/20全43词 · 手机竖屏讲义 PDF",
        url: "./courses/day-1206/handout.pdf"
      }
    ]
  },
  {
    id: "q-class-master",
    code: "01",
    category: "12月语校考试总控台",
    badge: "考试速查 · 作文模板",
    accent: "indigo",
    title: "12月 Q班考试总控台 · L19–22 词表 & 12/18 作文模板（已盲审）",
    desc: "专门对齐语校 Q 班 12 月考试节点（12/15 L21.22单词 → 12/17 L20–22大考 → 12/18 300字手写作文 → 12/21 汉字L16–20）：内含 L19–22 高频词表、12/18 万能作文骨架模板与 25 题综合自测。",
    date: "2026-12-05",
    tags: ["12月考情总控", "12/18作文模板", "L19-22词表", "25题自测"],
    appUrl: "./courses/q-class-master/",
    appLabel: "进入 Q 班考试总控台",
    pdfs: [
      {
        label: "Q 班考试总控台 · 手机竖屏讲义 PDF",
        url: "./courses/q-class-master/handout.pdf"
      }
    ]
  },
  {
    id: "day-1205",
    code: "02",
    category: "每日3小时闯关",
    badge: "12/05 闯关包",
    accent: "emerald",
    title: "12/05 周六图书馆 3 小时闯关包（L14 止晕 + 18 错题回炉）",
    desc: "只认「ます形→て形」一条路拆成3台阶 · 昨日7道助词+4道片假名精准回炉 · L19全22词冲刺收官（已过独立盲审三复核）。",
    date: "2026-12-04",
    tags: ["已盲审", "L14止晕", "18错题回炉", "L19单词收官"],
    appUrl: "./courses/day-1205/",
    appLabel: "进入周六 3 小时闯关",
    pdfs: [
      {
        label: "12/05 手机竖屏精排讲义 PDF",
        url: "./courses/day-1205/handout.pdf"
      }
    ]
  },
  {
    id: "day-1204",
    code: "03",
    category: "历史归档参考",
    badge: "已并入 12/05",
    accent: "amber",
    title: "12/04 图书馆 3 小时闯关包（历史参考）",
    desc: "核心错题已并入 12/05 闯关包，保留供回看。",
    date: "2026-12-03",
    tags: ["历史参考", "L14-15", "助词补漏"],
    appUrl: "./courses/day-1204/",
    appLabel: "回看 12/04 闯关",
    pdfs: [
      {
        label: "12/04 手机竖屏精排讲义 PDF",
        url: "./courses/day-1204/handout.pdf"
      }
    ]
  }
];
