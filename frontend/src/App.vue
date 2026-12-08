<template>
  <div class="app-shell">
    <aside class="sidebar">
      <router-link to="/" class="brand">
        <img src="/logo.svg" alt="Logo" class="brand-logo" />
        <div class="brand-text">
          <div class="brand-name">可视化学习实验室</div>
          <div class="brand-sub">Visual Learning Lab</div>
        </div>
      </router-link>

      <nav class="nav">
        <div class="nav-group">
          <div class="nav-group-title">
            <span class="nav-icon math-icon">∑</span> 数学
          </div>
          <router-link to="/math/linear" class="nav-link">
            <span class="nav-dot"></span>
            一次函数
          </router-link>
          <router-link to="/math/parabola" class="nav-link">
            <span class="nav-dot"></span>
            二次函数抛物线
          </router-link>
          <router-link to="/math/functions" class="nav-link">
            <span class="nav-dot"></span>
            常见函数图像
          </router-link>
          <router-link to="/math/geometry" class="nav-link">
            <span class="nav-dot"></span>
            几何图形变换
          </router-link>
          <router-link to="/math/pythagorean" class="nav-link">
            <span class="nav-dot"></span>
            勾股定理
          </router-link>
          <router-link to="/math/congruent-triangles" class="nav-link">
            <span class="nav-dot"></span>
            全等三角形判定
          </router-link>
          <router-link to="/math/circle" class="nav-link">
            <span class="nav-dot"></span>
            圆与圆周角
          </router-link>
          <router-link to="/math/statistics" class="nav-link">
            <span class="nav-dot"></span>
            概率统计
          </router-link>
        </div>

        <div class="nav-group">
          <div class="nav-group-title">
            <span class="nav-icon physics-icon">⚛</span> 物理
          </div>
          <router-link to="/physics/lens" class="nav-link">
            <span class="nav-dot"></span>
            凸透镜成像
          </router-link>
          <router-link to="/physics/telescope" class="nav-link">
            <span class="nav-dot"></span>
            望远镜原理
          </router-link>
          <router-link to="/physics/lever" class="nav-link">
            <span class="nav-dot"></span>
            杠杆平衡
          </router-link>
          <router-link to="/physics/circuit" class="nav-link">
            <span class="nav-dot"></span>
            电路与欧姆定律
          </router-link>
          <router-link to="/physics/buoyancy" class="nav-link">
            <span class="nav-dot"></span>
            浮力与阿基米德原理
          </router-link>
          <router-link to="/physics/density-pressure" class="nav-link">
            <span class="nav-dot"></span>
            密度与压强
          </router-link>
        </div>

        <div class="nav-group">
          <div class="nav-group-title">
            <span class="nav-icon chem-icon">⌬</span> 化学
          </div>
          <router-link to="/chemistry/ph" class="nav-link">
            <span class="nav-dot"></span>
            pH 酸碱度与指示剂
          </router-link>
        </div>

        <div class="nav-group">
          <div class="nav-group-title"><span class="nav-icon bio-icon">◉</span> 生物</div>
          <router-link to="/biology/population" class="nav-link"><span class="nav-dot"></span>种群增长</router-link>
          <router-link to="/biology/photosynthesis" class="nav-link"><span class="nav-dot"></span>光合作用</router-link>
        </div>

        <div class="nav-group">
          <div class="nav-group-title"><span class="nav-icon geo-icon">◎</span> 地理</div>
          <router-link to="/geography/climate" class="nav-link"><span class="nav-dot"></span>气候与海拔</router-link>
          <router-link to="/geography/map-scale" class="nav-link"><span class="nav-dot"></span>地图比例尺</router-link>
        </div>
      </nav>

      <div class="sidebar-footer">
        <div class="footer-note">
          <span class="footer-badge">开源项目</span>
          <p>面向中学理科的交互式可视化学习工具</p>
        </div>
        <a class="github-link" href="https://github.com/LinuxSuRen/visual-learning-lab" target="_blank" rel="noreferrer">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
          </svg>
          GitHub
        </a>
      </div>
    </aside>

    <main class="main">
      <header class="topbar">
        <div class="topbar-left">
          <span class="crumb" v-if="$route.meta.title">
            <router-link to="/" class="crumb-home">首页</router-link>
            <span class="crumb-sep">/</span>
            <span class="crumb-current">{{ $route.meta.title }}</span>
          </span>
          <span class="crumb" v-else>
            <span class="crumb-current">首页</span>
          </span>
        </div>
        <div class="topbar-right">
          <GlobalSearch />
        </div>
      </header>
      <div class="content">
        <router-view />
      </div>
    </main>
  </div>
