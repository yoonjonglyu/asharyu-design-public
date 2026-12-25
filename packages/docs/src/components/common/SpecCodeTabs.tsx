import React, { useState } from 'react';
import styled from '@emotion/styled';
import { useI18n } from '../../i18n/I18nContext';

export interface SpecCodeTabsProps {
  reactCode: string;
  webComponentCode: string;
  specCode: string;
  componentName: string;
}

type TabType = 'react' | 'web-component' | 'spec';

const Wrapper = styled.div`
  background-color: #161b22;
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
  border-radius: var(--asharyu-radius-gentle);
  overflow: hidden;
  margin: var(--asharyu-spacing-base) 0 var(--asharyu-spacing-void);
  box-shadow: var(--asharyu-elevation-dam-muk);
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px var(--asharyu-spacing-base);
  background-color: #0d1117;
  border-bottom: 1px solid #30363d;
  flex-wrap: wrap;
  gap: 8px;
`;

const TabsGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

const TabButton = styled.button<{ active: boolean }>`
  background: ${props => (props.active ? '#21262d' : 'transparent')};
  color: ${props => (props.active ? '#58a6ff' : '#8b949e')};
  border: 1px solid ${props => (props.active ? '#388bfd66' : 'transparent')};
  border-radius: var(--asharyu-radius-delicate);
  padding: 5px 12px;
  font-size: 0.78rem;
  font-family: var(--asharyu-font-family-mono);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: 6px;

  &:hover {
    color: #c9d1d9;
    background-color: #161b22;
  }
`;

const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const LanguageTag = styled.span`
  font-family: var(--asharyu-font-family-mono);
  font-size: 0.7rem;
  color: #8b949e;
  text-transform: uppercase;
`;

const CopyBtn = styled.button<{ copied: boolean }>`
  background: ${props => (props.copied ? '#238636' : 'transparent')};
  border: 1px solid ${props => (props.copied ? '#2ea043' : '#30363d')};
  border-radius: var(--asharyu-radius-delicate);
  padding: 3px 10px;
  font-size: 0.75rem;
  font-family: var(--asharyu-font-family-mono);
  color: ${props => (props.copied ? '#ffffff' : '#8b949e')};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #8b949e;
    color: #ffffff;
  }
`;

const Pre = styled.pre`
  margin: 0;
  padding: var(--asharyu-spacing-base);
  font-family: var(--asharyu-font-family-mono);
  font-size: 0.85rem;
  line-height: var(--asharyu-font-line-height-normal);
  color: #e6edf3;
  overflow-x: auto;
  white-space: pre;

  &::-webkit-scrollbar {
    height: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: #30363d;
    border-radius: 3px;
  }
`;

export const SpecCodeTabs: React.FC<SpecCodeTabsProps> = ({
  reactCode,
  webComponentCode,
  specCode,
  componentName,
}) => {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<TabType>('react');
  const [copied, setCopied] = useState(false);

  const getCode = () => {
    switch (activeTab) {
      case 'react':
        return reactCode;
      case 'web-component':
        return webComponentCode;
      case 'spec':
        return specCode;
    }
  };

  const getLang = () => {
    switch (activeTab) {
      case 'react':
        return 'TSX / React';
      case 'web-component':
        return 'Vite HTML / Custom Element';
      case 'spec':
        return 'TypeScript / Published ComponentSpec';
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Wrapper>
      <Header>
        <TabsGroup role="tablist" aria-label={`${componentName} Spec Code Format`}>
          <TabButton
            role="tab"
            aria-selected={activeTab === 'react'}
            active={activeTab === 'react'}
            onClick={() => setActiveTab('react')}
          >
            <span>⚛️</span> {t.componentShowcase.tabReact}
          </TabButton>
          <TabButton
            role="tab"
            aria-selected={activeTab === 'web-component'}
            active={activeTab === 'web-component'}
            onClick={() => setActiveTab('web-component')}
          >
            <span>🌐</span> {t.componentShowcase.tabWebComponent}
          </TabButton>
          <TabButton
            role="tab"
            aria-selected={activeTab === 'spec'}
            active={activeTab === 'spec'}
            onClick={() => setActiveTab('spec')}
          >
            <span>📜</span> {t.componentShowcase.tabSpec}
          </TabButton>
        </TabsGroup>

        <HeaderRight>
          <LanguageTag>{getLang()}</LanguageTag>
          <CopyBtn onClick={handleCopy} copied={copied}>
            {copied ? `✓ ${t.componentShowcase.copied}` : t.componentShowcase.copy}
          </CopyBtn>
        </HeaderRight>
      </Header>
      <Pre>{getCode()}</Pre>
    </Wrapper>
  );
};

export default SpecCodeTabs;
