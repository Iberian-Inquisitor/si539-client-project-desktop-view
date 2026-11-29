# Home 和 Feedback 页改为瑞士风格大字加色块布局

> 状态：定稿 · 日期：2026-11-29 · 项目：`W13 Client Project Desktop/si539-client-project-desktop-view`

## 摘要（给人读）

*TL;DR：人只读这一部分就够了，分隔线以下是给 AI 执行者的细节。*

**目标**：让 Home 和 Feedback 在平板和桌面上也有明显变化，并且比内容页更活泼。参考瑞士国际主义风格（Swissted 海报、Pentagram 官网）：超大标题、非对称网格、纯色块。

**改什么**
- Home 标题在桌面上放大到横跨整页的海报字号，下方一条粗分隔线
- 三个阶段在 768px 起变成纯色块：01 Maize 黄、02 Blue、03 白底粗边框，编号放大成视觉主角；1024px 起排成 12 列非对称网格
- Home 其余区块在宽屏下图文、视频与文字并排；"About"和"Stay Connected"并排
- Feedback 在 1024px 起左右分栏：左侧大字标题和说明固定不动，右侧表单

**怎么算做完**
- 1280px 下 Home 一屏内能看到大标题和三个色块，色块大小不一
- 手机版保持现状；任何宽度没有横向滚动；验证器 0 错误

**已替你决定**：不加 JS；不改页面文字，所以 Feedback 左侧沿用现有标题 "Help Us Improve These Resources"，不改成 "Tell us."；色块上的文字和按钮颜色都按对比度 4.5:1 以上搭配。

---

## 执行细节（给 agent）

### 位置
- `index.html`：`main` 加 `class="swiss-home"`；"Build Skills"、"Why Use This Resource" 两个 `section` 分别加 `class="media-split"`
- `feedback.html`：`section.feedback` 内把标题和说明包进 `<div class="feedback-intro">`，其余放进 `<div class="feedback-body">`
- `css/style.css`：只追加

### 操作
1. 64rem 起 `.swiss-home .hero h1`：约 7rem，行高 0.95，字距 -0.03em；hero 底部 8px 实线。
2. 48rem 起 `.swiss-home .stage-links .step`：01 背景 #FFCB05 文字 #00274C；02 背景 #00274C 文字白、编号和按钮用 Maize；03 白底 4px 蓝边框；编号约 4rem。
3. 64rem 起 `.stage-links` 为 12 列：标题和说明占左 5 列，01 占右 7 列并跨两行，02 占 6 列，03 占 6 列。
4. 48rem 起 `.media-split` 两列：文字一侧，图片或视频一侧；iframe 宽度 100%。
5. 64rem 起 `.swiss-home` 的 About 区块和 `aside` 并排（`main` 局部 Grid 或两者共用一个包裹），执行者选不改文字的方案。
6. 64rem 起 `.feedback` 两列 5:7；`.feedback-intro` sticky，标题放大到约 3rem。

### 限制
- 只用 `min-width`；颜色只用 #00274C、#FFCB05、#9A3324、白；不改文字；外部代码注释写来源。

### 验收
- [ ] 1280px：Home 色块大小不一、编号醒目；Feedback 左右分栏，滚动表单时左侧不动
- [ ] 768px：三个色块可见，图文并排；320px：和现在一样
- [ ] 色块上所有文字、链接、focus 框都看得清
- [ ] 6 个页面 W3C 0 错误，无横向滚动

### 参考
- Swissted：https://www.swissted.com · Pentagram：https://www.pentagram.com
