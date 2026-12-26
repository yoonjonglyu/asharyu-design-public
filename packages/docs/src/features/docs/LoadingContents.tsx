import React, { useState } from 'react';
import styled from '@emotion/styled';
import { Loading } from 'asharyu-design-react';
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

const BadgeTag = styled.span`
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

const Grid = styled.div<{ columns?: number }>`
  display: grid;
  grid-template-columns: repeat(${props => props.columns || 3}, 1fr);
  gap: var(--asharyu-spacing-void);

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const IndicatorCard = styled.div`
  background-color: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  border-radius: var(--asharyu-radius-gentle);
  padding: var(--asharyu-spacing-void);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--asharyu-spacing-base);
  box-shadow: var(--asharyu-elevation-dam-muk);
  min-height: 180px;
`;

const CardTitle = styled.div`
  font-family: var(--asharyu-font-family-serif);
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--asharyu-color-semantic-text);
`;

const CardDesc = styled.div`
  font-size: 0.75rem;
  color: var(--asharyu-color-semantic-info-primary);
  text-align: center;
`;

const loadingPropsList: PropItem[] = [
  {
    name: 'type',
    type: "'enso' | 'cycle' | 'ripple' | 'yinyang' | 'pulse'",
    defaultValue: "'enso'",
    description: '5대 수묵 모션 인디케이터(원상, 상생순환, 파문, 태극음양, 맥박) 모듈을 선택합니다.',
  },
  {
    name: 'size',
    type: "'sm' | 'md' | 'lg'",
    defaultValue: "'md'",
    description: '인디케이터의 직경 및 폰트 크기 규격입니다 (sm: 24px, md: 40px, lg: 56px).',
  },
  {
    name: 'speed',
    type: "'gentle' | 'standard' | 'fast'",
    defaultValue: "'standard'",
    description: '기운생동 회전 및 전이 속도입니다 (gentle: 2.2s, standard: 1.1s, fast: 0.75s).',
  },
  {
    name: 'variant',
    type: "'wood' | 'fire' | 'earth' | 'metal' | 'water' | 'nok'",
    defaultValue: "'water'",
    description: '오행(五行) 색채 테마입니다.',
  },
  {
    name: 'label',
    type: 'string',
    defaultValue: '-',
    description: '인디케이터 하단에 노출되는 로딩 안내 문구입니다.',
  },
  {
    name: 'multicolor',
    type: 'boolean',
    defaultValue: 'false',
    description: '오행 5색(Cycle 타입)을 모두 활성화하여 상생 순환을 표현합니다.',
  },
];

const reactCodeSnippet = `import React from 'react';
import { Loading } from 'asharyu-design-react';
import 'asharyu-design-token/index.css';
import 'asharyu-design-react/styles.css';

export const LoadingDemo = () => {
  return (
    <div style={{ display: 'flex', gap: '24px' }}>
      {/* 1. Enso (원상: 붓끝의 회전) */}
      <Loading type="enso" size="md" label="원상 (Enso)" />

      {/* 2. Cycle (상생 5색 순환) */}
      <Loading type="cycle" size="md" multicolor label="오행 상생" />

      {/* 3. Ripple (수묵 파문) */}
      <Loading type="ripple" size="md" label="파문 (Ripple)" />

      {/* 4. YinYang (태극 음양) */}
      <Loading type="yinyang" size="md" label="음양 (YinYang)" />

      {/* 5. Pulse (맥박) */}
      <Loading type="pulse" size="md" label="맥박 (Pulse)" />
    </div>
  );
};`;

const webComponentCodeSnippet = `<!-- Vite HTML entry: npm install asharyu-design-web@1.0.1 -->
<ash-loading type="enso" size="md" label="여백을 정돈하는 중..."></ash-loading>
<ash-loading type="cycle" multicolor="true" label="오행 상생"></ash-loading>
<ash-loading type="yinyang" size="lg"></ash-loading>

<script type="module">
  import 'asharyu-design-token/index.css';
  import 'asharyu-design-web/styles.css';
  import 'asharyu-design-web';
</script>`;

const specCodeSnippet = `import { LoadingSpec } from 'asharyu-design-web';

// Inspect the actual published component contract.
console.log(LoadingSpec.name, LoadingSpec.defaultProps);`;

const LoadingContents: React.FC = () => {
  const { t } = useI18n();

  return (
    <Container>
      <Header>
        <BadgeTag>{t.componentShowcase.badge} • LOADING SPEC</BadgeTag>
        <Title>
          {t.componentShowcase.loadingTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.componentShowcase.loadingSubtitle}
        </Subtitle>
      </Header>

      {/* 1. 5 Core Motion Indicators Live Demo */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionVariants}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionVariantsDesc}
        </SectionDesc>

        <Grid columns={3}>
          <IndicatorCard>
            <Loading type="enso" size="md" variant="wood" label="여백을 비우는 중..." />
            <CardTitle>1. 원상 (Enso)</CardTitle>
            <CardDesc>선(禪)의 붓끝이 한지에 원을 그리는 획의 회전 모션</CardDesc>
          </IndicatorCard>

          <IndicatorCard>
            <Loading type="cycle" size="md" multicolor label="상생 순환 (Sang-saeng)" />
            <CardTitle>2. 상생 (Cycle)</CardTitle>
            <CardDesc>목·화·토·금·수 오행의 구슬이 조화롭게 공전하는 순환</CardDesc>
          </IndicatorCard>

          <IndicatorCard>
            <Loading type="ripple" size="md" variant="water" label="먹빛 파문 (Ripple)" />
            <CardTitle>3. 파문 (Ripple)</CardTitle>
            <CardDesc>맑은 수면에 먹 한 방울이 떨어져 퍼져나가는 잔물결</CardDesc>
          </IndicatorCard>

          <IndicatorCard>
            <Loading type="yinyang" size="md" label="태극 음양 (Yin-Yang)" />
            <CardTitle>4. 음양 (YinYang)</CardTitle>
            <CardDesc>음(陰)과 양(陽)의 기운이 맞물려 빚어내는 균형의 궤적</CardDesc>
          </IndicatorCard>

          <IndicatorCard>
            <Loading type="pulse" size="md" variant="fire" label="기운의 고동 (Pulse)" />
            <CardTitle>5. 맥박 (Pulse)</CardTitle>
            <CardDesc>살아 숨 쉬는 생명력과 인터랙션의 호흡을 전하는 점멸</CardDesc>
          </IndicatorCard>

          <IndicatorCard>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
              <Loading type="enso" size="sm" variant="wood" />
              <Loading type="enso" size="md" variant="wood" />
              <Loading type="enso" size="lg" variant="wood" />
            </div>
            <CardTitle>규격 (sm / md / lg)</CardTitle>
            <CardDesc>24px 소형부터 56px 대형 화면까지 일관된 궤적</CardDesc>
          </IndicatorCard>
        </Grid>
      </Section>

      {/* 2. Code Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SpecCodeTabs
          componentName="Loading"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 3. Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SpecTable items={loadingPropsList} />
      </Section>
    </Container>
  );
};

export default LoadingContents;
