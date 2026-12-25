import React, { useState } from 'react';
import styled from '@emotion/styled';
import { Slider } from 'asharyu-design-react';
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

const sliderPropsList: PropItem[] = [
  {
    name: 'value',
    type: 'number',
    defaultValue: 'undefined',
    description: '현재 슬라이더 수치 (제어용).',
  },
  {
    name: 'defaultValue',
    type: 'number',
    defaultValue: '0',
    description: '기본 시작 수치 (비제어용).',
  },
  {
    name: 'min',
    type: 'number',
    defaultValue: '0',
    description: '최소값입니다.',
  },
  {
    name: 'max',
    type: 'number',
    defaultValue: '100',
    description: '최대값입니다.',
  },
  {
    name: 'step',
    type: 'number',
    defaultValue: '1',
    description: '값의 증감 단계 단위입니다.',
  },
  {
    name: 'variant',
    type: "'byeok' | 'muk'",
    defaultValue: "'byeok'",
    description: '채움 색상 (byeok: 목 담청, muk: 수묵 농담).',
  },
  {
    name: 'disabled',
    type: 'boolean',
    defaultValue: 'false',
    description: '비활성화 여부입니다.',
  },
  {
    name: 'onChange',
    type: '(value: number) => void',
    defaultValue: 'undefined',
    description: '슬라이더 값 조작 완료 이벤트 콜백입니다.',
  },
];

const reactCodeSnippet = `import React, { useState } from 'react';
import { Slider } from 'asharyu-design-react';

export const SliderDemo = () => {
  const [val, setVal] = useState(65);

  return (
    <div>
      <Slider value={val} onChange={setVal} min={0} max={100} />
      <span>농담의 깊이: {val}%</span>
    </div>
  );
};`;

const webComponentCodeSnippet = `<!-- W3C Custom Element 선언적 사용 -->
<ash-slider min="0" max="100" value="70" variant="byeok"></ash-slider>`;

const specCodeSnippet = `import { ComponentSpec } from 'asharyu-design-web';

export const SliderSpec: ComponentSpec<SliderProps, SliderState> = {
  name: 'ash-slider',
  defaultProps: { min: 0, max: 100, step: 1, variant: 'byeok' },
  render: (props, state) => (
    <div className={cx('ash-slider-root', ...)}>
      <input type="range" ... />
      <div className="ash-slider-track">
        <div className="ash-slider-progress" style={{ width: \`\${pct}%\` }} />
      </div>
      <div className="ash-slider-thumb" style={{ left: \`\${pct}%\` }} />
    </div>
  ),
};`;

const SliderContents: React.FC = () => {
  const { t } = useI18n();
  const [val1, setVal1] = useState(65);
  const [val2, setVal2] = useState(40);

  return (
    <Container>
      <Header>
        <BadgeTag>{t.componentShowcase.badge} • SLIDER SPEC</BadgeTag>
        <Title>
          {t.componentShowcase.sliderTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.componentShowcase.sliderSubtitle}
        </Subtitle>
      </Header>

      {/* 1. Live Interactive Demo */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionVariants}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionVariantsDesc}
        </SectionDesc>

        <DemoSurface>
          <DemoLabel>
            목(木) 담청 그라디언트 트랙 • 현재 수치: {val1}%
          </DemoLabel>
          <Slider
            value={val1}
            onChange={setVal1}
            min={0}
            max={100}
            variant="byeok"
          />

          <div style={{ marginTop: '16px' }} />
          <DemoLabel>
            수(水) 심묵 농담 트랙 • 현재 수치: {val2}%
          </DemoLabel>
          <Slider
            value={val2}
            onChange={setVal2}
            min={0}
            max={100}
            variant="muk"
          />

          <div style={{ marginTop: '16px' }} />
          <DemoLabel>{t.componentShowcase.stateDisabled}</DemoLabel>
          <Slider
            value={30}
            disabled
          />
        </DemoSurface>
      </Section>

      {/* 2. Code Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SpecCodeTabs
          componentName="Slider"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 3. Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SpecTable items={sliderPropsList} />
      </Section>
    </Container>
  );
};

export default SliderContents;
