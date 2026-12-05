// 课件目录数据：以后新增网页或讲义时，只需在数组最前面追加一项并运行 ./publish.sh 即可自动上线
window.STUDY_HUB_CONFIG = {
  siteTitle: "我的随身学习空间",
  siteSubtitle: "互动刷题 · 竖屏讲义 · 随时点开即学",
  updatedAt: "2026-12-06"
};

window.STUDY_COURSES = [
  {
    id: "day-1206",
    code: "06",
    category: "每日3小时闯关",
    badge: "12/06 周日专属 · 已盲审",
    accent: "indigo",
    title: "12/06 周日图书馆 3 小时闯关包",
    desc: "昨日9错题回炉止晕(12题) + 《大家的日语》L20普通形四态(18题) + 12/09单词考L19(22词)与L20(21词)全43词三轮通关。",
    date: "2026-12-06",
    tags: ["12/06周日", "9错题回炉", "L20普通形", "L19+L20全43词"],
    appUrl: "./courses/day-1206/",
    appLabel: "进入周日 3 小时闯关",
    pdfs: [
      {
        label: "12/06 手机竖屏精排讲义 PDF",
        url: "./courses/day-1206/handout.pdf"
      }
    ]
  },
  {
    id: "q-class-master",
    code: "01",
    category: "核心总站（已盲审）",
    badge: "12月 Q班总站",
    accent: "indigo",
    title: "12月 Qクラス 核心通关总站（整合盲审重修版）",
    desc: "去重整合原01/02/03精华：L14双视角て形 + L17-19变形与触发词 + L19-22高频20词 + 12/18作文模板 + 25题综合自测（已通过独立教研盲审）。",
    date: "2026-12-05",
    tags: ["已盲审", "L14-19语法", "L19-22词表", "作文模板", "25题自测"],
    appUrl: "./courses/q-class-master/",
    appLabel: "进入 Q 班核心总站",
    pdfs: [
      {
        label: "Q 班核心总站 · 手机竖屏讲义 PDF",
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
