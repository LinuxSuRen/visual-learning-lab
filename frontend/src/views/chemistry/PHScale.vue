<template>
  <div class="page">
    <div class="page-header">
      <div>
        <div class="page-badge pill chemistry">化学 · 初中化学</div>
        <h1>pH 酸碱度与指示剂</h1>
        <p class="page-desc">
          调节溶液的 pH，观察溶液酸碱性分类、常见物质对应关系，以及石蕊和酚酞指示剂的颜色变化。
        </p>
      </div>
    </div>

    <ParameterAnimation :parameters="demoParameters" />
    <div class="layout">
      <div class="viz card">
        <div class="viz-head">
          <div class="viz-title">pH 标尺与颜色变化</div>
          <div class="ph-pill" :style="{ background: solutionColor, color: phTextColor }">pH = {{ ph.toFixed(1) }}</div>
        </div>

        <div class="beaker-area">
          <svg viewBox="0 0 760 360" class="plot">
            <defs>
              <linearGradient id="liquidG" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" :style="`stop-color:${solutionColor};stop-opacity:0.75`" />
                <stop offset="100%" :style="`stop-color:${solutionColor};stop-opacity:0.95`" />
              </linearGradient>
            </defs>
            <rect x="0" y="0" width="760" height="360" fill="#fbfcfe" rx="10"/>

            <!-- beaker -->
            <g transform="translate(90,40)">
              <path d="M40 20 L60 250 Q65 280 100 280 L220 280 Q255 280 260 250 L280 20" fill="none" stroke="#9fb2c9" stroke-width="3"/>
              <line x1="30" y1="20" x2="50" y2="20" stroke="#9fb2c9" stroke-width="3" stroke-linecap="round"/>
              <line x1="270" y1="20" x2="290" y2="20" stroke="#9fb2c9" stroke-width="3" stroke-linecap="round"/>
              <!-- liquid -->
              <path :d="liquidPath" fill="url(#liquidG)" />
              <!-- surface -->
              <ellipse cx="160" :cy="liquidTop" rx="98" ry="10" :fill="solutionColor" opacity="0.55"/>
              <!-- ticks -->
              <g v-for="t in [1,2,3,4]" :key="t">
                <line x1="70" :y1="60 + t*45" x2="95" :y2="60 + t*45" stroke="#b8c8da" stroke-width="2"/>
              </g>
              <text x="160" y="320" font-size="13" fill="#7a8a9e" text-anchor="middle">溶液示意</text>
            </g>

            <!-- indicator cards -->
            <g transform="translate(430,58)">
              <rect x="0" y="0" width="280" height="90" rx="12" fill="white" stroke="#e3e8f2"/>
              <text x="16" y="26" font-size="13" fill="#6b7a90">石蕊指示剂</text>
              <circle cx="36" cy="58" r="18" :fill="litmusColor" stroke="#d6deea" />
              <text x="66" y="54" font-size="16" fill="#22314f" font-weight="700">{{ litmusText }}</text>
              <text x="66" y="74" font-size="12" fill="#7a8a9e">酸红 / 中紫 / 碱蓝</text>
            </g>
            <g transform="translate(430,170)">
              <rect x="0" y="0" width="280" height="90" rx="12" fill="white" stroke="#e3e8f2"/>
              <text x="16" y="26" font-size="13" fill="#6b7a90">酚酞指示剂</text>
              <circle cx="36" cy="58" r="18" :fill="phenolphthaleinColor" stroke="#d6deea" />
              <text x="66" y="54" font-size="16" fill="#22314f" font-weight="700">{{ phenolphthaleinText }}</text>
              <text x="66" y="74" font-size="12" fill="#7a8a9e">碱性变红（pH&gt;8.2）</text>
            </g>

            <g transform="translate(430,282)">
              <rect x="0" y="0" width="280" height="48" rx="10" :fill="categoryBg" />
              <text x="16" y="30" font-size="14" :fill="categoryColor" font-weight="700">分类：{{ category }}</text>
              <text x="150" y="30" font-size="13" :fill="categoryColor">{{ categoryHint }}</text>
            </g>
          </svg>
        </div>

        <div class="scale-wrap">
          <div class="scale-labels">
            <span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span><span>10</span><span>11</span><span>12</span><span>13</span><span>14</span>
          </div>
          <div class="scale-bar">
            <div v-for="i in 15" :key="i" class="seg" :style="{ background: phColor(i-1) }"></div>
            <div class="pointer" :style="{ left: (ph/14*100)+'%' }">
              <div class="pointer-dot"></div>
            </div>
          </div>
          <div class="scale-legend">
            <span class="acid">酸性增强 ←</span>
            <span class="neutral">中性</span>
            <span class="base">→ 碱性增强</span>
          </div>
        </div>
      </div>

      <div class="controls">
        <div class="card control-card">
          <h3 class="section-title"><span class="dot" style="background:#f59e0b"></span>调节 pH</h3>
          <div class="control">
            <div class="control-head">
              <label>pH 值</label>
              <span class="control-val" :style="{ color: categoryColor }">{{ ph.toFixed(1) }}</span>
            </div>
            <input type="range" min="0" max="14" step="0.1" v-model.number="ph" />
            <div class="control-hint">25℃ 水溶液中：pH &lt; 7 酸性，pH = 7 中性，pH &gt; 7 碱性。</div>
          </div>

          <div class="presets">
            <span class="presets-label">常见物质：</span>
            <button class="btn sm" v-for="s in samples" :key="s.name" @click="ph=s.ph">{{ s.name }}</button>
          </div>
        </div>

        <div class="card control-card">
          <h3 class="section-title"><span class="dot" style="background:#10b981"></span>当前结果</h3>
          <div class="props">
            <div class="prop"><span class="prop-k">pH</span><span class="prop-v">{{ ph.toFixed(1) }}</span></div>
            <div class="prop"><span class="prop-k">酸碱性</span><span class="prop-v" :style="{color: categoryColor}">{{ category }}</span></div>
            <div class="prop"><span class="prop-k">石蕊</span><span class="prop-v">{{ litmusText }}</span></div>
            <div class="prop"><span class="prop-k">酚酞</span><span class="prop-v">{{ phenolphthaleinText }}</span></div>
            <div class="prop"><span class="prop-k">H⁺ / OH⁻ 关系</span><span class="prop-v">{{ ionRelation }}</span></div>
            <div class="prop"><span class="prop-k">接近的常见物质</span><span class="prop-v">{{ nearestSample }}</span></div>
          </div>
        </div>

        <div class="card control-card insight">
          <h3 class="section-title"><span class="dot" style="background:#4f7df3"></span>观察要点</h3>
          <ul class="insight-list">
            <li>pH 越小，酸性越强；pH 越大，碱性越强。</li>
            <li><b>石蕊</b>：遇酸变红，遇碱变蓝，中性近紫色。</li>
            <li><b>酚酞</b>：在碱性溶液（pH&gt;8.2）中变红，酸性/中性无色。</li>
            <li>pH 每变化 1，酸碱性强弱变化约 10 倍（对数刻度）。</li>
            <li>测量 pH 常用 <b>pH 试纸</b>，比指示剂更能判断具体数值范围。</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import ParameterAnimation from '../../components/ParameterAnimation.vue'

