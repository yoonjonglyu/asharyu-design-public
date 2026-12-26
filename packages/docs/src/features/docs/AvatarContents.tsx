import React from 'react';
import styled from '@emotion/styled';
import { Avatar } from 'asharyu-design-react';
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

const avatarPropsList: PropItem[] = [
  {
    name: 'src',
    type: 'string',
    defaultValue: 'undefined',
    description: '아바타 이미지 URL입니다.',
  },
  {
    name: 'alt',
    type: 'string',
    defaultValue: "''",
    description: '이미지 로드 실패 시 또는 스크린 리더용 대체 텍스트입니다.',
  },
  {
    name: 'name',
    type: 'string',
    defaultValue: "''",
    description: '이니셜 또는 한자 낙관 표기용 성명 (예: "秋史", "김").',
  },
  {
    name: 'size',
    type: "'sm' | 'md' | 'lg' | 'xl'",
    defaultValue: "'md'",
    description: '아바타 크기 규격입니다 (sm: 32px, md: 40px, lg: 48px, xl: 64px).',
  },
  {
    name: 'variant',
    type: "'circle' | 'square' | 'seal'",
    defaultValue: "'circle'",
    description: '스타일 형태 (circle: 원형, square: 사각, seal: 붉은 인주 낙관 인장).',
  },
];

const reactCodeSnippet = `import React from 'react';
import { Avatar } from 'asharyu-design-react';
import 'asharyu-design-token/index.css';
import 'asharyu-design-react/styles.css';

export const AvatarDemo = () => {
  return (
    <div style={{ display: 'flex', gap: 'var(--asharyu-spacing-base)', alignItems: 'center' }}>
      <Avatar name="추사" variant="seal" size="lg" />
      <Avatar name="김정희" variant="circle" size="md" />
      <Avatar name="서화" size="md" />
      <Avatar name="雅使" variant="square" size="sm" />
    </div>
  );
};`;

const webComponentCodeSnippet = `<!-- Vite HTML entry: npm install asharyu-design-web@1.0.1 -->
<ash-avatar name="秋史" variant="seal" size="lg"></ash-avatar>
<ash-avatar name="김정희" variant="circle" size="md"></ash-avatar>
<ash-avatar name="서화" size="md"></ash-avatar>

<script type="module">
  import 'asharyu-design-token/index.css';
  import 'asharyu-design-web/styles.css';
  import 'asharyu-design-web';
</script>`;

const specCodeSnippet = `import { AvatarSpec } from 'asharyu-design-web';

// Inspect the actual published component contract.
console.log(AvatarSpec.name, AvatarSpec.defaultProps);`;

const AvatarContents: React.FC = () => {
  const { t } = useI18n();

  return (
    <Container>
      <Header>
        <BadgeTag>{t.componentShowcase.badge} • AVATAR SPEC</BadgeTag>
        <Title>
          {t.componentShowcase.avatarTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.componentShowcase.avatarSubtitle}
        </Subtitle>
      </Header>

      {/* 1. Live Interactive Demo */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionVariants}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionVariantsDesc}
        </SectionDesc>

        <DemoSurface>
          <DemoLabel>낙관 인장 (Seal Variant) - 붉은 인주 미학</DemoLabel>
          <Avatar name="秋史" variant="seal" size="xl" />
          <Avatar name="謙齋" variant="seal" size="lg" />
          <Avatar name="檀園" variant="seal" size="md" />
          <Avatar name="雅" variant="seal" size="sm" />
        </DemoSurface>

        <DemoSurface>
          <DemoLabel>원형 및 사각 이니셜 (Circle & Square)</DemoLabel>
          <Avatar name="홍길동" variant="circle" size="lg" />
          <Avatar name="이순신" variant="circle" size="md" />
          <Avatar name="세종" variant="square" size="md" />
          <Avatar name="정조" variant="square" size="sm" />
        </DemoSurface>

        <DemoSurface>
          <DemoLabel>이미지 아바타 (Image with 0.5px 묵선 테두리)</DemoLabel>
          <Avatar
            src="/ridge.svg"
            alt="Mountain sunrise"
            size="lg"
          />
          <Avatar
            src="/reeds.svg"
            alt="Reeds"
            size="md"
          />
        </DemoSurface>
      </Section>

      {/* 2. Code Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SpecCodeTabs
          componentName="Avatar"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 3. Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SpecTable items={avatarPropsList} />
      </Section>
    </Container>
  );
};

export default AvatarContents;
