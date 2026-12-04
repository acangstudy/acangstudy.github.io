// 课件目录数据：以后新增网页或讲义时，只需在数组最前面追加一项并运行 ./publish.sh 即可自动上线
window.STUDY_HUB_CONFIG = {
  siteTitle: "我的随身学习空间",
  siteSubtitle: "互动刷题 · 竖屏讲义 · 随时点开即学",
  updatedAt: "2026-12-04"
};

window.STUDY_COURSES = [
  {
    id: "day-1205",
    code: "06",
    category: "每日3小时闯关",
    badge: "12/05 周六专属",
    accent: "emerald",
    title: "12/05 周六图书馆 3 小时闯关包（L14 止晕 + 18 错题回炉）",
    desc: "只认「ます形→て形」一条路拆成3台阶 · 昨日7道助词+4道片假名精准回炉 · L19全22词冲刺收官（已过独立盲审三复核）。",
    date: "2026-12-04",
    tags: ["12/05周六", "L14止晕", "18错题回炉", "L19单词收官"],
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
    code: "05",
    category: "每日3小时闯关",
    badge: "12/04 明日专属",
    accent: "emerald",
    title: "12/04 图书馆 3 小时闯关包（15:20–18:20）",
    desc: "第1关L14て形破冰+圆圆L15 · 第2关语校作业 · 第3关助词十大金刚+片假名(20题) · 第4关L19全22词三轮通关。",
    date: "2026-12-03",
    tags: ["12/04专属", "3小时闯关", "L14-15", "助词补漏", "L19单词"],
    appUrl: "./courses/day-1204/",
    appLabel: "进入今日 3 小时闯关",
    pdfs: [
      {
        label: "12/04 手机竖屏精排讲义 PDF",
        url: "./courses/day-1204/handout.pdf"
      }
    ]
  },
  {
    id: "kanji-u11-15",
    code: "04",
    category: "大家的日语",
    badge: "真题同款刷题",
    accent: "indigo",
    title: "Qクラス 漢字テスト U11～15｜40点真题同款冲刺刷题页",
    desc: "按语言学校小测真题题型还原的汉字读音与书写冲刺练习，随时在手机上反复刷满分。",
    date: "2026-12-02",
    tags: ["汉字测试", "U11-U15", "40分真题", "Qクラス"],
    appUrl: "./courses/kanji-u11-15/",
    appLabel: "进入汉字真题刷题",
    pdfs: []
  },
  {
    id: "minna-l14-19",
    code: "03",
    category: "大家的日语",
    badge: "课堂急救课",
    accent: "emerald",
    title: "《大家的日语》L14–L19 单文件互动课程",
    desc: "聚焦动词て形、ない形、た形变形规律与考场高频句型，课堂随手查、课后直接刷。",
    date: "2026-12-02",
    tags: ["大家的日语", "L14-L19", "变形急救", "互动闯关"],
    appUrl: "./courses/minna-l14-19/",
    appLabel: "进入互动课程",
    pdfs: [
      {
        label: "手机竖屏课堂速查版 PDF",
        url: "./courses/minna-l14-19/handout.pdf"
      }
    ]
  },
  {
    id: "biaori-l14-6step",
    code: "02",
    category: "标准日本语",
    badge: "圆圆日语配套",
    accent: "amber",
    title: "《标日》第 14 课 · 原形出发法 6 步通关",
    desc: "告别死记硬背ます形倒推，用「原形出发 6 步法」一眼判别一类/二类/三类动词与て形音变。",
    date: "2026-12-02",
    tags: ["标准日本语", "第14课", "原形出发法", "て形刷题"],
    appUrl: "./courses/biaori-l14-6step/",
    appLabel: "进入 6 步互动刷题",
    pdfs: [
      {
        label: "原形出发法 6 步通关手册 PDF",
        url: "./courses/biaori-l14-6step/handout.pdf"
      }
    ]
  },
  {
    id: "q-class-dec",
    code: "01",
    category: "大家的日语",
    badge: "Q班月度总计划",
    accent: "indigo",
    title: "12 月 Q 班全能通关计划 & 互动刷题系统",
    desc: "涵盖 20 天逐日打卡、L17–L19 五阶段冲刺精讲与微闯关、L1–L16 底层补漏、汉字自测与 12/18 作文万能模板。",
    date: "2026-12-02",
    tags: ["Qクラス", "12月大考", "L17-19精讲", "汉字L11-20", "作文模板"],
    appUrl: "./courses/q-class-dec/",
    appLabel: "打开全能刷题系统",
    pdfs: [
      {
        label: "00 · 12月Q班 20 天逐日总计划",
        url: "./courses/q-class-dec/00-20day-plan.pdf"
      },
      {
        label: "01 · L1-16 底层补漏 & L17-19 深度精讲版",
        url: "./courses/q-class-dec/01-l1-16-base-l17-19-exam.pdf"
      },
      {
        label: "02 · 汉字 L11-15 与 L16-20 速背自测册",
        url: "./courses/q-class-dec/02-kanji-l11-20.pdf"
      },
      {
        label: "03 · L19-22 单词本 & L20-22 大考手册",
        url: "./courses/q-class-dec/03-l19-22-vocab-exam.pdf"
      },
      {
        label: "04 · 12月18日作文テスト万能模板与范文",
        url: "./courses/q-class-dec/04-essay-templates.pdf"
      }
    ]
  }
];
