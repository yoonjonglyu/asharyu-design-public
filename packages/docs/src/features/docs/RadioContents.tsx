import React, { useState } from 'react';
import styled from '@emotion/styled';
import { Radio } from 'asharyu-design-react';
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

const radioPropsList: PropItem[] = [
  {
    name: 'checked',
    type: 'boolean',
    defaultValue: 'undefined',
    description: '선택 여부 (제어 컴포넌트용).',
  },
  {
    name: 'defaultChecked',
    type: 'boolean',
    defaultValue: 'false',
    description: '기본 선택 여부 (비제어 컴포넌트용).',
  },
  {
    name: 'label',
    type: 'ReactNode',
    defaultValue: 'undefined',
    description: '라디오 우측 라벨 텍스트.',
  },
  {
    name: 'name',
    type: 'string',
    defaultValue: 'undefined',
    description: '라디오 그룹 식별자 (HTML name 속성).',
  },
  {
    name: 'value',
    type: 'string',
    defaultValue: 'undefined',
    description: '라디오 항목 고유 값.',
  },
  {
    name: 'size',
    type: "'sm' | 'md' | 'lg'",
    defaultValue: "'md'",
    description: '크기 규격 (sm: 16px, md: 20px, lg: 24px).',
  },
  {
    name: 'variant',
    type: "'byeok' | 'muk'",
    defaultValue: "'byeok'",
    description: '선택 묵심 도트 색상 계열.',
  },
  {
    name: 'disabled',
    type: 'boolean',
    defaultValue: 'false',
    description: '비활성화 여부입니다.',
  },
  {
    name: 'onChange',
    type: '(checked: boolean) => void',
    defaultValue: 'undefined',
    description: '상태 변경 콜백 함수입니다.',
  },
];

const reactCodeSnippet = `import React, { useState } from 'react';
import { Radio } from 'asharyu-design-react';

export const RadioDemo = () => {
  const [selected, setSelected] = useState('wood');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <Radio
        name="element"
        value="wood"
        checked={selected === 'wood'}
        onChange={() => setSelected('wood')}
        label="木 (담청 - 봄과 약동)"
      />
      <Radio
        name="element"
        value="fire"
        checked={selected === 'fire'}
        onChange={() => setSelected('fire')}
        label="火 (연적 - 열정과 긴장)"
      />
    </div>
  );
};`;

const webComponentCodeSnippet = `<!-- W3C Custom Element 선언적 사용 -->
<ash-radio name="wuxing" value="wood" checked="true" label="木 (담청)"></ash-radio>
<ash-radio name="wuxing" value="fire" label="火 (연적)"></ash-radio>`;

const specCodeSnippet = `import { ComponentSpec } from 'asharyu-design-web';

export const RadioSpec: ComponentSpec<RadioProps, RadioState> = {
  name: 'ash-radio',
  defaultProps: { size: 'md', variant: 'byeok' },
  render: (props, state) => (
    <label className={cx('ash-radio-root', ...)}>
      <input type="radio" ... />
      <span className="ash-radio-circle"><span className="ash-radio-dot" /></span>
      {props.label && <span className="ash-radio-label">{props.label}</span>}
    </label>
  ),
};`;

const RadioContents: React.FC = () => {
  const { t } = useI18n();
  const [selectedRole, setSelectedRole] = useState('wood');

  return (
    <Container>
      <Header>
        <BadgeTag>{t.componentShowcase.badge} • RADIO SPEC</BadgeTag>
        <Title>
          {t.componentShowcase.radioTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.componentShowcase.radioSubtitle}
        </Subtitle>
      </Header>

      {/* 1. Live Interactive Demo */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionVariants}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionVariantsDesc}
        </SectionDesc>

        <DemoSurface>
          <DemoLabel>오행(五行) 단일 선택</DemoLabel>
          <Radio
            name="demo-group"
            value="wood"
            checked={selectedRole === 'wood'}
            onChange={() => setSelectedRole('wood')}
            label="목(木, Dam-cheong) - 생명과 약동의 액션"
          />
          <Radio
            name="demo-group"
            value="fire"
            checked={selectedRole === 'fire'}
            onChange={() => setSelectedRole('fire')}
            label="화(火, Yeon-jeok) - 주의와 위기 관리"
          />
          <Radio
            name="demo-group"
            value="water"
            checked={selectedRole === 'water'}
            onChange={() => setSelectedRole('water')}
            label="수(水, Sim-muk) - 심연의 정보와 안정"
          />
          <Radio
            name="demo-disabled"
            disabled
            checked={false}
            label="비활성화된 선택지 (Disabled)"
          />
        </DemoSurface>
      </Section>

      {/* 2. Code Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SpecCodeTabs
          componentName="Radio"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 3. Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SpecTable items={radioPropsList} />
      </Section>
    </Container>
  );
};

export default RadioContents;
