import React from 'react';
import styled from '@emotion/styled';
import { Divider } from 'asharyu-design-react';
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

const dividerPropsList: PropItem[] = [
  {
    name: 'orientation',
    type: "'horizontal' | 'vertical'",
    defaultValue: "'horizontal'",
    description: '구분선 방향입니다.',
  },
  {
    name: 'nongdam',
    type: "'dam' | 'jung' | 'nong'",
    defaultValue: "'dam'",
    description: '묵선의 농담 깊이 (dam: 담묵 연한선, jung: 중묵 보통선, nong: 농묵 짙은선).',
  },
  {
    name: 'children',
    type: 'ReactNode',
    defaultValue: 'undefined',
    description: '가로 구분선 중앙에 삽입할 라벨 텍스트 또는 요소.',
  },
];

const reactCodeSnippet = `import React from 'react';
import { Divider } from 'asharyu-design-react';

export const DividerDemo = () => {
  return (
    <div>
      <Divider nongdam="dam" />
      <Divider nongdam="jung">또는 (OR)</Divider>
      <Divider nongdam="nong" />
    </div>
  );
};`;

const webComponentCodeSnippet = `<!-- W3C Custom Element 선언적 사용 -->
<ash-divider nongdam="dam"></ash-divider>
<ash-divider nongdam="jung">가운데 텍스트</ash-divider>`;

const specCodeSnippet = `import { ComponentSpec } from 'asharyu-design-web';

export const DividerSpec: ComponentSpec<DividerProps> = {
  name: 'ash-divider',
  defaultProps: { orientation: 'horizontal', nongdam: 'dam' },
  render: (props) => (
    <div role="separator" className={cx('ash-divider-root', \`ash-divider-\${props.orientation}\`)}>
      {props.children && <span className="ash-divider-label">{props.children}</span>}
    </div>
  ),
};`;

const DividerContents: React.FC = () => {
  const { t } = useI18n();

  return (
    <Container>
      <Header>
        <BadgeTag>{t.foundations.badge} • DIVIDER</BadgeTag>
        <Title>
          {t.foundations.dividerTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.foundations.dividerSubtitle}
        </Subtitle>
      </Header>

      {/* 1. Live Interactive Demo */}
      <Section>
        <SectionTitle>{t.foundations.dividerDemoTitle}</SectionTitle>
        <SectionDesc>
          {t.foundations.dividerDemoDesc}
        </SectionDesc>

        <DemoSurface>
          <DemoLabel>담묵 (淡墨) - Dam-muk (0.5px subtle)</DemoLabel>
          <Divider nongdam="dam" />

          <DemoLabel>중묵 (中墨) + 텍스트 라벨 - Jung-muk with Label (1px)</DemoLabel>
          <Divider nongdam="jung">雅使流 (아샤류) 조화</Divider>

          <DemoLabel>농묵 (濃墨) - Nong-muk (2px bold)</DemoLabel>
          <Divider nongdam="nong" />

          <DemoLabel>세로 방향 (Vertical)</DemoLabel>
          <div style={{ display: 'flex', alignItems: 'center', height: '40px', gap: '16px', flexWrap: 'wrap' }}>
            <span>Section A</span>
            <Divider orientation="vertical" nongdam="dam" />
            <span>Section B</span>
            <Divider orientation="vertical" nongdam="jung" />
            <span>Section C</span>
          </div>
        </DemoSurface>
      </Section>

      {/* 2. Code Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SectionDesc>{t.componentShowcase.sectionCodeDesc}</SectionDesc>
        <SpecCodeTabs
          componentName="Divider"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 3. Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SectionDesc>{t.componentShowcase.sectionPropsDesc}</SectionDesc>
        <SpecTable items={dividerPropsList} />
      </Section>
    </Container>
  );
};

export default DividerContents;
