import React, { useState } from 'react';
import styled from '@emotion/styled';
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

  @media (max-width: 768px) {
    font-size: 0.95rem;
    margin-bottom: var(--asharyu-spacing-base);
  }
`;

const Grid = styled.div<{ columns?: number }>`
  display: grid;
  grid-template-columns: repeat(${props => props.columns || 2}, minmax(0, 1fr));
  gap: var(--asharyu-spacing-void);

  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--asharyu-spacing-base);
  }
`;

const StepCard = styled.div`
  padding: var(--asharyu-spacing-void);
  background-color: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  border-radius: var(--asharyu-radius-gentle);
  display: flex;
  flex-direction: column;
  transition: var(--asharyu-interaction-flow-sang-saeng);
  min-width: 0;
  box-sizing: border-box;

  &:hover {
    border-color: var(--asharyu-color-semantic-action-primary);
    box-shadow: var(--asharyu-elevation-dam-muk);
  }

  @media (max-width: 768px) {
    padding: var(--asharyu-spacing-base);
  }
`;

const StepNumber = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: var(--asharyu-color-semantic-action-primary);
  color: #ffffff;
  font-weight: 700;
  font-size: var(--asharyu-font-semantic-body2);
  margin-bottom: var(--asharyu-spacing-base);
  flex-shrink: 0;
`;

const StepTitle = styled.h3`
  font-size: clamp(1.05rem, 2.5vw, var(--asharyu-font-semantic-h4));
  font-family: var(--asharyu-font-family-serif);
  margin: 0 0 var(--asharyu-spacing-compact) 0;
  word-break: keep-all;
`;

const StepDesc = styled.p`
  font-size: var(--asharyu-font-semantic-body2);
  color: var(--asharyu-color-semantic-info-primary);
  line-height: var(--asharyu-font-line-height-normal);
  margin: 0 0 var(--asharyu-spacing-base) 0;
  word-break: keep-all;
`;

const CodeBlock = styled.div`
  background-color: var(--asharyu-color-semantic-background);
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
  border-radius: var(--asharyu-radius-delicate);
  overflow: hidden;
  margin-top: auto;
  min-width: 0;
  width: 100%;
  box-sizing: border-box;
`;

const CodeHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px var(--asharyu-spacing-base);
  border-bottom: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
  font-family: var(--asharyu-font-family-mono);
  font-size: 0.75rem;
  color: var(--asharyu-color-semantic-info-soft);
  gap: 8px;
`;

const CodePre = styled.pre`
  margin: 0;
  padding: var(--asharyu-spacing-base);
  font-family: var(--asharyu-font-family-mono);
  font-size: 0.78rem;
  line-height: 1.55;
  overflow-x: auto;
  max-width: 100%;
  box-sizing: border-box;
  color: var(--asharyu-color-semantic-text);
  white-space: pre;
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    height: 5px;
  }
  &::-webkit-scrollbar-thumb {
    background: var(--asharyu-color-semantic-border-primary);
    border-radius: 4px;
  }

  @media (max-width: 768px) {
    padding: var(--asharyu-spacing-moderate);
    font-size: 0.72rem;
  }
`;

const CopyButton = styled.button`
  background: var(--asharyu-surface-card, transparent);
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
  border-radius: var(--asharyu-radius-delicate);
  padding: 4px 10px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--asharyu-color-semantic-info-primary);
  cursor: pointer;
  white-space: nowrap;
  flex-shrink: 0;
  transition: var(--asharyu-interaction-flow-sang-saeng);

  &:hover {
    border-color: var(--asharyu-color-semantic-action-primary);
    color: var(--asharyu-color-semantic-action-primary);
  }

  &:active {
    transform: scale(0.96);
  }
`;

const HighlightBox = styled.div`
  padding: var(--asharyu-spacing-void);
  background-color: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  border-left: 4px solid var(--asharyu-color-semantic-action-primary);
  border-radius: 0 var(--asharyu-radius-gentle) var(--asharyu-radius-gentle) 0;
  border-top: var(--asharyu-stroke-weight-sharp) solid var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  border-right: var(--asharyu-stroke-weight-sharp) solid var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  border-bottom: var(--asharyu-stroke-weight-sharp) solid var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  margin-bottom: var(--asharyu-spacing-void);
  box-sizing: border-box;
  min-width: 0;
  word-break: keep-all;

  @media (max-width: 768px) {
    padding: var(--asharyu-spacing-base);
    margin-bottom: var(--asharyu-spacing-base);

    & ul {
      padding-left: 18px !important;
      font-size: 0.85rem !important;
      line-height: 1.65 !important;
    }
  }
