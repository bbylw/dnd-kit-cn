<p align="center">
  <a href="https://dndkit.com">
    <img alt="@dnd-kit – 用于构建拖放界面的现代工具包" src="https://raw.githubusercontent.com/clauderic/dnd-kit/main/.github/assets/dnd-kit-hero-banner.svg">
  </a>
</p>
<p align="center">
一个现代、轻量、高性能、可访问且可扩展的 Web 拖放工具包
</p>

> 本文译自 [dnd-kit 官方 README](https://github.com/clauderic/dnd-kit/blob/main/README.md)，版权归原作者所有。

## 特性

- **框架无关的内核：** 架构采用分层设计：框架无关的内核（`@dnd-kit/abstract`）、DOM 实现（`@dnd-kit/dom`），以及面向所选框架的轻量适配器。
- **支持广泛的用例：** 列表、网格、多容器、嵌套上下文、可变尺寸元素、虚拟列表、2D 游戏等。
- **内置多种输入方式：** 支持指针、鼠标、触摸和键盘传感器。
- **完全可定制且可扩展：** 可自定义动画、过渡、行为和样式等每个细节。可以构建自己的传感器、碰撞检测算法，自定义按键绑定等。
- **可访问性：** 内置键盘支持、合理的默认 ARIA 属性、可自定义的读屏软件说明和实时区域（live regions）。
- **性能：** 以性能为核心构建，支持丝滑流畅的动画。
- **可排序：** 需要构建可排序界面？试试 `@dnd-kit/dom/sortable`，它是构建在内核之上的轻量层。

<h2 align="left">快速上手</h2>

<p>
选择你偏好的框架开始使用：
</p>

<br>
<table width="100%" cellpadding="32">
<tr>
<td width="50%" valign="top">
<br>
<img src="https://cdn.simpleicons.org/javascript/F7DF1E" height="22" alt="JavaScript" />
<br>

<strong><a href="https://dndkit.com/quickstart">Vanilla</a></strong>

使用纯 JavaScript 构建拖放界面
<br>

</td>

<td width="50%" valign="top">
<br>
<img src="https://cdn.simpleicons.org/react/61DAFB" height="22" alt="React" />
<br>

<strong><a href="https://dndkit.com/react/quickstart">React</a></strong>

使用 React 组件和 Hooks 构建拖放界面
<br><br>

</td>
</tr>

<tr>
<td width="50%" valign="top">
<br>
<img src="https://cdn.simpleicons.org/vue.js/4FC08D" height="22" alt="Vue" />
<br>

<strong><a href="https://dndkit.com/vue/quickstart">Vue</a></strong>

使用 Vue 组合式函数和组件构建拖放界面
<br><br>

</td>

<td width="50%" valign="top">
<br>
<img src="https://cdn.simpleicons.org/svelte/FF3E00" height="22" alt="Svelte" />
<br>
<strong><a href="https://dndkit.com/svelte/quickstart">Svelte</a></strong>

使用 Svelte 原语和组件构建拖放界面
<br><br>

</td>
</tr>

<tr>
<td width="50%" valign="top">
<br>
<img src="https://cdn.simpleicons.org/solid/2C4F7C" height="22" alt="SolidJS" />
<br>

<strong><a href="https://dndkit.com/solid/quickstart">Solid</a></strong>

使用 SolidJS Hooks 和组件构建拖放界面
<br><br>

</td>

<td width="50%" valign="top">
</td>
</tr>
</table>

## 文档

访问 **[dndkit.com](https://dndkit.com)** 获取完整文档、API 参考、指南和交互式示例。

## 软件包

| 软件包 | 版本 | 说明 |
| --- | --- | --- |
| [`@dnd-kit/abstract`](https://github.com/clauderic/dnd-kit/tree/main/packages/abstract) | [![npm](https://img.shields.io/npm/v/@dnd-kit/abstract.svg)](https://npm.im/@dnd-kit/abstract) | 抽象内核 |
| [`@dnd-kit/collision`](https://github.com/clauderic/dnd-kit/tree/main/packages/collision) | [![npm](https://img.shields.io/npm/v/@dnd-kit/collision.svg)](https://npm.im/@dnd-kit/collision) | 碰撞检测 |
| [`@dnd-kit/dom`](https://github.com/clauderic/dnd-kit/tree/main/packages/dom) | [![npm](https://img.shields.io/npm/v/@dnd-kit/dom.svg)](https://npm.im/@dnd-kit/dom) | 框架无关的 DOM 层 |
| [`@dnd-kit/geometry`](https://github.com/clauderic/dnd-kit/tree/main/packages/geometry) | [![npm](https://img.shields.io/npm/v/@dnd-kit/geometry.svg)](https://npm.im/@dnd-kit/geometry) | 几何工具 |
| [`@dnd-kit/helpers`](https://github.com/clauderic/dnd-kit/tree/main/packages/helpers) | [![npm](https://img.shields.io/npm/v/@dnd-kit/helpers.svg)](https://npm.im/@dnd-kit/helpers) | 辅助函数 |
| [`@dnd-kit/react`](https://github.com/clauderic/dnd-kit/tree/main/packages/react) | [![npm](https://img.shields.io/npm/v/@dnd-kit/react.svg)](https://npm.im/@dnd-kit/react) | React 适配器 |
| [`@dnd-kit/solid`](https://github.com/clauderic/dnd-kit/tree/main/packages/solid) | [![npm](https://img.shields.io/npm/v/@dnd-kit/solid.svg)](https://npm.im/@dnd-kit/solid) | SolidJS 适配器 |
| [`@dnd-kit/state`](https://github.com/clauderic/dnd-kit/tree/main/packages/state) | [![npm](https://img.shields.io/npm/v/@dnd-kit/state.svg)](https://npm.im/@dnd-kit/state) | 响应式状态管理 |
| [`@dnd-kit/svelte`](https://github.com/clauderic/dnd-kit/tree/main/packages/svelte) | [![npm](https://img.shields.io/npm/v/@dnd-kit/svelte.svg)](https://npm.im/@dnd-kit/svelte) | Svelte 适配器 |
| [`@dnd-kit/vue`](https://github.com/clauderic/dnd-kit/tree/main/packages/vue) | [![npm](https://img.shields.io/npm/v/@dnd-kit/vue.svg)](https://npm.im/@dnd-kit/vue) | Vue 适配器 |

## 参与贡献

这是一个使用 [Turborepo](https://turbo.build/) 和 [bun](https://bun.sh/) 管理的 monorepo。

```bash
# 安装依赖
bun install

# 构建所有软件包
bun run build

# 运行开发模式
bun run dev
```

## 许可证

[MIT](https://github.com/clauderic/dnd-kit/blob/main/LICENSE)
