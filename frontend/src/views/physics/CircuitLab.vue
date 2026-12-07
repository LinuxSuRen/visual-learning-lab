<template>
  <div class="page circuit-page">
    <div class="page-header">
      <span class="pill physics">物理 · 初中电学</span>
      <h1>电路与欧姆定律</h1>
      <p class="page-desc">搭建串联、并联或混联电路，观察电压、电流和功率的变化。</p>
    </div>

    <ParameterAnimation :parameters="demoParameters" />
    <div class="layout">
      <div class="visual-column">
        <div class="card viz">
          <div class="viz-heading"><strong>电路示意图</strong><span>理想直流电源 · 闭合电路</span></div>
          <svg :viewBox="`0 0 ${diagramWidth} 320`" class="plot" role="img" aria-label="由电源和电阻构成的串并联电路示意图">
            <rect :width="diagramWidth" height="320" rx="12" fill="#fbfcfe"/>
            <path :d="`M 70 80 V 157 M 70 178 V 280 H ${diagramWidth - 60} V 80`" fill="none" stroke="#71839a" stroke-width="3"/>
            <line x1="52" y1="157" x2="88" y2="157" stroke="#f59e0b" stroke-width="4"/>
            <line x1="59" y1="178" x2="81" y2="178" stroke="#f59e0b" stroke-width="4"/>
            <text x="20" y="146" fill="#b45309" font-size="13">+ {{ voltage }} V</text>
            <text x="38" y="190" fill="#b45309" font-size="13">−</text>
            <g v-for="(group, groupIndex) in groups" :key="group.id" :transform="`translate(${110 + groupIndex * 170}, 80)`">
              <line x1="-40" y1="0" x2="0" y2="0" stroke="#71839a" stroke-width="3"/>
              <line x1="0" y1="0" x2="0" :y2="(group.branches.length - 1) * 55" stroke="#71839a" stroke-width="3"/>
              <line x1="130" y1="0" x2="130" :y2="(group.branches.length - 1) * 55" stroke="#71839a" stroke-width="3"/>
              <g v-for="(branch, branchIndex) in group.branches" :key="branch.id" :transform="`translate(0, ${branchIndex * 55})`">
                <line x1="0" y1="0" x2="34" y2="0" stroke="#71839a" stroke-width="3"/>
                <rect x="34" y="-15" width="62" height="30" rx="5" fill="#e8efff" stroke="#4f7df3" stroke-width="2"/>
                <line x1="96" y1="0" x2="130" y2="0" stroke="#71839a" stroke-width="3"/>
                <text x="65" y="5" text-anchor="middle" fill="#315db6" font-size="12">R{{ branch.id }} {{ branch.resistance }}Ω</text>
                <text x="65" y="30" text-anchor="middle" fill="#0d9a6a" font-size="11">{{ results.groups[groupIndex].branches[branchIndex].current.toFixed(2) }} A</text>
              </g>
            </g>
            <line :x1="110 + groups.length * 170 - 40" y1="80" :x2="diagramWidth - 60" y2="80" stroke="#71839a" stroke-width="3"/>
            <text :x="diagramWidth / 2" y="306" text-anchor="middle" fill="#6b7a90" font-size="13">总电流 {{ results.current.toFixed(2) }} A</text>
          </svg>
          <p class="diagram-note">每一组内部的电阻并联，各组之间串联。电阻为理想元件，导线电阻忽略不计。</p>
        </div>

        <div class="card breakdown">
          <h3 class="section-title"><span class="dot green"></span>各部分的电压与电流</h3>
          <div v-for="(group, groupIndex) in groups" :key="group.id" class="group-results">
            <strong>第 {{ groupIndex + 1 }} 组：{{ results.groups[groupIndex].voltage.toFixed(2) }} V，等效电阻 {{ results.groups[groupIndex].resistance.toFixed(2) }} Ω</strong>
            <div v-for="(branch, branchIndex) in group.branches" :key="branch.id" class="branch-result">
              R{{ branch.id }}：{{ branch.resistance }} Ω · {{ results.groups[groupIndex].branches[branchIndex].current.toFixed(2) }} A · {{ results.groups[groupIndex].branches[branchIndex].power.toFixed(2) }} W
            </div>
          </div>
        </div>
      </div>

      <div class="controls">
        <div class="card control-card">
          <h3 class="section-title"><span class="dot"></span>电源与预设</h3>
          <RangeRow label="电压 U" v-model="voltage" :min="1" :max="24" :step="1" unit="V"/>
          <div class="actions">
            <button type="button" class="btn sm" @click="loadPreset([[10], [20]])">串联</button>
            <button type="button" class="btn sm" @click="loadPreset([[10, 20]])">并联</button>
            <button type="button" class="btn sm" @click="loadPreset([[10, 20], [10]])">混联</button>
          </div>
        </div>
        <div class="card control-card">
          <h3 class="section-title"><span class="dot"></span>自定义电路</h3>
          <p class="help">添加串联组或组内并联支路；最多 4 组，每组最多 3 条支路。</p>
          <div v-for="(group, groupIndex) in groups" :key="group.id" class="editor-group">
            <div class="editor-heading">
              <strong>第 {{ groupIndex + 1 }} 组{{ group.branches.length > 1 ? '（并联）' : '' }}</strong>
              <button type="button" class="btn sm" :disabled="groups.length === 1" :aria-label="`删除第 ${groupIndex + 1} 组`" @click="removeGroup(groupIndex)">删除组</button>
            </div>
            <div v-for="(branch, branchIndex) in group.branches" :key="branch.id" class="branch-editor">
              <RangeRow :label="`R${branch.id}`" v-model="branch.resistance" :min="1" :max="100" :step="1" unit="Ω"/>
              <button type="button" class="btn sm" :disabled="group.branches.length === 1" :aria-label="`删除 R${branch.id}`" @click="group.branches.splice(branchIndex, 1)">删除</button>
            </div>
            <button type="button" class="btn sm" :disabled="group.branches.length >= 3" @click="addBranch(group)">添加并联支路</button>
          </div>
          <button type="button" class="btn sm" :disabled="groups.length >= 4" @click="addGroup">添加串联组</button>
        </div>
        <div class="card control-card">
          <h3 class="section-title"><span class="dot green"></span>整体结果</h3>
          <div class="prop"><span>等效电阻</span><b>{{ results.totalResistance.toFixed(2) }} Ω</b></div>
          <div class="prop"><span>总电流</span><b>{{ results.current.toFixed(2) }} A</b></div>
          <div class="prop"><span>总功率</span><b>{{ results.power.toFixed(2) }} W</b></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, toRef } from 'vue'
