const SAMPLE_CARD_CSS = `
  :host {
    display: block;
    max-width: 400px;
    font-family: 'Noto Sans KR', sans-serif;
  }

  .card {
    background-color: var(--asharyu-color-semantic-background);
    color: var(--asharyu-color-semantic-text);
    border: var(--asharyu-stroke-weight-fine) solid var(--asharyu-color-semantic-stroke);
    padding: var(--asharyu-font-raw-rem-24);
    display: flex;
    flex-direction: column;
    gap: 16px;
    transition: var(--asharyu-interaction-theme-bleed);
    position: relative;
    overflow: hidden;
  }

  .card-header {
    border-bottom: var(--asharyu-stroke-weight-heavy) solid var(--asharyu-color-semantic-stroke);
    padding-bottom: 8px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .card-title {
    font-size: var(--asharyu-font-semantic-h5);
    margin: 0;
    font-weight: 900;
  }

  .status-tag {
    background-color: var(--asharyu-color-semantic-surface-primary);
    color: var(--asharyu-color-semantic-text);
    font-size: var(--asharyu-font-semantic-caption);
    padding: 2px 8px;
    border: var(--asharyu-stroke-weight-sharp) solid var(--asharyu-color-semantic-stroke);
  }

  .card-body {
    font-size: var(--asharyu-font-semantic-body2);
    line-height: 1.6;
    color: var(--asharyu-color-semantic-text);
  }

  .card-footer {
    display: flex;
    gap: 8px;
    margin-top: 8px;
  }

  .btn {
    flex: 1;
    padding: 10px;
    border: var(--asharyu-stroke-weight-fine) solid var(--asharyu-color-semantic-stroke);
    font-size: var(--asharyu-font-semantic-button);
    font-weight: 700;
    cursor: pointer;
    transition: var(--asharyu-interaction-flow-sang-saeng);
    text-transform: uppercase;
  }

  /* 목(Wood): 솟구치는 시작 */
  .btn-primary {
    background-color: var(--asharyu-color-semantic-action-primary);
    color: var(--asharyu-color-semantic-background);
  }

  /* 금(Metal): 응축된 결단 */
  .btn-confirm {
    background-color: var(--asharyu-color-semantic-border-primary);
    color: var(--asharyu-color-semantic-background);
  }
  .btn-confirm:active {
    transition: all 0.1s var(--asharyu-motion-ki-un-sharp);
    filter: contrast(1.5) brightness(1.2);
  }

  /* 화(Fire): 확산되는 경고 */
  .btn-danger {
    background-color: var(--asharyu-color-semantic-danger-primary);
    color: var(--asharyu-color-semantic-background);
  }
  .btn-danger:hover {
    animation: fire-spread 0.5s var(--asharyu-motion-ki-un-spread) infinite alternate;
  }

  @keyframes fire-spread {
    from { box-shadow: 0 0 0px var(--asharyu-color-semantic-danger-primary); }
    to { box-shadow: 0 0 10px var(--asharyu-color-semantic-danger-primary); }
  }
`;

class AsharyuSampleCardElement extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  static get observedAttributes() {
    return ['data-theme'];
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === 'data-theme') {
      this.render();
    }
  }

  render() {
    const theme = this.getAttribute('data-theme') || 'light';
    this.shadowRoot.innerHTML = `
      <style>${SAMPLE_CARD_CSS}</style>
      <div class="card">
        <div class="card-header">
          <h4 class="card-title">기운생동(氣韻生動)</h4>
          <span class="status-tag">토(土) - 머무름</span>
        </div>
        <p class="card-body">
          수묵의 필치와 검의 예리함을 결합한 asharyu 디자인 시스템의 샘플 카드입니다.
          오행의 상생과 상극 원리가 컴포넌트의 기운을 결정합니다.
        </p>
        <div class="card-footer">
          <button class="btn btn-primary">목(木) 생성</button>
          <button class="btn btn-confirm">금(金) 확정</button>
          <button class="btn btn-danger">화(火) 삭제</button>
        </div>
      </div>
    `;
  }
}

customElements.define('asharyu-sample-card', AsharyuSampleCardElement);
