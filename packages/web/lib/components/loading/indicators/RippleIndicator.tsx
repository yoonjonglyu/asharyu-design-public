/**
 * 3. 수묵 동심원 파장 (墨波 / Ink Ripple) 인디케이터
 * 먹물이 맑은 물과 한지에 떨어졌을 때 중심에서 바깥으로
 * 은은하게 번져나가는 3중 동심원의 호흡과 파장을 시각화합니다.
 */
export function renderRippleIndicator() {
  return (
    <div className="ash-loading-indicator ash-indicator-ripple" aria-hidden="true">
      <span className="ash-ripple-wave ash-wave-1" />
      <span className="ash-ripple-wave ash-wave-2" />
      <span className="ash-ripple-wave ash-wave-3" />
      <span className="ash-ripple-core" />
    </div>
  );
}
