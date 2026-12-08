<template>
  <div class="page">
    <div class="page-header">
      <div>
        <div class="page-badge pill math">数学 · 初高中函数</div>
        <h1>常见函数图像 <MathFormula class="formula-title" formula="y = f(x)" /></h1>
        <p class="page-desc">
          切换函数类型并调节参数，观察幂函数、指数函数、对数函数等图像的定义域、单调性与渐近线。
        </p>
      </div>
    </div>

    <div class="function-tabs card" role="tablist" aria-label="函数类型">
      <button
        v-for="item in functionTypes"
        :key="item.id"
        type="button"
        role="tab"
        :aria-selected="activeType === item.id"
        class="function-tab"
        :class="{ active: activeType === item.id }"
        @click="activeType = item.id; hover = null"
      >
        {{ item.title }}
      </button>
    </div>

    <section class="equation-editor card" aria-label="自定义函数">
      <label class="editor-label" for="function-equation">编辑当前函数</label>
      <form class="editor-row" @submit.prevent="applyFormula">
        <span class="equation-prefix">y =</span>
        <input
          id="function-equation"
          v-model.trim="formulaDraft"
          type="text"
          autocomplete="off"
          spellcheck="false"
          aria-describedby="formula-help formula-local-note"
          :aria-invalid="Boolean(formulaError)"
          placeholder="例如：e^x、log_2(x)、sin(2x)"
          @input="formulaError = ''"
        />
        <button class="btn primary sm" type="submit">应用公式</button>
      </form>
      <p id="formula-help" class="editor-hint">
        例如 x^2、x^-1、2^x、e^x、log_2(x)、ln(x)、3/x、sqrt(x)、abs(x)、sin(2x)；其他三角函数同样支持。
      </p>
      <p id="formula-local-note" class="editor-local-note">参数修改仅在当前页面生效，不会保存到后端。</p>
      <p v-if="formulaError" class="editor-error" role="alert">{{ formulaError }}</p>
    </section>

    <div class="layout">
      <section class="viz card" aria-label="函数图像">
        <div class="viz-head">
          <div class="viz-title">{{ selectedType.title }}图像</div>
          <label v-if="canShowInverse" class="check-label">
            <input v-model="showInverse" type="checkbox" />
            显示反函数（关于 y=x 对称）
          </label>
          <div v-else class="mode-note">移动鼠标查看函数值</div>
        </div>
        <div class="svg-wrap">
          <svg
            :viewBox="`0 0 ${W} ${H}`"
            class="plot"
            role="img"
            :aria-label="`${selectedType.title}函数图像`"
            @mousemove="onMouseMove"
            @mouseleave="hover = null"
          >
            <defs>
              <clipPath id="function-plot-clip">
                <rect :x="pad" :y="pad" :width="plotW" :height="plotH" />
              </clipPath>
            </defs>
            <rect x="0" y="0" :width="W" :height="H" fill="#fbfcfe" />
            <g class="grid-lines">
              <line v-for="tick in ticks" :key="`gx-${tick}`" :x1="toSvgX(tick)" :y1="pad" :x2="toSvgX(tick)" :y2="H - pad" />
              <line v-for="tick in ticks" :key="`gy-${tick}`" :x1="pad" :y1="toSvgY(tick)" :x2="W - pad" :y2="toSvgY(tick)" />
            </g>
            <line :x1="pad" :y1="y0" :x2="W - pad" :y2="y0" class="axis" />
            <line :x1="x0" :y1="pad" :x2="x0" :y2="H - pad" class="axis" />
            <text :x="W - pad - 4" :y="y0 + 19" class="axis-label">x</text>
            <text :x="x0 + 10" :y="pad + 12" class="axis-label">y</text>
            <text :x="x0 - 14" :y="y0 + 16" class="origin-label">O</text>
            <g v-for="tick in ticks" :key="`tx-${tick}`">
              <line :x1="toSvgX(tick)" :y1="y0 - 4" :x2="toSvgX(tick)" :y2="y0 + 4" class="tick" />
              <text v-if="tick !== 0" :x="toSvgX(tick)" :y="y0 + 18" class="tick-label" text-anchor="middle">{{ tick }}</text>
            </g>
            <g v-for="tick in ticks" :key="`ty-${tick}`">
              <line :x1="x0 - 4" :y1="toSvgY(tick)" :x2="x0 + 4" :y2="toSvgY(tick)" class="tick" />
              <text v-if="tick !== 0" :x="x0 - 9" :y="toSvgY(tick) + 4" class="tick-label" text-anchor="end">{{ tick }}</text>
            </g>

            <g clip-path="url(#function-plot-clip)">
              <line v-for="x in verticalAsymptotes" :key="`asymptote-${x}`" :x1="toSvgX(x)" :y1="pad" :x2="toSvgX(x)" :y2="H - pad" class="asymptote" />
              <line v-if="horizontalAsymptote !== null" :x1="pad" :y1="toSvgY(horizontalAsymptote)" :x2="W - pad" :y2="toSvgY(horizontalAsymptote)" class="asymptote" />
              <line v-if="showInverse && canShowInverse" :x1="toSvgX(xMin)" :y1="toSvgY(xMin)" :x2="toSvgX(xMax)" :y2="toSvgY(xMax)" class="symmetry-line" />
              <path v-if="showInverse && canShowInverse" :d="inversePath" class="inverse-curve" />
              <path :d="curvePath" class="curve" />
              <g v-if="activeType === 'exponential'">
                <g v-for="point in exponentialMarkers" :key="`exp-${point.x}`">
                  <circle :cx="toSvgX(point.x)" :cy="toSvgY(point.y)" r="4" class="key-point" />
                  <text :x="toSvgX(point.x) + 6" :y="toSvgY(point.y) - 8" class="key-point-label">{{ point.label }}</text>
                </g>
              </g>
              <g v-if="hover">
                <line :x1="hover.sx" :y1="y0" :x2="hover.sx" :y2="hover.sy" class="guide" />
                <line :x1="x0" :y1="hover.sy" :x2="hover.sx" :y2="hover.sy" class="guide" />
                <circle :cx="hover.sx" :cy="hover.sy" r="5" class="hover-point" />
              </g>
            </g>
            <g v-if="hover">
              <g :transform="`translate(${Math.min(hover.sx + 12, W - 158)}, ${Math.max(hover.sy - 44, pad + 4)})`">
                <rect width="146" height="34" rx="8" class="tooltip" />
                <text x="10" y="14" class="tooltip-text">x = {{ fmt(hover.x) }}</text>
                <text x="10" y="28" class="tooltip-text">y = {{ fmt(hover.y) }}</text>
              </g>
            </g>
            <g v-if="verticalAsymptotes.length">
              <text :x="Math.min(toSvgX(verticalAsymptotes[0]) + 6, W - 170)" :y="pad + 17" class="asymptote-label">{{ asymptoteLabel }}</text>
            </g>
            <g v-else-if="horizontalAsymptote !== null && inViewY(horizontalAsymptote)">
              <text :x="pad + 8" :y="toSvgY(horizontalAsymptote) - 7" class="asymptote-label">y = {{ fmt(horizontalAsymptote) }} 为渐近线</text>
            </g>
          </svg>
        </div>
        <div class="formula-bar">
          <span class="formula-label">当前函数：</span>
          <MathFormula class="formula-main" :formula="formulaText" />
          <span v-if="showInverse && canShowInverse" class="inverse-legend"><i></i>反函数</span>
        </div>
      </section>

      <aside class="controls">
        <section class="card control-card">
          <h2 class="section-title"><span class="dot"></span>调节参数</h2>
          <div v-if="parameterControl" class="control">
            <div class="control-head">
              <label :for="`function-parameter-${activeType}`">{{ parameterControl.label }}</label>
              <span class="control-val">{{ parameterDisplay }}</span>
            </div>
            <input
              :id="`function-parameter-${activeType}`"
              type="range"
              :min="parameterControl.min"
              :max="parameterControl.max"
              :step="parameterControl.step"
              :value="currentParameter"
              :aria-label="parameterControl.label"
              @input="setParameter(Number($event.target.value))"
            />
            <div class="control-hint">{{ parameterControl.hint }}</div>
          </div>
          <div v-else class="control-hint static-hint">当前函数无须调节参数，可直接观察图像特征。</div>
          <div v-if="presets.length" class="presets">
            <span class="presets-label">试一试：</span>
            <button v-for="preset in presets" :key="preset.label" type="button" class="btn sm" @click="preset.apply">{{ preset.label }}</button>
          </div>
        </section>

        <section class="card control-card">
          <h2 class="section-title"><span class="dot green"></span>关键特征</h2>
          <div class="props">
            <div class="prop"><span class="prop-k">定义域</span><span class="prop-v"><MathFormula v-if="features.domainFormula" :formula="features.domainFormula" /><template v-else>{{ features.domain }}</template></span></div>
            <div class="prop"><span class="prop-k">值域</span><span class="prop-v"><MathFormula v-if="features.rangeFormula" :formula="features.rangeFormula" /><template v-else>{{ features.range }}</template></span></div>
            <div class="prop"><span class="prop-k">单调性</span><span class="prop-v">{{ features.monotonicity }}<span v-if="features.monotonicityFormula">（<MathFormula :formula="features.monotonicityFormula" />）</span></span></div>
            <div class="prop"><span class="prop-k">渐近线</span><span class="prop-v"><MathFormula v-if="features.asymptoteFormula" :formula="features.asymptoteFormula" /><template v-else>{{ features.asymptote }}</template></span></div>
            <div class="prop"><span class="prop-k">与坐标轴交点</span><span class="prop-v"><MathFormula v-if="features.interceptsFormula" :formula="features.interceptsFormula" /><template v-else>{{ features.intercepts }}</template>{{ features.interceptsSuffix }}</span></div>
          </div>
        </section>

        <section class="card control-card insight">
          <h2 class="section-title"><span class="dot amber"></span>观察要点</h2>
          <ul class="insight-list">
            <li>{{ selectedType.description }}</li>
            <li>{{ features.observation }}</li>
            <li v-if="canShowInverse">勾选“显示反函数”，观察原函数与反函数的图像关于直线 y=x 对称。</li>
            <li>滑动鼠标到曲线上，可以读取对应点的 (x, y) 坐标。</li>
          </ul>
        </section>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import MathFormula from '../../components/MathFormula.vue'
