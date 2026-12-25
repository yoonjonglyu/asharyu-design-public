/**
 * 4. 음양 태극 유영 (陰陽 太極 / Yin-Yang Taiji) 인디케이터
 * 음(흑묵)과 양(여백과 담채) 두 기운이 서로를 감싸며
 * 조화롭게 회전하는 정통 태극 수묵 모션을 표현합니다.
 */
export function renderYinYangIndicator() {
  return (
    <div className="ash-loading-indicator ash-indicator-yinyang" aria-hidden="true">
      <svg
        className="ash-yinyang-svg"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
      >
        <defs>
          <filter id="ash-ink-blur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.5" />
          </filter>
        </defs>
        {/* 외곽 회전 태극 그룹 */}
        <g className="ash-yinyang-group">
          {/* 전체 원환 바탕 */}
          <circle cx="50" cy="50" r="48" className="ash-yinyang-bg" />

          {/* 음(陰) - 흑묵 영역 (우측 반원 + 상단 S커브) */}
          <path
            d="M 50,2 A 48,48 0 0 1 50,98 A 24,24 0 0 1 50,50 A 24,24 0 0 0 50,2 Z"
            className="ash-yinyang-yin"
          />

          {/* 양(陽) 속 음의 눈 (상단 작은 흑묵점) */}
          <circle cx="50" cy="26" r="7" className="ash-yinyang-eye-yin" />

          {/* 음(陰) 속 양의 눈 (하단 작은 담채점) */}
          <circle cx="50" cy="74" r="7" className="ash-yinyang-eye-yang" />

          {/* 외곽 0.5px 예리한 묵선 테두리 */}
          <circle cx="50" cy="50" r="48" className="ash-yinyang-border" />
        </g>
      </svg>
    </div>
  );
}
