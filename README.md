# Data Mining and Knowledge Processing · H!NT Classroom Playground

面向《数据挖掘与知识处理》的交互式教材。V0.5 将前30页改造为 IDE 式授课工作台：课程目录、Slide 画布、底部问题/结论/教师备注 Dock、投影模式。

## 开发（Vite + React + TypeScript + Tailwind + shadcn/ui Button）

```sh
npm install
npm run dev
npm run build
npm run preview
```

Vite 项目入口在 web/index.html，源代码在 web/src，编译产物在 dist/。实验保留原有 JavaScript 算法，通过 React 生命周期挂载，后续可逐个迁移为 React 组件。原根目录 index.html 为兼容当前 GitHub Pages 分支部署的静态版（同样的 IDE 布局，图标样式隔离、16:9 优先的 Slide 画布和双栏实验区）。不依赖大模型 API。

GitHub Pages 的正式 React 构建可通过 Actions 发布 dist/；若仍使用 main 根目录发布，默认看到静态兼容版。

键盘：← → 翻页；F 投影；R 揭示答案。实验数据为教学模拟，索引图为原理示意。

### 授课工具栏

首页、上一页、跳页、下一页、末页；重置当前实验；缩放 75–150% 与适应画布；目录、底部面板、投影、黑屏和快捷键帮助。工具栏在投影状态下仍可用。

### 样式与回归测试

统一 1280×720 逻辑画布，自适应工作区尺寸；移动端采用自然滚动布局。按实验类型分栏。运行 `npm run build`、`npx playwright install chromium`、`npm run test:ui` 可测试静态与 React 两版的 30 页、三种视口（共 180 项），截图保存在 `test-results/`。

### V0.6 工作区和控件

拖动左侧和底部的分隔线调整尺寸，双击恢复默认，尺寸保存在本地。分隔线支持方向键、Home/End。下拉菜单使用统一可访问控件，挂载到全屏工作区内而非被裁切的 Slide，支持键盘选择。滑块、复选框及按钮状态统一。

### V0.7 公式和代码

关键公式采用原生 MathML；第 7、27 页展示带行号及语法高亮的代码，15 个页面提供 Python 示例。底部 Code / 代码面板支持实时高亮、Tab 缩进、复制、恢复原始代码和按页保存草稿，独立记忆编辑器高度。可选 Python 运行按钮在浏览器 Worker 中按需加载 Pyodide（首次需联网），PyTorch 示例只支持编辑、复制后本地运行。编辑与公式排版本身无需联网。

### V0.8 课程正文与交互实验

逐页对照原始 Lecture3.3-其他分类器.pptx 的第1–30页恢复正文、术语、公式、表格、算法步骤与课件代码。默认显示课程正文，V 或工具栏切换到交互实验。第27、29页的原PPT代码有独立版本选择，并可在下方 Code 面板编辑；现有实验及简化示例保留。原PPT嵌入的图形为网页重绘，未嵌入原始截图（尤其 Amazon 商品页面与原图的精确数据）；不将重绘示意图冒充原图。
### V0.9 单页融合

取消课程正文/交互实验视图切换。每页按知识点组合原课件正文、数学公式、表格、原始代码和对应的交互组件；静态图用可操作的图替代时标明教学模拟数据。第14页保留四种 K 值作为实时边界预设；第27、29页原代码可以在同页 Code 面板打开。原始商品截图尚未嵌入。

### V0.10 视觉叙事与过程动画

开发前阅读 [.agents/skills/interactive-lecture/SKILL.md](.agents/skills/interactive-lecture/SKILL.md)。本版第5页商品图卡与共购排序、第6页猜鸭嘴兽（原创SVG、猜测、逐步揭示、特征选择与距离）、第8–10/13页KNN四步演示、第11页动画路径、第29页逐样本自动训练/暂停，以及神经元信号和真值表联动已接入统一Slide。未改变其余原有公式、表格与代码编辑器；原商业截图仍未嵌入。专项浏览器测试检查分步揭示、预测不提前泄露、操作结果和重置。

## 152 页扩展开发分支：章节 MPA 架构

采用 Vite 多入口 + React 共享工作台。每章真实入口在 web/chapters/<slug>/index.html，build 后生成 dist/chapters/<slug>/index.html。页面之间通过 History API 导航并动态 import 章节模块，不刷新外壳，保持投影和面板状态；URL 保留 #p<全局页码>，旧根目录链接兼容。目录和少量逐页元数据共享，后续各章的正文、实验、图片等按章拆包。前30页 legacy 模块保留原交互。31–152页原文字提取和教学脚本已准备，尚未完成图、公式与交互；当前分支是开发预览，不部署为正式教材。根目录旧 index.html 为30页归档兼容版，新章节正式使用 Vite 产物，不再维护巨型内联 HTML 双份源码。
