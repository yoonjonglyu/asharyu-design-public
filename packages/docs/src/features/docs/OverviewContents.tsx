import { ComponentIndex } from './ComponentIndex';
import { DocIcon } from '../../components/common/DocIcon';
import React, { useState } from 'react';
import styled from '@emotion/styled';
import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';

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

const HeroSection = styled.header`
  padding: var(--asharyu-spacing-vast) 0 var(--asharyu-spacing-spacious);
  border-bottom: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
  margin-bottom: var(--asharyu-spacing-spacious);

  @media (max-width: 768px) {
    padding: var(--asharyu-spacing-base) 0 var(--asharyu-spacing-void);
    margin-bottom: var(--asharyu-spacing-void);
  }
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
  font-size: clamp(1.75rem, 4.5vw, var(--asharyu-font-semantic-h1));
  font-family: var(--asharyu-font-family-serif);
  font-weight: 700;
  letter-spacing: -0.02em;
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
  margin: 0 0 var(--asharyu-spacing-void) 0;
  font-weight: 400;
  word-break: keep-all;
`;

const QuickActionGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--asharyu-spacing-base);

  @media (max-width: 600px) {
    flex-direction: column;
    width: 100%;
  }
`;

const PrimaryLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--asharyu-spacing-compact);
  padding: var(--asharyu-spacing-moderate) var(--asharyu-spacing-void);
  background-color: var(--asharyu-color-semantic-action-sharp);
  color: var(--asharyu-color-semantic-background);
  text-decoration: none;
  font-weight: 600;
  border-radius: var(--asharyu-radius-gentle);
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
  transition: var(--asharyu-interaction-flow-sang-saeng);

  &:hover {
    box-shadow: var(--asharyu-elevation-jung-muk);
    transform: translateY(-1px);
  }

  @media (max-width: 600px) {
    width: 100%;
    box-sizing: border-box;
  }
`;

const SecondaryLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--asharyu-spacing-compact);
  padding: var(--asharyu-spacing-moderate) var(--asharyu-spacing-void);
  background-color: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  color: var(--asharyu-color-semantic-text);
  text-decoration: none;
  font-weight: 600;
  border-radius: var(--asharyu-radius-gentle);
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
  transition: var(--asharyu-interaction-flow-sang-saeng);

  &:hover {
    border-color: var(--asharyu-color-semantic-stroke);
    background-color: var(--asharyu-color-semantic-background);
  }

  @media (max-width: 600px) {
    width: 100%;
    box-sizing: border-box;
  }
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

  @media (max-width: 768px) {
    font-size: 0.95rem;
    margin-bottom: var(--asharyu-spacing-base);
  }
`;

const Grid = styled.div<{ columns?: number }>`
  display: grid;
  grid-template-columns: repeat(${props => props.columns || 3}, minmax(0, 1fr));
  gap: var(--asharyu-spacing-void);

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--asharyu-spacing-base);
  }
`;

const Card = styled.div`
  padding: var(--asharyu-spacing-void);
  background-color: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  border-radius: var(--asharyu-radius-gentle);
  transition: var(--asharyu-interaction-flow-sang-saeng);
  min-width: 0;
  box-sizing: border-box;

  &:hover {
    box-shadow: var(--asharyu-elevation-dam-muk);
    border-color: var(--asharyu-color-semantic-action-primary);
  }

  @media (max-width: 768px) {
    padding: var(--asharyu-spacing-base);
  }
`;

const CardIcon = styled.div`
  display: inline-flex;
  color: var(--asharyu-color-semantic-text);
  margin-bottom: var(--asharyu-spacing-moderate);
`;

const CardTitle = styled.h3`
  font-size: clamp(1.05rem, 2.5vw, var(--asharyu-font-semantic-h4));
  font-family: var(--asharyu-font-family-serif);
  margin: 0 0 var(--asharyu-spacing-compact) 0;
  word-break: keep-all;
`;

const CardText = styled.p`
  font-size: var(--asharyu-font-semantic-body2);
  color: var(--asharyu-color-semantic-info-primary);
  line-height: var(--asharyu-font-line-height-normal);
  margin: 0;
  word-break: keep-all;
`;

const CodeBlock = styled.div`
  background-color: #161b22;
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
  border-radius: var(--asharyu-radius-gentle);
  overflow: hidden;
  margin-bottom: var(--asharyu-spacing-void);
  box-shadow: var(--asharyu-elevation-dam-muk);
  min-width: 0;
  width: 100%;
  box-sizing: border-box;
