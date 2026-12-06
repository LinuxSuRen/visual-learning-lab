# 可视化学习实验室 (Visual Learning Lab)

一个面向初中理科的开源可视化学习项目，通过交互式图形帮助学生直观理解数学、物理等学科中的抽象概念。

![logo](./frontend/public/logo.svg)

## 功能特性

- **数学 - 二次函数抛物线**：调节 `a / b / c`，实时观察开口方向、顶点、对称轴、零点与函数图像的联动变化。
- **数学 - 几何图形变换**：交互演示平移、旋转、轴对称，理解全等变换的坐标规律与性质。
- **物理 - 凸透镜成像**：拖动物距/焦距，实时查看成像光路与成像规律（倒立/正立、放大/缩小、实像/虚像）。
- **前后端分离**：前端 Vue 3 + Vite，后端 Go（提供静态资源托管与 API）。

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
├── LICENSE
└── README.md
```

## Roadmap

- [ ] 接入大模型：输入题目后自动生成图形化、可视化解题步骤
- [ ] 更多初中知识点：一次函数、圆、概率统计、力学、电路等
- [ ] 题目练习与讲解联动
- [ ] 移动端适配优化

## License

[MIT](./LICENSE)
