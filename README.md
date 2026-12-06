# 可视化学习实验室 (Visual Learning Lab)

一个面向初中理科的开源可视化学习项目，通过交互式图形帮助学生直观理解数学、物理等学科中的抽象概念。

![logo](./frontend/public/logo.svg)

## 功能特性

### 数学
- **一次函数**：调节 `k / b`，实时观察直线斜率、截距、单调性与坐标轴交点。
- **二次函数抛物线**：调节 `a / b / c`，实时观察开口方向、顶点、对称轴、零点与函数图像联动。
- **几何图形变换**：交互演示平移、旋转、轴对称，理解全等变换的坐标规律与性质。
- **勾股定理**：通过面积可视化理解 `a² + b² = c²`，支持经典勾股数组合与赵爽弦图证明。
- **全等三角形判定**：交互对比 SSS/SAS/ASA/AAS 条件，理解全等判定与“SSA 不能判定”。

### 物理
- **凸透镜成像**：拖动物距/焦距，实时查看成像光路与成像规律（倒立/正立、放大/缩小、实像/虚像）。
- **杠杆平衡**：调节力与力臂，验证 `F₁L₁ = F₂L₂`，理解省力/费力/等臂杠杆。

### 工程能力
- **前后端分离**：前端 Vue 3 + Vite，后端 Go（提供静态资源托管与 API）。
- **GitHub Release 支持**：推送 `v*` 标签后自动构建前端产物与多平台后端二进制并发布 Release。

## 技术栈

- Frontend: Vue 3, Vue Router, Vite, SVG
- Backend: Go (net/http)

## 本地运行

### 1. 启动前端

```bash
cd frontend
npm install
npm run dev
```

前端默认运行在 `http://localhost:5173`，并将 `/api` 代理到 `http://localhost:8080`。

### 2. 启动后端（可选，用于托管构建产物 / API）

```bash
cd backend
go run ./cmd/server
```

后端默认运行在 `http://localhost:8080`。

### 3. 生产构建

```bash
cd frontend
npm run build
cd ../backend
go run ./cmd/server
```

后端会自动寻找 `frontend/dist` 并提供静态文件服务。

## 项目结构

```text
.
├── backend/                 # Go 后端
│   ├── cmd/server/          # 服务入口
│   └── go.mod
├── frontend/                # Vue 前端
│   ├── public/              # 静态资源（logo）
│   └── src/
│       ├── views/           # 页面（首页/数学/物理）
│       ├── App.vue
│       └── main.js
├── .github/workflows/       # CI / Release
├── LICENSE
└── README.md
```

## 发布 Release

项目已配置 GitHub Actions 自动发布流程（`.github/workflows/release.yml`）。

```bash
# 打标签并推送，触发自动 Release
git tag v0.1.0
git push origin v0.1.0
```

触发后会自动：
- 构建前端 `dist` 并打包为 `frontend-dist.tar.gz`
- 构建 Linux/macOS/Windows 多平台后端可执行文件
- 在 GitHub Releases 页面创建对应版本并上传产物

## Roadmap

- [ ] 接入大模型：输入题目后自动生成图形化、可视化解题步骤
- [ ] 更多初中知识点：圆、概率统计、电路、密度/压强/浮力等
- [ ] 题目练习与讲解联动
- [ ] 移动端适配优化

## License

[MIT](./LICENSE)
