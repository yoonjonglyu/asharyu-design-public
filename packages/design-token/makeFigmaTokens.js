import * as fs from 'fs/promises';
import * as path from 'path';

import Token, { colorValue, semanticValue } from './dist/index.js';

/**
 * Asharyu Design System -> Figma Tokens (W3C DTCG / Tokens Studio Specification)
 * 피그마(Figma) 및 Tokens Studio 플러그인과 완벽히 호환되는 토큰 파일들을 자동 생성합니다.
 */

// 단위 변환 유틸: rem -> px (Figma 기본 base: 16px)
const remToPx = (remStr) => {
  if (typeof remStr !== 'string') return remStr;
  const match = remStr.match(/^([\d.]+)rem$/);
  if (match) {
    const num = parseFloat(match[1]);
    return `${num * 16}px`;
  }
  return remStr;
};

// Raw Colors DTCG 변환
const generateRawColors = () => {
  const result = {};
  for (const [family, shades] of Object.entries(colorValue)) {
    result[family] = {};
    for (const [step, hex] of Object.entries(shades)) {
      result[family][step] = {
        $value: hex,
        $type: 'color',
        $description: `${family} 계열 ${step}단계 원천 색상`,
      };
    }
  }
  return result;
};

// Semantic Theme Colors DTCG 변환 (ThemeTokens -> Tokens Studio)
const generateSemanticColors = (themeTokens, themeName) => {
  const result = {
    background: {
      $value: themeTokens.background,
      $type: 'color',
      $description: `${themeName} 모드 기본 배경색 (한지/심연)`,
    },
    text: {
      $value: themeTokens.text,
      $type: 'color',
      $description: `${themeName} 모드 본문 텍스트 색상`,
    },
    stroke: {
      $value: themeTokens.stroke,
      $type: 'color',
      $description: `${themeName} 모드 예리한 묵선 테두리`,
    },
    scale: {},
    action: {},
    danger: {},
    surface: {},
    border: {},
    info: {},
    status: {},
    bleed: {
      primary: {
        $value: themeTokens.bleed.primary,
        $type: 'color',
        $description: '담채 번짐 기준색',
      },
      soft: {
        $value: themeTokens.bleed.soft,
        $type: 'color',
        $description: '담채 부드러운 번짐색',
      },
    },
  };

  const mapScale = (scaleObj, categoryName) => {
    const mapped = {};
    for (const [step, val] of Object.entries(scaleObj)) {
      mapped[step] = {
        $value: val,
        $type: 'color',
        $description: `${categoryName} ${step}`,
      };
    }
    return mapped;
  };

  result.scale = mapScale(themeTokens.scale, '무채색 스케일');
  result.action = mapScale(themeTokens.action, '목(木) - Action');
  result.danger = mapScale(themeTokens.danger, '화(火) - Danger');
  result.surface = mapScale(themeTokens.surface, '토(土) - Surface');
  result.border = mapScale(themeTokens.border, '금(金) - Border');
  result.info = mapScale(themeTokens.info, '수(水) - Info');

  for (const [statusKey, scaleObj] of Object.entries(themeTokens.status)) {
    result.status[statusKey] = mapScale(scaleObj, `오간색 - ${statusKey}`);
  }

  return result;
};

// Spacing DTCG 변환 (px 변환 포함)
const generateSpacing = () => {
  const result = {};
  const descriptions = {
    compact: '찰나: 아이콘 및 초미세 간격 (4px)',
    fine: '세목: 인라인 요소 간격 (8px)',
    moderate: '근거리: 폼 컨트롤 및 리스트 간격 (12px)',
    base: '평상: 기본 패딩 (16px)',
    void: '여백: 한지의 숨구멍 / 컴포넌트 여백 (24px)',
    wide: '심원: 그룹핑 여백 (32px)',
    spacious: '대여백: 섹션 간격 (48px)',
    vast: '광막: 페이지 레벨 여백 (64px)',
  };

  for (const [key, remVal] of Object.entries(Token.spacing)) {
    result[key] = {
      $value: remToPx(remVal),
      $type: 'spacing',
      $description: descriptions[key] || `${key} 간격`,
    };
  }
  return result;
};

