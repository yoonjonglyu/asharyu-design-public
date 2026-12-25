/**
 * 수묵의 기운과 음양오행의 철학을 투영한 인터랙션 토큰
 */
export const interaction = Object.freeze({
  flow: {
    // 상생(Sangsaeng): 긍정적 여정을 위한 부드러운 연결
    sangSaeng: 'all var(--asharyu-motion-duration-flow) var(--asharyu-motion-ki-un-gentle)',
  },
  feedback: {
    // 상극(Sanggeuk): 경고나 제어가 필요한 시점의 예리한 피드백
    sangGeukDecisive: 'all var(--asharyu-motion-duration-decisive) var(--asharyu-motion-ki-un-sharp)',
    // 상극-대비: 에너지가 충돌하여 널리 퍼지는 경고의 확산
    sangGeukSpread: 'all var(--asharyu-motion-duration-bleed) var(--asharyu-motion-ki-un-spread)',
  },
  theme: {
    // 담채 번짐(Bleed): 음양 전환 시 한지에 먹이 스며드는 듯한 전이 효과
    bleed: 'background-color var(--asharyu-motion-duration-bleed) var(--asharyu-motion-ki-un-spread), color var(--asharyu-motion-duration-flow) var(--asharyu-motion-ki-un-gentle)',
  },
});
