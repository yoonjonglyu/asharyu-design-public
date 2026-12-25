import { colorValue } from './colorValue';

/**
 * Asharyu Design System - Semantic Color Tokens
 * 음양의 반전과 오행의 기운을 담은 테마별 시맨틱 정의입니다.
 */
export interface ThemeTokens {
  /** 5단계 색상 계층 구조 */
  readonly scale: {
    readonly subtle: string;  // 0: 여백 (Subtle/Background)
    readonly soft: string;    // 1: 부드러움 (Soft/Secondary)
    readonly primary: string; // 2: 기준 (Primary/Base)
    readonly deep: string;    // 3: 깊음 (Deep/Emphasis)
    readonly sharp: string;   // 4: 예리함 (Sharp/Stroke)
  };

  // ☯️ Base Yin-Yang (음양의 조화)
  readonly background: string;
  readonly text: string;
  readonly stroke: string; // 예리한 묵선 (Sword Stroke)

  // ✵ Primary Semantic (오행의 기운)
  readonly action: ThemeTokens['scale'];  // 목(木): 시작
  readonly danger: ThemeTokens['scale'];  // 화(火): 경고
  readonly surface: ThemeTokens['scale']; // 토(土): 머무름
  readonly border: ThemeTokens['scale'];  // 금(金): 경계
  readonly info: ThemeTokens['scale'];    // 수(水): 흐름

  // 🌿 Interaction & States (오간색을 이용한 상태 변화)
  readonly status: {
    readonly success: ThemeTokens['scale'];     // 녹(綠)
    readonly alertHover: ThemeTokens['scale'];   // 홍(紅)
    readonly actionFocus: ThemeTokens['scale'];  // 벽(碧)
    readonly subSurface: ThemeTokens['scale'];   // 유황(硫黃)
    readonly infoActive: ThemeTokens['scale'];   // 자(紫)
  };

  // 🖌️ Damchae Bleed (담채의 번짐 효과)
  readonly bleed: {
    readonly primary: string;
    readonly soft: string;
  };
}

export interface SemanticValueProps {
  readonly light: ThemeTokens;
  readonly dark: ThemeTokens;
}