`;

const CodeHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px var(--asharyu-spacing-base);
  background-color: #0d1117;
  border-bottom: 1px solid #30363d;
  font-family: var(--asharyu-font-family-mono);
  font-size: var(--asharyu-font-semantic-caption);
  color: #8b949e;
  gap: 8px;
`;

const CodePre = styled.pre`
  margin: 0;
  padding: var(--asharyu-spacing-base);
  font-family: var(--asharyu-font-family-mono);
  font-size: 0.8rem;
  line-height: var(--asharyu-font-line-height-normal);
  overflow-x: auto;
  color: #e6edf3;
  max-width: 100%;
  box-sizing: border-box;
  white-space: pre;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    height: 5px;
  }
  &::-webkit-scrollbar-thumb {
    background: #30363d;
    border-radius: 4px;
  }

  @media (max-width: 768px) {
    padding: var(--asharyu-spacing-moderate);
    font-size: 0.75rem;
  }
`;

const CopyButton = styled.button`
  background: transparent;
  border: 1px solid #30363d;
  border-radius: var(--asharyu-radius-delicate);
  padding: 4px 10px;
  font-size: 0.75rem;
  font-family: var(--asharyu-font-family-mono);
  color: #8b949e;
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: var(--asharyu-interaction-flow-sang-saeng);

  &:hover {
    border-color: #8b949e;
    color: #ffffff;
  }

  &:active {
    transform: scale(0.96);
  }
`;

const TableResponsiveWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  margin-bottom: var(--asharyu-spacing-void);
  border-radius: var(--asharyu-radius-gentle);
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  box-sizing: border-box;

  &::-webkit-scrollbar {
    height: 5px;
  }
  &::-webkit-scrollbar-thumb {
    background: var(--asharyu-color-semantic-border-primary);
    border-radius: 4px;
  }
`;

const WuXingTable = styled.table`
  width: 100%;
  min-width: 620px;
  border-collapse: collapse;
  background-color: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));

  & th,
  & td {
    padding: var(--asharyu-spacing-moderate) var(--asharyu-spacing-base);
    text-align: left;
    border-bottom: var(--asharyu-stroke-weight-sharp) solid
      var(--asharyu-color-semantic-border-primary);
    font-size: var(--asharyu-font-semantic-body2);
  }

  & th {
    background-color: var(--asharyu-color-semantic-background);
    font-weight: 600;
    color: var(--asharyu-color-semantic-text);
    font-family: var(--asharyu-font-family-serif);
  }
`;

const ColorChip = styled.span<{ color: string }>`
  display: inline-block;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background-color: ${props => props.color};
  margin-right: 8px;
  vertical-align: middle;
  border: 1px solid rgba(0, 0, 0, 0.1);
`;

const OverviewContents: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { t, lang } = useI18n();

  const copyCode = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const installCode = `npm install asharyu-design-token@2.1.3`;
  const webInstall = `npm install asharyu-design-web@1.1.0`;
  const webEntry = `import 'asharyu-design-token/index.css';
import 'asharyu-design-web/styles.css';
import 'asharyu-design-web';

