/**
 * 2. 오행 상생 5구 순환 (五行 相生 循環 / Wu Xing Cycle) 인디케이터
 * 5개의 먹점(목·화·토·금·수)이 상생의 궤도를 따라 부드럽게 공전하며
 * 서로를 낳고 기운을 잇는 순환 모션을 표현합니다.
 */
export interface CycleIndicatorOptions {
  multiColor?: boolean;
}

export function renderCycleIndicator(options: CycleIndicatorOptions = {}) {
  const isMulti = options.multiColor;

  return (
    <div className={`ash-loading-indicator ash-indicator-cycle ${isMulti ? 'ash-multicolor' : ''}`} aria-hidden="true">
      <div className="ash-cycle-ring">
        <span className="ash-cycle-bead ash-bead-1" data-element="wood" />
        <span className="ash-cycle-bead ash-bead-2" data-element="fire" />
        <span className="ash-cycle-bead ash-bead-3" data-element="earth" />
        <span className="ash-cycle-bead ash-bead-4" data-element="metal" />
        <span className="ash-cycle-bead ash-bead-5" data-element="water" />
      </div>
    </div>
  );
}
