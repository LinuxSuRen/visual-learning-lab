<template>
  <button ref="trigger" type="button" class="search-trigger" aria-label="搜索实验" @click="openSearch">
    <span aria-hidden="true">⌕</span><span>搜索实验</span><kbd>{{ shortcut }}</kbd>
  </button>
  <Teleport to="body">
    <div v-if="isOpen" class="search-overlay" @click.self="closeSearch">
      <section ref="dialog" class="search-dialog" role="dialog" aria-modal="true" aria-label="全局搜索">
        <div class="search-input-wrap">
          <span class="search-icon" aria-hidden="true">⌕</span>
          <input
            ref="input"
            v-model="query"
            role="combobox"
            aria-label="搜索学科或实验"
            aria-autocomplete="list"
            aria-controls="search-results"
            :aria-expanded="true"
            :aria-activedescendant="results.length ? `search-result-${activeIndex}` : undefined"
            placeholder="搜索学科、实验或关键词..."
            autocomplete="off"
            @keydown="handleInputKey"
          />
          <button type="button" class="close-button" aria-label="关闭搜索" @click="closeSearch">Esc</button>
        </div>
        <div id="search-results" class="search-results" role="listbox" aria-label="搜索结果">
          <div v-if="!results.length" class="empty">没有找到相关实验</div>
          <button
            v-for="(result, index) in results"
            :id="`search-result-${index}`"
            :key="result.path"
            type="button"
            class="search-result"
            :class="{ active: index === activeIndex }"
            role="option"
            :aria-selected="index === activeIndex"
            @mouseenter="activeIndex = index"
            @click="selectResult(result)"
          >
            <span class="result-icon" aria-hidden="true">{{ result.subject.slice(0, 1) }}</span>
            <span class="result-text"><strong>{{ result.title }}</strong><small>{{ result.subject }}</small></span>
            <span class="result-arrow" aria-hidden="true">↵</span>
          </button>
        </div>
        <div class="search-footer">↑ ↓ 选择 <span>↵ 打开</span><span>Esc 关闭</span></div>
      </section>
    </div>
  </Teleport>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const subjects = { math: '数学', physics: '物理', chemistry: '化学', biology: '生物', geography: '地理' }
const keywords = {
  linear: '斜率 截距 直线 一次函数',
  parabola: '二次函数 顶点 零点 抛物线',
  functions: '函数图像 幂函数 指数 对数 反比例 正弦 平方根 定义域 值域',
  geometry: '平移 旋转 对称 几何',
  pythagorean: '勾股 面积 直角三角形',
  'congruent-triangles': '全等 三角形 sss sas asa aas',
  circle: '圆 圆周角 扇形',
  statistics: '概率 统计 平均数 中位数 众数',
  lens: '透镜 光学 成像 焦距',
  telescope: '望远镜 开普勒 折射 物镜 目镜 光学 焦距',
  lever: '杠杆 平衡 力臂',
  circuit: '电路 电压 电阻 电流 欧姆 串联 并联 混联',
  buoyancy: '浮力 阿基米德 浮沉',
  'density-pressure': '密度 压强 液体 质量 体积',
  ph: 'ph 酸碱 指示剂 石蕊 酚酞',
  population: '种群 生态 增长',
  photosynthesis: '光合作用 光照 二氧化碳',
  climate: '气候 海拔 纬度 气温 降水',
  'map-scale': '地图 比例尺 距离',
}
const router = useRouter()
const route = useRoute()
const isMac = /mac|iphone|ipad|ipod/i.test(navigator.userAgentData?.platform || navigator.platform || navigator.userAgent)
const shortcut = isMac ? '⌘ K' : 'Ctrl K'
const isOpen = ref(false)
const query = ref('')
const activeIndex = ref(0)
const trigger = ref(null)
const input = ref(null)
const dialog = ref(null)
let previousFocus = null

const scenes = computed(() => router.getRoutes()
  .filter(item => item.meta.title && subjects[item.meta.subject])
  .map(item => ({
    path: item.path,
    title: item.meta.title,
    subject: subjects[item.meta.subject],
    keywords: keywords[item.name] || '',
  })))
const results = computed(() => {
  const terms = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
  return scenes.value.filter(scene => {
    const text = `${scene.title} ${scene.subject} ${scene.keywords}`.toLowerCase()
    return terms.every(term => text.includes(term))
  })
})
watch(query, () => { activeIndex.value = 0 })
watch(() => route.fullPath, () => { if (isOpen.value) closeSearch() })