import { evaluateFunction, parseFunctionFormula } from './functionGraphs.js'

const W = 720
const H = 520
const pad = 42
const xMin = -8
const xMax = 8
const yMin = -8
const yMax = 8
const plotW = W - pad * 2
const plotH = H - pad * 2
const x0 = pad + ((0 - xMin) / (xMax - xMin)) * plotW
const y0 = pad + ((yMax - 0) / (yMax - yMin)) * plotH

const functionTypes = [
  { id: 'power', title: '幂函数', description: '幂函数图像随指数的奇偶性和正负变化。' },
  { id: 'exponential', title: '指数函数', description: '指数函数的底数必须为正且不等于 1；底数大于 1 时递增，小于 1 时递减。' },
  { id: 'logarithm', title: '对数函数', description: '对数函数仅对正自变量有定义，底数必须为正且不等于 1。' },
  { id: 'reciprocal', title: '反比例函数', description: '反比例函数的图像由两支曲线组成，坐标轴是它的渐近线。' },
  { id: 'square-root', title: '平方根函数', description: '平方根函数只在非负自变量范围内有定义，图像从原点向右上方延伸。' },
  { id: 'absolute', title: '绝对值函数', description: '绝对值函数的图像关于 y 轴对称，顶点在原点。' },
  { id: 'sine', title: '正弦函数', description: '正弦函数周期变化，函数值始终在 -1 与 1 之间。' },
  { id: 'cosine', title: '余弦函数', description: '余弦函数周期变化，函数值始终在 -1 与 1 之间。' },
  { id: 'tangent', title: '正切函数', description: '正切函数在每个定义区间内递增，具有周期性和竖直渐近线。' },
  { id: 'cotangent', title: '余切函数', description: '余切函数在每个定义区间内递减，具有周期性和竖直渐近线。' },
  { id: 'secant', title: '正割函数', description: '正割函数是余弦函数的倒数，图像分支位于 1 以上或 −1 以下。' },
  { id: 'cosecant', title: '余割函数', description: '余割函数是正弦函数的倒数，图像分支位于 1 以上或 −1 以下。' },
]