export const semanticValue: Readonly<SemanticValueProps> = Object.freeze({
  light: {
    scale: {
      subtle: colorValue.yang[0],
      soft: colorValue.yang[1],
      primary: colorValue.yang[2],
      deep: colorValue.yang[3],
      sharp: colorValue.yang[4],
    },
    background: colorValue.yang[2],
    text: colorValue.yin[2],
    stroke: colorValue.yin[4], // 라이트모드에서 선은 가장 날카로운 묵빛

    action: {
      subtle: colorValue.wood[0],
      soft: colorValue.wood[1],
      primary: colorValue.wood[2],
      deep: colorValue.wood[3],
      sharp: colorValue.wood[4],
    },
    danger: {
      subtle: colorValue.fire[0],
      soft: colorValue.fire[1],
      primary: colorValue.fire[2],
      deep: colorValue.fire[3],
      sharp: colorValue.fire[4],
    },
    surface: {
      subtle: colorValue.earth[0],
      soft: colorValue.earth[1],
      primary: colorValue.earth[2],
      deep: colorValue.earth[3],
      sharp: colorValue.earth[4],
    },
    border: {
      subtle: colorValue.metal[0],
      soft: colorValue.metal[1],
      primary: colorValue.metal[2],
      deep: colorValue.metal[3],
      sharp: colorValue.metal[4],
    },
    info: {
      subtle: colorValue.water[0],
      soft: colorValue.water[1],
      primary: colorValue.water[2],
      deep: colorValue.water[3],
      sharp: colorValue.water[4],
    },

    status: {
      success: {
        subtle: colorValue.nok[0],
        soft: colorValue.nok[1],
        primary: colorValue.nok[2],
        deep: colorValue.nok[3],
        sharp: colorValue.nok[4],
      },
      alertHover: {
        subtle: colorValue.hong[0],
        soft: colorValue.hong[1],
        primary: colorValue.hong[2],
        deep: colorValue.hong[3],
        sharp: colorValue.hong[4],
      },
      actionFocus: {
        subtle: colorValue.byeok[0],
        soft: colorValue.byeok[1],
        primary: colorValue.byeok[2],
        deep: colorValue.byeok[3],
        sharp: colorValue.byeok[4],
      },
      subSurface: {
        subtle: colorValue.yuhwang[0],
        soft: colorValue.yuhwang[1],
        primary: colorValue.yuhwang[2],
        deep: colorValue.yuhwang[3],
        sharp: colorValue.yuhwang[4],
      },
      infoActive: {
        subtle: colorValue.ja[0],
        soft: colorValue.ja[1],
        primary: colorValue.ja[2],
        deep: colorValue.ja[3],
        sharp: colorValue.ja[4],
      },
    },

    bleed: {
      primary: 'rgba(12, 12, 12, 0.08)',
      soft: 'rgba(217, 197, 143, 0.15)', // 담황색의 은은한 번짐
    }
  },
  dark: {
    scale: {
      subtle: colorValue.yin[4],
      soft: colorValue.yin[3],
      primary: colorValue.yin[2],
      deep: colorValue.yin[1],
      sharp: colorValue.yin[0],
    },
    background: colorValue.yin[2],
    text: colorValue.yang[2],
    stroke: colorValue.yang[0], // 다크모드에서 선은 가장 밝은 한지빛

    action: {
      subtle: colorValue.wood[4],
      soft: colorValue.wood[3],
      primary: colorValue.wood[1], // 다크모드는 채도가 낮은 1단계를 주색으로 권장
      deep: colorValue.wood[2],
      sharp: colorValue.wood[0],
    },
    danger: {
      subtle: colorValue.fire[4],
      soft: colorValue.fire[3],
      primary: colorValue.fire[1],
      deep: colorValue.fire[2],
      sharp: colorValue.fire[0],
    },
    surface: {
      subtle: colorValue.earth[4],
      soft: colorValue.earth[3],
      primary: colorValue.earth[1],
      deep: colorValue.earth[2],
      sharp: colorValue.earth[0],
    },
    border: {
      subtle: colorValue.metal[4],
      soft: colorValue.metal[3],
      primary: colorValue.metal[1],
      deep: colorValue.metal[2],
      sharp: colorValue.metal[0],
    },
    info: {
      subtle: colorValue.water[4],
      soft: colorValue.water[3],
      primary: colorValue.water[1],
      deep: colorValue.water[2],
      sharp: colorValue.water[0],
    },

    status: {
      success: {
        subtle: colorValue.nok[4],
        soft: colorValue.nok[3],
        primary: colorValue.nok[1],
        deep: colorValue.nok[2],
        sharp: colorValue.nok[0],
      },
      alertHover: {
        subtle: colorValue.hong[4],
        soft: colorValue.hong[3],
        primary: colorValue.hong[1],
        deep: colorValue.hong[2],
        sharp: colorValue.hong[0],
      },
      actionFocus: {
        subtle: colorValue.byeok[4],
        soft: colorValue.byeok[3],
        primary: colorValue.byeok[1],
        deep: colorValue.byeok[2],
        sharp: colorValue.byeok[0],
      },
      subSurface: {
        subtle: colorValue.yuhwang[4],
        soft: colorValue.yuhwang[3],
        primary: colorValue.yuhwang[1],
        deep: colorValue.yuhwang[2],
        sharp: colorValue.yuhwang[0],
      },
      infoActive: {
        subtle: colorValue.ja[4],
        soft: colorValue.ja[3],
        primary: colorValue.ja[1],
        deep: colorValue.ja[2],
        sharp: colorValue.ja[0],
      },
    },

    bleed: {
      primary: 'rgba(253, 250, 244, 0.12)',
      soft: 'rgba(123, 162, 190, 0.2)', // 담청색의 깊은 번짐
    }
  }
});

export default semanticValue;
