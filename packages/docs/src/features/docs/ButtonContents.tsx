import React, { useState } from 'react';
import styled from '@emotion/styled';
import { Button } from 'asharyu-design-react';
import { useI18n } from '../../i18n/I18nContext';
import SpecCodeTabs from '../../components/common/SpecCodeTabs';
import SpecTable, { PropItem } from '../../components/common/SpecTable';

const Container = styled.div`
  max-width: 1040px;
  margin: 0 auto;
  color: var(--asharyu-color-semantic-text);
  font-family: var(--asharyu-font-family-sans);
  padding-bottom: var(--asharyu-spacing-vast);
`;

const Header = styled.header`
  padding: var(--asharyu-spacing-vast) 0 var(--asharyu-spacing-spacious);
  border-bottom: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
  margin-bottom: var(--asharyu-spacing-spacious);
`;

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: var(--asharyu-spacing-compact);
  padding: 4px 10px;
  background-color: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-action-primary);
  border-radius: var(--asharyu-radius-delicate);
  font-size: var(--asharyu-font-semantic-caption);
  font-family: var(--asharyu-font-family-mono);
  color: var(--asharyu-color-semantic-action-primary);
  font-weight: 600;
  margin-bottom: var(--asharyu-spacing-base);
`;

const Title = styled.h1`
  font-size: var(--asharyu-font-semantic-h1);
  font-family: var(--asharyu-font-family-serif);
  font-weight: 700;
  margin: 0 0 var(--asharyu-spacing-moderate) 0;
  line-height: var(--asharyu-font-line-height-tight);

  & span {
    color: var(--asharyu-color-semantic-action-primary);
  }
`;

const Subtitle = styled.p`
  font-size: var(--asharyu-font-semantic-h4);
  color: var(--asharyu-color-semantic-info-primary);
  line-height: var(--asharyu-font-line-height-relaxed);
  margin: 0;
  font-weight: 400;
  word-break: keep-all;
`;

const Section = styled.section`
  margin-bottom: var(--asharyu-spacing-vast);
`;

const SectionTitle = styled.h2`
  font-size: var(--asharyu-font-semantic-h2);
  font-family: var(--asharyu-font-family-serif);
  font-weight: 600;
  margin: 0 0 var(--asharyu-spacing-base) 0;
  display: flex;
  align-items: center;
  gap: var(--asharyu-spacing-compact);
`;

const SectionDesc = styled.p`
  font-size: var(--asharyu-font-semantic-body1);
  color: var(--asharyu-color-semantic-info-primary);
  line-height: var(--asharyu-font-line-height-normal);
  margin: 0 0 var(--asharyu-spacing-void) 0;
  word-break: keep-all;
`;

const DemoSurface = styled.div`
  padding: var(--asharyu-spacing-spacious);
  background-color: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  border-radius: var(--asharyu-radius-gentle);
  display: flex;
  flex-wrap: wrap;
  gap: var(--asharyu-spacing-base);
  align-items: center;
  margin-bottom: var(--asharyu-spacing-void);
`;

const DemoLabel = styled.div`
  width: 100%;
  font-size: var(--asharyu-font-semantic-caption);
  font-family: var(--asharyu-font-family-mono);
  color: var(--asharyu-color-semantic-info-soft);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 4px;
