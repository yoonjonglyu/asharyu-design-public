const VISUALIZER_HTML = `
<div class="visualizer-container">
  <!-- 수묵의 거친 번짐(Bleed) 질감을 위한 SVG 필터 정의 -->
  <svg style="position: absolute; width: 0; height: 0; pointer-events: none;" aria-hidden="true">
    <filter id="asharyu-ink-rough-bleed">
      <!-- 1. 불규칙한 노이즈 생성 (기운의 흐름) -->
      <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="4" result="noise" />
      <!-- 2. 노이즈를 바탕으로 원본 소스를 왜곡 (거친 가장자리) -->
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="12" xChannelSelector="R" yChannelSelector="G" />
      <!-- 3. 살짝의 블러를 추가하여 담채의 부드러움 조절 -->
      <feGaussianBlur stdDeviation="1.2" />
    </filter>
  </svg>

  <div class="theme-toggle-wrapper">
    <button id="theme-toggle" class="theme-toggle-button" aria-label="Toggle dark mode">
      <span class="light-icon">☀️</span>
      <span class="dark-icon">🌙</span>
    </button>
  </div>
  <header class="visualizer-header">
    <div class="sample-display">
       <p class="label">Sample Component Verification</p>
       <asharyu-sample-card id="main-sample-card"></asharyu-sample-card>
    </div>
    <h1>asharyu Design System</h1>
    <p>음양오행 기반의 예리한 수묵 감성 시각화 명세</p>
  </header>

  <!-- 1. Yin-Yang Section -->
  <section class="section yin-yang-section">
    <h2 class="title">음양 (Yin-Yang): 질서와 반전</h2>
    <div class="grid">
      <div class="token-card yang-bg">
        <span class="label">Active Background</span>
        <strong class="value">var(--asharyu-color-semantic-background)</strong>
      </div>
      <div class="token-card yin-bg yin-text">
        <span class="label">Active Text/Stroke</span
        ><strong class="value">var(--asharyu-color-semantic-text)</strong>
      </div>
    </div>
  </section>

  <!-- 2. Five Elements Section -->
  <section class="section five-elements-section">
    <h2 class="title">오행 (Five Elements): 시맨틱 기운</h2>
    <div class="grid">
      <div class="token-card action-bg">
        <span class="label">목 (Wood) - Action (시작)</span
        ><strong class="value">var(--asharyu-color-semantic-action-primary)</strong>
      </div>
      <div class="token-card danger-bg">
        <span class="label">화 (Fire) - Danger (확산)</span
        ><strong class="value">var(--asharyu-color-semantic-danger-primary)</strong>
      </div>
      <div class="token-card surface-bg">
        <span class="label">토 (Earth) - Surface (머무름)</span
        ><strong class="value">var(--asharyu-color-semantic-surface-primary)</strong>
      </div>
      <div class="token-card border-bg">
        <span class="label">금 (Metal) - Border (결단)</span
        ><strong class="value">var(--asharyu-color-semantic-border-primary)</strong>
      </div>
      <div class="token-card info-bg">
        <span class="label">수 (Water) - Info (흐름)</span
        ><strong class="value">var(--asharyu-color-semantic-info-primary)</strong>
      </div>
    </div>
  </section>

  <!-- 3.5. Stroke Weight Section -->
  <section class="section">
    <h2 class="title">획의 굵기 (Stroke Weights): 검의 예리함</h2>
    <div class="weight-grid">
      <div class="weight-item">
        <div class="weight-line weight-sharp"></div>
        <span class="label">Sharp (0.5px)</span>
        <code class="value-mini">var(--asharyu-stroke-weight-sharp)</code>
      </div>
      <div class="weight-item">
        <div class="weight-line weight-fine"></div>
        <span class="label">Fine (1px)</span>
        <code class="value-mini">var(--asharyu-stroke-weight-fine)</code>
      </div>
      <div class="weight-item">
        <div class="weight-line weight-medium"></div>
        <span class="label">Medium (1.5px)</span>
        <code class="value-mini">var(--asharyu-stroke-weight-medium)</code>
      </div>
      <div class="weight-item">
        <div class="weight-line weight-bold"></div>
        <span class="label">Bold (2px)</span>
        <code class="value-mini">var(--asharyu-stroke-weight-bold)</code>
      </div>
      <div class="weight-item">
        <div class="weight-line weight-heavy"></div>
        <span class="label">Heavy (3px)</span>
        <code class="value-mini">var(--asharyu-stroke-weight-heavy)</code>
      </div>
    </div>
  </section>

  <!-- 4. Stroke & Motion Section -->
  <section class="section stroke-motion-section">
    <h2 class="title">필치와 기운생동 (Stroke & Motion)</h2>
    <div class="flex-container">
      <div class="flex-item">
        <span class="label">Stroke Pressure (Ink)</span>
        <div class="stroke-sample light-pressure"></div>
        <div class="stroke-sample normal-pressure"></div>
        <div class="stroke-sample heavy-pressure"></div>
      </div>
      <div class="flex-item">
        <span class="label">Motion: Ki-Un (Hover to test)</span>
        <div class="motion-ball"></div>
      </div>
    </div>
  </section>

  <!-- 5. Sangsaeng Diagram Section -->
  <section class="section sangsaeng-diagram-section">
    <asharyu-sangsaeng-diagram></asharyu-sangsaeng-diagram>
  </section>

  <!-- 6. Cycle Palette Section -->
  <section class="section">
    <asharyu-cycle-palette></asharyu-cycle-palette>
  </section>

  <!-- 7. Utility Gradients Section -->
</div>
`;

