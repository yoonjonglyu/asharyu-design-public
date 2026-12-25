/**
 * 5. 수평 묵점 호흡 (墨息 / Ink Pulse) 인디케이터
 * 3개의 묵점이 좌에서 우로 차례로 먹물이 스며들듯 차오르고 가라앉는
 * 잔잔한 수평 호흡 모션입니다. (채팅 타이핑, 인라인 텍스트 대기용)
 */
export function renderPulseIndicator() {
  return (
    <div className="ash-loading-indicator ash-indicator-pulse" aria-hidden="true">
      <span className="ash-pulse-dot ash-dot-1" />
      <span className="ash-pulse-dot ash-dot-2" />
      <span className="ash-pulse-dot ash-dot-3" />
    </div>
  );
}