// Radius DTCG 변환
const generateRadius = () => {
  const result = {};
  const descriptions = {
    sharp: '예리함: 검으로 벤 직각 (0px)',
    delicate: '정갈함: 절제된 모서리 (4px)',
    gentle: '온화함: 부드러운 곡률 (8px)',
    smooth: '유려함: 담채 곡률 (12px)',
    prominent: '원만함: 넉넉한 둥글림 (16px)',
    full: '태극: 완전한 원형',
  };

  for (const [key, val] of Object.entries(Token.radius)) {
    result[key] = {
      $value: remToPx(val),
      $type: 'borderRadius',
      $description: descriptions[key] || `${key} 곡률`,
    };
  }
  return result;
};

// Typography DTCG 변환
const generateTypography = () => {
  const typography = {
    fontFamilies: {},
    fontWeights: {},
    lineHeights: {},
    letterSpacing: {},
    fontSize: {},
  };

  for (const [key, val] of Object.entries(Token.font.family)) {
    typography.fontFamilies[key] = { $value: val, $type: 'fontFamilies' };
  }
  for (const [key, val] of Object.entries(Token.font.weight)) {
    typography.fontWeights[key] = { $value: val, $type: 'fontWeights' };
  }
  for (const [key, val] of Object.entries(Token.font.lineHeight)) {
    typography.lineHeights[key] = { $value: val, $type: 'lineHeights' };
  }
  for (const [key, val] of Object.entries(Token.font.letterSpacing)) {
    typography.letterSpacing[key] = { $value: val, $type: 'letterSpacing' };
  }
  for (const [key, val] of Object.entries(Token.font.semantic)) {
    const cleanKey = key.replace(/^\$/, '');
    typography.fontSize[cleanKey] = {
      $value: remToPx(val),
      $type: 'fontSizes',
      $description: `${cleanKey} 폰트 크기`,
    };
  }
  return typography;
};

// Stroke DTCG 변환
const generateStroke = () => {
  const result = { weight: {} };
  for (const [key, val] of Object.entries(Token.stroke.weight)) {
    result.weight[key] = {
      $value: val,
      $type: 'borderWidth',
      $description: `획의 굵기: ${key}`,
    };
  }
  return result;
};

// Elevation DTCG 변환 (Tokens Studio DropShadow 포맷)
const generateElevation = () => {
  return {
    damMuk: {
      $value: [
        { x: 0, y: 1, blur: 3, spread: 0, color: 'rgba(12, 12, 12, 0.04)', type: 'dropShadow' },
        { x: 0, y: 2, blur: 8, spread: 0, color: 'rgba(12, 12, 12, 0.08)', type: 'dropShadow' },
      ],
      $type: 'boxShadow',
      $description: '담묵(淡墨): 카드, 드롭다운',
    },
    jungMuk: {
      $value: [
        { x: 0, y: 2, blur: 4, spread: 0, color: 'rgba(12, 12, 12, 0.04)', type: 'dropShadow' },
        { x: 0, y: 4, blur: 16, spread: 0, color: 'rgba(12, 12, 12, 0.08)', type: 'dropShadow' },
      ],
      $type: 'boxShadow',
      $description: '중묵(中墨): 팝오버, 보드',
    },
    nongMuk: {
      $value: [
        { x: 0, y: 4, blur: 12, spread: 0, color: 'rgba(12, 12, 12, 0.04)', type: 'dropShadow' },
        { x: 0, y: 12, blur: 32, spread: 0, color: 'rgba(12, 12, 12, 0.08)', type: 'dropShadow' },
      ],
      $type: 'boxShadow',
      $description: '농묵(濃墨): 모달 다이얼로그',
    },
    gukMuk: {
      $value: [
        { x: 0, y: 8, blur: 16, spread: 0, color: 'rgba(12, 12, 12, 0.04)', type: 'dropShadow' },
        { x: 0, y: 20, blur: 48, spread: 0, color: 'rgba(12, 12, 12, 0.08)', type: 'dropShadow' },
      ],
      $type: 'boxShadow',
      $description: '극묵(極墨): 플로팅 토스트',
    },
  };
};

