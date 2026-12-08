import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './style.css'
import 'katex/dist/katex.min.css'

import Home from './views/Home.vue'
import LinearFunction from './views/math/LinearFunction.vue'
import Parabola from './views/math/Parabola.vue'
import FunctionGraphs from './views/math/FunctionGraphs.vue'
import Geometry from './views/math/Geometry.vue'
import Pythagorean from './views/math/Pythagorean.vue'
import CongruentTriangles from './views/math/CongruentTriangles.vue'
import Lens from './views/physics/Lens.vue'
import Telescope from './views/physics/Telescope.vue'
import Lever from './views/physics/Lever.vue'
import PHScale from './views/chemistry/PHScale.vue'
import CircleAngle from './views/math/CircleAngle.vue'
import StatisticsLab from './views/math/StatisticsLab.vue'
import CircuitLab from './views/physics/CircuitLab.vue'
import BuoyancyLab from './views/physics/BuoyancyLab.vue'
import DensityPressureLab from './views/physics/DensityPressureLab.vue'
import PopulationLab from './views/biology/PopulationLab.vue'
import PhotosynthesisLab from './views/biology/PhotosynthesisLab.vue'
import ClimateLab from './views/geography/ClimateLab.vue'
import MapScaleLab from './views/geography/MapScaleLab.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/math/linear', name: 'linear', component: LinearFunction, meta: { title: '一次函数', subject: 'math' } },
  { path: '/math/parabola', name: 'parabola', component: Parabola, meta: { title: '二次函数抛物线', subject: 'math' } },
  { path: '/math/functions', name: 'functions', component: FunctionGraphs, meta: { title: '常见函数图像', subject: 'math' } },
  { path: '/math/geometry', name: 'geometry', component: Geometry, meta: { title: '几何图形变换', subject: 'math' } },
  { path: '/math/pythagorean', name: 'pythagorean', component: Pythagorean, meta: { title: '勾股定理', subject: 'math' } },
  { path: '/math/congruent-triangles', name: 'congruent-triangles', component: CongruentTriangles, meta: { title: '全等三角形判定', subject: 'math' } },
  { path: '/physics/lens', name: 'lens', component: Lens, meta: { title: '凸透镜成像', subject: 'physics' } },
  { path: '/physics/telescope', name: 'telescope', component: Telescope, meta: { title: '望远镜原理', subject: 'physics' } },
  { path: '/physics/lever', name: 'lever', component: Lever, meta: { title: '杠杆平衡', subject: 'physics' } },
  { path: '/chemistry/ph', name: 'ph', component: PHScale, meta: { title: 'pH 酸碱度与指示剂', subject: 'chemistry' } },
  { path: '/math/circle', name: 'circle', component: CircleAngle, meta: { title: '圆与圆周角', subject: 'math' } },
  { path: '/math/statistics', name: 'statistics', component: StatisticsLab, meta: { title: '概率统计', subject: 'math' } },
  { path: '/physics/circuit', name: 'circuit', component: CircuitLab, meta: { title: '电路与欧姆定律', subject: 'physics' } },
  { path: '/physics/buoyancy', name: 'buoyancy', component: BuoyancyLab, meta: { title: '浮力与阿基米德原理', subject: 'physics' } },
  { path: '/physics/density-pressure', name: 'density-pressure', component: DensityPressureLab, meta: { title: '密度与压强', subject: 'physics' } },
  { path: '/biology/population', name: 'population', component: PopulationLab, meta: { title: '种群增长', subject: 'biology' } },
  { path: '/biology/photosynthesis', name: 'photosynthesis', component: PhotosynthesisLab, meta: { title: '光合作用', subject: 'biology' } },
  { path: '/geography/climate', name: 'climate', component: ClimateLab, meta: { title: '气候与海拔', subject: 'geography' } },
  { path: '/geography/map-scale', name: 'map-scale', component: MapScaleLab, meta: { title: '地图比例尺', subject: 'geography' } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.afterEach((to) => {
  document.title = to.meta.title
    ? `${to.meta.title} - 可视化学习实验室`
    : '可视化学习实验室 | Visual Learning Lab'
})

createApp(App).use(router).mount('#app')
