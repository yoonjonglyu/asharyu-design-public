import React, { useState } from 'react';
import styled from '@emotion/styled';
import { useI18n } from '../../i18n/I18nContext';

const Container = styled.section`
  padding: var(--asharyu-spacing-vast) 0;
  border-top: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
`;

const SectionHeader = styled.div`
  text-align: center;
  max-width: 640px;
  margin: 0 auto var(--asharyu-spacing-spacious);
`;

const Tag = styled.span`
  font-size: 0.75rem;
  font-family: var(--asharyu-font-family-mono);
  color: var(--asharyu-color-semantic-action-primary);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
`;

const Title = styled.h2`
  font-size: var(--asharyu-font-semantic-h2);
  font-family: var(--asharyu-font-family-serif);
  font-weight: 700;
  margin: var(--asharyu-spacing-compact) 0 var(--asharyu-spacing-base);
  color: var(--asharyu-color-semantic-text);
`;

const Subtitle = styled.p`
  font-size: var(--asharyu-font-semantic-body1);
  color: var(--asharyu-color-semantic-info-primary);
  line-height: var(--asharyu-font-line-height-normal);
  margin: 0;
`;

const TabContainer = styled.div`
  max-width: 760px;
  margin: 0 auto;
  background-color: #161b22;
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
  border-radius: var(--asharyu-radius-smooth);
  overflow: hidden;
  box-shadow: var(--asharyu-elevation-nong-muk);
`;

const WindowHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 16px;
  background-color: #0d1117;
  border-bottom: 1px solid #30363d;
`;

const WindowDots = styled.div`
  display: flex;
  gap: 6px;
  & span {
    width: 10px;
    height: 10px;
    border-radius: 50%;
  }
  & span:nth-of-type(1) {
    background-color: #ff5f56;
  }
  & span:nth-of-type(2) {
    background-color: #ffbd2e;
  }
  & span:nth-of-type(3) {
    background-color: #27c93f;
  }
`;

const Tabs = styled.div`
  display: flex;
  gap: 4px;
`;

const TabButton = styled.button<{ active: boolean }>`
  background: ${props => (props.active ? '#161b22' : 'transparent')};
  border: none;
  padding: 4px 12px;
  color: ${props => (props.active ? '#ffffff' : '#8b949e')};
  font-family: var(--asharyu-font-family-mono);
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    color: #ffffff;
  }
`;

const CopyBtn = styled.button`
  background: transparent;
  border: 1px solid #30363d;
  border-radius: 4px;
  color: #8b949e;
  padding: 3px 8px;
  font-size: 0.7rem;
  font-family: var(--asharyu-font-family-mono);
  cursor: pointer;

  &:hover {
    color: #ffffff;
    border-color: #8b949e;
  }
`;

const CodeArea = styled.pre`
  margin: 0;
  padding: 20px 24px;
  font-family: var(--asharyu-font-family-mono);
  font-size: 0.85rem;
  color: #e6edf3;
  line-height: 1.6;
  overflow-x: auto;

  & .cmd {
    color: #79c0ff;
  }
  & .pkg {
    color: #a5d6ff;
  }
  & .comment {
    color: #8b949e;
    font-style: italic;
  }
`;

const UsageContents: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pnpm' | 'npm' | 'yarn'>('pnpm');
  const [copied, setCopied] = useState(false);
  const { t } = useI18n();

  const commands = {
    pnpm: 'pnpm add asharyu-design-token@2.1.2',
    npm: 'npm install asharyu-design-token@2.1.2',
    yarn: 'yarn add asharyu-design-token@2.1.2',
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(commands[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Container id="usage">
      <SectionHeader>
        <Tag>{t.usage.tag}</Tag>
        <Title>{t.usage.title}</Title>
        <Subtitle>
          {t.usage.subtitle}
        </Subtitle>
      </SectionHeader>

      <TabContainer>
        <WindowHeader>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <WindowDots>
              <span />
              <span />
              <span />
            </WindowDots>
            <Tabs role="tablist" aria-label="Package Manager Tabs">
              {(['pnpm', 'npm', 'yarn'] as const).map(pm => (
                <TabButton
                  key={pm}
                  role="tab"
                  id={`tab-${pm}`}
                  aria-selected={activeTab === pm}
                  aria-controls={`tabpanel-${pm}`}
                  active={activeTab === pm}
                  onClick={() => setActiveTab(pm)}
                >
                  {pm}
                </TabButton>
              ))}
            </Tabs>
          </div>

          <CopyBtn
            onClick={handleCopy}
            aria-label={`${activeTab} install command copy`}
          >
            {copied ? t.usage.copied : t.usage.copy}
          </CopyBtn>
        </WindowHeader>

        <CodeArea
          role="tabpanel"
          id={`tabpanel-${activeTab}`}
          aria-labelledby={`tab-${activeTab}`}
          tabIndex={0}
        >
          <span className="comment">{t.usage.step1Comment}</span>
          <br />
          <span className="cmd">{commands[activeTab]}</span>
          <br />
          <br />
          <span className="comment">{t.usage.step2Comment}</span>
          <br />
          <span className="cmd">import</span> <span className="pkg">'asharyu-design-token/index.css'</span>;
        </CodeArea>
      </TabContainer>
    </Container>
  );
};

export default UsageContents;
