---
name: study-hub-publisher
description: Publishes pure Japanese study HTML web apps and mobile PDF handouts to the acangstudy.github.io GitHub Pages Study Hub with automatic privacy checks. Use whenever creating, updating, or publishing Japanese learning webpages or handouts in local or Cloud Project environments.
---

# Study Hub 自动上架技能 (`study-hub-publisher`)

当你在本仓库（`acangstudy/acangstudy.github.io`）制作完成新的**纯日语学习**互动网页（`.html`）或配套竖屏讲义（`.pdf`）时，按以下步骤将其发布到在线学习大厅 `https://acangstudy.github.io/`：

## 发布前隐私自检（必做）
1. 确认文件属于**纯日语学习**内容（语法、词汇、汉字、听力、作文练习等），**不是**其他学科作业、医疗/资格考试材料或个人事务文档。
2. 确认网页和 PDF 正文、注释、文件名中不含任何真实姓名、私人邮箱、电话、住址、证件号、学校证明或账单信息。

## 上架步骤
1. **归档课件文件**：
   - 在仓库根目录下创建英文短路径目录 `courses/<kebab-case-slug>/`（例如 `courses/minna-l20-vocab/`）。
   - 主互动网页必须命名为 `index.html`（确保访问 `https://acangstudy.github.io/courses/<slug>/` 直接打开）。
   - 若有配套竖屏 PDF 讲义，使用简洁英文文件名放入同一目录（例如 `handout.pdf`）。
2. **更新学习大厅索引**：
   - 编辑根目录的 `courses-data.js`：
     - 将 `window.STUDY_HUB_CONFIG.updatedAt` 更新为当天日期（`YYYY-MM-DD`）。
     - 在 `window.STUDY_COURSES` 数组**最前面**追加一条新课程对象（包含 `id`、`code`、`category`、`badge`、`accent`、`title`、`desc`、`date`、`tags`、`appUrl`、`appLabel`、`pdfs`）。
3. **执行发布脚本**：
   - 在仓库根目录运行：
     ```bash
     ./publish.sh "新增课件：<课件标题>"
     ```
   - 脚本会自动完成：匿名 Git 提交者配置、后缀白名单与通用隐私扫描、`git commit` 与 `git push origin main`。
4. **回报在线链接**：
   - 推送成功后，直接把以下链接发给用户：
     - 学习大厅主页：`https://acangstudy.github.io/`
     - 本次新课件直达链接：`https://acangstudy.github.io/courses/<slug>/`
