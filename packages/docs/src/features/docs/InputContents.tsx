import React, { useState } from 'react';
import styled from '@emotion/styled';
import { Input, Button } from 'asharyu-design-react';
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
  flex-direction: column;
  gap: var(--asharyu-spacing-base);
  margin-bottom: var(--asharyu-spacing-void);
`;

const InputRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-width: 480px;
`;

const Label = styled.label`
  font-size: var(--asharyu-font-semantic-caption);
  font-weight: 600;
  color: var(--asharyu-color-semantic-text);
  font-family: var(--asharyu-font-family-sans);
`;

const inputPropsList: PropItem[] = [
  {
    name: 'value',
    type: 'string',
    defaultValue: "''",
    description: '입력 필드의 제어(Controlled) 값입니다.',
  },
  {
    name: 'placeholder',
    type: 'string',
    defaultValue: "''",
    description: '입력 전 은은하게 표시되는 플레이스홀더 텍스트입니다.',
  },
  {
    name: 'size',
    type: "'sm' | 'md' | 'lg'",
    defaultValue: "'md'",
    description: '입력창의 세로 높이 규격입니다 (sm: 32px, md: 40px, lg: 48px).',
  },
  {
    name: 'prefix',
    type: 'ReactNode',
    defaultValue: '-',
    description: '입력창 앞쪽에 위치할 아이콘 또는 수식어 슬롯입니다.',
  },
  {
    name: 'suffix',
    type: 'ReactNode',
    defaultValue: '-',
    description: '입력창 뒤쪽에 위치할 단위, 상태 아이콘 또는 액션 슬롯입니다.',
  },
  {
    name: 'clearable',
    type: 'boolean',
    defaultValue: 'false',
    description: '텍스트가 입력되어 있을 때 즉시 비울 수 있는 ✕ 삭제 버튼을 표시합니다.',
  },
  {
    name: 'hasError',
    type: 'boolean',
    defaultValue: 'false',
    description: '화(火)의 붉은 묵선과 함께 에러 상태를 시각화합니다.',
  },
  {
    name: 'isSuccess',
    type: 'boolean',
    defaultValue: 'false',
    description: '목(木)의 푸른 묵선과 함께 유효성 통과 상태를 시각화합니다.',
  },
  {
    name: 'disabled',
    type: 'boolean',
    defaultValue: 'false',
    description: '입력 필드를 비활성화 처리합니다.',
  },
  {
    name: 'onInput',
    type: '(value: string) => void',
    defaultValue: '-',
    description: '키 입력 발생 시 즉각적으로 호출되는 콜백입니다.',
  },
  {
    name: 'onChange',
    type: '(value: string) => void',
    defaultValue: '-',
    description: '입력값 변경 완료 시 호출되는 콜백입니다.',
  },
];

const reactCodeSnippet = `import React, { useState } from 'react';
import { Input } from 'asharyu-design-react';

export const MyForm = () => {
  const [val, setVal] = useState('');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '400px' }}>
      {/* 1. 기본 인풋 & Clearable */}
      <Input
        placeholder="이름을 입력하세요 (한지 묵선)"
        value={val}
        clearable
        onChange={setVal}
      />

      {/* 2. Prefix / Suffix 슬롯 */}
      <Input
        prefix={<span>🔍</span>}
        suffix={<span>KRW</span>}
        placeholder="금액 검색..."
      />

      {/* 3. 유효성 검증 상태 (화/목) */}
      <Input
        hasError
        value="잘못된 형식의 입력값"
        placeholder="에러 상태"
      />
      <Input
        isSuccess
        value="확인 완료된 식별자"
        placeholder="성공 상태"
      />
    </div>
  );
};`;

const webComponentCodeSnippet = `<!-- 1. 스크립트 및 스타일 로드 -->
<script type="module" src="asharyu-design-web/dist/index.es.js"></script>
<link rel="stylesheet" href="asharyu-design-web/dist/asharyu-design-web.css" />

<!-- 2. W3C Custom Element 선언적 사용 -->
<ash-input
  placeholder="검색어를 입력하십시오..."
  clearable="true"
  size="md"
></ash-input>

<ash-input
  has-error="true"
  placeholder="오류 상태의 입력창"
></ash-input>

<script>
  const inputEl = document.querySelector('ash-input');
  inputEl.addEventListener('input', (e) => console.log('Input value:', e.detail));
  inputEl.addEventListener('change', (e) => console.log('Changed:', e.detail));
</script>`;