</template>

<script setup>
import GlobalSearch from './components/GlobalSearch.vue'
</script>

<style scoped>
.app-shell {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 260px;
  flex-shrink: 0;
  background: #fbfcff;
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  padding: 20px 16px;
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 8px 20px 8px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 18px;
  text-decoration: none;
  color: inherit;
}
.brand-logo {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
}
.brand-name {
  font-size: 16px;
  font-weight: 800;
  color: var(--text);
  line-height: 1.3;
}
.brand-sub {
  font-size: 11px;
  color: var(--muted);
  letter-spacing: 0.3px;
  margin-top: 2px;
}

.nav {
  flex: 1;
}
.nav-group {
  margin-bottom: 20px;
}
.nav-group-title {
  font-size: 13px;
  font-weight: 700;
  color: var(--muted);
  padding: 6px 10px;
  margin-bottom: 4px;
  display: flex;
  align-items: center;
  gap: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.nav-icon {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 700;
}
.math-icon { background: #e8f0ff; color: #4f7df3; }
.physics-icon { background: #e9fbf4; color: #10b981; }
.chem-icon { background: #fff4e5; color: #f59e0b; }
.bio-icon { background: #edf9e8; color: #4d9f32; }
.geo-icon { background: #edf7ff; color: #3b82c4; }

.nav-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 10px 10px 14px;
  margin: 2px 0;
  border-radius: 10px;
  color: #4a5872;
  font-size: 14px;
  text-decoration: none;
  transition: all 0.15s ease;
}
.nav-link:hover {
  background: #f0f4fb;
  color: var(--primary);
}
.nav-link.router-link-active {
  background: var(--primary-light);
  color: var(--primary);
  font-weight: 600;
}
.nav-link.disabled {
  color: #a0aab8;
  cursor: default;
}
.nav-link.disabled:hover {
  background: transparent;
  color: #a0aab8;
}
.nav-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #c8d5e6;
  flex-shrink: 0;
}
.nav-link.router-link-active .nav-dot {
  background: var(--primary);
}
.nav-link.disabled .nav-dot {
  background: #dbe2ec;
}

.sidebar-footer {
  padding-top: 16px;
  border-top: 1px solid var(--border);
  margin-top: auto;
}
.footer-note {
  padding: 4px 4px 10px 4px;
}
.footer-badge {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  color: #0d9a6a;
  background: #e9fbf4;
  padding: 3px 8px;
  border-radius: 6px;
  margin-bottom: 8px;
}
.footer-note p {
  margin: 0;
  font-size: 12px;
  color: var(--muted);
  line-height: 1.6;
}
.github-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #5a6a80;
  padding: 8px 10px;
  border-radius: 8px;
  text-decoration: none;
  transition: all 0.15s;
}
.github-link:hover {
  background: #f0f4fb;
  color: var(--text);
}

.main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
.topbar {
  height: 60px;
  background: rgba(255,255,255,0.85);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 28px;
  position: sticky;
  top: 0;
  z-index: 10;
}
.crumb {
  font-size: 14px;
  color: var(--muted);
  display: flex;
  align-items: center;
  gap: 8px;
}
.crumb-home {
  color: var(--muted);
  text-decoration: none;
}
.crumb-home:hover { color: var(--primary); }
.crumb-sep { color: #c0c9d8; }
.crumb-current { color: var(--text); font-weight: 600; }
.topbar-hint {
  font-size: 13px;
  color: #8a96a8;
  background: #f6f8fc;
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid #edf0f5;
}

.content {
  padding: 28px;
  flex: 1;
}

@media (max-width: 960px) {
  .app-shell { flex-direction: column; }
  .sidebar {
    width: 100%;
    height: auto;
    position: relative;
    border-right: none;
    border-bottom: 1px solid var(--border);
  }
  .topbar-hint { display: none; }
  .content { padding: 18px; }
}
</style>
