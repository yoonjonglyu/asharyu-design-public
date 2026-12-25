/**
 * 수묵의 필치와 필압을 조절하는 스트로크 토큰
 */
export const stroke = Object.freeze({
  // 🖌️ 획의 굵기 (Stroke Weights): 0.5px 단위로 검의 예리함과 기운의 강약을 표현
  weight: {
    sharp: '0.5px',  // 검의 예리함 (Sword's Edge)
    fine: '1px',     // 정갈한 선 (Fine Stroke)
    medium: '1.5px', // 중도 (Medium)
    bold: '2px',     // 강한 필치 (Bold Stroke)
    heavy: '3px',    // 묵직한 압력 (Heavy Pressure)
  },
  ink: {
    pressureLight: 'var(--asharyu-stroke-weight-sharp)',
    pressureHeavy: 'var(--asharyu-stroke-weight-heavy)',
    bleed: 'blur(1.2px)',
  },
  // 기존 sharp 상수는 정갈한 1px 선을 유지하되 새 토큰을 참조하도록 개선
  sharp: `var(--asharyu-stroke-weight-fine) solid var(--asharyu-color-semantic-stroke)`,
  rough: 'url(#ink-bleed-filter)',
});

export type StrokeType = typeof stroke;
