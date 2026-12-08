<template>
  <div class="home">
    <section class="hero card">
      <div class="hero-text">
        <p class="eyebrow">面向中学理科的开源学习工具</p>
        <h1>把抽象知识，变成<span class="hl">看得见</span>的过程</h1>
        <p class="hero-desc">
          通过交互式图形，直观理解数学、物理中的核心概念。拖动参数、观察变化、建立直觉——
          让公式和定理不再只是纸上的符号。
        </p>
        <div class="hero-actions">
          <router-link to="/math/parabola" class="btn primary">开始探索</router-link>
          <a class="btn" href="https://github.com/LinuxSuRen/visual-learning-lab" target="_blank" rel="noreferrer">查看源码</a>
        </div>
        <div class="hero-stats">
          <div class="stat">
            <div class="stat-num">19</div>
            <div class="stat-label">互动场景</div>
          </div>
          <div class="stat">
            <div class="stat-num">5</div>
            <div class="stat-label">学科覆盖</div>
          </div>
          <div class="stat">
            <div class="stat-num">∞</div>
            <div class="stat-label">可调参数</div>
          </div>
        </div>
      </div>
      <div class="hero-visual">
        <svg viewBox="0 0 420 320" class="hero-svg" aria-label="示意图">
          <defs>
            <linearGradient id="hg1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style="stop-color:#4f7df3;stop-opacity:0.18" />
              <stop offset="100%" style="stop-color:#7c5cfc;stop-opacity:0.06" />
            </linearGradient>
            <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e8edf5" stroke-width="1"/>
            </pattern>
          </defs>
          <rect x="0" y="0" width="420" height="320" rx="16" fill="url(#grid)"/>
          <rect x="0" y="0" width="420" height="320" rx="16" fill="url(#hg1)"/>
          <!-- axes -->
          <line x1="40" y1="200" x2="390" y2="200" stroke="#b8c7de" stroke-width="1.5"/>
          <line x1="210" y1="30" x2="210" y2="290" stroke="#b8c7de" stroke-width="1.5"/>
          <polyline points="385,195 390,200 385,205" fill="none" stroke="#b8c7de" stroke-width="1.5"/>
          <polyline points="205,35 210,30 215,35" fill="none" stroke="#b8c7de" stroke-width="1.5"/>
          <text x="378" y="218" font-size="13" fill="#8a96a8" font-style="italic">x</text>
          <text x="220" y="42" font-size="13" fill="#8a96a8" font-style="italic">y</text>
          <text x="200" y="218" font-size="12" fill="#9aa6b8">O</text>
          <!-- parabola y = 0.012*(x-210)^2 + 60 => vertex at (210,60) -->
          <path d="M 70 295 Q 140 95 210 60 Q 280 95 350 295" stroke="#4f7df3" stroke-width="3" fill="none" stroke-linecap="round"/>
          <!-- fill under parabola area hint -->
          <path d="M 70 295 Q 140 95 210 60 Q 280 95 350 295 L 350 295 L 70 295 Z" fill="#4f7df3" opacity="0.05"/>
          <!-- vertex point -->
          <circle cx="210" cy="60" r="5" fill="#f59e0b"/>
          <text x="222" y="58" font-size="13" fill="#b45309" font-weight="600">顶点 (0, 2)</text>
          <!-- symmetric points -->
          <circle cx="140" cy="119" r="4" fill="#4f7df3"/>
          <circle cx="280" cy="119" r="4" fill="#4f7df3"/>
          <line x1="140" y1="119" x2="280" y2="119" stroke="#4f7df3" stroke-width="1" stroke-dasharray="5 4" opacity="0.6"/>
          <text x="108" y="115" font-size="11" fill="#5a7bd8">A(-2,0)</text>
          <text x="286" y="115" font-size="11" fill="#5a7bd8">B(2,0)</text>
          <!-- axis of symmetry -->
          <line x1="210" y1="45" x2="210" y2="280" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="6 4" opacity="0.7"/>
          <text x="216" y="278" font-size="11" fill="#d97706">对称轴 x=0</text>
          <!-- annotation bubble -->
          <g transform="translate(292,150)">
            <rect x="0" y="0" width="112" height="44" rx="10" fill="white" stroke="#e3e8f2" />
            <text x="12" y="18" font-size="11" fill="#6b7a90">y = -0.5x² + 2</text>
            <text x="12" y="35" font-size="10" fill="#10b981">向下开口 · a &lt; 0</text>
          </g>
          <!-- decorative small lens -->
          <g transform="translate(72,70)">
            <ellipse cx="0" cy="0" rx="10" ry="28" fill="rgba(16,185,129,0.08)" stroke="#10b981" stroke-width="1.5"/>
            <line x1="-30" y1="0" x2="30" y2="0" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
            <circle cx="-18" cy="0" r="2" fill="#f59e0b"/>
            <text x="-24" y="44" font-size="9" fill="#8a96a8">透镜</text>
          </g>
        </svg>
      </div>
    </section>

    <section class="section">
      <div class="section-header">
        <h2>选择一个场景开始</h2>
        <p class="muted">每个场景都可以实时调节参数，观察图形与数值的联动变化</p>
      </div>

      <div class="cards">
        <router-link to="/math/linear" class="scene-card card">
          <div class="scene-icon math-bg">
            <svg viewBox="0 0 64 64" width="40" height="40" fill="none">
              <line x1="10" y1="44" x2="54" y2="44" stroke="#8aa8f5" stroke-width="1.5"/>
              <line x1="32" y1="10" x2="32" y2="54" stroke="#8aa8f5" stroke-width="1.5"/>
              <line x1="12" y1="50" x2="52" y2="18" stroke="#4f7df3" stroke-width="2.5" stroke-linecap="round"/>
              <circle cx="32" cy="34" r="2.5" fill="#f59e0b"/>
            </svg>
          </div>
          <div class="scene-body">
            <div class="scene-meta">
              <span class="pill math">数学</span>
              <span class="scene-tag">初中函数</span>
            </div>
            <h3>一次函数</h3>
            <p>调节斜率 k 与截距 b，理解直线倾斜、升降、平移与交点的变化规律。</p>
            <div class="scene-footer">
              <span class="learn-more">进入实验 <span class="arrow">→</span></span>
            </div>
          </div>
        </router-link>

        <router-link to="/math/parabola" class="scene-card card">
          <div class="scene-icon math-bg">
            <svg viewBox="0 0 64 64" width="40" height="40" fill="none">
              <line x1="10" y1="44" x2="54" y2="44" stroke="#8aa8f5" stroke-width="1.5"/>
              <line x1="32" y1="10" x2="32" y2="54" stroke="#8aa8f5" stroke-width="1.5"/>
              <path d="M 14 18 Q 32 70 50 18" stroke="#4f7df3" stroke-width="2.5" stroke-linecap="round"/>
              <circle cx="32" cy="44" r="2.5" fill="#f59e0b"/>
            </svg>
          </div>
          <div class="scene-body">
            <div class="scene-meta">
              <span class="pill math">数学</span>
              <span class="scene-tag">初中函数</span>
            </div>
            <h3>二次函数抛物线</h3>
            <p>调节 a、b、c，理解开口方向、顶点、对称轴与零点的关系。支持顶点式与一般式切换。</p>
            <div class="scene-footer">
              <span class="learn-more">进入实验 <span class="arrow">→</span></span>
            </div>
          </div>
        </router-link>

        <router-link to="/math/functions" class="scene-card card">
          <div class="scene-icon math-bg">
            <svg viewBox="0 0 64 64" width="40" height="40" fill="none" aria-hidden="true">
              <line x1="9" y1="44" x2="55" y2="44" stroke="#8aa8f5" stroke-width="1.5"/>
              <line x1="32" y1="10" x2="32" y2="55" stroke="#8aa8f5" stroke-width="1.5"/>
              <path d="M12 41 C20 40 22 36 26 28 C31 17 34 15 51 12" stroke="#4f7df3" stroke-width="2.5" stroke-linecap="round"/>
              <path d="M13 18 C24 20 29 27 32 32 C36 39 42 43 52 45" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="scene-body">
            <div class="scene-meta">
              <span class="pill math">数学</span>
              <span class="scene-tag">初高中函数</span>
            </div>
            <h3>常见函数图像</h3>
            <p>探索幂函数、指数函数、对数函数、反比例函数等图像，比较定义域、单调性与渐近线。</p>
            <div class="scene-footer">
              <span class="learn-more">进入实验 <span class="arrow">→</span></span>
            </div>
          </div>
        </router-link>

        <router-link to="/math/geometry" class="scene-card card">
          <div class="scene-icon geo-bg">
            <svg viewBox="0 0 64 64" width="40" height="40" fill="none">
              <polygon points="16,46 32,18 48,46" stroke="#7c5cfc" stroke-width="2.2" fill="rgba(124,92,252,0.08)"/>
              <polygon points="22,46 38,18 54,46" stroke="#a78bfa" stroke-width="1.5" fill="none" stroke-dasharray="4 3"/>
              <path d="M 50 24 A 10 10 0 0 1 56 36" stroke="#f59e0b" stroke-width="1.5" fill="none"/>
            </svg>
          </div>
          <div class="scene-body">
            <div class="scene-meta">
              <span class="pill math">数学</span>
              <span class="scene-tag">初中几何</span>
            </div>
            <h3>几何图形变换</h3>
            <p>探索三角形的平移、旋转、轴对称，直观感受全等变换中图形性质的不变与变化。</p>
            <div class="scene-footer">
              <span class="learn-more">进入实验 <span class="arrow">→</span></span>
            </div>
          </div>
        </router-link>

        <router-link to="/math/pythagorean" class="scene-card card">
          <div class="scene-icon math-bg">
            <svg viewBox="0 0 64 64" width="40" height="40" fill="none">
              <polygon points="18,46 46,46 18,18" stroke="#4f7df3" stroke-width="2.2" fill="rgba(79,125,243,0.08)"/>
              <rect x="18" y="46" width="10" height="10" stroke="#10b981" stroke-width="1.5" fill="rgba(16,185,129,0.12)"/>
              <rect x="8" y="18" width="10" height="28" stroke="#4f7df3" stroke-width="1.2" fill="rgba(79,125,243,0.06)"/>
              <text x="38" y="30" font-size="10" fill="#d97706" font-weight="700">c²</text>
            </svg>
          </div>
          <div class="scene-body">
            <div class="scene-meta">
              <span class="pill math">数学</span>
              <span class="scene-tag">初中几何</span>
            </div>
            <h3>勾股定理</h3>
            <p>通过面积拼接直观理解 <MathFormula formula="a^2+b^2=c^2" />，拖动直角边观察斜边与面积关系。</p>
            <div class="scene-footer">
              <span class="learn-more">进入实验 <span class="arrow">→</span></span>
            </div>
          </div>
        </router-link>

        <router-link to="/math/congruent-triangles" class="scene-card card">
          <div class="scene-icon geo-bg">
            <svg viewBox="0 0 64 64" width="40" height="40" fill="none">
              <polygon points="14,46 30,18 46,46" stroke="#4f7df3" stroke-width="2.2" fill="rgba(79,125,243,0.08)"/>
              <polygon points="20,46 36,18 52,46" stroke="#10b981" stroke-width="2.2" fill="rgba(16,185,129,0.08)"/>
            </svg>
          </div>
          <div class="scene-body">
            <div class="scene-meta">
              <span class="pill math">数学</span>
              <span class="scene-tag">初中几何</span>
            </div>
            <h3>全等三角形判定</h3>
            <p>通过调节边角条件，验证 SSS/SAS/ASA/AAS 判定，理解“什么条件才能确定全等”。</p>
            <div class="scene-footer">
              <span class="learn-more">进入实验 <span class="arrow">→</span></span>
            </div>
          </div>
        </router-link>

        <router-link to="/physics/lens" class="scene-card card">
          <div class="scene-icon phy-bg">
            <svg viewBox="0 0 64 64" width="40" height="40" fill="none">
              <line x1="6" y1="32" x2="58" y2="32" stroke="#9ac8b4" stroke-width="1.5"/>
              <ellipse cx="32" cy="32" rx="8" ry="20" stroke="#10b981" stroke-width="2" fill="rgba(16,185,129,0.08)"/>
              <path d="M 10 18 L 32 18 L 54 46" stroke="#f59e0b" stroke-width="1.5" fill="none"/>
              <path d="M 10 18 L 32 46 L 54 46" stroke="#f59e0b" stroke-width="1.5" fill="none" opacity="0.5"/>
              <circle cx="14" cy="32" r="2" fill="#4f7df3"/>
              <circle cx="50" cy="32" r="2" fill="#4f7df3"/>
            </svg>
          </div>
          <div class="scene-body">
            <div class="scene-meta">
              <span class="pill physics">物理</span>
              <span class="scene-tag">初中光学</span>
            </div>
            <h3>凸透镜成像规律</h3>
            <p>拖动物体位置，实时观察成像的大小、正倒与虚实，掌握“一倍焦距分虚实、二倍焦距分大小”。</p>
            <div class="scene-footer">
              <span class="learn-more">进入实验 <span class="arrow">→</span></span>
            </div>
          </div>
        </router-link>

        <router-link to="/physics/telescope" class="scene-card card">
          <div class="scene-icon phy-bg">
            <svg viewBox="0 0 64 64" width="40" height="40" fill="none" aria-hidden="true">
              <path d="M12 38L41 18L48 28L19 48Z" fill="rgba(16,185,129,0.12)" stroke="#10b981" stroke-width="2"/>
              <path d="M41 18L45 15L53 26L48 28M19 48L23 53" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
              <path d="M31 40L30 56M31 40L43 54" stroke="#8aa89b" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>
          <div class="scene-body">
            <div class="scene-meta"><span class="pill physics">物理</span><span class="scene-tag">光学</span></div>
            <h3>望远镜原理</h3>
            <p>调节物镜和目镜焦距，探索开普勒式望远镜的光路与角放大率。</p>
            <div class="scene-footer"><span class="learn-more">进入实验 <span class="arrow">→</span></span></div>
          </div>
        </router-link>

        <router-link to="/physics/lever" class="scene-card card">
          <div class="scene-icon phy-bg">
            <svg viewBox="0 0 64 64" width="40" height="40" fill="none">
              <line x1="10" y1="28" x2="54" y2="28" stroke="#b8925f" stroke-width="3" stroke-linecap="round"/>
              <polygon points="32,28 26,44 38,44" fill="#8a97aa"/>
              <line x1="18" y1="28" x2="18" y2="16" stroke="#4f7df3" stroke-width="2"/>
              <line x1="46" y1="28" x2="46" y2="20" stroke="#10b981" stroke-width="2"/>
              <circle cx="18" cy="14" r="2" fill="#4f7df3"/>
              <circle cx="46" cy="18" r="2" fill="#10b981"/>
            </svg>
          </div>
          <div class="scene-body">
            <div class="scene-meta">
              <span class="pill physics">物理</span>
              <span class="scene-tag">初中力学</span>
            </div>
            <h3>杠杆平衡</h3>
            <p>调节力和力臂，验证杠杆平衡条件 <MathFormula formula="F_1L_1=F_2L_2" />，理解省力、费力与等臂杠杆。</p>
            <div class="scene-footer">
              <span class="learn-more">进入实验 <span class="arrow">→</span></span>
            </div>
          </div>
        </router-link>

        <router-link to="/chemistry/ph" class="scene-card card">
          <div class="scene-icon chem-bg">
            <svg viewBox="0 0 64 64" width="40" height="40" fill="none">
              <path d="M24 12h16M28 12v12L18 48c-1 3 1 6 4 6h20c3 0 5-3 4-6L36 24V12" stroke="#f59e0b" stroke-width="2.2" fill="rgba(245,158,11,0.06)" stroke-linejoin="round"/>
              <path d="M22 42h20" stroke="#10b981" stroke-width="2.4" stroke-linecap="round"/>
              <circle cx="32" cy="34" r="3" fill="#4f7df3"/>
            </svg>
          </div>
          <div class="scene-body">
            <div class="scene-meta">
              <span class="pill chemistry">化学</span>
              <span class="scene-tag">初中化学</span>
            </div>
            <h3>pH 酸碱度与指示剂</h3>
            <p>调节 pH，观察酸碱分类、常见物质和石蕊、酚酞指示剂的颜色变化。</p>
            <div class="scene-footer">
              <span class="learn-more">进入实验 <span class="arrow">→</span></span>
            </div>
          </div>
        </router-link>

        <router-link to="/math/circle" class="scene-card card">
          <div class="scene-icon geo-bg"><div class="new-scene-symbol">◯</div></div>
          <div class="scene-body">
            <div class="scene-meta"><span class="pill math">数学</span><span class="scene-tag">圆与几何</span></div>
            <h3>圆与圆周角</h3>
            <p>观察半径、圆周角、圆周长和扇形面积的关系。</p>
            <div class="scene-footer"><span class="learn-more">进入实验 <span class="arrow">→</span></span></div>
          </div>
        </router-link>

        <router-link to="/math/statistics" class="scene-card card">
          <div class="scene-icon math-bg"><div class="new-scene-symbol">▥</div></div>
          <div class="scene-body">
            <div class="scene-meta"><span class="pill math">数学</span><span class="scene-tag">概率统计</span></div>
            <h3>概率统计</h3>
            <p>调节数据，理解平均数、中位数、众数与数据分布。</p>
            <div class="scene-footer"><span class="learn-more">进入实验 <span class="arrow">→</span></span></div>
          </div>
        </router-link>

        <router-link to="/physics/circuit" class="scene-card card">
          <div class="scene-icon phy-bg"><div class="new-scene-symbol">↯</div></div>
          <div class="scene-body">
            <div class="scene-meta"><span class="pill physics">物理</span><span class="scene-tag">初中电学</span></div>
            <h3>电路与欧姆定律</h3>
            <p>搭建串联、并联或混联电路，观察各支路电压、电流和功率的变化。</p>
            <div class="scene-footer"><span class="learn-more">进入实验 <span class="arrow">→</span></span></div>
          </div>
        </router-link>

        <router-link to="/physics/buoyancy" class="scene-card card">
          <div class="scene-icon phy-bg"><div class="new-scene-symbol">↓</div></div>
          <div class="scene-body">
            <div class="scene-meta"><span class="pill physics">物理</span><span class="scene-tag">浮力</span></div>
            <h3>浮力与阿基米德原理</h3>
            <p>比较浮力与重力，理解物体的漂浮、悬浮和下沉。</p>
            <div class="scene-footer"><span class="learn-more">进入实验 <span class="arrow">→</span></span></div>
          </div>
        </router-link>

        <router-link to="/physics/density-pressure" class="scene-card card">
          <div class="scene-icon phy-bg"><div class="new-scene-symbol">ρ</div></div>
          <div class="scene-body">
            <div class="scene-meta"><span class="pill physics">物理</span><span class="scene-tag">密度与压强</span></div>
            <h3>密度与压强</h3>
            <p>调节质量、体积、面积和深度，观察密度与压强变化。</p>
            <div class="scene-footer"><span class="learn-more">进入实验 <span class="arrow">→</span></span></div>
          </div>
        </router-link>

        <router-link to="/biology/population" class="scene-card card">
          <div class="scene-icon bio-bg"><div class="new-scene-symbol">◉</div></div>
          <div class="scene-body"><div class="scene-meta"><span class="pill biology">生物</span><span class="scene-tag">生态</span></div><h3>种群增长</h3><p>调节出生率、环境容纳量和时间，观察种群数量变化曲线。</p><div class="scene-footer"><span class="learn-more">进入实验 <span class="arrow">→</span></span></div></div>
        </router-link>

        <router-link to="/biology/photosynthesis" class="scene-card card">
          <div class="scene-icon bio-bg"><div class="new-scene-symbol">☀</div></div>
          <div class="scene-body"><div class="scene-meta"><span class="pill biology">生物</span><span class="scene-tag">光合作用</span></div><h3>光合作用速率</h3><p>调节光照、二氧化碳和温度，观察光合速率变化。</p><div class="scene-footer"><span class="learn-more">进入实验 <span class="arrow">→</span></span></div></div>
        </router-link>

        <router-link to="/geography/climate" class="scene-card card">
          <div class="scene-icon geo-bg"><div class="new-scene-symbol">△</div></div>
          <div class="scene-body"><div class="scene-meta"><span class="pill geography">地理</span><span class="scene-tag">自然地理</span></div><h3>气候与海拔</h3><p>调节海拔、纬度和降水，观察气温与气候带变化。</p><div class="scene-footer"><span class="learn-more">进入实验 <span class="arrow">→</span></span></div></div>
        </router-link>

        <router-link to="/geography/map-scale" class="scene-card card">
          <div class="scene-icon geo-bg"><div class="new-scene-symbol">1:1</div></div>
          <div class="scene-body"><div class="scene-meta"><span class="pill geography">地理</span><span class="scene-tag">地图</span></div><h3>地图比例尺</h3><p>调节比例尺分母和图上距离，换算实际距离。</p><div class="scene-footer"><span class="learn-more">进入实验 <span class="arrow">→</span></span></div></div>
        </router-link>
      </div>
    </section>

    <section class="section roadmap card">
      <div class="roadmap-inner">
        <div>
          <p class="eyebrow">下一阶段</p>
          <h2>接入大模型，让解题过程“画”出来</h2>
          <p class="muted roadmap-desc">
            未来将支持输入题目，由大模型分析解题思路，并自动生成对应的图形化、可视化讲解步骤，
            帮助学生真正理解“为什么这么解”。
          </p>
        </div>
        <div class="roadmap-features">
          <div class="rf-item"><span class="rf-dot"></span>题目解析与步骤拆解</div>
          <div class="rf-item"><span class="rf-dot"></span>自动生成动态演示</div>
          <div class="rf-item"><span class="rf-dot"></span>可交互的讲解过程</div>
          <div class="rf-item"><span class="rf-dot"></span>更多学科与知识点</div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import MathFormula from '../components/MathFormula.vue'