const activeType = ref('exponential')
const exponent = ref(2)
const base = ref(2)
const coefficient = ref(1)
const frequency = ref(1)
const showInverse = ref(false)
const hover = ref(null)
const ticks = Array.from({ length: 9 }, (_, index) => (index - 4) * 2)

const selectedType = computed(() => functionTypes.find(item => item.id === activeType.value))
const canShowInverse = computed(() => ['exponential', 'logarithm'].includes(activeType.value) && base.value !== 1)
const currentParameter = computed(() => {
  if (activeType.value === 'power') return exponent.value
  if (activeType.value === 'exponential' || activeType.value === 'logarithm') return base.value
  if (activeType.value === 'reciprocal') return coefficient.value
  if (['sine', 'cosine', 'tangent', 'cotangent', 'secant', 'cosecant'].includes(activeType.value)) return frequency.value
  return 0
})
const formulaDraft = ref('')
const formulaError = ref('')
const formulaInputValue = computed(() => {
  if (activeType.value === 'power') return `x^${exponent.value}`
  if (activeType.value === 'exponential') return `${base.value === Math.E ? 'e' : fmt(base.value)}^x`
  if (activeType.value === 'logarithm') return base.value === Math.E ? 'ln(x)' : `log_${fmt(base.value)}(x)`
  if (activeType.value === 'reciprocal') return `${fmt(coefficient.value)}/x`
  if (activeType.value === 'square-root') return 'sqrt(x)'
  if (activeType.value === 'absolute') return 'abs(x)'
  const trigFunctions = { sine: 'sin', cosine: 'cos', tangent: 'tan', cotangent: 'cot', secant: 'sec', cosecant: 'csc' }
  const functionName = trigFunctions[activeType.value]
  return frequency.value === 1 ? `${functionName}(x)` : `${functionName}(${fmt(frequency.value)}x)`
})
watch(formulaInputValue, value => { formulaDraft.value = value }, { immediate: true })