`;

const buttonPropsList: PropItem[] = [
  {
    name: 'variant',
    type: "'primary' | 'secondary' | 'danger' | 'ghost' | 'wood' | 'fire' | 'earth' | 'metal' | 'water'",
    defaultValue: "'primary'",
    description: '버튼의 시맨틱 및 오행(五行) 색상 테마를 결정합니다.',
  },
  {
    name: 'size',
    type: "'sm' | 'md' | 'lg'",
    defaultValue: "'md'",
    description: '버튼의 세로 높이와 내부 여백 규격을 설정합니다 (sm: 32px, md: 40px, lg: 48px).',
  },
  {
    name: 'pressure',
    type: "'light' | 'heavy' | 'dynamic'",
    defaultValue: "'light'",
    description: '수묵화의 필압(Pressure)을 모사하여 묵선의 굵기와 시각적 무게감을 제어합니다.',
  },
  {
    name: 'kiun',
    type: "'gentle' | 'sharp' | 'spread'",
    defaultValue: "'gentle'",
    description: '기운생동(氣韻生動) 모션 전이 타이밍과 반동 감각을 지정합니다.',
  },
  {
    name: 'bleed',
    type: 'boolean',
    defaultValue: 'false',
    description: '한지 위의 먹 번짐(Bleed) 효과 및 미세한 글루우를 활성화합니다.',
  },
  {
    name: 'rounded',
    type: 'boolean',
    defaultValue: 'false',
    description: '완전한 둥근 알약형 모서리(Taegeuk) 스타일을 적용합니다.',
  },
  {
    name: 'disabled',
    type: 'boolean',
    defaultValue: 'false',
    description: '버튼 비활성화 및 클릭 인터랙션을 차단합니다.',
  },
  {
    name: 'onClick',
    type: '(e: any) => void',
    defaultValue: '-',
    description: '버튼 클릭 시 발생하는 이벤트 콜백 함수입니다.',
  },
];

const reactCodeSnippet = `import React from 'react';
import { Button } from 'asharyu-design-react';

export const MyComponent = () => {
  return (
    <div style={{ display: 'flex', gap: '16px' }}>
      {/* 1. 시맨틱 변형 */}
      <Button variant="primary" onClick={() => alert('Clicked!')}>
        담청 실행 (Primary)
      </Button>
      <Button variant="secondary">한지 묵선 (Secondary)</Button>
      <Button variant="danger">연적 경고 (Danger)</Button>
      <Button variant="ghost">투명 (Ghost)</Button>

      {/* 2. 오행(五行) 철학 테마 */}
      <Button variant="wood">木 담청</Button>
      <Button variant="fire">火 연적</Button>
      <Button variant="earth">土 담황</Button>
      <Button variant="metal">金 은백</Button>
      <Button variant="water">水 심묵</Button>

      {/* 3. 규격 및 필압/번짐 옵션 */}
      <Button size="lg" pressure="heavy" bleed>
        극세 묵선 번짐
      </Button>
    </div>
  );
};`;

const webComponentCodeSnippet = `<!-- 1. Asharyu Web Component 엔진 및 스타일 로드 -->
<script type="module" src="asharyu-design-web/dist/index.es.js"></script>
<link rel="stylesheet" href="asharyu-design-web/dist/asharyu-design-web.css" />

<!-- 2. W3C Custom Element 선언적 사용 -->
<ash-button variant="primary" size="md">담청 실행</ash-button>
<ash-button variant="secondary" size="md">한지 묵선</ash-button>
<ash-button variant="danger" size="md">연적 경고</ash-button>
<ash-button variant="ghost" size="md">투명</ash-button>

<!-- 오행 테마 및 특수 필압/번짐 옵션 -->
<ash-button variant="wood" pressure="heavy" bleed="true">木 담청 번짐</ash-button>
<ash-button variant="fire" size="lg">火 연적 대형</ash-button>
<ash-button variant="water" rounded="true">水 알약형</ash-button>

<script>
  const btn = document.querySelector('ash-button');
  btn.addEventListener('click', () => console.log('AshButton Clicked!'));
  btn.addEventListener('variant-change', (e) => console.log('Variant changed:', e.detail));
</script>`;

const specCodeSnippet = `import { ComponentSpec } from 'asharyu-design-web';

