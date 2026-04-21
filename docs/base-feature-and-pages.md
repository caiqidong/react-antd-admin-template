# 基础功能与页面设计

## 1. 文档目标

本设计用于当前仓库的第一阶段建设，目标是完成一个可稳定迭代的后台管理前端骨架，覆盖以下内容：

- 可用的登录态与权限控制流程
- 清晰的路由与菜单结构
- 通用布局和基础页面
- 可复用的请求、状态和国际化机制

说明：本文基于当前工程现状制定，尽量复用已有能力而非推翻重建。

## 2. 当前工程现状

### 2.1 已有能力

- 鉴权基础：`src/store/authStore.ts`、`src/features/auth/shared.ts`
- 请求封装：`src/service/request/index.ts`
- API 示例：`src/service/api/auth.ts`
- 国际化初始化：`src/locales/index.ts`
- 全局配置与主题参数：`src/config.ts`、`src/theme/*`
- monorepo 共享包：`packages/axios`、`packages/materials`、`packages/utils` 等

### 2.2 待补齐能力

- 路由主入口（当前 `src/router` 目录为空）
- 页面落地（当前 `src/pages/home/index.tsx` 为空，`src/pages/login` 未实现）
- 应用布局层（当前 `src/components/layouts` 目录为空）
- 统一异常页（403、404、500）与空状态规范

## 3. 基础功能设计

### 3.1 鉴权与会话

目标：完成从登录到进入系统、刷新后恢复状态、退出后清理状态的完整闭环。

设计要点：

- 登录成功后：
  - 写入 token、refreshToken、userInfo 到本地存储
  - 调用 `setToken` 更新 `authStore`
- 应用启动时：
  - `authStore` 通过 `getToken()` 初始化登录态
  - 若 token 存在，拉取用户信息或使用缓存恢复
- 退出登录时：
  - 调用后端退出接口
  - 清理本地存储（已具备 `clearAuthStorage`）
  - `resetAuth()` 并跳转登录页
- 请求层在 `onRequest` 中统一注入 `Authorization`

建议新增能力：

- token 过期统一处理（401 -> 刷新 token 或强制登出）
- 登出中的请求阻断已存在，继续沿用

### 3.2 路由与权限

目标：实现“未登录不可访问业务页、无权限不可访问受限页”。

设计要点：

- 建立路由元信息：`title`、`auth`、`roles`、`hideInMenu`、`icon`
- 全局路由守卫逻辑：
  - 未登录访问业务页 -> 跳转登录
  - 已登录访问登录页 -> 重定向首页
  - 权限不满足 -> 403
- 动态菜单由路由配置和权限共同生成

建议目录：

- `src/router/routes.ts`：路由声明
- `src/router/guard.tsx`：鉴权与重定向
- `src/router/index.tsx`：路由入口

### 3.3 布局系统

目标：实现后台常见三段式布局，适配桌面端和移动端。

布局组成：

- `AppLayout`
  - 左侧导航（可折叠）
  - 顶部栏（面包屑、语言切换、主题切换、用户菜单）
  - 主内容区（路由内容）
- `BlankLayout`
  - 登录页、异常页等不需要侧边栏的场景

建议目录：

- `src/components/layouts/AppLayout.tsx`
- `src/components/layouts/BlankLayout.tsx`
- `src/components/layouts/components/*`

### 3.4 请求与错误处理

目标：将错误处理标准化，减少页面分散处理。

设计要点：

- 业务错误码在 `onBackendFail` 统一分发
- 网络错误/超时在 `onError` 统一提示
- 对外输出标准错误对象，页面仅关心展示层
- 与 Ant Design `message` / `notification` 统一交互风格

### 3.5 国际化与主题

目标：保证中英文切换和主题配置能覆盖基础页面。

设计要点：

- 路由名称、菜单、按钮文案全部走 i18n key
- 首页、登录页、异常页先完成中英双语
- 默认主题色和暗黑模式继续通过全局配置读取并持久化

## 4. 页面规划

### 4.1 第一批必做页面（MVP）

1. 登录页 `/login`
2. 首页工作台 `/home`
3. 个人中心 `/profile`
4. 403 `/403`
5. 404 `/*`

### 4.2 第二批管理页面（通用后台能力）

1. 用户管理 `/system/user`
2. 角色管理 `/system/role`
3. 菜单管理 `/system/menu`
4. 字典管理 `/system/dict`
5. 操作日志 `/system/log`

### 4.3 页面职责说明

#### 登录页

- 输入账号密码（可扩展验证码）
- 登录请求、loading、错误提示
- 登录成功后回跳来源页或首页

#### 首页工作台

- 欢迎区 + 当前用户信息
- 统计卡片（占位数据可先本地 mock）
- 快捷入口
- 系统公告或待办区

#### 个人中心

- 基础资料展示
- 修改密码/修改个人信息入口
- 退出登录

#### 系统管理页

- 通用列表页模式：筛选区 + 表格区 + 分页
- 新增/编辑采用抽屉或弹窗
- 批量操作与权限按钮联动

## 5. 推荐路由结构

```text
/
├─ /login
├─ /403
├─ /home
├─ /profile
└─ /system
   ├─ /system/user
   ├─ /system/role
   ├─ /system/menu
   ├─ /system/dict
   └─ /system/log
```

## 6. 代码落位建议

- 页面：`src/pages/*`
- 布局：`src/components/layouts/*`
- 路由：`src/router/*`
- API：`src/service/api/*`
- 全局状态：`src/store/*`
- 鉴权辅助：`src/features/auth/*`
- 国际化：`src/locales/langs/{zh-cn,en-us}/*`

## 7. 开发里程碑

### M1（1-2 天）

- 接入路由入口与全局守卫
- 完成登录页、首页、404
- 打通登录/退出闭环

### M2（1-2 天）

- 完成 AppLayout 和 BlankLayout
- 接入菜单、面包屑、标签页（可选）
- 完成个人中心

### M3（2-4 天）

- 完成系统管理 2-3 个核心页面（用户、角色、菜单）
- 表格页通用能力沉淀（查询、重置、分页）

### M4（1-2 天）

- 异常处理细化（401 刷新/跳转策略）
- 国际化完善和主题细节调优
- 自测与文档补充

## 8. 验收标准

- 未登录访问业务页会自动跳转登录
- 登录后刷新页面仍保持登录态
- 退出登录后无法访问业务页
- 首页、登录页、异常页具备中英文文案
- 至少 3 个管理页面可完成查询与分页
- 代码结构与目录规范一致，便于继续扩展

## 9. 后续可扩展项

- 多租户与组织切换
- 细粒度按钮级权限
- 数据看板图表（ECharts）
- 消息中心与通知系统
- 端到端测试（Playwright）
