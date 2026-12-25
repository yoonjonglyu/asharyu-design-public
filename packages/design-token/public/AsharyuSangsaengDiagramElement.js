const SANGSAENG_DIAGRAM_HTML = `
<div class="sangsaeng-container">
  <h2 class="diagram-title">오행 상생(相生) 순환: 생성과 조화의 흐름</h2>
  <svg viewBox="0 0 500 500" class="sangsaeng-svg">
    <defs>
      <marker id="arrowhead-light" markerWidth="10" markerHeight="7" refX="8" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="var(--asharyu-color-semantic-stroke)" />
      </marker>
      <marker id="arrowhead-dark" markerWidth="10" markerHeight="7" refX="8" refY="3.5" orient="auto">
        <polygon points="0 0, 10 3.5, 0 7" fill="var(--asharyu-color-semantic-stroke)" />
      </marker>
    </defs>

    <!-- Elements -->
    <g class="elements-group">
      <circle id="earth-circle" cx="250" cy="250" r="50" class="element-circle earth-bg" />
      <text x="250" y="255" text-anchor="middle" dominant-baseline="middle" class="element-label earth-text">토 (Earth)</text>

      <circle id="wood-circle" cx="150" cy="150" r="30" class="element-circle wood-bg" />
      <text x="150" y="155" text-anchor="middle" dominant-baseline="middle" class="element-label wood-text">목 (Wood)</text>

      <circle id="fire-circle" cx="350" cy="150" r="30" class="element-circle fire-bg" />
      <text x="350" y="155" text-anchor="middle" dominant-baseline="middle" class="element-label fire-text">화 (Fire)</text>

      <circle id="metal-circle" cx="150" cy="350" r="30" class="element-circle metal-bg" />
      <text x="150" y="355" text-anchor="middle" dominant-baseline="middle" class="element-label metal-text">금 (Metal)</text>

      <circle id="water-circle" cx="350" cy="350" r="30" class="element-circle water-bg" />
      <text x="350" y="355" text-anchor="middle" dominant-baseline="middle" class="element-label water-text">수 (Water)</text>
    </g>

    <!-- Sangsaeng Flow Paths -->
    <g class="flow-group">
      <path id="flow-wood-fire" d="M 150,150 Q 250,100 350,150" class="flow-path" />
      <path id="flow-fire-earth" d="M 350,150 Q 300,200 250,250" class="flow-path" />
      <path id="flow-earth-metal" d="M 250,250 Q 200,300 150,350" class="flow-path" />
      <path id="flow-metal-water" d="M 150,350 Q 250,400 350,350" class="flow-path" />
      <path id="flow-water-wood" d="M 350,350 Q 250,450 150,150" class="flow-path" />
    </g>
  </svg>
  <div class="sangsaeng-description">
    <ul>
      <li>목생화 (木生火): 나무가 불을 낳고</li>
      <li>화생토 (火生土): 불이 재가 되어 흙을 낳고</li>
      <li>토생금 (土生金): 흙에서 금속이 나오고</li>
      <li>금생수 (金生水): 금속 표면에 물방울이 맺히고</li>
      <li>수생목 (水生木): 물이 나무를 자라게 한다</li>
    </ul>
  </div>
</div>
`;

