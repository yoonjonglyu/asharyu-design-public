import React, { useState } from 'react';
import styled from '@emotion/styled';
import { Checkbox } from 'asharyu-design-react';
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

const checkboxPropsList: PropItem[] = [
  {
    name: 'checked',
    type: 'boolean',
    defaultValue: 'undefined',
    description: '체크 선택 여부 (제어 컴포넌트용).',
  },
  {
    name: 'defaultChecked',
    type: 'boolean',
    defaultValue: 'false',
    description: '기본 체크 선택 여부 (비제어 컴포넌트용).',
  },
  {
    name: 'indeterminate',
    type: 'boolean',
    defaultValue: 'false',
    description: '부분 선택(중간) 상태 표시 여부입니다.',
  },
  {
    name: 'label',
    type: 'ReactNode',
    defaultValue: 'undefined',
    description: '체크박스 우측 라벨 텍스트 또는 React 노드.',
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
    description: '체크 시 채움 색상 (byeok: 목 담청, muk: 심묵).',
  },
  {
    name: 'disabled',
    type: 'boolean',
    defaultValue: 'false',
    description: '비활성화 상태 여부입니다.',
  },
  {
    name: 'onChange',
    type: '(checked: boolean) => void',
    defaultValue: 'undefined',
    description: '체크 상태 변경 시 호출되는 이벤트 콜백입니다.',
  },
];

const reactCodeSnippet = `import React, { useState } from 'react';
import { Checkbox } from 'asharyu-design-react';

export const CheckboxDemo = () => {
  const [agreed, setAgreed] = useState(true);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <Checkbox
        checked={agreed}
        onChange={setAgreed}
        label="기본 약관에 동의합니다 (담청색 채움)"
      />
      <Checkbox
        variant="muk"
        defaultChecked
        label="심묵(深墨) 계열 체크박스"
      />
      <Checkbox
        indeterminate
        label="일부 항목 선택 (Indeterminate)"
      />
    </div>
  );
};`;

const webComponentCodeSnippet = `<!-- W3C Custom Element 선언적 사용 -->
<ash-checkbox checked="true" variant="byeok" label="담청 체크박스"></ash-checkbox>
<ash-checkbox indeterminate="true" label="부분 선택 상태"></ash-checkbox>`;

const specCodeSnippet = `import { ComponentSpec } from 'asharyu-design-web';

export const CheckboxSpec: ComponentSpec<CheckboxProps, CheckboxState> = {
  name: 'ash-checkbox',
  defaultProps: { size: 'md', variant: 'byeok', disabled: false },
  render: (props, state) => (
    <label className={cx('ash-checkbox-root', ...)}>
      <input type="checkbox" ... />
      <span className="ash-checkbox-box">...</span>
      {props.label && <span className="ash-checkbox-label">{props.label}</span>}
    </label>
  ),
};`;

const CheckboxContents: React.FC = () => {
  const { t } = useI18n();
  const [val1, setVal1] = useState(true);
  const [val2, setVal2] = useState(false);
  const [val3, setVal3] = useState(true);

  return (
    <Container>
      <Header>
        <BadgeTag>{t.componentShowcase.badge} • CHECKBOX SPEC</BadgeTag>
        <Title>
          {t.componentShowcase.checkboxTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.componentShowcase.checkboxSubtitle}
        </Subtitle>
      </Header>

      {/* 1. Live Interactive Demo */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionVariants}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionVariantsDesc}
        </SectionDesc>

        <DemoSurface style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
          <DemoLabel>Variations & States</DemoLabel>
          <Checkbox
            checked={val1}
            onChange={setVal1}
            label="목(木) 담청색 체크박스 (기본 스타일)"
            variant="byeok"
          />
          <Checkbox
            checked={val2}
            onChange={setVal2}
            label="수(水) 심묵색 체크박스"
            variant="muk"
          />
          <Checkbox
            indeterminate
            label="부분 선택 (Indeterminate) 상태"
          />
          <Checkbox
            checked={val3}
            onChange={setVal3}
            size="lg"
            label="라지(Large 24px) 규격"
          />
          <Checkbox
            disabled
            checked
            label="비활성화 선택 상태 (Disabled Checked)"
          />
        </DemoSurface>
      </Section>

      {/* 2. Code Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SpecCodeTabs
          componentName="Checkbox"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 3. Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SpecTable items={checkboxPropsList} />
      </Section>
    </Container>
  );
};

export default CheckboxContents;