import RangeRow from '../../components/RangeRow.vue'
import ParameterAnimation from '../../components/ParameterAnimation.vue'
import { calculateCircuit } from './circuit.js'

const voltage = ref(12)
let nextBranchId = 1
let nextGroupId = 1
const makeBranch = resistance => ({ id: nextBranchId++, resistance })
const makeGroup = resistances => ({ id: nextGroupId++, branches: resistances.map(makeBranch) })
const groups = ref([makeGroup([20])])
const demoParameters = computed(() => [
  { label: '电压 U', state: voltage, min: 1, max: 24, step: 1 },
  ...groups.value.flatMap(group => group.branches.map(branch => ({
    label: `R${branch.id}`, state: toRef(branch, 'resistance'), min: 1, max: 100, step: 1,
  }))),
])
const results = computed(() => calculateCircuit(voltage.value, groups.value.map(group => group.branches.map(branch => branch.resistance))))
const diagramWidth = computed(() => 110 + groups.value.length * 170 + 30)

function loadPreset(resistances) {
  nextBranchId = 1
  nextGroupId = 1
  groups.value = resistances.map(makeGroup)
}
function addGroup() {
  groups.value.push(makeGroup([10]))
}
function removeGroup(index) {
  groups.value.splice(index, 1)
}
function addBranch(group) {
  group.branches.push(makeBranch(10))
}
</script>

<style scoped>
.visual-column, .controls { display: flex; flex-direction: column; gap: 16px; }
.viz-heading { display: flex; justify-content: space-between; gap: 10px; margin-bottom: 12px; }
.viz-heading span, .help, .diagram-note { color: var(--muted); font-size: 13px; }
.diagram-note { margin: 12px 0 0; }
.breakdown { padding: 20px; }
.group-results { padding: 10px 0; border-top: 1px solid var(--border); font-size: 13px; }
.branch-result { padding-top: 5px; color: var(--muted); }
.actions { display: flex; gap: 8px; flex-wrap: wrap; }
.help { margin: 0 0 14px; }
.editor-group { border-top: 1px solid var(--border); padding: 14px 0; }
.editor-heading { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 12px; font-size: 14px; }
.branch-editor { display: flex; gap: 10px; align-items: center; }
.branch-editor .control { flex: 1; min-width: 0; }
button:disabled { opacity: .45; cursor: not-allowed; }
@media (max-width: 640px) { .viz-heading { flex-direction: column; } }
</style>
