import React from 'react';
import styled from '@emotion/styled';
import { Badge } from 'asharyu-design-react';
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

const badgePropsList: PropItem[] = [
  {
    name: 'variant',
    type: "'wood' | 'fire' | 'earth' | 'metal' | 'water' | 'primary' | 'secondary' | 'danger' | 'info' | 'success'",
    defaultValue: "'wood'",
    description: '오행(五行) 사상 및 상태 피드백에 기반한 배지 색상 변형입니다.',
  },
  {
    name: 'size',
    type: "'sm' | 'md'",
    defaultValue: "'md'",
    description: '배지의 높이 및 폰트 크기 규격입니다 (sm: 22px, md: 26px).',
  },
  {
    name: 'rounded',
    type: 'boolean',
    defaultValue: 'false',
    description: '알약 형태(Taegeuk Pill)의 곡률을 적용합니다.',
  },
];

const reactCodeSnippet = `import React from 'react';
import { Badge } from 'asharyu-design-react';
import 'asharyu-design-token/index.css';
import 'asharyu-design-react/styles.css';

export const BadgeDemo = () => {
  return (
    <div style={{ display: 'flex', gap: '8px' }}>
      <Badge variant="wood">木 담청</Badge>
      <Badge variant="fire">火 연적</Badge>
      <Badge variant="earth">土 담황</Badge>
      <Badge variant="metal">金 은백</Badge>
      <Badge variant="water">水 심묵</Badge>
      <Badge variant="wood" rounded>알약형 배지</Badge>
    </div>
  );
};`;

const webComponentCodeSnippet = `<!-- Vite HTML entry: npm install asharyu-design-web@1.0.1 -->
<ash-badge variant="wood">木 담청</ash-badge>
<ash-badge variant="fire">火 연적</ash-badge>
<ash-badge variant="water" rounded="true">水 둥근형</ash-badge>

<script type="module">
  import 'asharyu-design-token/index.css';
  import 'asharyu-design-web/styles.css';
  import 'asharyu-design-web';
</script>`;

const specCodeSnippet = `import { BadgeSpec } from 'asharyu-design-web';

// Inspect the actual published component contract.
console.log(BadgeSpec.name, BadgeSpec.defaultProps);`;

const BadgeContents: React.FC = () => {
  const { t } = useI18n();

  return (
    <Container>
      <Header>
        <BadgeTag>{t.componentShowcase.badge} • BADGE SPEC</BadgeTag>
        <Title>
          {t.componentShowcase.badgeTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.componentShowcase.badgeSubtitle}
        </Subtitle>
      </Header>

      {/* 1. Live Interactive Demo */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionVariants}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionVariantsDesc}
        </SectionDesc>

        <DemoSurface>
          <DemoLabel>Wu-Xing (五行) Themes</DemoLabel>
          <Badge variant="wood">木 Dam-cheong</Badge>
          <Badge variant="fire">火 Yeon-jeok</Badge>
          <Badge variant="earth">土 Dam-hwang</Badge>
          <Badge variant="metal">金 Eun-baek</Badge>
          <Badge variant="water">水 Sim-muk</Badge>
          <Badge variant="success">綠 Nok (성공)</Badge>
        </DemoSurface>

        <DemoSurface>
          <DemoLabel>Sizes & Rounded Pill</DemoLabel>
          <Badge size="sm" variant="wood">Small (22px)</Badge>
          <Badge size="md" variant="wood">Medium (26px)</Badge>
          <Badge size="md" variant="fire" rounded>알약형 둥근 모서리 (Rounded)</Badge>
          <Badge size="md" variant="water" rounded>水 심묵 알약</Badge>
        </DemoSurface>
      </Section>

      {/* 2. Code Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SpecCodeTabs
          componentName="Badge"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 3. Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SpecTable items={badgePropsList} />
      </Section>
    </Container>
  );
};

export default BadgeContents;
