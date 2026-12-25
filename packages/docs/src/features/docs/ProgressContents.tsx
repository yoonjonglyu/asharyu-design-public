import React, { useState } from 'react';
import styled from '@emotion/styled';
import { Progress, Button } from 'asharyu-design-react';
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

const DemoSurface = styled.div`
  padding: var(--asharyu-spacing-spacious);
  background-color: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  border-radius: var(--asharyu-radius-gentle);
  display: flex;
  flex-direction: column;
  gap: var(--asharyu-spacing-base);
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

const progressPropsList: PropItem[] = [
  {
    name: 'value',
    type: 'number',
    defaultValue: '0',
    description: '현재 진행 수치.',
  },
  {
    name: 'max',
    type: 'number',
    defaultValue: '100',
    description: '최대 목표 수치.',
  },
  {
    name: 'variant',
    type: "'wood' | 'fire' | 'earth' | 'metal' | 'water' | 'nok'",
    defaultValue: "'wood'",
    description: '오행(五行)의 상징 기운 색상 (wood: 성장 담청, fire: 열정 연적, nok: 성공 녹색).',
  },
  {
    name: 'size',
    type: "'small' | 'medium' | 'large'",
    defaultValue: "'medium'",
    description: '진행 바 두께 규격.',
  },
  {
    name: 'label',
    type: 'string',
    defaultValue: 'undefined',
    description: '상단에 표시할 진행 안내 라벨.',
  },
  {
    name: 'showValue',
    type: 'boolean',
    defaultValue: 'false',
    description: '우측 상단에 백분율(%) 수치 표시 여부.',
  },
];

const reactCodeSnippet = `import React from 'react';
import { Progress } from 'asharyu-design-react';

export const ProgressDemo = () => {
  return (
    <Progress
      value={75}
      label="수묵 번짐 렌더링 진행률"
      showValue
      variant="wood"
    />
  );
};`;

const webComponentCodeSnippet = `<!-- W3C Custom Element 선언적 사용 -->
<ash-progress value="75" max="100" variant="wood"></ash-progress>`;

const specCodeSnippet = `import { ComponentSpec } from 'asharyu-design-web';

export const ProgressSpec: ComponentSpec<ProgressProps> = {
  name: 'ash-progress',
  defaultProps: { value: 0, max: 100, variant: 'wood' },
  render: (props) => (
    <div className={cx('ash-progress', ...)} role="progressbar">
      <div className="ash-progress-track">
        <div className="ash-progress-fill" style={{ width: \`\${pct}%\` }} />
      </div>
    </div>
  ),
};`;

const ProgressContents: React.FC = () => {
  const { t } = useI18n();
  const [val, setVal] = useState(68);

  return (
    <Container>
      <Header>
        <BadgeTag>{t.componentShowcase.badge} • PROGRESS SPEC</BadgeTag>
        <Title>
          {t.componentShowcase.progressTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.componentShowcase.progressSubtitle}
        </Subtitle>
      </Header>

      {/* 1. Live Interactive Demo */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionVariants}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionVariantsDesc}
        </SectionDesc>

        <DemoSurface>
          <DemoLabel>인터랙티브 진행 상태</DemoLabel>
          <Progress
            value={val}
            label="목(木) 생명 기운의 축적"
            showValue
            variant="wood"
            size="medium"
          />

          <div style={{ display: 'flex', gap: '8px', margin: '8px 0 16px' }}>
            <Button size="small" variant="secondary" onClick={() => setVal(Math.max(0, val - 15))}>
              -15% 감소
            </Button>
            <Button size="small" variant="primary" onClick={() => setVal(Math.min(100, val + 15))}>
              +15% 증가
            </Button>
          </div>

          <DemoLabel>오행(五行) 테마 진행 바</DemoLabel>
          <Progress value={90} label="녹(綠) 성공 완료 상태" showValue variant="nok" />
          <Progress value={45} label="화(火) 연적 긴급 진행" showValue variant="fire" />
          <Progress value={60} label="수(水) 심묵 심연" showValue variant="water" />
          <Progress value={80} size="large" label="대형(Large) 규격" showValue variant="wood" />
        </DemoSurface>
      </Section>

      {/* 2. Code Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SpecCodeTabs
          componentName="Progress"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 3. Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SpecTable items={progressPropsList} />
      </Section>
    </Container>
  );
};

export default ProgressContents;
