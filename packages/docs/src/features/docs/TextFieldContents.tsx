import React, { useState } from 'react';
import styled from '@emotion/styled';
import { TextField } from 'asharyu-design-react';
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

const textFieldPropsList: PropItem[] = [
  {
    name: 'label',
    type: 'string',
    defaultValue: "''",
    description: '서식 상단 라벨 텍스트.',
  },
  {
    name: 'required',
    type: 'boolean',
    defaultValue: 'false',
    description: '필수 입력 여부 (화 火의 붉은 묵점 인디케이터 표시).',
  },
  {
    name: 'helperText',
    type: 'string',
    defaultValue: 'undefined',
    description: '하단 보조 안내 문구.',
  },
  {
    name: 'errorMessage',
    type: 'string',
    defaultValue: 'undefined',
    description: '에러 발생 시 하단에 표시되는 경고 문구.',
  },
  {
    name: 'multiline',
    type: 'boolean',
    defaultValue: 'false',
    description: '단행(Input) 또는 다행(Textarea) 모드 전환 여부.',
  },
  {
    name: 'clearable',
    type: 'boolean',
    defaultValue: 'false',
    description: '즉시 입력 내용 지우기 ✕ 버튼 활성화 여부.',
  },
  {
    name: 'count',
    type: '{ current: number; max?: number }',
    defaultValue: 'undefined',
    description: '글자 수 카운터 표시 객체.',
  },
];

const reactCodeSnippet = `import React, { useState } from 'react';
import { TextField } from 'asharyu-design-react';
import 'asharyu-design-token/index.css';
import 'asharyu-design-react/styles.css';

export const TextFieldDemo = () => {
  const [val, setVal] = useState('');

  return (
    <TextField
      label="서화 제목"
      required
      placeholder="작품의 호 또는 제목을 입력하세요"
      helperText="최대 30자까지 입력 가능합니다"
      value={val}
      onChange={setVal}
      clearable
      count={{ current: val.length, max: 30 }}
    />
  );
};`;

const webComponentCodeSnippet = `<!-- Vite HTML entry: npm install asharyu-design-web@1.0.1 -->
<ash-textfield
  label="성명"
  required="true"
  placeholder="이름 입력"
  helper-text="공백 없이 입력하세요"
></ash-textfield>

<script type="module">
  import 'asharyu-design-token/index.css';
  import 'asharyu-design-web/styles.css';
  import 'asharyu-design-web';
</script>`;

const specCodeSnippet = `import { TextFieldSpec } from 'asharyu-design-web';

// Inspect the actual published component contract.
console.log(TextFieldSpec.name, TextFieldSpec.defaultProps);`;

const TextFieldContents: React.FC = () => {
  const { t } = useI18n();
  const [title, setTitle] = useState('세한도 (歲寒圖)');
  const [desc, setDesc] = useState('');

  return (
    <Container>
      <Header>
        <BadgeTag>{t.componentShowcase.badge} • TEXTFIELD COMPOSITE SPEC</BadgeTag>
        <Title>
          {t.componentShowcase.textfieldTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.componentShowcase.textfieldSubtitle}
        </Subtitle>
      </Header>

      {/* 1. Live Interactive Demo */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionVariants}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionVariantsDesc}
        </SectionDesc>

        <DemoSurface>
          <DemoLabel>단행 서식 (Singleline TextField)</DemoLabel>
          <TextField
            label="작품 명칭"
            required
            value={title}
            onChange={setTitle}
            placeholder="작품명을 입력하세요"
            helperText="국보 및 보물 지정 명칭을 기준으로 합니다."
            clearable
            count={{ current: title.length, max: 20 }}
          />

          <div style={{ marginTop: '16px' }} />
          <DemoLabel>다행 서식 (Multiline Textarea)</DemoLabel>
          <TextField
            label="작품 해제 및 제발 (題跋)"
            multiline
            rows={3}
            value={desc}
            onChange={setDesc}
            placeholder="추사 김정희 선생의 발문 내용을 적어주세요..."
            helperText="수묵의 온기가 담긴 해설을 작성합니다."
            count={{ current: desc.length, max: 200 }}
          />

          <div style={{ marginTop: '16px' }} />
          <DemoLabel>에러 상태 (Error Feedback)</DemoLabel>
          <TextField
            label="낙관 인장 검증"
            required
            error
            defaultValue="위작 의심 서화"
            errorMessage="인장의 묵흔과 획의 농담이 일치하지 않습니다."
          />
        </DemoSurface>
      </Section>

      {/* 2. Code Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SpecCodeTabs
          componentName="TextField"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 3. Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SpecTable items={textFieldPropsList} />
      </Section>
    </Container>
  );
};

export default TextFieldContents;
