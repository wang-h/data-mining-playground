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
