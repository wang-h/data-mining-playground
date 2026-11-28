# H!NT Data Mining Playground

面向《数据挖掘与知识处理》的交互式教材。V0.3 将前30页改造为 IDE 式授课工作台：课程目录、Slide 画布、底部问题/结论/教师备注 Dock、投影模式。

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
