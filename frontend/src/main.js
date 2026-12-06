import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './style.css'

import Home from './views/Home.vue'
import LinearFunction from './views/math/LinearFunction.vue'
import Parabola from './views/math/Parabola.vue'
import Geometry from './views/math/Geometry.vue'
import Pythagorean from './views/math/Pythagorean.vue'
import CongruentTriangles from './views/math/CongruentTriangles.vue'
import Lens from './views/physics/Lens.vue'
import Lever from './views/physics/Lever.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/math/linear', name: 'linear', component: LinearFunction, meta: { title: '一次函数', subject: 'math' } },
  { path: '/math/parabola', name: 'parabola', component: Parabola, meta: { title: '二次函数抛物线', subject: 'math' } },
  { path: '/math/geometry', name: 'geometry', component: Geometry, meta: { title: '几何图形变换', subject: 'math' } },
  { path: '/math/pythagorean', name: 'pythagorean', component: Pythagorean, meta: { title: '勾股定理', subject: 'math' } },
  { path: '/math/congruent-triangles', name: 'congruent-triangles', component: CongruentTriangles, meta: { title: '全等三角形判定', subject: 'math' } },
  { path: '/physics/lens', name: 'lens', component: Lens, meta: { title: '凸透镜成像', subject: 'physics' } },
  { path: '/physics/lever', name: 'lever', component: Lever, meta: { title: '杠杆平衡', subject: 'physics' } },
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
