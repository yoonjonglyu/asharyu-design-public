import React from 'react';
import styled from '@emotion/styled';
import { Surface } from 'asharyu-design-react';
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

const surfacePropsList: PropItem[] = [
  {
    name: 'variant',
    type: "'subtle' | 'soft' | 'primary' | 'deep' | 'sharp'",
    defaultValue: "'subtle'",
    description: '토(土)의 기운 강도 및 배경 농담입니다.',
  },
  {
    name: 'void',
    type: "'none' | 'small' | 'medium' | 'large'",
    defaultValue: "'medium'",
    description: '정보가 숨 쉴 수 있는 내부 여백(Void)의 크기입니다.',
  },
  {
    name: 'pressure',
    type: "'none' | 'fine' | 'medium'",
    defaultValue: "'fine'",
    description: '0.5px 묵선의 예리함을 결정합니다.',
  },
  {
    name: 'bleed',
    type: 'boolean',
    defaultValue: 'false',
    description: '담채의 은은한 번짐(Bleed) 효과 여부입니다.',
  },
];

const reactCodeSnippet = `import React from 'react';
import { Surface } from 'asharyu-design-react';
import 'asharyu-design-token/index.css';
import 'asharyu-design-react/styles.css';

export const SurfaceDemo = () => {
  return (
    <Surface variant="soft" void="medium" pressure="fine" bleed>
      <h3>토(土)의 대지 서피스</h3>
      <p>안정적인 한지 질감 위에 콘텐츠가 머무릅니다.</p>
    </Surface>
  );
};`;

const webComponentCodeSnippet = `<!-- Vite HTML entry: npm install asharyu-design-web@1.0.1 -->
<ash-surface variant="soft" void="medium" pressure="fine">안정적인 한지 질감</ash-surface>

<script type="module">
  import 'asharyu-design-token/index.css';
  import 'asharyu-design-web/styles.css';
  import 'asharyu-design-web';
</script>`;

const specCodeSnippet = `import { SurfaceSpec } from 'asharyu-design-web';

// Inspect the actual published component contract.
console.log(SurfaceSpec.name, SurfaceSpec.defaultProps);`;

const SurfaceContents: React.FC = () => {
  const { t } = useI18n();

  return (
    <Container>
      <Header>
        <BadgeTag>{t.foundations.badge} • SURFACE</BadgeTag>
        <Title>
          {t.foundations.surfaceTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.foundations.surfaceSubtitle}
        </Subtitle>
      </Header>

      {/* 1. Live Interactive Demo */}
      <Section>
        <SectionTitle>{t.foundations.surfaceDemoTitle}</SectionTitle>
        <SectionDesc>
          {t.foundations.surfaceDemoDesc}
        </SectionDesc>

        <DemoSurface>
          <DemoLabel>Subtle & Soft Surfaces</DemoLabel>
          <Surface variant="subtle" void="medium" pressure="fine">
            <strong>Subtle Surface (담채)</strong>: 부드럽고 맑은 기본 한지 바탕
          </Surface>
          <Surface variant="soft" void="medium" pressure="fine" bleed>
            <strong>Soft Bleed Surface</strong>: 가장자리에 잉크가 스며드는 번짐 효과
          </Surface>
          <Surface variant="primary" void="medium" pressure="medium">
            <strong>Primary Surface</strong>: 담청빛 기운이 머무르는 강조 영역
          </Surface>
        </DemoSurface>
      </Section>

      {/* 2. Code Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SectionDesc>{t.componentShowcase.sectionCodeDesc}</SectionDesc>
        <SpecCodeTabs
          componentName="Surface"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 3. Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SectionDesc>{t.componentShowcase.sectionPropsDesc}</SectionDesc>
        <SpecTable items={surfacePropsList} />
      </Section>
    </Container>
  );
};

export default SurfaceContents;