`;

const IntegrationContents: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { t } = useI18n();

  const copyCode = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const figmaJsonPath = `node_modules/asharyu-design-token/dist/tokens.json`;
  const figmaVarPath = `node_modules/asharyu-design-token/dist/figma-variables.json`;
  const agentInstallCmd = `# 1. asharyu-design-token (v2.1.2+) 설치
pnpm add asharyu-design-token@2.1.2

# 2. 에이전트 스킬 및 룰 추출 (선택 사항)
mkdir -p .agents/skills .agents/rules
cp -r node_modules/asharyu-design-token/skills/asharyu-design-system .agents/skills/
cp node_modules/asharyu-design-token/rules/asharyu-design-system.md .agents/rules/`;

  const agentSkillBundle = `# Antigravity IDE 포터블 스킬 번들 (.skill)
node_modules/asharyu-design-token/asharyu-design-system.skill

# 모노레포 루트 직접 참조:
./asharyu-design-system.skill`;

  const agentCursorRules = `# .cursorrules 또는 프로젝트 가이드 직접 참조
@node_modules/asharyu-design-token/SKILL.md
@node_modules/asharyu-design-token/rules/asharyu-design-system.md
@node_modules/asharyu-design-token/references/tokens.md`;

  const agentPromptExample = `Use the Asharyu design-system skill, Mode C, to build a complete documentation or product page.