// ButtonSpec 메타 규격 구조
export const ButtonSpec: ComponentSpec<ButtonProps, ButtonState> = {
  name: 'ash-button',
  defaultProps: {
    variant: 'primary',
    size: 'md',
    pressure: 'light',
    kiun: 'gentle',
    bleed: false,
    rounded: false,
    disabled: false,
  },
  lifecycle: {
    onMount: (ctx) => {
      // 마운트 시 초기화 로직
    },
    onUpdate: (prev, next, ctx) => {
      if (prev.variant !== next.variant) {
        ctx.emit('variant-change', { from: prev.variant, to: next.variant });
      }
    },
  },
  render: (props, state, ctx) => {
    // 순수 VNode 렌더링 함수
    return <button className={...}>{props.children}</button>;
  },
};`;

const ButtonContents: React.FC = () => {
  const { t } = useI18n();
  const [clickCount, setClickCount] = useState(0);

  return (
    <Container>
      <Header>
        <Badge>{t.componentShowcase.badge} • BUTTON SPEC</Badge>
        <Title>
          {t.componentShowcase.buttonTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.componentShowcase.buttonSubtitle}
        </Subtitle>
      </Header>

      {/* 1. Semantic Variants Interactive Demo */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionVariants}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionVariantsDesc}
        </SectionDesc>

        <DemoSurface>
          <DemoLabel>Semantic Action Variants</DemoLabel>
          <Button variant="primary" onClick={() => setClickCount(c => c + 1)}>
            담청 Primary ({clickCount})
          </Button>
          <Button variant="secondary">한지 Secondary</Button>
          <Button variant="danger">연적 Danger</Button>
          <Button variant="ghost">투명 Ghost</Button>
          <Button variant="primary" disabled>
            {t.componentShowcase.stateDisabled}
          </Button>
        </DemoSurface>

        <DemoSurface>
          <DemoLabel>Wu-Xing (五行) Philosophical Themes</DemoLabel>
          <Button variant="wood">木 Dam-cheong (담청)</Button>
          <Button variant="fire">火 Yeon-jeok (연적)</Button>
          <Button variant="earth">土 Dam-hwang (담황)</Button>
          <Button variant="metal">金 Eun-baek (은백)</Button>
          <Button variant="water">水 Sim-muk (심묵)</Button>
        </DemoSurface>
      </Section>

      {/* 2. Sizes & Aesthetics */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionSizes}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionSizesDesc}
        </SectionDesc>

        <DemoSurface>
          <DemoLabel>Size Standard (sm: 32px / md: 40px / lg: 48px)</DemoLabel>
          <Button size="sm">Small (소형 32px)</Button>
          <Button size="md">Medium (중형 40px)</Button>
          <Button size="lg">Large (대형 48px)</Button>
        </DemoSurface>

        <DemoSurface>
          <DemoLabel>Ink Wash Aesthetics (Heavy Pressure, Ink Bleed, Pill Rounded)</DemoLabel>
          <Button variant="primary" pressure="heavy">필압 강화 (Heavy)</Button>
          <Button variant="primary" bleed>먹 번짐 (Ink Bleed)</Button>
          <Button variant="wood" rounded>알약형 태극 모서리 (Rounded)</Button>
          <Button variant="danger" pressure="heavy" bleed>연적 필압 + 번짐</Button>
        </DemoSurface>
      </Section>

      {/* 3. Code Example 3-way Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionCodeDesc}
        </SectionDesc>
        <SpecCodeTabs
          componentName="Button"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 4. Component Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionPropsDesc}
        </SectionDesc>
        <SpecTable items={buttonPropsList} />
      </Section>

      {/* 5. Ink Wash Aesthetics Description */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionAesthetics}</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          <div style={{ padding: '20px', background: 'var(--asharyu-surface-card, rgba(255, 255, 255, 0.88))', border: 'var(--asharyu-stroke-weight-sharp) solid var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary))', borderRadius: 'var(--asharyu-radius-gentle)' }}>
            <h4 style={{ margin: '0 0 8px 0', fontSize: '1rem', fontFamily: 'var(--asharyu-font-family-serif)' }}>{t.componentShowcase.aestheticStrokeTitle}</h4>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--asharyu-color-semantic-info-primary)', lineHeight: 1.5 }}>
              {t.componentShowcase.aestheticStrokeDesc}
            </p>
          </div>
          <div style={{ padding: '20px', background: 'var(--asharyu-surface-card, rgba(255, 255, 255, 0.88))', border: 'var(--asharyu-stroke-weight-sharp) solid var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary))', borderRadius: 'var(--asharyu-radius-gentle)' }}>
            <h4 style={{ margin: '0 0 8px 0', fontSize: '1rem', fontFamily: 'var(--asharyu-font-family-serif)' }}>{t.componentShowcase.aestheticMotionTitle}</h4>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--asharyu-color-semantic-info-primary)', lineHeight: 1.5 }}>
              {t.componentShowcase.aestheticMotionDesc}
            </p>
          </div>
        </div>
      </Section>
    </Container>
  );
};

export default ButtonContents;
