import React from 'react';
import styled from '@emotion/styled';
import { Typography } from 'asharyu-design-react';
import { useI18n } from '../../i18n/I18nContext';
import SpecCodeTabs from '../../components/common/SpecCodeTabs';
import SpecTable, { PropItem } from '../../components/common/SpecTable';

const Container = styled.div`
  max-width: 1040px;
  width: 100%;
  margin: 0 auto;
  color: var(--asharyu-color-semantic-text);
  font-family: var(--asharyu-font-family-sans);
  padding-bottom: var(--asharyu-spacing-vast);
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding-bottom: var(--asharyu-spacing-spacious);
  }
`;

const Header = styled.header`
  padding: var(--asharyu-spacing-vast) 0 var(--asharyu-spacing-spacious);
  border-bottom: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
  margin-bottom: var(--asharyu-spacing-spacious);

  @media (max-width: 768px) {
    padding: var(--asharyu-spacing-base) 0 var(--asharyu-spacing-void);
    margin-bottom: var(--asharyu-spacing-void);
  }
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
  font-size: clamp(1.75rem, 4.5vw, var(--asharyu-font-semantic-h1));
  font-family: var(--asharyu-font-family-serif);
  font-weight: 700;
  margin: 0 0 var(--asharyu-spacing-moderate) 0;
  line-height: var(--asharyu-font-line-height-tight);
  word-break: keep-all;

  & span {
    color: var(--asharyu-color-semantic-action-primary);
  }
`;

const Subtitle = styled.p`
  font-size: clamp(0.95rem, 2.2vw, var(--asharyu-font-semantic-h4));
  color: var(--asharyu-color-semantic-info-primary);
  line-height: var(--asharyu-font-line-height-relaxed);
  margin: 0;
  font-weight: 400;
  word-break: keep-all;
`;

const Section = styled.section`
  margin-bottom: var(--asharyu-spacing-vast);

  @media (max-width: 768px) {
    margin-bottom: var(--asharyu-spacing-spacious);
  }
`;

const SectionTitle = styled.h2`
  font-size: clamp(1.25rem, 3vw, var(--asharyu-font-semantic-h2));
  font-family: var(--asharyu-font-family-serif);
  font-weight: 600;
  margin: 0 0 var(--asharyu-spacing-base) 0;
  display: flex;
  align-items: center;
  gap: var(--asharyu-spacing-compact);
  word-break: keep-all;
  flex-wrap: wrap;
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
  box-sizing: border-box;
  overflow-x: auto;

  @media (max-width: 768px) {
    padding: var(--asharyu-spacing-base);
  }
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

const typographyPropsList: PropItem[] = [
  {
    name: 'variant',
    type: "'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'subtitle1' | 'subtitle2' | 'subtitle3' | 'body1' | 'body2' | 'body3' | 'button' | 'caption' | 'overline'",
    defaultValue: "'body1'",
    description: '텍스트의 정보 계층과 크기, 자간, 행간 프리셋.',
  },
  {
    name: 'as',
    type: "'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'label'",
    defaultValue: 'variant 매핑 기본 태그',
    description: '텍스트를 렌더링할 시맨틱 HTML 태그 요소.',
  },
];

const reactCodeSnippet = `import React from 'react';
import { Typography } from 'asharyu-design-react';
import 'asharyu-design-token/index.css';
import 'asharyu-design-react/styles.css';

export const TypographyDemo = () => {
  return (
    <div>
      <Typography variant="h1">추사체의 기품</Typography>
      <Typography variant="subtitle1">0.5px 예리한 묵선의 정보 위계</Typography>
      <Typography variant="body1">한지 위에 스며드는 정갈한 본문 텍스트입니다.</Typography>
    </div>
  );
};`;

const webComponentCodeSnippet = `<!-- Vite HTML entry: npm install asharyu-design-web@1.0.1 -->
<ash-typography variant="h1">대제목</ash-typography>
<ash-typography variant="body1">본문 설명</ash-typography>

<script type="module">
  import 'asharyu-design-token/index.css';
  import 'asharyu-design-web/styles.css';
  import 'asharyu-design-web';
</script>`;

const specCodeSnippet = `import { TypographySpec } from 'asharyu-design-web';

// Inspect the actual published component contract.
console.log(TypographySpec.name, TypographySpec.defaultProps);`;

const TypographyContents: React.FC = () => {
  const { t } = useI18n();

  return (
    <Container>
      <Header>
        <BadgeTag>{t.foundations.badge} • TYPOGRAPHY</BadgeTag>
        <Title>
          {t.foundations.typographyTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.foundations.typographySubtitle}
        </Subtitle>
      </Header>

      {/* 1. Live Interactive Demo */}
      <Section>
        <SectionTitle>{t.foundations.typographyDemoTitle}</SectionTitle>
        <SectionDesc>
          {t.foundations.typographyDemoDesc}
        </SectionDesc>

        <DemoSurface>
          <DemoLabel>Headings (H1 ~ H4)</DemoLabel>
          <Typography variant="h1">H1 • 氣韻生動 (기운생동 2.5rem)</Typography>
          <Typography variant="h2">H2 • 陰陽五行 (음양오행 2.0rem)</Typography>
          <Typography variant="h3">H3 • 水墨淡彩 (수묵담채 1.6rem)</Typography>
          <Typography variant="h4">H4 • 秋史筆意 (추사필의 1.3rem)</Typography>

          <DemoLabel style={{ marginTop: '16px' }}>Subtitles & Body</DemoLabel>
          <Typography variant="subtitle1">Subtitle 1 • 한지의 여백과 0.5px 묵선의 조화</Typography>
          <Typography variant="body1">
            Body 1 • 아샤류 디자인 시스템은 장식적인 화려함 대신 최소한의 요소가 빚어내는 궁극의 여백미를 탐구합니다.
          </Typography>
          <Typography variant="body2">
            Body 2 • 본문 보조 설명 문구로 정보의 가독성과 대비비를 WCAG 2.1 AAA 수준으로 유지합니다.
          </Typography>

          <DemoLabel style={{ marginTop: '16px' }}>Captions & Overline</DemoLabel>
          <Typography variant="caption">Caption • 2026 Asharyu Design System v0.3.0</Typography>
          <Typography variant="overline">OVERLINE • DTCG FIGMA VARIABLES COMPATIBLE</Typography>
        </DemoSurface>
      </Section>

      {/* 2. Code Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SectionDesc>{t.componentShowcase.sectionCodeDesc}</SectionDesc>
        <SpecCodeTabs
          componentName="Typography"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 3. Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SectionDesc>{t.componentShowcase.sectionPropsDesc}</SectionDesc>
        <SpecTable items={typographyPropsList} />
      </Section>
    </Container>
  );
};

export default TypographyContents;
