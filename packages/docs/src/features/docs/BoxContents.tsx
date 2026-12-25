import React from 'react';
import styled from '@emotion/styled';
import { Box } from 'asharyu-design-react';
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

const boxPropsList: PropItem[] = [
  {
    name: 'void',
    type: "'none' | 'small' | 'medium' | 'large' | 'huge'",
    defaultValue: "'medium'",
    description: '여백(Void)의 크기를 결정합니다.',
  },
  {
    name: 'pressure',
    type: "'none' | 'fine' | 'bold'",
    defaultValue: "'fine'",
    description: '묵선(Stroke)의 강도 및 테두리 필압을 결정합니다.',
  },
  {
    name: 'bleed',
    type: 'boolean',
    defaultValue: 'false',
    description: '담채의 번짐(Bleed) 효과를 적용합니다.',
  },
];

const reactCodeSnippet = `import React from 'react';
import { Box } from 'asharyu-design-react';
import 'asharyu-design-token/index.css';
import 'asharyu-design-react/styles.css';

export const BoxDemo = () => {
  return (
    <Box void="medium" pressure="fine" bleed>
      <p>한지의 여백을 품은 기본 컨테이너</p>
    </Box>
  );
};`;

const webComponentCodeSnippet = `<!-- Vite HTML entry: npm install asharyu-design-web@1.0.0 -->
<ash-box void="medium" pressure="fine" bleed="true">한지의 여백을 품은 기본 컨테이너</ash-box>

<script type="module">
  import 'asharyu-design-token/index.css';
  import 'asharyu-design-web/styles.css';
  import 'asharyu-design-web';
</script>`;

const specCodeSnippet = `import { BoxSpec } from 'asharyu-design-web';

// Inspect the actual published component contract.
console.log(BoxSpec.name, BoxSpec.defaultProps);`;

const BoxContents: React.FC = () => {
  const { t } = useI18n();

  return (
    <Container>
      <Header>
        <BadgeTag>{t.foundations.badge} • BOX</BadgeTag>
        <Title>
          {t.foundations.boxTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.foundations.boxSubtitle}
        </Subtitle>
      </Header>

      {/* 1. Live Interactive Demo */}
      <Section>
        <SectionTitle>{t.foundations.boxDemoTitle}</SectionTitle>
        <SectionDesc>
          {t.foundations.boxDemoDesc}
        </SectionDesc>

        <DemoSurface>
          <DemoLabel>Void & Pressure Variations</DemoLabel>
          <Box void="small" pressure="fine">
            <strong>Void Small (16px) • Fine Stroke (0.5px)</strong>
          </Box>
          <Box void="medium" pressure="fine" bleed>
            <strong>Void Medium (24px) • Fine Stroke + Bleed 번짐</strong>
          </Box>
          <Box void="large" pressure="bold">
            <strong>Void Large (32px) • Bold Pressure 묵선</strong>
          </Box>
        </DemoSurface>
      </Section>

      {/* 2. Code Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SectionDesc>{t.componentShowcase.sectionCodeDesc}</SectionDesc>
        <SpecCodeTabs
          componentName="Box"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 3. Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SectionDesc>{t.componentShowcase.sectionPropsDesc}</SectionDesc>
        <SpecTable items={boxPropsList} />
      </Section>
    </Container>
  );
};

export default BoxContents;