const VISUALIZER_CSS = `
.visualizer-container {
  padding: 40px;
  background-color: var(--asharyu-color-semantic-background);
  color: var(--asharyu-color-semantic-text);
  min-height: 100vh;
  font-family: 'Noto Sans KR', sans-serif;
  transition: var(--asharyu-interaction-theme-bleed);
}

.visualizer-container[data-theme="dark"] {
  /* 테마 전환은 CSS 변수 오버라이드로 자동 처리됨 */
}

/* 수묵 번짐 효과를 위한 키프레임 */
@keyframes asharyu-ink-bleed {
  0% { filter: none; }
  40% { filter: url(#asharyu-ink-rough-bleed); }
  100% { filter: none; }
}

.visualizer-container.is-bleeding {
  animation: asharyu-ink-bleed 0.8s var(--asharyu-motion-ki-un-spread);
}

.visualizer-header {
  margin-bottom: 80px;
  text-align: center;
}

.sample-display {
  margin-bottom: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.visualizer-header h1 {
  font-size: 3rem;
  margin-bottom: 10px;
}

.theme-toggle-wrapper {
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 100;
}

.section {
  margin-bottom: 60px;
}

.title {
  border-bottom: var(--asharyu-stroke-weight-fine) solid var(--asharyu-color-semantic-stroke);
  padding-bottom: 10px;
  margin-bottom: 30px;
  font-weight: 900;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}

.token-card {
  padding: 24px;
  border: var(--asharyu-stroke-weight-sharp) solid var(--asharyu-color-semantic-stroke);
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 160px;
  transition: var(--asharyu-interaction-flow-sang-saeng);
  cursor: pointer;
}

.token-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.1);
  filter: var(--asharyu-stroke-ink-bleed);
}

.label {
  font-size: 12px;
  text-transform: uppercase;
  opacity: 0.7;
}

.value {
  font-size: 18px;
  word-break: break-all;
}

.value-mini {
  font-size: 12px;
  font-family: monospace;
  opacity: 0.6;
}

.weight-grid {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 30px;
  border: var(--asharyu-stroke-sharp);
  border-radius: 8px;
}

.weight-item {
  display: flex;
  align-items: center;
  gap: 24px;
}

.weight-line {
  flex: 1;
  background-color: var(--asharyu-color-semantic-stroke);
}

.weight-sharp { height: var(--asharyu-stroke-weight-sharp); }
.weight-fine { height: var(--asharyu-stroke-weight-fine); }
.weight-medium { height: var(--asharyu-stroke-weight-medium); }
.weight-bold { height: var(--asharyu-stroke-weight-bold); }
.weight-heavy { height: var(--asharyu-stroke-weight-heavy); }

.flex-container {
  display: flex;
  gap: 40px;
  flex-wrap: wrap;
}

.flex-item {
  flex: 1;
  min-width: 300px;
}

.stroke-sample {
  position: relative;
  background: var(--asharyu-color-semantic-stroke);
  margin: 10px 0;
  width: 100%;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  transition: var(--asharyu-interaction-flow-sang-saeng);
}
.stroke-sample:after{
  display: inline-block;
content: '';
  position: absolute;
  left: 0;
  top: -1px;
  width: 100%;
  height: 200%;
  background: var(--asharyu-color-semantic-stroke);
  filter: var(--asharyu-stroke-ink-bleed);
  opacity: 0.8;}

.stroke-sample.light-pressure { height: var(--asharyu-stroke-ink-pressure-light); }
.stroke-sample.normal-pressure { height: 1px; }
.stroke-sample.heavy-pressure { height: var(--asharyu-stroke-ink-pressure-heavy); }

.motion-ball {
  width: 40px;
  height: 40px;
  background: var(--asharyu-color-semantic-action-primary);
  border-radius: 50%;
  margin-top: 20px;
  transition: transform 1s var(--asharyu-motion-ki-un-sharp);
}

.theme-toggle-button {
  background: none;
  border: var(--asharyu-stroke-weight-fine) solid var(--asharyu-color-semantic-stroke);
  border-radius: 50%;
  width: 40px;
  height: 40px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: var(--asharyu-color-semantic-text);
  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
}

.light-icon, .dark-icon {
  display: none; /* Hidden by default, controlled by JS */
}

.visualizer-container[data-theme="light"] .light-icon {
  display: block;
}

.visualizer-container[data-theme="dark"] .dark-icon {
  display: block;
}

.motion-ball:hover {
  transform: translateX(200px);
}
.yang-bg { background-color: var(--asharyu-color-semantic-background); }
.yin-bg { background-color: var(--asharyu-color-semantic-text); }
.yin-text { color: var(--asharyu-color-semantic-background); }

.action-bg { background-color: var(--asharyu-color-semantic-action-primary); }
.danger-bg { background-color: var(--asharyu-color-semantic-danger-primary); }
.surface-bg { background-color: var(--asharyu-color-semantic-surface-primary); }
.border-bg { background-color: var(--asharyu-color-semantic-border-primary); }
.info-bg { background-color: var(--asharyu-color-semantic-info-primary); }

.yang-text { color: var(--asharyu-color-semantic-text); }
`;

