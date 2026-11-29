# 内容页改为阶段导航布局，并落实 Deliverable #2 评语

> 状态：定稿 · 日期：2026-11-29 · 项目：`W13 Client Project Desktop/si539-client-project-desktop-view`

## 摘要（给人读）

*TL;DR：人只读这一部分就够了，分隔线以下是给 AI 执行者的细节。*

**目标**：学生读 Preparing、Starting、During 任一页时，随时看得到自己处在 engaged learning 的哪个阶段、这一页读到了哪一节。这对应客户要求的"引导式学习资源，按生命周期组织"。同时在手机版和桌面版都落实 Deliverable #2 的三条评语。

**改什么**
- 评语的三处修改在所有宽度生效：导航项等宽；正文用 Grid 排内容；无序的建议不再套用编号步骤样式
- 字体换成 UM 品牌推荐字体：标题 Montserrat，正文 Atkinson Hyperlegible，全站生效
- 宽屏下三个内容页变成两栏：左侧固定的阶段栏，右侧正文
- 阶段栏列出 5 个生命周期阶段，当前页高亮并展开本页小节目录，滚动时当前小节跟着高亮；Ending 和 After 显示为不可点的文字，注明 "(coming soon)"
- 正文的有序步骤连成一条带编号的时间线

**怎么算做完**
- 手机上 5 个导航项等宽，内容区出现多列或图文 Grid，Preparing 页的建议不再带编号
- 1024px 以上三页都是两栏，左栏滚动时不动；往下滚时左栏当前小节跟着变，只用键盘也能逐项点到
- 验证器 0 错误，任何宽度下没有横向滚动

**已替你决定**：断点沿用 header 的 1024px，平板宽度（768px 起）只加正文多列，不出阶段栏；正文字体选 Atkinson Hyperlegible，它是品牌页专门推荐给低视力读者的字体，writeup 的无障碍题也好写；滚动高亮约 30 行 JS。

---

## 执行细节（给 agent）

### 位置
- `prep.html`、`starting.html`、`during.html`：`main` 内加阶段栏 `<nav aria-label="Engaged learning stages">`，正文各 `section` 加 `id`
- 全部 6 个 HTML 的 `<head>`：加 Google Fonts 链接（Montserrat 600/700，Atkinson Hyperlegible 400/700）
- `css/style.css`：导航和字体改现有规则（`nav li` 约第 96 行、`body` 第 6 行、`h1, h2, h3`）；其余只追加
- 新建 `js/stage-rail.js`

### 操作
1. 手机版默认样式：导航 `ul` 改为两列等宽 Grid；5 项时最后一项也只占一格。64rem 起改为一行五列等宽。
2. 手机版默认样式：`prep.html` "Phase 1" 里不是先后步骤的条目去掉 `.step-number`，改为无编号的列表或卡片。执行者按内容判断，在汇报里列出改了哪几条。
3. 手机版默认样式：`.resource-list` 和含图片的介绍 `section` 用 Grid 排内容；48rem 起变为两列（图文并排、资源卡片多列）。
4. 64rem 起：`main` 用 Grid 分两栏（左约 16rem，右自适应）；阶段栏 `position: sticky; top: 1rem`。
5. 阶段栏：5 行带 `01–05` 编号；有页面的 3 项是链接，当前页加 `aria-current="page"` 并展开本页 h2 小节链接；Ending、After 是纯文字加 "(coming soon)"，颜色对比度不低于 4.5:1。
6. 滚动到某小节时，左栏对应链接加高亮类；`prefers-reduced-motion` 下不用平滑滚动。
7. 有序步骤的 `.step` 左侧加竖线连接编号，形成时间线。

### 限制
- 不改页面文字，第 2 条的结构调整和 "(coming soon)" 除外。
- 只用 `min-width` 媒体查询；颜色只用素材库里的 UMSI 色：#00274C、#FFCB05、#9A3324。
- 外部代码和字体在注释里写来源。

### 验收
- [ ] 320px：5 个导航项等宽；Preparing 页 Phase 1 的无序建议没有编号
- [ ] 768px：图文并排、资源卡片多列；没有阶段栏
- [ ] 1280px：三页都是两栏，滚到页底时左栏仍然可见；Ending、After 不可点
- [ ] 滚动时左栏高亮跟随当前小节；Tab 键能走完阶段栏所有链接，focus 框可见
- [ ] 标题是 Montserrat、正文是 Atkinson Hyperlegible（开发者工具 Computed 里确认）
- [ ] 6 个页面 W3C HTML、CSS 0 错误；console 无报错

### 执行者须知
- 开始前先读：三个内容页、`css/style.css`、`../deliverable-2-mobile-feedback.md`
- 完成后汇报：改了哪些文件；验收逐条结果；第 2 条改了哪几项；偏离 spec 的地方

### 参考
- GOV.UK step by step：https://www.gov.uk/learn-to-drive-a-car
- UM 品牌字体推荐：https://brand.umich.edu/design-resources/typography/
- UMSI 色板：SI 539 Asset Portal（https://digitalassets.umich.edu/portals/djppo6wi/SI539AssetPortal）
