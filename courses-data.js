// 课件目录数据：以后新增网页或讲义时，只需在数组最前面追加一项并运行 ./publish.sh 即可自动上线
window.STUDY_HUB_CONFIG = {
  siteTitle: "我的随身学习空间",
  siteSubtitle: "互动刷题 · 竖屏讲义 · 随时点开即学",
  updatedAt: "2026-12-10"
};

window.STUDY_COURSES = [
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
