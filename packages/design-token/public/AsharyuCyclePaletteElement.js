const CYCLE_PALETTE_HTML = `
<div class="cycle-palette-container">
  <section class="palette-section">
    <h3 class="palette-title">상생(相生) 파레트: 생명과 생성의 흐름</h3>
    <div class="palette-grid" id="sangsaeng-grid">
      <!-- JS에서 동적 생성 -->
    </div>
  </section>

  <section class="palette-section">
    <h3 class="palette-title">상극(相剋) 파레트: 제어와 대비의 결과</h3>
    <div class="palette-grid" id="sanggeuk-grid">
      <!-- JS에서 동적 생성 -->
    </div>
  </section>
</div>
`;

const CYCLE_PALETTE_CSS = `
.cycle-palette-container {
  display: flex;
  flex-direction: column;
  gap: 40px;
  padding: 20px;
  font-family: 'Noto Sans KR', sans-serif;
}

.palette-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.palette-title {
  font-size: 1.4rem;
  font-weight: 700;
  margin: 0;
  color: inherit;
}

.palette-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
}

.relation-card {
  border: var(--asharyu-stroke-sharp);
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background-color: transparent;
}

.relation-info {
  padding: 12px 16px;
  font-size: 0.9rem;
  border-bottom: var(--asharyu-stroke-sharp);
}

.color-steps {
  display: flex;
  height: 80px;
  position: relative;
  align-items: center;
}

.color-chip {
  flex: 1;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.8rem;
  color: var(--asharyu-color-semantic-background);
}

.arrow-divider {
  width: 24px;
  text-align: center;
  font-size: 1.2rem;
  color: var(--asharyu-color-semantic-stroke);
}

.feedback-chip {
  flex: 1.5;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 0.75rem;
  position: relative;
  isolation: isolate;
}

.bleed-aura {
  position: absolute;
  inset: -8px;
  background-color: inherit;
  filter: var(--asharyu-stroke-ink-bleed);
  opacity: 0.6;
  z-index: -1;
  pointer-events: none;
  border-radius: 4px;
}
`;

class AsharyuCyclePaletteElement extends HTMLElement {
  constructor() {
    super();
    this.shadowRootRef = this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const style = document.createElement('style');
    style.textContent = CYCLE_PALETTE_CSS;
    this.shadowRootRef.appendChild(style);

    const container = document.createElement('div');
    container.className = 'container';
    container.innerHTML = CYCLE_PALETTE_HTML;
    this.shadowRootRef.appendChild(container);

    this.renderSangsaeng();
    this.renderSanggeuk();
  }

  renderSangsaeng() {
    const grid = this.shadowRootRef.getElementById('sangsaeng-grid');
    const relations = [
      { from: '수(水)', to: '목(木)', name: '수생목', fromVar: '--asharyu-color-semantic-info-primary', toVar: '--asharyu-color-semantic-action-primary' },
      { from: '목(木)', to: '화(火)', name: '목생화', fromVar: '--asharyu-color-semantic-action-primary', toVar: '--asharyu-color-semantic-danger-primary' },
      { from: '화(火)', to: '토(土)', name: '화생토', fromVar: '--asharyu-color-semantic-danger-primary', toVar: '--asharyu-color-semantic-surface-primary' },
      { from: '토(土)', to: '금(金)', name: '토생금', fromVar: '--asharyu-color-semantic-surface-primary', toVar: '--asharyu-color-semantic-border-primary' },
      { from: '금(金)', to: '수(水)', name: '금생수', fromVar: '--asharyu-color-semantic-border-primary', toVar: '--asharyu-color-semantic-info-primary' }
    ];

    grid.innerHTML = relations.map(rel => `
      <div class="relation-card">
        <div class="relation-info"><strong>${rel.name}</strong>: ${rel.from} → ${rel.to}</div>
        <div class="color-steps">
          <div class="color-chip" style="background-color: var(${rel.fromVar})">${rel.from}</div>
          <div class="arrow-divider">→</div>
          <div class="color-chip" style="background-color: var(${rel.toVar})">${rel.to}</div>
        </div>
      </div>
    `).join('');
  }

  renderSanggeuk() {
    const grid = this.shadowRootRef.getElementById('sanggeuk-grid');
    const relations = [
      { attacker: '화(火)', defender: '금(金)', name: '화극금', feedbackVar: '--asharyu-color-semantic-status-alert-hover-primary', attackerVar: '--asharyu-color-semantic-danger-primary', defenderVar: '--asharyu-color-semantic-border-primary' },
      { attacker: '수(水)', defender: '화(火)', name: '수극화', feedbackVar: '--asharyu-color-semantic-status-info-active-primary', attackerVar: '--asharyu-color-semantic-info-primary', defenderVar: '--asharyu-color-semantic-danger-primary' },
      { attacker: '금(金)', defender: '목(木)', name: '금극목', feedbackVar: '--asharyu-color-semantic-status-action-focus-primary', attackerVar: '--asharyu-color-semantic-border-primary', defenderVar: '--asharyu-color-semantic-action-primary' },
      { attacker: '토(土)', defender: '수(水)', name: '토극수', feedbackVar: '--asharyu-color-semantic-status-sub-surface-primary', attackerVar: '--asharyu-color-semantic-surface-primary', defenderVar: '--asharyu-color-semantic-info-primary' },
      { attacker: '목(木)', defender: '토(土)', name: '목극토', feedbackVar: '--asharyu-color-semantic-status-success-primary', attackerVar: '--asharyu-color-semantic-action-primary', defenderVar: '--asharyu-color-semantic-surface-primary' }
    ];

    grid.innerHTML = relations.map(rel => `
      <div class="relation-card">
        <div class="relation-info"><strong>${rel.name}</strong>: ${rel.attacker} ⇍ ${rel.defender}</div>
        <div class="color-steps">
          <div class="color-chip" style="background-color: var(${rel.attackerVar}); flex: 0.5; font-size: 0.6rem;">${rel.attacker}</div>
          <div class="arrow-divider">✕</div>
          <div class="color-chip" style="background-color: var(${rel.defenderVar}); flex: 0.5; font-size: 0.6rem;">${rel.defender}</div>
          <div class="arrow-divider">=</div>
          <div class="feedback-chip" style="background-color: var(${rel.feedbackVar})">
            <div class="bleed-aura" style="background-color: var(${rel.feedbackVar})"></div>
            <span>Feedback Color</span>
            <strong>var(${rel.feedbackVar})</strong>
          </div>
        </div>
      </div>
    `).join('');
  }

  static get observedAttributes() {
    return ['data-theme'];
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === 'data-theme') {
      const container = this.shadowRootRef.querySelector('.container');
      if (container) {
        container.setAttribute('data-theme', newValue);
      }
    }
  }
}

customElements.define('asharyu-cycle-palette', AsharyuCyclePaletteElement);