const parameterControl = computed(() => {
  if (activeType.value === 'power') return { label: '指数 n', min: -3, max: 5, step: 1, hint: '比较奇偶指数及正负指数对应的图像差异。' }
  if (activeType.value === 'exponential' || activeType.value === 'logarithm') {
    return { label: '底数 a', min: 0.2, max: 10, step: 0.01, hint: '底数需满足 a>0 且 a≠1；观察底数跨过 1 时图像增减性的变化。' }
  }
  if (activeType.value === 'reciprocal') return { label: '比例系数 k', min: -5, max: 5, step: 0.1, hint: 'k 的正负决定图像所在象限，|k| 影响曲线离坐标轴的远近。' }
  if (['sine', 'cosine', 'tangent', 'cotangent', 'secant', 'cosecant'].includes(activeType.value)) {
    return { label: '角频率 ω', min: 0.5, max: 3, step: 0.1, hint: 'ω 越大，图像在相同区间内变化越快；角度单位为弧度。' }
  }
  return null
})
const parameterDisplay = computed(() => {
  if (activeType.value === 'power') return String(exponent.value)
  if (['exponential', 'logarithm'].includes(activeType.value) && base.value === Math.E) return 'e'
  return fmt(currentParameter.value)
})
const formulaText = computed(() => {
  if (activeType.value === 'power') return `y = x^{${exponent.value}}`
  if (activeType.value === 'exponential') return base.value === Math.E ? 'y = e^{x}' : `y = ${fmt(base.value)}^{x}`
  if (activeType.value === 'logarithm') return base.value === Math.E ? 'y = \\ln x' : `y = \\log_{${fmt(base.value)}} x`
  if (activeType.value === 'reciprocal') return `y = \\frac{${fmt(coefficient.value)}}{x}`
  if (activeType.value === 'square-root') return 'y = \\sqrt{x}'
  if (activeType.value === 'absolute') return 'y = \\lvert x\\rvert'
  const trigFunctions = { sine: '\\sin', cosine: '\\cos', tangent: '\\tan', cotangent: '\\cot', secant: '\\sec', cosecant: '\\csc' }
  return `y = ${trigFunctions[activeType.value]}(${fmt(frequency.value)}x)`
})
const exponentialMarkers = computed(() => [-1, 0, 1].map(x => ({
  x,
  y: evaluateFunction('exponential', x, base.value),
  label: `(${x}, ${fmt(evaluateFunction('exponential', x, base.value))})`,
})))
const curvePath = computed(() => pathFor(activeType.value, currentParameter.value))
const inversePath = computed(() => activeType.value === 'exponential'
  ? pathFor('logarithm', base.value)
  : pathFor('exponential', base.value))
