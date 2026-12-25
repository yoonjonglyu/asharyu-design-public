/**
 * Asharyu Design System - Motion Tokens
 * 기운생동(氣韻生動)의 원리를 담은 베지어 곡선과 시간 정의입니다.
 */
export const motion = Object.freeze({
  // 🌊 기운(Ki-Un): 동작의 성질을 결정하는 베지어 곡선
  kiUn: {
    // 상생: 부드러운 연결, 수(水)에서 목(木)으로 흐르는 시작
    gentle: 'cubic-bezier(0.4, 0, 0.2, 1)',
    // 상극-결단: 금(金)의 기운, 검기처럼 예리하고 절도 있는 반응
    sharp: 'cubic-bezier(0.19, 1, 0.22, 1)',
    // 상극-확산: 화(火)의 기운, 밖으로 퍼져나가는 에너지와 피드백
    spread: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  },
  // ⏳ 타이밍: 기운이 머무는 시간
  duration: {
    decisive: '0.15s', // 찰나의 순간 (Quick response)
    flow: '0.3s',     // 일반적인 흐름 (Standard flow)
    bleed: '0.8s',    // 담채가 번지는 시간 (Deep transition)
  },
});