</script>

<style scoped>
.home { display: flex; flex-direction: column; gap: 28px; }

.hero {
  padding: 32px;
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
  gap: 28px;
  align-items: center;
  background: linear-gradient(180deg, #ffffff 0%, #f9fbff 100%);
  overflow: hidden;
}
.eyebrow {
  display: inline-block;
  font-size: 13px;
  font-weight: 700;
  color: var(--primary);
  background: var(--primary-light);
  padding: 5px 12px;
  border-radius: 999px;
  margin: 0 0 14px 0;
  letter-spacing: 0.3px;
}
.hero h1 {
  font-size: 36px;
  line-height: 1.25;
  margin: 0 0 16px 0;
  font-weight: 800;
  color: #1a2540;
  letter-spacing: -0.5px;
}
.hl {
  color: var(--primary);
  position: relative;
}
.hero-desc {
  font-size: 16px;
  color: #5f6f86;
  line-height: 1.8;
  margin: 0 0 24px 0;
  max-width: 560px;
}
.hero-actions {
  display: flex;
  gap: 12px;
  margin-bottom: 28px;
  flex-wrap: wrap;
}
.hero-stats {
  display: flex;
  gap: 32px;
  padding-top: 20px;
  border-top: 1px solid var(--border);
}
.stat-num {
  font-size: 26px;
  font-weight: 800;
  color: var(--text);
  line-height: 1;
  margin-bottom: 6px;
}
.stat-label {
  font-size: 13px;
  color: var(--muted);
}
.hero-visual {
  min-width: 0;
}
.hero-svg {
  width: 100%;
  height: auto;
  display: block;
  border-radius: 12px;
  border: 1px solid #e8ecf4;
  background: #fbfcfe;
}

.section-header {
  margin-bottom: 18px;
}
.section-header h2 {
  margin: 0 0 6px 0;
  font-size: 22px;
  font-weight: 800;
  color: #1a2540;
}
.section-header p { margin: 0; font-size: 14px; }

.cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}
.scene-card {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  color: inherit;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}
.scene-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(31, 42, 68, 0.1);
  border-color: #cfd9eb;
}
.scene-icon {
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid var(--border);
}
.math-bg { background: linear-gradient(180deg, #f0f5ff 0%, #f8faff 100%); }
.geo-bg { background: linear-gradient(180deg, #f5f2ff 0%, #faf9ff 100%); }
.phy-bg { background: linear-gradient(180deg, #effaf6 0%, #f7fcfa 100%); }
.chem-bg { background: linear-gradient(180deg, #fff7eb 0%, #fffbf5 100%); }
.bio-bg { background: linear-gradient(180deg, #eff9ea 0%, #f8fcf5 100%); }
.new-scene-symbol { font-size: 44px; font-weight: 800; color: #4f7df3; }
.scene-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
}
.scene-meta {
  display: flex;
  align-items: center;
  gap: 10px;
}
.scene-tag {
  font-size: 12px;
  color: #8a96a8;
}
.scene-body h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #1f2a44;
}
.scene-body p {
  margin: 0;
  font-size: 14px;
  color: #6b7a90;
  line-height: 1.75;
  flex: 1;
}
.scene-footer {
  margin-top: 6px;
}
.learn-more {
  font-size: 14px;
  font-weight: 600;
  color: var(--primary);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.arrow { transition: transform 0.18s ease; display: inline-block; }
.scene-card:hover .arrow { transform: translateX(4px); }

.roadmap {
  padding: 28px 32px;
  background: linear-gradient(135deg, #f7faff 0%, #f3f6ff 50%, #f6fbf9 100%);
}
.roadmap-inner {
  display: flex;
  justify-content: space-between;
  gap: 32px;
  align-items: flex-start;
}
.roadmap h2 {
  margin: 0 0 10px 0;
  font-size: 22px;
  font-weight: 800;
  color: #1a2540;
}
.roadmap-desc {
  margin: 0;
  font-size: 14px;
  line-height: 1.8;
  max-width: 640px;
}
.roadmap-features {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px 24px;
  flex-shrink: 0;
  padding-top: 8px;
}
.rf-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: #4a5872;
  white-space: nowrap;
}
.rf-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--primary);
  flex-shrink: 0;
}
.rf-item:nth-child(2) .rf-dot { background: #10b981; }
.rf-item:nth-child(3) .rf-dot { background: #f59e0b; }
.rf-item:nth-child(4) .rf-dot { background: #7c5cfc; }

@media (max-width: 1100px) {
  .hero { grid-template-columns: 1fr; }
  .hero-visual { max-width: 560px; }
  .cards { grid-template-columns: 1fr; }
  .roadmap-inner { flex-direction: column; }
}
@media (max-width: 640px) {
  .hero { padding: 22px; }
  .hero h1 { font-size: 28px; }
  .hero-stats { gap: 20px; }
  .roadmap { padding: 22px; }
  .roadmap-features { grid-template-columns: 1fr; }
}
</style>