const SANGSAENG_DIAGRAM_CSS = `
.sangsaeng-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px;
  background-color: var(--asharyu-color-semantic-background);
  color: var(--asharyu-color-semantic-text);
  font-family: 'Noto Sans KR', sans-serif;
  border: var(--asharyu-stroke-sharp);
  border-radius: 8px;
  max-width: 600px;
  margin: 40px auto;
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
}

.diagram-title {
  font-size: 1.8rem;
  margin-bottom: 25px;
  font-weight: 700;
  text-align: center;
}

.sangsaeng-svg {
  width: 100%;
  max-width: 500px;
  height: auto;
  margin-bottom: 30px;
  overflow: visible; /* Allow markers to be visible */
}

.element-circle {
  stroke: var(--asharyu-color-semantic-stroke);
  stroke-width: 2;
  transition: all 0.3s ease-in-out;
}

.element-label {
  font-size: 16px;
  fill: var(--asharyu-color-semantic-text);
  font-weight: 500;
}

/* Element specific colors */
.wood-bg { fill: var(--asharyu-color-semantic-action-primary); }
.fire-bg { fill: var(--asharyu-color-semantic-danger-primary); }
.earth-bg { fill: var(--asharyu-color-semantic-surface-primary); }
.metal-bg { fill: var(--asharyu-color-semantic-border-primary); }
.water-bg { fill: var(--asharyu-color-semantic-info-primary); }

.wood-text { fill: var(--asharyu-color-semantic-background); }
.fire-text { fill: var(--asharyu-color-semantic-background); }
.earth-text { fill: var(--asharyu-color-semantic-background); }
.metal-text { fill: var(--asharyu-color-semantic-background); }
.water-text { fill: var(--asharyu-color-semantic-background); }

/* Flow Paths */
.flow-path {
  fill: none;
  stroke: var(--asharyu-color-semantic-stroke);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0.6;
  transition: stroke 0.3s ease-in-out, opacity 0.3s ease-in-out;
}

/* Animation for the flow */
@keyframes flow-animation {
  to {
    stroke-dashoffset: 0;
  }
}

.flow-path {
  stroke-dasharray: 1000; /* A large value to ensure it covers the longest path */
  stroke-dashoffset: 1000;
  animation: flow-animation 10s linear infinite; /* Adjust duration as needed */
}

/* Adjust animation delays for continuous flow */
#flow-wood-fire { animation-delay: 0s; }
#flow-fire-earth { animation-delay: -2s; }
#flow-earth-metal { animation-delay: -4s; }
#flow-metal-water { animation-delay: -6s; }
#flow-water-wood { animation-delay: -8s; }

.sangsaeng-description {
  text-align: center;
  margin-top: 20px;
  font-size: 1.1rem;
  line-height: 1.6;
}

.sangsaeng-description ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.sangsaeng-description li {
  margin-bottom: 5px;
}
`;

class AsharyuSangsaengDiagramElement extends HTMLElement {
  constructor() {
    super();
    this.shadowRootRef = this.attachShadow({ mode: 'open' });
    this.mutationObserver = null;
  }

  connectedCallback() {
    if (this.shadowRootRef) {
      // CSS를 Shadow DOM에 삽입
      const style = document.createElement('style');
      style.textContent = SANGSAENG_DIAGRAM_CSS;
      this.shadowRootRef.appendChild(style);

      // HTML 콘텐츠를 Shadow DOM에 삽입
      const contentDiv = document.createElement('div');
      contentDiv.innerHTML = SANGSAENG_DIAGRAM_HTML;
      this.shadowRootRef.appendChild(contentDiv);

      // Apply initial theme based on host element's data-theme or localStorage
      const initialTheme = this.getAttribute('data-theme') || localStorage.getItem('asharyu-theme') || 'light';
      this.applyTheme(initialTheme);

      // Observe host element for data-theme changes
      this.mutationObserver = new MutationObserver(mutations => {
        mutations.forEach(mutation => {
          if (mutation.type === 'attributes' && mutation.attributeName === 'data-theme') {
            this.applyTheme(this.getAttribute('data-theme') || 'light');
          }
        });
      });
      this.mutationObserver.observe(this, { attributes: true });

      // Calculate path lengths for animation
      const paths = this.shadowRootRef.querySelectorAll('.flow-path');
      paths.forEach(path => {
        const length = path.getTotalLength();
        path.style.strokeDasharray = length + ' ' + length;
        path.style.strokeDashoffset = length; // Initial offset for animation keyframes to work correctly
      });
    }
  }

  disconnectedCallback() {
    if (this.mutationObserver) {
      this.mutationObserver.disconnect();
    }
  }

  applyTheme(theme) {
    const container = this.shadowRootRef.querySelector('.sangsaeng-container');
    if (container) {
      container.setAttribute('data-theme', theme);
      // Update marker fill based on theme
      const flowPaths = this.shadowRootRef.querySelectorAll('.flow-path');
      if (theme === 'dark') {
        flowPaths.forEach(path => path.setAttribute('marker-end', 'url(#arrowhead-dark)'));
      } else {
        flowPaths.forEach(path => path.setAttribute('marker-end', 'url(#arrowhead-light)'));
      }
    }
  }
}

customElements.define('asharyu-sangsaeng-diagram', AsharyuSangsaengDiagramElement);
