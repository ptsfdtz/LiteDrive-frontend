# LiteDrive (前端)


## 项目概述

LiteDrive 是一个基于 Vite + React + TypeScript 的前端单页应用。

核心技术栈：

- React 19
- TypeScript
- Vite
- ESLint


## 环境变量与本地开发 API 代理

### 本地开发
- 所有 `/v1/*` API 请求会自动通过 Vite 代理转发到 `http://localhost:8080`。
- `.env.development` 文件中 `VITE_API_BASE_URL` 留空即可（已自动生成）。
- 你无需手动修改 API 地址，直接用 `/v1/xxx` 即可。

### 生产环境
- `.env.production` 文件中 `VITE_API_BASE_URL` 需设置为你的后端 API 地址，例如：
  ```
  VITE_API_BASE_URL=https://your-api.example.com
  ```
- 构建产物会自动将 API 请求发往该地址。

### 相关文件
- `.env.development`：本地开发环境变量，API 走代理
- `.env.production`：生产环境变量，API 直连后端

### 代理配置
- 详见 `vite.config.ts`，已配置：
  ```js
  server: {
    proxy: {
      '/v1': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
  ```
