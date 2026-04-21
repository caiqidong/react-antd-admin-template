# react-antd-admin-template

基于 React 19 + Vite 8 + Ant Design 6 + Zustand 的中后台前端模板，采用 pnpm workspace 组织通用包，具备可扩展的请求层、鉴权模块、国际化与主题配置能力。

## 快速开始

```bash
pnpm install
pnpm dev
```

## 常用命令

```bash
pnpm dev
pnpm build
pnpm lint
pnpm preview
```

## 目录说明

- `src`: 业务应用代码（页面、状态、请求、主题、国际化）
- `packages`: 工作区共享能力（axios、color、materials、utils、scripts）
- `public`: 静态资源

## 当前状态

- 已具备：鉴权存储工具、请求封装、i18n 初始化、全局配置、主题基础设施。
- 待完善：路由注册、核心布局、登录页/首页等基础页面、系统管理类业务页面。

## 设计文档

- [基础功能与页面设计](docs/base-feature-and-pages.md)

## 技术栈

- React 19
- TypeScript 6
- Vite 8
- Ant Design 6
- Zustand 5
- i18next