// In your Vite HTML entry:
// <ash-button variant="primary">Save</ash-button>`;
  const reactInstall = `npm install asharyu-design-react@1.1.0 react@19 react-dom@19
# Or use matching React 18 versions: react@18 react-dom@18`;
  const reactEntry = `import 'asharyu-design-token/index.css';
import 'asharyu-design-react/styles.css';
import { Button } from 'asharyu-design-react';

export function App() {
  return <Button variant="primary">Save</Button>;
}`;
  const importCode = `// 1. Global CSS import (Injects standard CSS custom properties)
import 'asharyu-design-token/index.css';

// 2. TypeScript / JavaScript token dictionary
import {
  colorValue,
  semanticValue,
  spacing,
  radius,
  elevation,
  fontFamily
} from 'asharyu-design-token';`;

  const usageCode = `/* CSS Variable Usage */
.my-card {
  /* 0.5px razor-sharp ink stroke border */
  border: var(--asharyu-stroke-weight-sharp) solid var(--asharyu-color-semantic-border-primary);
  /* Hanji void spacing */
  padding: var(--asharyu-spacing-void);
  /* Gentle border radius */
  border-radius: var(--asharyu-radius-gentle);
  /* Nong-dam ink diffusion shadow */
  box-shadow: var(--asharyu-elevation-dam-muk);
  /* Sang-Saeng flow transition */
  transition: var(--asharyu-interaction-flow-sang-saeng);
}

.my-card:hover {
  box-shadow: var(--asharyu-elevation-jung-muk);
  transform: translateY(-2px);
}`;

  return (
    <Container>
      <HeroSection>
        <Badge>{t.docsOverview.badge}</Badge>
        <Title>
          Asharyu <span>Design System</span>
        </Title>
        <Subtitle>{t.docsOverview.subtitle}</Subtitle>

        <QuickActionGroup>
          <PrimaryLink to="/docs/tokens">{t.docsOverview.viewTokensBtn}</PrimaryLink>
          <SecondaryLink to="/docs/integration">{t.docsOverview.integrationBtn}</SecondaryLink>
          <SecondaryLink to="#component-catalog" onClick={(event) => { event.preventDefault(); document.getElementById("component-catalog")?.scrollIntoView({block:"start"}); }}>{t.docsOverview.componentsBtn}</SecondaryLink>
        </QuickActionGroup>
      </HeroSection>

      <ComponentIndex />

      {/* 4 Core Aesthetic Principles */}
      <Section>
        <SectionTitle>{t.docsOverview.principlesTitle}</SectionTitle>
        <SectionDesc>{t.docsOverview.principlesDesc}</SectionDesc>

        <Grid columns={2}>
          <Card>
            <CardIcon><DocIcon name="pen" size={30} /></CardIcon>
            <CardTitle>{t.about.p1Title}</CardTitle>
            <CardText>{t.about.p1Desc}</CardText>
          </Card>

          <Card>
            <CardIcon><DocIcon name="void" size={30} /></CardIcon>
            <CardTitle>{t.about.p2Title}</CardTitle>
            <CardText>{t.about.p2Desc}</CardText>
          </Card>

          <Card>
            <CardIcon><DocIcon name="haze" size={30} /></CardIcon>
            <CardTitle>{t.about.p3Title}</CardTitle>
            <CardText>{t.about.p3Desc}</CardText>
          </Card>

          <Card>
            <CardIcon><DocIcon name="flow" size={30} /></CardIcon>
            <CardTitle>{t.about.p4Title}</CardTitle>
            <CardText>{t.about.p4Desc}</CardText>
          </Card>
        </Grid>
      </Section>

      {/* Wu Xing Semantic Color System */}
      <Section>
        <SectionTitle>{t.docsOverview.wuxingTitle}</SectionTitle>
        <TableResponsiveWrapper>
          <WuXingTable>
            <thead>
              <tr>
                <th>{t.docsOverview.colElement}</th>
                <th>{t.docsOverview.colColor}</th>
                <th>{t.docsOverview.colRole}</th>
                <th>{t.docsOverview.colVar}</th>

              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>木 (Wood)</strong></td>
                <td><ColorChip color="var(--asharyu-color-semantic-action-primary)" />담청색 (Dam-cheong)</td>
                <td>{t.concept.roles.wood}</td>
                <td><code>--asharyu-color-semantic-action-primary</code></td>
              </tr>
              <tr>
                <td><strong>火 (Fire)</strong></td>
                <td><ColorChip color="var(--asharyu-color-semantic-danger-primary)" />연적색 (Yeon-jeok)</td>
                <td>{t.concept.roles.fire}</td>
                <td><code>--asharyu-color-semantic-danger-primary</code></td>
              </tr>
              <tr>
                <td><strong>土 (Earth)</strong></td>
                <td><ColorChip color="var(--asharyu-color-semantic-surface-primary)" />담황색 / 한지색 (Hanji Ecru)</td>
                <td>{t.concept.roles.earth}</td>
                <td><code>--asharyu-color-semantic-surface-primary</code></td>
              </tr>
              <tr>
                <td><strong>金 (Metal)</strong></td>
                <td><ColorChip color="var(--asharyu-color-semantic-border-primary)" />은백색 (Eun-baek)</td>
                <td>{t.concept.roles.metal}</td>
                <td><code>--asharyu-color-semantic-border-primary</code></td>
              </tr>
              <tr>
                <td><strong>水 (Water)</strong></td>
                <td><ColorChip color="var(--asharyu-color-semantic-text)" />심묵색 (Sim-muk)</td>
                <td>{t.concept.roles.water}</td>
                <td><code>--asharyu-color-semantic-text</code></td>
              </tr>
            </tbody>
          </WuXingTable>
        </TableResponsiveWrapper>
        <SectionDesc>{({"en":"Contrast depends on the actual foreground, background and theme.","ko":"대비는 실제 전경색, 배경색 및 테마에 따라 달라집니다.","ja":"コントラストは実際の前景色、背景色、テーマによって異なります。","zh-TW":"對比度取決於實際前景色、背景色與主題。"})[lang]}</SectionDesc>
      </Section>

      {/* Quick Start Guide */}
      <Section>
        <SectionTitle>{t.docsOverview.quickStartTitle}</SectionTitle>
        <SectionDesc>{t.docsOverview.quickStartDesc}</SectionDesc>

        <h3 style={{ fontSize: 'var(--asharyu-font-semantic-h4)', marginBottom: '8px' }}>{t.docsOverview.step1Title}</h3>
        <CodeBlock>
          <CodeHeader>
            <span>BASH</span>
            <CopyButton onClick={() => copyCode(installCode, 'install')}>
              {copiedId === 'install' ? t.docsOverview.copied : t.docsOverview.copy}
            </CopyButton>
          </CodeHeader>
          <CodePre>{installCode}</CodePre>
        </CodeBlock>

        <h3 style={{ fontSize: 'var(--asharyu-font-semantic-h4)', marginBottom: '8px' }}>{t.docsOverview.step2Title}</h3>
        <CodeBlock>
          <CodeHeader>
            <span>JAVASCRIPT / TYPESCRIPT</span>
            <CopyButton onClick={() => copyCode(importCode, 'import')}>
              {copiedId === 'import' ? t.docsOverview.copied : t.docsOverview.copy}
            </CopyButton>
          </CodeHeader>
          <CodePre>{importCode}</CodePre>
        </CodeBlock>

        <h3 style={{ fontSize: 'var(--asharyu-font-semantic-h4)', marginBottom: '8px' }}>{t.docsOverview.step3Title}</h3>
        <CodeBlock>
          <CodeHeader>
            <span>CSS</span>
            <CopyButton onClick={() => copyCode(usageCode, 'usage')}>
              {copiedId === 'usage' ? t.docsOverview.copied : t.docsOverview.copy}
            </CopyButton>
          </CodeHeader>
          <CodePre>{usageCode}</CodePre>
        </CodeBlock>
      </Section>

      <Section>
        <SectionTitle>{({"en":"Web & React components","ko":"Web · React 컴포넌트","ja":"Web・React コンポーネント","zh-TW":"Web 與 React 元件"})[lang]}</SectionTitle>
        <SectionDesc>{({"en":"Choose one component layer. Both install tokens 2.1.3 automatically; React supports matching React and ReactDOM 18 or 19.","ko":"두 계층 모두 토큰 2.1.3을 자동 설치하며 React와 ReactDOM은 동일한 18 또는 19 버전을 사용합니다.","ja":"両方ともトークン 2.1.3 を自動導入し、React と ReactDOM は同じ 18 または 19 を使用します。","zh-TW":"兩者均自動安裝 token 2.1.3，React 與 ReactDOM 須使用相同的 18 或 19 版本。"})[lang]}</SectionDesc>
        <Grid columns={2}>
          {[
            { id: 'web', title: 'Web 1.1.0', install: webInstall, entry: webEntry },
            { id: 'react', title: 'React 1.1.0', install: reactInstall, entry: reactEntry },
          ].map(({ id, title, install, entry }) => (
            <Card key={id}>
              <CardTitle>{title}</CardTitle>
              <CodeBlock><CodeHeader><span>BASH</span><CopyButton onClick={() => copyCode(install, id + '-install')}>{copiedId === id + '-install' ? t.docsOverview.copied : t.docsOverview.copy}</CopyButton></CodeHeader><CodePre>{install}</CodePre></CodeBlock>
              <CodeBlock><CodeHeader><span>JS / TSX</span><CopyButton onClick={() => copyCode(entry, id + '-entry')}>{copiedId === id + '-entry' ? t.docsOverview.copied : t.docsOverview.copy}</CopyButton></CodeHeader><CodePre>{entry}</CodePre></CodeBlock>
            </Card>
          ))}
        </Grid>
      </Section>

      {/* Monorepo Packages Ecosystem */}
      <Section>
        <SectionTitle>{t.docsOverview.packagesTitle}</SectionTitle>
        <Grid columns={3}>
          <Card>
            <CardTitle>{t.docsOverview.pkgTokenTitle}</CardTitle>
            <CardText>{t.docsOverview.pkgTokenDesc}</CardText>
          </Card>
          <Card>
            <CardTitle>{t.docsOverview.pkgComponentsTitle}</CardTitle>
            <CardText>{t.docsOverview.pkgComponentsDesc}</CardText>
          </Card>
          <Card>
            <CardTitle>{t.docsOverview.pkgAiTitle}</CardTitle>
            <CardText>{t.docsOverview.pkgAiDesc}</CardText>
          </Card>
        </Grid>
      </Section>
    </Container>
  );
};

export default OverviewContents;