const specCodeSnippet = `import { ComponentSpec } from 'asharyu-design-web';

export const InputSpec: ComponentSpec<InputProps, InputState> = {
  name: 'ash-input',
  defaultProps: {
    value: '',
    placeholder: '',
    size: 'md',
    hasError: false,
    isSuccess: false,
    clearable: false,
    disabled: false,
  },
  initialState: (props) => ({
    currentValue: props.value || '',
  }),
  render: (props, state, ctx) => {
    return (
      <div className={classNames}>
        {props.prefix && <span className="ash-input-prefix">{props.prefix}</span>}
        <input className="ash-input-field" value={state.currentValue} ... />
        {props.clearable && <button className="ash-input-clear-btn">✕</button>}
      </div>
    );
  },
};`;

const InputContents: React.FC = () => {
  const { t } = useI18n();
  const [text, setText] = useState('');
  const [emailText, setEmailText] = useState('demo@example.org');

  return (
    <Container>
      <Header>
        <Badge>{t.componentShowcase.badge} • INPUT SPEC</Badge>
        <Title>
          {t.componentShowcase.inputTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.componentShowcase.inputSubtitle}
        </Subtitle>
      </Header>

      {/* 1. Live Interactive Demo */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionVariants}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionVariantsDesc}
        </SectionDesc>

        <DemoSurface>
          <InputRow>
            <Label htmlFor="demo-input-clearable">기본 입력창 (Clearable ✕ 활성화)</Label>
            <Input
              id="demo-input-clearable"
              placeholder="내용을 입력하면 삭제 버튼이 나타납니다"
              value={text}
              clearable
              onChange={(v: string) => setText(v)}
            />
          </InputRow>

          <InputRow>
            <Label htmlFor="demo-input-search">Prefix & Suffix 슬롯</Label>
            <Input
              id="demo-input-search"
              prefix={<span style={{ opacity: 0.7 }}>🔍</span>}
              suffix={<span style={{ fontSize: '0.75rem', opacity: 0.6 }}>ESC</span>}
              placeholder="수묵화 서화 검색..."
            />
          </InputRow>

          <InputRow>
            <Label htmlFor="demo-input-error">화(火)의 연적색 오류 상태 (hasError)</Label>
            <Input
              id="demo-input-error"
              hasError
              value="invalid_entry@domain"
              placeholder="오류 상태"
            />
          </InputRow>

          <InputRow>
            <Label htmlFor="demo-input-success">목(木)의 담청색 성공 상태 (isSuccess)</Label>
            <Input
              id="demo-input-success"
              isSuccess
              value={emailText}
              onChange={(v: string) => setEmailText(v)}
              placeholder="검증 성공 상태"
            />
          </InputRow>

          <InputRow>
            <Label htmlFor="demo-input-disabled">{t.componentShowcase.stateDisabled}</Label>
            <Input
              id="demo-input-disabled"
              disabled
              value="비활성화된 묵선 필드"
              placeholder="Disabled"
            />
          </InputRow>
        </DemoSurface>
      </Section>

      {/* 2. Sizes */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionSizes}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionSizesDesc}
        </SectionDesc>

        <DemoSurface>
          <InputRow>
            <Label htmlFor="demo-input-small">Small (32px)</Label>
            <Input id="demo-input-small" size="sm" placeholder="Compact 소형 필드" />
          </InputRow>
          <InputRow>
            <Label htmlFor="demo-input-medium">Medium (40px • Default)</Label>
            <Input id="demo-input-medium" size="md" placeholder="Standard 중형 필드" />
          </InputRow>
          <InputRow>
            <Label htmlFor="demo-input-large">Large (48px)</Label>
            <Input id="demo-input-large" size="lg" placeholder="Spacious 대형 필드" />
          </InputRow>
        </DemoSurface>
      </Section>

      {/* 3. Code Comparison Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionCodeDesc}
        </SectionDesc>
        <SpecCodeTabs
          componentName="Input"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 4. Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionPropsDesc}
        </SectionDesc>
        <SpecTable items={inputPropsList} />
      </Section>
    </Container>
  );
};

export default InputContents;
