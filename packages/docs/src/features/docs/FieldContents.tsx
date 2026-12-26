import React, { useState } from 'react';
import styled from '@emotion/styled';
import { Field, Input } from 'asharyu-design-react';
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

const fieldPropsList: PropItem[] = [
  {
    name: 'label',
    type: 'string',
    defaultValue: "''",
    description: '서식 필드 상단 라벨 문구입니다.',
  },
  {
    name: 'required',
    type: 'boolean',
    defaultValue: 'false',
    description: '필수 입력 항목 여부 (화 火의 붉은 묵점 인디케이터 표시).',
  },
  {
    name: 'helperText',
    type: 'string',
    defaultValue: 'undefined',
    description: '하단 보조 도움말 문구입니다.',
  },
  {
    name: 'errorMessage',
    type: 'string',
    defaultValue: 'undefined',
    description: '에러 활성화 시 표시되는 경고 문구입니다.',
  },
  {
    name: 'count',
    type: '{ current: number; max?: number }',
    defaultValue: 'undefined',
    description: '실시간 입력 글자 수 카운터입니다.',
  },
];

const reactCodeSnippet = `import React from 'react';
import { Field, Input } from 'asharyu-design-react';
import 'asharyu-design-token/index.css';
import 'asharyu-design-react/styles.css';

export const FieldDemo = () => {
  return (
    <Field
      id="archive-number"
      label="작품 보관 번호"
      required
      helperText="도서관 고문서 번호를 입력하세요"
      count={{ current: 5, max: 12 }}
    >
      <Input id="archive-number" placeholder="예: ASH-2026" />
    </Field>
  );
};`;

const webComponentCodeSnippet = `<!-- Vite HTML entry: npm install asharyu-design-web@1.0.1 -->
<ash-field id="email-field" label="사용자 이메일" required="true" helper-text="알림을 수신할 주소">
  <input id="email-input" type="email" placeholder="demo@example.org" required />
</ash-field>

<script type="module">
  import 'asharyu-design-token/index.css';
  import 'asharyu-design-web/styles.css';
  import 'asharyu-design-web';
  document.querySelector('#email-field').setProps({ id: 'email-input' });
</script>`;

const specCodeSnippet = `import { FieldSpec } from 'asharyu-design-web';

// Inspect the actual published component contract.
console.log(FieldSpec.name, FieldSpec.defaultProps);`;

const FieldContents: React.FC = () => {
  const { t } = useI18n();
  const [val, setVal] = useState('ASH-0815');

  return (
    <Container>
      <Header>
        <BadgeTag>{t.componentShowcase.badge} • FIELD SPEC</BadgeTag>
        <Title>
          {t.componentShowcase.fieldTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.componentShowcase.fieldSubtitle}
        </Subtitle>
      </Header>

      {/* 1. Live Interactive Demo */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionVariants}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionVariantsDesc}
        </SectionDesc>

        <DemoSurface>
          <DemoLabel>필수 라벨과 글자수 카운터</DemoLabel>
          <Field
            label="소장자 낙관 명칭"
            required
            helperText="국립중앙박물관 기탁 등록 기준"
            count={{ current: val.length, max: 20 }}
          >
            <Input value={val} onChange={(e: any) => setVal(e?.target ? e.target.value : e)} />
          </Field>

          <div style={{ marginTop: '16px' }} />
          <DemoLabel>에러 상태 (Error State)</DemoLabel>
          <Field
            label="검증 코드"
            required
            error
            errorMessage="유효하지 않은 서화 인증 코드입니다."
          >
            <Input defaultValue="WRONG-CODE" hasError />
          </Field>
        </DemoSurface>
      </Section>

      {/* 2. Code Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SpecCodeTabs
          componentName="Field"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 3. Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SpecTable items={fieldPropsList} />
      </Section>
    </Container>
  );
};

export default FieldContents;