const verticalAsymptotes = computed(() => {
  if ((activeType.value === 'logarithm' && base.value !== 1) || (activeType.value === 'reciprocal' && coefficient.value !== 0)) return [0]
  if (!['tangent', 'cotangent', 'secant', 'cosecant'].includes(activeType.value)) return []
  const offset = ['tangent', 'secant'].includes(activeType.value) ? Math.PI / 2 : 0
  const first = Math.ceil((frequency.value * xMin - offset) / Math.PI)
  const last = Math.floor((frequency.value * xMax - offset) / Math.PI)
  return Array.from({ length: last - first + 1 }, (_, index) => (offset + (first + index) * Math.PI) / frequency.value)
})
const horizontalAsymptote = computed(() => {
  if (activeType.value === 'exponential' && base.value !== 1) return 0
  if (activeType.value === 'reciprocal') return 0
  return null
})
const asymptoteLabel = computed(() => {
  if (['tangent', 'secant'].includes(activeType.value)) return 'x = (π/2 + kπ)/ω 为渐近线'
  if (['cotangent', 'cosecant'].includes(activeType.value)) return 'x = kπ/ω 为渐近线'
  return `x = ${fmt(verticalAsymptotes.value[0])} 为渐近线`
})
const features = computed(() => {
  if (activeType.value === 'power') {
    const n = exponent.value
    const even = Math.abs(n) % 2 === 0
    const negative = n < 0
    return {
      domain: negative ? '' : '全体实数',
      domainFormula: negative ? 'x\\ne0' : null,
      range: n === 0 || even ? '' : (negative ? '' : '全体实数'),
      rangeFormula: n === 0 ? '\\{1\\}' : even ? (negative ? '(0,+\\infty)' : '[0,+\\infty)') : (negative ? '\\mathbb{R}\\setminus\\{0\\}' : null),
      monotonicity: n === 0 ? '常函数' : even ? (negative ? '分区间变化' : '先减后增') : (negative ? '在两区间分别递减' : '递增'),
      asymptote: negative ? '' : '无',
      asymptoteFormula: negative ? 'x=0,\\quad y=0' : null,
      intercepts: n < 0 ? '无' : '',
      interceptsFormula: n > 0 ? '(0,0)' : (n === 0 ? '(0,1)' : null),
      observation: n === 0 ? '指数为 0 时函数值恒为 1。' : negative ? '负指数使函数在自变量为 0 处无定义，图像分成两支。' : `指数为${even ? '偶' : '奇'}数，图像${even ? '关于 y 轴对称' : '关于原点对称'}。`,
    }
  }
  if (activeType.value === 'exponential') {
    return {
      domain: '全体实数',
      range: '',
      rangeFormula: base.value === 1 ? '\\{1\\}' : '(0,+\\infty)',
      monotonicity: base.value > 1 ? '递增' : base.value < 1 ? '递减' : '常函数',
      monotonicityFormula: base.value > 1 ? 'a>1' : base.value < 1 ? '0<a<1' : 'y=1',
      asymptote: base.value === 1 ? '无' : '',
      asymptoteFormula: base.value === 1 ? null : 'y=0',
      intercepts: '无 x 轴交点',
      interceptsFormula: '(0,1)',
      observation: base.value === 1
        ? 'a=1 时退化为常函数 y=1；标准指数函数要求 a≠1。'
        : base.value > 1
          ? 'x 可取正、零、负值：x<0 时函数值在 0 与 1 之间，x=0 时函数值为 1，x>0 时函数值大于 1。'
          : 'x 可取正、零、负值：x<0 时函数值大于 1，x=0 时函数值为 1，x>0 时函数值在 0 与 1 之间。',
    }
  }
  if (activeType.value === 'logarithm') {
    return {
      domain: base.value === 1 ? '无定义（底数为 1）' : '',
      domainFormula: base.value === 1 ? null : 'x>0',
      range: base.value === 1 ? '无定义（a=1）' : '全体实数',
      monotonicity: base.value > 1 ? '递增（a>1）' : base.value < 1 ? '递减（0<a<1）' : '无定义（a=1）',
      asymptote: base.value === 1 ? '无' : '',
      asymptoteFormula: base.value === 1 ? null : 'x=0',
      intercepts: base.value === 1 ? '无（函数无定义）' : '无 y 轴交点',
      interceptsFormula: base.value === 1 ? null : '(1,0)',
      observation: base.value === 1 ? 'a=1 不满足对数函数的底数条件，对应图像不存在。' : '对数函数只在 x>0 时有定义，并经过点 (1, 0)。',
    }
  }
  if (activeType.value === 'reciprocal') {
    return {
      domain: '',
      domainFormula: 'x\\ne0',
      range: '',
      rangeFormula: coefficient.value === 0 ? '\\{0\\}' : 'y\\ne0',
      monotonicity: coefficient.value > 0 ? '在两区间分别递减' : coefficient.value < 0 ? '在两区间分别递增' : '常值为 0（x≠0）',
      asymptote: '',
      asymptoteFormula: coefficient.value === 0 ? 'y=0' : 'x=0,\\quad y=0',
      intercepts: coefficient.value === 0 ? 'x 轴（不含原点）' : '无',
      observation: '比例系数为正时两支在第一、三象限；为负时两支在第二、四象限。',
    }
  }
  if (activeType.value === 'square-root') {
    return { domain: '', domainFormula: 'x\\ge0', range: '', rangeFormula: 'y\\ge0', monotonicity: '递增', asymptote: '无', intercepts: '', interceptsFormula: '(0,0)', observation: '平方根函数与抛物线在第一象限部分互为反函数。' }
  }
  if (activeType.value === 'absolute') {
    return { domain: '全体实数', range: '', rangeFormula: 'y\\ge0', monotonicity: '在负半轴递减，在正半轴递增', asymptote: '无', intercepts: '', interceptsFormula: '(0,0)', observation: '图像的折点是最低点，关于 y 轴对称。' }
  }
  const period = fmt((activeType.value === 'tangent' || activeType.value === 'cotangent' ? Math.PI : 2 * Math.PI) / frequency.value)
  if (activeType.value === 'tangent') {
    return { domain: '', domainFormula: 'x\\ne\\frac{\\pi/2+k\\pi}{\\omega}', range: '全体实数', monotonicity: '在每个定义区间内递增', asymptote: '', asymptoteFormula: 'x=\\frac{\\pi/2+k\\pi}{\\omega}', intercepts: '', interceptsFormula: '(k\\pi/\\omega,0)', observation: `周期为 ${period}（弧度）；图像在每条竖直渐近线两侧分别延伸。` }
  }
  if (activeType.value === 'cotangent') {
    return { domain: '', domainFormula: 'x\\ne\\frac{k\\pi}{\\omega}', range: '全体实数', monotonicity: '在每个定义区间内递减', asymptote: '', asymptoteFormula: 'x=\\frac{k\\pi}{\\omega}', intercepts: '', interceptsFormula: '((\\pi/2+k\\pi)/\\omega,0)', observation: `周期为 ${period}（弧度）；图像在每条竖直渐近线两侧分别延伸。` }
  }
  if (activeType.value === 'secant' || activeType.value === 'cosecant') {
    const secant = activeType.value === 'secant'
    return {
      domain: '',
      domainFormula: secant ? 'x\\ne\\frac{\\pi/2+k\\pi}{\\omega}' : 'x\\ne\\frac{k\\pi}{\\omega}',
      range: '',
      rangeFormula: '(-\\infty,-1]\\cup[1,+\\infty)',
      monotonicity: '周期变化',
      asymptote: '',
      asymptoteFormula: secant ? 'x=\\frac{\\pi/2+k\\pi}{\\omega}' : 'x=\\frac{k\\pi}{\\omega}',
      intercepts: '无',
      observation: `${secant ? '正割' : '余割'}函数分别是余弦、正弦函数的倒数，周期为 ${fmt(2 * Math.PI / frequency.value)}（弧度）。`,
    }
  }
  const cosine = activeType.value === 'cosine'
  return {
    domain: '全体实数',
    range: '',
    rangeFormula: '[-1,1]',
    monotonicity: '周期变化',
    asymptote: '无',
    intercepts: '',
    interceptsFormula: cosine ? '((\\pi/2+k\\pi)/\\omega,0)' : '(k\\pi/\\omega,0)',
    observation: `${cosine ? '余弦' : '正弦'}函数周期为 ${period}（弧度），函数值始终在 -1 与 1 之间。`,
  }
})
const presets = computed(() => {
  if (activeType.value === 'power') return [
    { label: 'n=2', apply: () => { exponent.value = 2 } },
    { label: 'n=3', apply: () => { exponent.value = 3 } },
    { label: 'n=-1', apply: () => { exponent.value = -1 } },
  ]
  if (activeType.value === 'exponential' || activeType.value === 'logarithm') return [
    { label: '底数 2', apply: () => { base.value = 2 } },
    { label: '底数 0.5', apply: () => { base.value = 0.5 } },
    { label: '底数 10', apply: () => { base.value = 10 } },
    { label: '底数 e', apply: () => { base.value = Math.E } },
  ]
  if (activeType.value === 'reciprocal') return [
    { label: 'k=1', apply: () => { coefficient.value = 1 } },
    { label: 'k=-1', apply: () => { coefficient.value = -1 } },
    { label: 'k=2', apply: () => { coefficient.value = 2 } },
  ]
  if (['sine', 'cosine', 'tangent', 'cotangent', 'secant', 'cosecant'].includes(activeType.value)) {
    const fn = { sine: 'sin', cosine: 'cos', tangent: 'tan', cotangent: 'cot', secant: 'sec', cosecant: 'csc' }[activeType.value]
    return [
      { label: `${fn} x`, apply: () => { frequency.value = 1 } },
      { label: `${fn} 2x`, apply: () => { frequency.value = 2 } },
    ]
  }
  return []
})

