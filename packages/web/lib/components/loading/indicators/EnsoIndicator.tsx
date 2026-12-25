/**
 * 1. 수묵 원환 (圓環 / Enso) 인디케이터
 * 은은한 담묵의 잔상 트랙과 선명하게 회전하는 농묵 호로 완성된 미니멀 원형 스피너
 */
export function renderEnsoIndicator() {
  return (
    <div className="ash-loading-indicator ash-indicator-enso" aria-hidden="true">
      <div className="ash-enso-stroke" />
    </div>
  );
}