const ph = ref(7.0)
const demoParameters = [{ label: 'pH 值', state: ph, min: 0, max: 14, step: 0.1 }]

const samples = [
  { name: '胃液', ph: 1.5 },
  { name: '柠檬汁', ph: 2.5 },
  { name: '醋', ph: 3.0 },
  { name: '橙汁', ph: 4.0 },
  { name: '牛奶', ph: 6.5 },
  { name: '纯水', ph: 7.0 },
  { name: '血液', ph: 7.4 },
  { name: '肥皂水', ph: 9.5 },
  { name: '氨水', ph: 11.0 },
  { name: '石灰水', ph: 12.5 },
]

function phColor(v) {
  const t = v / 14
  if (t <= 0.5) {
    const k = t / 0.5
    const r = Math.round(232 + (80 - 232) * k)
    const g = Math.round(74 + (190 - 74) * k)
    const b = Math.round(74 + (120 - 74) * k)
    return `rgb(${r},${g},${b})`
  } else {
    const k = (t - 0.5) / 0.5
    const r = Math.round(80 + (98 - 80) * k)
    const g = Math.round(190 + (90 - 190) * k)
    const b = Math.round(120 + (210 - 120) * k)
    return `rgb(${r},${g},${b})`
  }
}

const solutionColor = computed(() => phColor(ph.value))
const phTextColor = computed(() => ph.value > 4 && ph.value < 10 ? '#1f2a44' : '#fff')

const category = computed(() => {
  if (ph.value < 7) return '酸性'
  if (ph.value > 7) return '碱性'
  return '中性'
})
const categoryColor = computed(() => {
  if (ph.value < 7) return '#dc5a4a'
  if (ph.value > 7) return '#5b6fe0'
  return '#2a9a6a'
})
const categoryBg = computed(() => {
  if (ph.value < 7) return '#fff1ef'
  if (ph.value > 7) return '#f1f3ff'
  return '#effaf5'
})
const categoryHint = computed(() => {
  if (ph.value < 7) return '含较多 H⁺'
  if (ph.value > 7) return '含较多 OH⁻'
  return 'H⁺ 与 OH⁻ 相等'
})

const ionRelation = computed(() => {
  if (ph.value < 7) return 'c(H⁺) > c(OH⁻)'
  if (ph.value > 7) return 'c(H⁺) < c(OH⁻)'
  return 'c(H⁺) = c(OH⁻)'
})

const litmusText = computed(() => {
  if (ph.value < 6.5) return '变红'
  if (ph.value > 7.5) return '变蓝'
  return '紫色（近中性）'
})
const litmusColor = computed(() => {
  if (ph.value < 6.5) return '#e85a5a'
  if (ph.value > 7.5) return '#5a84e8'
  return '#9a7bc8'
})