// 메인 토큰 생성기 실행
const createFigmaTokens = async () => {
  const globalTokens = {
    color: {
      raw: generateRawColors(),
    },
    spacing: generateSpacing(),
    radius: generateRadius(),
    typography: generateTypography(),
    stroke: generateStroke(),
    elevation: generateElevation(),
    zIndex: Object.fromEntries(
      Object.entries(Token.zIndex).map(([k, v]) => [k, { $value: v, $type: 'other' }]),
    ),
  };

  const lightTokens = {
    color: {
      semantic: generateSemanticColors(semanticValue.light, '라이트(Yang)'),
    },
  };

  const darkTokens = {
    color: {
      semantic: generateSemanticColors(semanticValue.dark, '다크(Yin)'),
    },
  };

  // 1. Tokens Studio / W3C DTCG 다중 세트 파일
  const tokensStudioExport = {
    $metadata: {
      tokenSetOrder: ['global', 'light', 'dark'],
    },
    global: globalTokens,
    light: lightTokens,
    dark: darkTokens,
  };

  const distPath = path.resolve('./dist');
  await fs.mkdir(distPath, { recursive: true });

  const tokensStudioPath = path.join(distPath, 'tokens.json');
  await fs.writeFile(
    tokensStudioPath,
    JSON.stringify(tokensStudioExport, null, 2),
    'utf-8',
  );

  // 2. Figma Variables 전용 Flat 포맷 (Figma REST API 및 변수 플러그인용)
  const figmaVariablesExport = {
    version: '1.0.0',
    collections: [
      {
        name: 'Color (Raw)',
        modes: ['Default'],
        variables: Object.entries(colorValue).flatMap(([family, shades]) =>
          Object.entries(shades).map(([step, hex]) => ({
            name: `color/raw/${family}/${step}`,
            type: 'COLOR',
            value: hex,
          })),
        ),
      },
      {
        name: 'Color (Semantic)',
        modes: ['Light', 'Dark'],
        variables: [
          {
            name: 'color/semantic/background',
            type: 'COLOR',
            valuesByMode: {
              Light: semanticValue.light.background,
              Dark: semanticValue.dark.background,
            },
          },
          {
            name: 'color/semantic/text',
            type: 'COLOR',
            valuesByMode: {
              Light: semanticValue.light.text,
              Dark: semanticValue.dark.text,
            },
          },
          {
            name: 'color/semantic/stroke',
            type: 'COLOR',
            valuesByMode: {
              Light: semanticValue.light.stroke,
              Dark: semanticValue.dark.stroke,
            },
          },
          ...['action', 'danger', 'surface', 'border', 'info'].flatMap((key) =>
            ['subtle', 'soft', 'primary', 'deep', 'sharp'].map((step) => ({
              name: `color/semantic/${key}/${step}`,
              type: 'COLOR',
              valuesByMode: {
                Light: semanticValue.light[key][step],
                Dark: semanticValue.dark[key][step],
              },
            })),
          ),
        ],
      },
      {
        name: 'Spacing & Radius',
        modes: ['Default'],
        variables: [
          ...Object.entries(Token.spacing).map(([key, val]) => ({
            name: `spacing/${key}`,
            type: 'FLOAT',
            value: parseFloat(remToPx(val)),
          })),
          ...Object.entries(Token.radius).map(([key, val]) => ({
            name: `radius/${key}`,
            type: 'FLOAT',
            value: val === '9999px' ? 9999 : parseFloat(remToPx(val)),
          })),
        ],
      },
    ],
  };

  const figmaVariablesPath = path.join(distPath, 'figma-variables.json');
  await fs.writeFile(
    figmaVariablesPath,
    JSON.stringify(figmaVariablesExport, null, 2),
    'utf-8',
  );

  console.log(`Figma tokens generated successfully:`);
  console.log(`- Tokens Studio: ${tokensStudioPath}`);
  console.log(`- Figma Variables: ${figmaVariablesPath}`);
};

await createFigmaTokens();
