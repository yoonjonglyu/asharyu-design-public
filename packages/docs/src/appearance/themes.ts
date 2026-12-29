import type { SupportedLang } from '../i18n/translations';
export const themes = [
  {
    id: 'base',
    name: { en: 'Original', ko: '기본', ja: '標準', 'zh-TW': '原始' },
    description: {
      en: 'Original component design · no material layer',
      ko: '원본 컴포넌트 · 소재 효과 없음',
      ja: '元のコンポーネント・素材効果なし',
      'zh-TW': '原始元件 · 無材質效果'
    }
  },
  {
    "id": "hanji",
    "name": {
      "en": "Hanji",
      "ko": "한지",
      "ja": "韓紙",
      "zh-TW": "韓紙"
    },
    "description": {
      "en": "Warm fibres · restrained ink",
      "ko": "따뜻한 종이와 절제된 먹",
      "ja": "柔らかな紙と墨",
      "zh-TW": "暖紙與淡墨"
    }
  },
  {
    "id": "celadon",
    "name": {
      "en": "Celadon",
      "ko": "청자",
      "ja": "青磁",
      "zh-TW": "青瓷"
    },
    "description": {
      "en": "Jade glaze · quiet clarity",
      "ko": "비색 유약과 맑은 여백",
      "ja": "青磁の釉薬と余白",
      "zh-TW": "青瓷釉色與留白"
    }
  },
  {
    "id": "najeon",
    "name": {
      "en": "Najeon",
      "ko": "나전",
      "ja": "螺鈿",
      "zh-TW": "螺鈿"
    },
    "description": {
      "en": "Lacquer · iridescent inlay",
      "ko": "칠흑과 자개 빛",
      "ja": "漆と螺鈿の光",
      "zh-TW": "漆黑與螺鈿光"
    }
  },
  {
    "id": "moonlit-ink",
    "name": {
      "en": "Moonlit Ink",
      "ko": "월하묵",
      "ja": "月下墨",
      "zh-TW": "月下墨"
    },
    "description": {
      "en": "Moonlight · graphite ridges",
      "ko": "달빛과 먹빛 산수",
      "ja": "月明かりと墨の山",
      "zh-TW": "月光與水墨山巒"
    }
  },
  {
    "id": "dancheong",
    "name": {
      "en": "Dancheong",
      "ko": "단청",
      "ja": "丹青",
      "zh-TW": "丹青"
    },
    "description": {
      "en": "Temple geometry · mineral colour",
      "ko": "전통 기하와 석채",
      "ja": "寺院の幾何と岩絵具",
      "zh-TW": "寺院幾何與礦彩"
    }
  },
  {
    "id": "maehwa",
    "name": {
      "en": "Plum Blossom",
      "ko": "매화",
      "ja": "梅花",
      "zh-TW": "梅花"
    },
    "description": {
      "en": "Winter branch · vermilion bloom",
      "ko": "겨울 가지와 매화빛",
      "ja": "冬枝と紅梅",
      "zh-TW": "寒枝與紅梅"
    }
  },
  {
    "id": "lotus",
    "name": {
      "en": "Lotus",
      "ko": "연화",
      "ja": "蓮華",
      "zh-TW": "蓮華"
    },
    "description": {
      "en": "Lotus petals · temple dusk",
      "ko": "연꽃잎과 고요한 저녁",
      "ja": "蓮の花弁と静かな夕暮れ",
      "zh-TW": "蓮瓣與靜夜"
    }
  }
] as const;
export type BrandTheme = typeof themes[number]['id'];
export const themeCopy: Record<SupportedLang,{title:string;summary:string;choose:string}> = {
  "en": {
    "title": "Material themes",
    "summary": "Original components plus seven optional material themes. Every appearance works in light and dark.",
    "choose": "Material theme"
  },
  "ko": {
    "title": "소재 테마",
    "summary": "기본 디자인과 일곱 가지 선택형 소재 테마. 모든 외형은 밝은 모드와 어두운 모드를 지원합니다.",
    "choose": "소재 테마"
  },
  "ja": {
    "title": "素材テーマ",
    "summary": "元のデザインと7つの選択式素材テーマ。全てライト・ダーク対応。",
    "choose": "素材テーマ"
  },
  "zh-TW": {
    "title": "材質主題",
    "summary": "原始設計與七種選用材質主題，全數支援明暗模式。",
    "choose": "材質主題"
  }
};
export function isBrandTheme(v: unknown): v is BrandTheme { return themes.some(t=>t.id===v); }