- Follow the page-recipes and component API references, not just individual CSS variables.
- Load the installed token CSS and the relevant Web/React component stylesheet.
- Use a restrained serif/sans/mono hierarchy, 0.5px ink-line boundaries, semantic colors and deliberate spacing.
- Reuse the installed component APIs and show real page content, including navigation, loading and empty states where applicable.
- Inspect 1440px, 768px and 390px in both light and dark modes, verify keyboard focus and fix any clipping or overflow before finishing.`;
  return (
    <Container>
      <Header>
        <Badge>{t.integrationPage.badge}</Badge>
        <Title>
          {t.integrationPage.title}
        </Title>
        <Subtitle>
          {t.integrationPage.subtitle}
        </Subtitle>
      </Header>

      {/* 1. Figma Sync Section */}
      <Section>
        <SectionTitle>{t.integrationPage.figmaTokensTitle}</SectionTitle>
        <SectionDesc>
          {t.integrationPage.figmaTokensDesc}
        </SectionDesc>

        <Grid columns={2}>
          <StepCard>
            <StepNumber>1</StepNumber>
            <StepTitle>Tokens Studio for Figma (W3C DTCG)</StepTitle>
            <StepDesc>
              Import <code>tokens.json</code> directly into Figma via Tokens Studio plugin. All colors, spacing, radius, and typography tokens bind automatically.
            </StepDesc>
            <CodeBlock>
              <CodeHeader>
                <span>FILE LOCATION</span>
                <CopyButton onClick={() => copyCode(figmaJsonPath, 'figma1')}>
                  {copiedId === 'figma1' ? t.integrationPage.copied : t.integrationPage.copy}
                </CopyButton>
              </CodeHeader>
              <CodePre>{figmaJsonPath}</CodePre>
            </CodeBlock>
          </StepCard>

          <StepCard>
            <StepNumber>2</StepNumber>
            <StepTitle>{t.integrationPage.figmaVariablesTitle}</StepTitle>
            <StepDesc>
              {t.integrationPage.figmaVariablesDesc}
            </StepDesc>
            <CodeBlock>
              <CodeHeader>
                <span>FILE LOCATION</span>
                <CopyButton onClick={() => copyCode(figmaVarPath, 'figma2')}>
                  {copiedId === 'figma2' ? t.integrationPage.copied : t.integrationPage.copy}
                </CopyButton>
              </CodeHeader>
              <CodePre>{figmaVarPath}</CodePre>
            </CodeBlock>
          </StepCard>
        </Grid>

        <div style={{ marginTop: '24px' }}>
          <HighlightBox>
            <h4 style={{ margin: '0 0 8px 0', fontSize: '1rem', fontWeight: 600 }}>💡 {t.integrationPage.workflowTitle}</h4>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--asharyu-color-semantic-info-primary)', lineHeight: 1.5 }}>
              {t.integrationPage.workflowDesc} (<code>pnpm --filter asharyu-design-token build</code>)
            </p>
          </HighlightBox>
        </div>
      </Section>

      {/* 2. AI Agent Coding Section */}
      <Section>
        <SectionTitle>{t.integrationPage.aiAgentsTitle}</SectionTitle>
        <SectionDesc>
          {t.integrationPage.aiAgentsDesc}
        </SectionDesc>

        <Grid columns={2}>
          <StepCard>
            <StepNumber>1</StepNumber>
            <StepTitle>{t.integrationPage.aiCard1Title}</StepTitle>
            <StepDesc>
              {t.integrationPage.aiCard1Desc}
            </StepDesc>
            <CodeBlock>
              <CodeHeader>
                <span>CLI COMMAND</span>
                <CopyButton onClick={() => copyCode(agentInstallCmd, 'agent1')}>
                  {copiedId === 'agent1' ? t.integrationPage.copied : t.integrationPage.copy}
                </CopyButton>
              </CodeHeader>
              <CodePre>{agentInstallCmd}</CodePre>
            </CodeBlock>
          </StepCard>

          <StepCard>
            <StepNumber>2</StepNumber>
            <StepTitle>{t.integrationPage.aiCard2Title}</StepTitle>
            <StepDesc>
              {t.integrationPage.aiCard2Desc}
            </StepDesc>
            <CodeBlock>
              <CodeHeader>
                <span>PORTABLE SKILL (.SKILL)</span>
                <CopyButton onClick={() => copyCode(agentSkillBundle, 'agent2')}>
                  {copiedId === 'agent2' ? t.integrationPage.copied : t.integrationPage.copy}
                </CopyButton>
              </CodeHeader>
              <CodePre>{agentSkillBundle}</CodePre>
            </CodeBlock>
          </StepCard>

          <StepCard>
            <StepNumber>3</StepNumber>
            <StepTitle>{t.integrationPage.aiCard3Title}</StepTitle>
            <StepDesc>
              {t.integrationPage.aiCard3Desc}
            </StepDesc>
            <CodeBlock>
              <CodeHeader>
                <span>CURSORRULES / PROMPTS</span>
                <CopyButton onClick={() => copyCode(agentCursorRules, 'agent3')}>
                  {copiedId === 'agent3' ? t.integrationPage.copied : t.integrationPage.copy}
                </CopyButton>
              </CodeHeader>
              <CodePre>{agentCursorRules}</CodePre>
            </CodeBlock>
          </StepCard>

          <StepCard>
            <StepNumber>4</StepNumber>
            <StepTitle>{t.integrationPage.aiCard4Title}</StepTitle>
            <StepDesc>
              {t.integrationPage.aiCard4Desc}
            </StepDesc>
            <CodeBlock>
              <CodeHeader>
                <span>PROMPT PATTERN</span>
                <CopyButton onClick={() => copyCode(agentPromptExample, 'agent4')}>
                  {copiedId === 'agent4' ? t.integrationPage.copied : t.integrationPage.copy}
                </CopyButton>
              </CodeHeader>
              <CodePre>{agentPromptExample}</CodePre>
            </CodeBlock>
          </StepCard>
        </Grid>

        <div style={{ marginTop: '24px' }}>
          <HighlightBox>
            <h4 style={{ margin: '0 0 12px 0', fontSize: '1.05rem', fontWeight: 600 }}>
              {t.integrationPage.aiChecklistTitle}
            </h4>
            <ul style={{ margin: 0, paddingLeft: '20px', lineHeight: 1.8, fontSize: '0.92rem', color: 'var(--asharyu-color-semantic-text)' }}>
              <li><strong>0.5px 묵선 (Sharpness)</strong>: {t.integrationPage.aiChecklist1}</li>
              <li><strong>한지 여백 (Void)</strong>: {t.integrationPage.aiChecklist2}</li>
              <li><strong>수묵 농담 (Nong-dam Depth)</strong>: {t.integrationPage.aiChecklist3}</li>
              <li><strong>오행 원칙 (Wu Xing Semantics)</strong>: {t.integrationPage.aiChecklist4}</li>
              <li><strong>기운생동 (Ki-un Sang-saeng Motion)</strong>: {t.integrationPage.aiChecklist5}</li>
            </ul>
          </HighlightBox>
        </div>
      </Section>

      {/* 3. WCAG AAA Verification */}
      <Section>
        <SectionTitle>🛡️ WCAG 2.1 AAA Contrast & Token Verification</SectionTitle>
        <SectionDesc>
          Automated tests verify contrast ratios and token syntax integrity before deployment.
        </SectionDesc>

        <HighlightBox>
          <ul style={{ margin: 0, paddingLeft: '20px', lineHeight: 1.8, fontSize: '0.95rem' }}>
            <li><strong>Wood (Dam-cheong) vs Hanji Background</strong>: Contrast Ratio <strong>18.52:1</strong> (Exceeds WCAG 2.1 AAA requirement of 7:1)</li>
            <li><strong>Water (Sim-muk) Body Text</strong>: Contrast Ratio <strong>16.8:1</strong> (Optimal readability for low-vision users)</li>
            <li><strong>W3C DTCG Format Compliance</strong>: Verifies <code>$value</code>, <code>$type</code>, and <code>description</code> across all token groups</li>
          </ul>
        </HighlightBox>
      </Section>
    </Container>
  );
};

export default IntegrationContents;