const phenolphthaleinText = computed(() => {
  if (ph.value > 8.2) return '变红'
  return '无色'
})
const phenolphthaleinColor = computed(() => {
  if (ph.value > 8.2) {
    const k = Math.min(1, (ph.value - 8.2) / 2)
    const alpha = 0.35 + 0.6 * k
    return `rgba(236, 72, 153, ${alpha})`
  }
  return '#f3f5f9'
})

const liquidTop = computed(() => 120)
const liquidPath = computed(() => {
  const top = liquidTop.value
  return `M70 ${top} Q75 ${top-10} 160 ${top-12} Q245 ${top-10} 250 ${top} L245 245 Q240 270 210 270 L110 270 Q80 270 75 245 Z`
})

const nearestSample = computed(() => {
  let best = samples[0]
  let bestD = Math.abs(ph.value - best.ph)
  for (const s of samples) {
    const d = Math.abs(ph.value - s.ph)
    if (d < bestD) { bestD = d; best = s }
  }
  return `${best.name}（pH≈${best.ph}）`
})
</script>

<style scoped>
.page { display: flex; flex-direction: column; gap: 20px; }
.page-badge { margin-bottom: 10px; }
.page-header h1 { margin: 0 0 8px 0; font-size: 28px; font-weight: 800; color: #1a2540; }
.page-desc { margin: 0; color: var(--muted); font-size: 14px; line-height: 1.75; max-width: 900px; }
.layout { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(340px, 1fr); gap: 20px; align-items: start; }
.viz { padding: 20px; }
.viz-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; gap: 12px; flex-wrap: wrap; }
.viz-title { font-size: 15px; font-weight: 700; color: var(--text); }
.ph-pill { padding: 6px 14px; border-radius: 999px; font-size: 14px; font-weight: 800; font-family: var(--mono); border: 1px solid rgba(0,0,0,0.06); }
.beaker-area { border: 1px solid #e8ecf2; border-radius: 10px; overflow: hidden; background: #fbfcfe; }
.plot { width: 100%; height: auto; display: block; }
.scale-wrap { margin-top: 16px; padding: 10px 4px 0; }
.scale-labels { display: grid; grid-template-columns: repeat(15, 1fr); font-size: 11px; color: #7a8a9e; margin-bottom: 6px; text-align: center; }
.scale-bar { position: relative; height: 22px; border-radius: 11px; overflow: visible; display: grid; grid-template-columns: repeat(15, 1fr); box-shadow: inset 0 0 0 1px rgba(0,0,0,0.06); }
.seg:first-child { border-radius: 11px 0 0 11px; }
.seg:last-child { border-radius: 0 11px 11px 0; }
.pointer { position: absolute; top: -6px; transform: translateX(-50%); width: 0; height: 34px; display: flex; align-items: flex-start; justify-content: center; }
.pointer-dot { width: 14px; height: 14px; border-radius: 50%; background: #1f2a44; border: 3px solid #fff; box-shadow: 0 1px 4px rgba(0,0,0,0.25); margin-top: -2px; }
.scale-legend { display: flex; justify-content: space-between; margin-top: 10px; font-size: 12px; font-weight: 600; }
.scale-legend .acid { color: #dc5a4a; }
.scale-legend .neutral { color: #2a9a6a; }
.scale-legend .base { color: #5b6fe0; }
.controls { display: flex; flex-direction: column; gap: 16px; }
.control-card { padding: 20px; }
.control { margin-bottom: 16px; }
.control-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px; }
.control-head label { font-size: 14px; font-weight: 700; color: var(--text); }
.control-val { font-size: 18px; font-weight: 800; font-family: var(--mono); }
.control-hint { margin-top: 6px; font-size: 12px; color: #8593a6; line-height: 1.6; }
.presets { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding-top: 14px; border-top: 1px dashed var(--border); }
.presets-label { font-size: 12px; color: var(--muted); font-weight: 600; }
.props { display: flex; flex-direction: column; }
.prop { display: flex; justify-content: space-between; gap: 16px; padding: 10px 0; border-bottom: 1px solid #f0f3f7; font-size: 13px; }
.prop:last-child { border-bottom: none; padding-bottom: 0; }
.prop:first-of-type { padding-top: 0; }
.prop-k { color: var(--muted); white-space: nowrap; }
.prop-v { color: var(--text); font-weight: 600; text-align: right; }
.insight { background: #fffcf5; border-color: #f5ead6; }
.insight-list { margin: 0; padding-left: 18px; color: #5f5a4a; font-size: 13px; line-height: 1.85; }
.insight-list li { margin-bottom: 6px; }
.insight-list li:last-child { margin-bottom: 0; }
.insight-list b { color: #3d3a30; }
@media (max-width: 1100px) { .layout { grid-template-columns: 1fr; } }
</style>