function toSvgX(x) { return pad + ((x - xMin) / (xMax - xMin)) * plotW }
function toSvgY(y) { return pad + ((yMax - y) / (yMax - yMin)) * plotH }
function fromSvgX(sx) { return xMin + ((sx - pad) / plotW) * (xMax - xMin) }
function inViewX(x) { return x >= xMin && x <= xMax }
function inViewY(y) { return y >= yMin && y <= yMax }
function fmt(n) {
  if (!Number.isFinite(n)) return '—'
  const rounded = Math.round(n * 100) / 100
  if (Math.abs(rounded - Math.round(rounded)) < 1e-9) return String(Math.round(rounded))
  return rounded.toFixed(2).replace(/\.?0+$/, '')
}
function pathFor(type, parameter) {
  const commands = []
  let penDown = false
  const steps = 800
  for (let index = 0; index <= steps; index++) {
    const x = xMin + (index / steps) * (xMax - xMin)
    const y = evaluateFunction(type, x, parameter)
    if (!Number.isFinite(y) || Math.abs(y) > 24) {
      penDown = false
      continue
    }
    const command = penDown ? 'L' : 'M'
    commands.push(`${command}${toSvgX(x).toFixed(2)},${toSvgY(y).toFixed(2)}`)
    penDown = true
  }
  return commands.join(' ')
}
function setParameter(value) {
  if (activeType.value === 'power') exponent.value = value
  else if (activeType.value === 'exponential' || activeType.value === 'logarithm') base.value = value
  else if (activeType.value === 'reciprocal') coefficient.value = value
  else if (['sine', 'cosine', 'tangent', 'cotangent', 'secant', 'cosecant'].includes(activeType.value)) frequency.value = value
}
function applyFormula() {
  const parsed = parseFunctionFormula(formulaDraft.value)
  if (!parsed) {
    formulaError.value = '暂不支持该表达式。幂指数需为 -3 到 5 的整数，底数需在 0.2 到 10 之间（对数底数不能为 1），比例系数绝对值不超过 5，角频率需在 0.5 到 3 之间。'
    return
  }
  activeType.value = parsed.type
  setParameter(parsed.parameter)
  formulaError.value = ''
  hover.value = null
}
function onMouseMove(event) {
  const rect = event.currentTarget.getBoundingClientRect()
  const sx = ((event.clientX - rect.left) / rect.width) * W
  const x = fromSvgX(sx)
  if (x < xMin || x > xMax) { hover.value = null; return }
  const y = evaluateFunction(activeType.value, x, currentParameter.value)
  if (!Number.isFinite(y) || y < yMin || y > yMax) { hover.value = null; return }
  hover.value = { x, y, sx: toSvgX(x), sy: toSvgY(y) }
}
</script>

