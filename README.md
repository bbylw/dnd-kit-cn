# dnd-kit 中文站

用拖拽的方式认识 [dnd-kit](https://github.com/clauderic/dnd-kit) 的中文交互式学习站。页面里的首屏卡片、任务看板与灵感拼贴都由 `@dnd-kit/react` 实时驱动，不是静态截图。

> 本站为社区维护的中文站点，与 dnd-kit 官方无隶属关系。dnd-kit 代码与文档版权归其作者所有。

## 技术栈

- **Vite+ 1.12.0**（Vite 8.4.5 / Rolldown / Oxlint / Oxfmt / Vitest）
- **pnpm 12.31.0**
- **React 19** + **TypeScript 7**
- **@dnd-kit/react 0.5.4**、**@dnd-kit/helpers 0.5.4**、**@dnd-kit/dom 0.5.4**
- **lucide-react** 图标、**Fontsource** 可变字体（Space Grotesk / Noto Sans SC）

## 在线访问

GitHub Pages：<https://w404.nyc.mn/dnd-kit-cn/>（`https://bbylw.github.io/dnd-kit-cn/` 会跳转到这里）

推送到 `main` 后，[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) 会自动安装依赖、构建并发布到 GitHub Pages；也可以在 Actions 页面手动触发。

## 本地运行

```bash
pnpm install
pnpm dev        # 启动开发服务器
pnpm build      # 类型检查 + 生产构建
pnpm preview    # 预览构建产物
pnpm lint       # Oxlint 检查
```

## 页面内容

| 区块 | 说明 |
| --- | --- |
| 首屏 | 可拖拽排序的冲刺任务卡片，支持鼠标、触摸与键盘 |
| 特性 | 框架无关、乐观排序、可访问性、扩展能力与适用场景 |
| 演练场 | 多列任务看板（跨列 / 空列 / Esc 取消 / 重置）与 3×2 灵感拼贴 |
| 核心概念 | DragDropManager、Draggable、Droppable、Sortable 的示意与代码 |
| 快速上手 | 安装、挂载 Provider、接入 useSortable 三步，含包管理器切换与复制代码 |
| 生态 | 分层架构示意与 React / Vue / Svelte / Solid / TypeScript 入口 |

## 目录结构

```text
src/
├── App.tsx               # 页面组装与滚动显现
├── components/           # Header、Hero、Features、Playground、Concepts 等
├── styles/               # 按区块拆分的样式与响应式规则
└── index.css             # 样式入口
```

## 键盘操作

在首屏卡片或演练场中：`Tab` 聚焦，`Space` 抓起，方向键移动，`Esc` 取消，再按 `Space` 放下。