/**
 * Asharyu 디자인 시스템 토큰 시각화 도구를 웹 컴포넌트 형태로 제공하는 커스텀 엘리먼트.
 * 순수 HTML/CSS/JavaScript를 사용하여 Shadow DOM 내부에 렌더링합니다.
 */
class AsharyuTokenVisualizerElement extends HTMLElement {
  constructor() {
    super();
    this.currentTheme = 'light'; // Default theme
    // Shadow DOM을 생성하여 컴포넌트의 스타일과 마크업을 캡슐화합니다.
    this.shadowRootRef = this.attachShadow({ mode: 'open' });
  }

  /**
   * 컴포넌트가 DOM에 연결될 때 호출됩니다.
   * HTML 및 CSS를 Shadow DOM 내부에 삽입합니다.
   */
  connectedCallback() {
    if (this.shadowRootRef) {
      // CSS를 Shadow DOM에 삽입
      const style = document.createElement('style');
      style.textContent = VISUALIZER_CSS;
      this.shadowRootRef.appendChild(style);

      // HTML 콘텐츠를 Shadow DOM에 삽입
      const contentDiv = document.createElement('div');
      contentDiv.innerHTML = VISUALIZER_HTML;
      this.shadowRootRef.appendChild(contentDiv);

      // Load theme preference from localStorage
      const savedTheme = localStorage.getItem('asharyu-theme');
      if (savedTheme) {
        this.currentTheme = savedTheme;
      } else if (
        window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
      ) {
        // Check system preference if no saved theme
        this.currentTheme = 'dark';
      }
      this.applyTheme();

      // Add event listener for the toggle button
      const themeToggleButton =
        this.shadowRootRef.getElementById('theme-toggle');
      if (themeToggleButton) {
        themeToggleButton.addEventListener(
          'click',
          this.toggleTheme.bind(this),
        );
      }
    }
  }

  /**
   * 컴포넌트가 DOM에서 제거될 때 호출됩니다.
   * (순수 웹 컴포넌트에서는 특별히 해제할 리소스가 없으므로 비워둡니다.)
   */
  disconnectedCallback() {
    // Clean up if necessary, but for this simple component, it's often not needed.
    const themeToggleButton = this.shadowRootRef.getElementById('theme-toggle');
    if (themeToggleButton) {
      themeToggleButton.removeEventListener(
        'click',
        this.toggleTheme.bind(this),
      );
    }
  }

  applyTheme() {
    // 글로벌 테마 속성 적용 (index.css의 [data-theme='dark'] 오버라이드 활성화)
    document.documentElement.setAttribute('data-theme', this.currentTheme);

    const container = this.shadowRootRef.querySelector('.visualizer-container');
    if (container) {
      container.setAttribute('data-theme', this.currentTheme);
      // Propagate theme to child web components
      const sangsaengDiagram = this.shadowRootRef.querySelector(
        'asharyu-sangsaeng-diagram',
      );
      if (sangsaengDiagram) {
        sangsaengDiagram.setAttribute('data-theme', this.currentTheme);
      }
      // 신규 추가: 사이클 파레트에 테마 전파
      const cyclePalette = this.shadowRootRef.querySelector(
        'asharyu-cycle-palette',
      );
      if (cyclePalette) {
        cyclePalette.setAttribute('data-theme', this.currentTheme);
      }
      // 샘플 카드에 테마 전파
      const sampleCard = this.shadowRootRef.querySelector('#main-sample-card');
      if (sampleCard) {
        sampleCard.setAttribute('data-theme', this.currentTheme);
      }
    }
  }

  toggleTheme() {
    this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    localStorage.setItem('asharyu-theme', this.currentTheme);

    const container = this.shadowRootRef.querySelector('.visualizer-container');
    if (container) {
      // 번짐 애니메이션 트리거
      container.classList.add('is-bleeding');
      // 애니메이션 시간(0.8s) 후 클래스 제거
      setTimeout(() => {
        container.classList.remove('is-bleeding');
      }, 800);
    }

    this.applyTheme();
  }
}

// 커스텀 엘리먼트를 'asharyu-token-visualizer' 태그로 정의합니다.
customElements.define(
  'asharyu-token-visualizer',
  AsharyuTokenVisualizerElement,
);