<style scoped>
.page { display: flex; flex-direction: column; gap: 20px; }
.page-badge { margin-bottom: 10px; }
.page-header h1 { margin: 0 0 8px; color: #1a2540; font-size: 28px; font-weight: 800; display: flex; align-items: baseline; gap: 14px; flex-wrap: wrap; }
.formula-title { color: #6b7ea8; font: italic 600 18px "Times New Roman", Georgia, serif; }
.page-desc { max-width: 900px; margin: 0; color: var(--muted); font-size: 14px; line-height: 1.75; }
.function-tabs { display: flex; flex-wrap: wrap; gap: 6px; padding: 8px; }
.function-tab { border: 1px solid transparent; border-radius: 8px; padding: 8px 14px; background: transparent; color: var(--muted); font-size: 13px; }
.function-tab:hover { background: #f5f7fb; color: var(--text); }
.function-tab.active { border-color: #c9d8fb; background: var(--primary-light); color: var(--primary); font-weight: 700; }
.equation-editor { padding: 16px 20px; }
.editor-label { display: block; margin-bottom: 8px; color: var(--text); font-size: 13px; font-weight: 700; }
.editor-row { display: flex; align-items: center; gap: 10px; }
.equation-prefix { color: #52627a; font-family: var(--mono); font-weight: 700; white-space: nowrap; }
.editor-row input { flex: 1; min-width: 100px; padding: 9px 11px; border: 1px solid var(--border); border-radius: 8px; outline: none; background: #fbfcfe; color: var(--text); font: 14px var(--mono); }
.editor-row input:focus { border-color: #9ab4f5; box-shadow: 0 0 0 3px rgba(79,125,243,.12); }
.editor-row input[aria-invalid="true"] { border-color: #ef9a9a; }
.editor-hint, .editor-local-note { margin: 7px 0 0; color: var(--muted); font-size: 12px; line-height: 1.5; }
.editor-local-note { color: #0d9a6a; }
.editor-error { margin: 7px 0 0; color: #c24141; font-size: 12px; }
.layout { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(320px, 1fr); gap: 20px; align-items: start; }
.viz { min-width: 0; padding: 20px; }
.viz-head { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-bottom: 14px; }
.viz-title { color: var(--text); font-size: 15px; font-weight: 700; }
.mode-note { color: #8a96a8; font-size: 12px; }
.check-label { display: inline-flex; align-items: center; gap: 7px; color: var(--muted); font-size: 12px; cursor: pointer; }
.check-label input { width: 15px; height: 15px; accent-color: var(--primary); }
.svg-wrap { overflow: hidden; width: 100%; border: 1px solid #e8ecf2; border-radius: 10px; background: #fbfcfe; }
.plot { display: block; width: 100%; height: auto; }
.grid-lines line { stroke: #edf1f6; stroke-width: 1; }
.axis { stroke: #aab9cf; stroke-width: 1.5; }
.axis-label, .origin-label, .tick-label { fill: #8190a5; font-size: 11px; }
.axis-label { font-size: 13px; font-style: italic; }
.origin-label { fill: #97a5b6; }
.tick { stroke: #b7c5d8; stroke-width: 1; }
.curve { fill: none; stroke: #4f7df3; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
.inverse-curve { fill: none; stroke: #f59e0b; stroke-width: 2.5; stroke-dasharray: 7 5; stroke-linecap: round; }
.symmetry-line { stroke: #d7dee9; stroke-width: 1.5; stroke-dasharray: 4 5; }
.asymptote { stroke: #10b981; stroke-width: 1.5; stroke-dasharray: 6 5; opacity: .8; }
.asymptote-label { fill: #0d9a6a; font-size: 11px; }
.guide { stroke: #94a3b8; stroke-width: 1; stroke-dasharray: 4 3; }
.hover-point { fill: #4f7df3; stroke: white; stroke-width: 2; }
.tooltip { fill: rgba(31,42,68,.92); }
.tooltip-text { fill: #e4ecfc; font-size: 10px; }
.formula-bar { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; margin-top: 14px; padding: 12px 16px; border: 1px solid #edf0f5; border-radius: 10px; background: #f6f8fc; }
.formula-label { color: var(--muted); font-size: 13px; font-weight: 600; }
.formula-main { color: #2f5fd6; font: 700 22px "Times New Roman", Georgia, serif; letter-spacing: .3px; }
.inverse-legend { display: inline-flex; align-items: center; gap: 5px; color: #b77908; font-size: 12px; }
.inverse-legend i { width: 16px; border-top: 2px dashed #f59e0b; }
.controls { display: flex; flex-direction: column; gap: 16px; }
.control-card { padding: 20px; }
.section-title { display: flex; align-items: center; gap: 8px; margin: 0 0 14px; color: var(--text); font-size: 14px; font-weight: 700; }
.section-title .dot { width: 8px; height: 8px; border-radius: 50%; background: var(--primary); }
.section-title .dot.green { background: #10b981; }
.section-title .dot.amber { background: #f59e0b; }
.control { margin-bottom: 16px; }
.control-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 8px; }
.control-head label { color: var(--text); font-size: 14px; font-weight: 700; }
.control-val { min-width: 52px; padding: 2px 8px; border-radius: 6px; background: #f3f6fb; color: var(--primary); font: 700 14px var(--mono); text-align: right; }
.control-hint { margin-top: 6px; color: #8593a6; font-size: 12px; line-height: 1.6; }
.static-hint { margin-bottom: 14px; }
.presets { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; padding-top: 14px; border-top: 1px dashed var(--border); }
.presets-label { color: var(--muted); font-size: 12px; font-weight: 600; }
.props { display: flex; flex-direction: column; }
.prop { display: flex; justify-content: space-between; gap: 14px; padding: 10px 0; border-bottom: 1px solid #f0f3f7; font-size: 13px; }
.prop:first-child { padding-top: 0; }
.prop:last-child { padding-bottom: 0; border-bottom: 0; }
.prop-k { flex-shrink: 0; color: var(--muted); }
.prop-v { color: var(--text); font-weight: 600; text-align: right; }
.insight { border-color: #f5ead6; background: #fffcf5; }
.insight-list { margin: 0; padding-left: 18px; color: #5f5a4a; font-size: 13px; line-height: 1.8; }
.insight-list li { margin-bottom: 6px; }
.insight-list li:last-child { margin-bottom: 0; }
@media (max-width: 1100px) { .layout { grid-template-columns: 1fr; } }
@media (max-width: 640px) {
  .page-header h1 { font-size: 22px; }
  .function-tabs { gap: 2px; }
  .function-tab { padding: 7px 10px; }
  .formula-main { font-size: 18px; }
  .equation-editor { padding: 14px; }
  .editor-row { flex-wrap: wrap; }
  .editor-row input { flex-basis: calc(100% - 60px); }
  .editor-row .btn { margin-left: auto; }
}
</style>