async function openSearch() {
  previousFocus = document.activeElement
  query.value = ''
  activeIndex.value = 0
  isOpen.value = true
  await nextTick()
  input.value?.focus()
}
function closeSearch() {
  isOpen.value = false
  nextTick(() => {
    if (previousFocus?.isConnected) previousFocus.focus()
    else trigger.value?.focus()
  })
}
function selectResult(result) {
  closeSearch()
  router.push(result.path)
}
function handleInputKey(event) {
  if (event.isComposing) return
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault()
    if (results.value.length) {
      const step = event.key === 'ArrowDown' ? 1 : -1
      activeIndex.value = (activeIndex.value + step + results.value.length) % results.value.length
      nextTick(() => document.getElementById(`search-result-${activeIndex.value}`)?.scrollIntoView({ block: 'nearest' }))
    }
  } else if (event.key === 'Enter' && results.value[activeIndex.value]) {
    event.preventDefault()
    selectResult(results.value[activeIndex.value])
  }
}
function handleGlobalKey(event) {
  if (event.isComposing) return
  if (event.key.toLowerCase() === 'k' && (isMac ? event.metaKey && !event.ctrlKey : event.ctrlKey && !event.metaKey) && !event.altKey && !event.shiftKey) {
    event.preventDefault()
    if (isOpen.value) closeSearch()
    else openSearch()
  } else if (isOpen.value && event.key === 'Escape') {
    event.preventDefault()
    closeSearch()
  } else if (isOpen.value && event.key === 'Tab') {
    const focusable = [...dialog.value.querySelectorAll('input, button:not([disabled])')]
    const index = focusable.indexOf(document.activeElement)
    if ((!event.shiftKey && index === focusable.length - 1) || (event.shiftKey && index <= 0)) {
      event.preventDefault()
      focusable[event.shiftKey ? focusable.length - 1 : 0]?.focus()
    }
  }
}
onMounted(() => window.addEventListener('keydown', handleGlobalKey))
onUnmounted(() => window.removeEventListener('keydown', handleGlobalKey))
</script>

<style scoped>
.search-trigger { display: flex; align-items: center; gap: 8px; padding: 5px 10px; border: 1px solid var(--border); border-radius: 9px; background: #f6f8fc; color: var(--muted); font-size: 13px; }
.search-trigger:hover { border-color: #b7c8e9; color: var(--primary); }
kbd { padding: 1px 5px; border: 1px solid var(--border); border-radius: 5px; background: white; font: inherit; }
.search-overlay { position: fixed; inset: 0; z-index: 100; display: flex; justify-content: center; align-items: flex-start; padding: min(18vh, 140px) 16px 16px; background: rgba(25, 36, 58, .36); }
.search-dialog { width: min(600px, 100%); max-height: min(70vh, 560px); display: flex; flex-direction: column; overflow: hidden; border: 1px solid rgba(255,255,255,.7); border-radius: 16px; background: rgba(255,255,255,.97); box-shadow: 0 20px 70px rgba(20,32,55,.24); }
.search-input-wrap { display: flex; align-items: center; gap: 12px; padding: 16px 18px; border-bottom: 1px solid var(--border); }
.search-icon { color: var(--primary); font-size: 28px; line-height: 1; }
.search-input-wrap input { flex: 1; min-width: 0; border: 0; outline: 0; background: transparent; color: var(--text); font: inherit; font-size: 17px; }
.close-button { border: 1px solid var(--border); border-radius: 6px; background: #f7f9fc; color: var(--muted); padding: 3px 7px; }
.search-results { overflow-y: auto; padding: 8px; }
.search-result { display: flex; align-items: center; width: 100%; gap: 12px; padding: 10px; border: 0; border-radius: 9px; background: transparent; color: var(--text); text-align: left; }
.search-result.active, .search-result:focus-visible { background: var(--primary-light); outline: none; }
.result-icon { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 9px; color: var(--primary); background: white; font-weight: 700; }
.result-text { display: flex; flex: 1; flex-direction: column; }
.result-text small, .result-arrow, .empty, .search-footer { color: var(--muted); font-size: 12px; }
.empty { padding: 24px; text-align: center; }
.search-footer { display: flex; gap: 16px; padding: 8px 18px; border-top: 1px solid var(--border); }
@media (max-width: 640px) { .search-trigger kbd { display: none; } .search-overlay { padding-top: 10vh; } }
</style>
