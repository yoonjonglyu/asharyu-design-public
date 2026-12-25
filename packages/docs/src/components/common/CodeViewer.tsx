import React, { useState } from 'react';
import styled from '@emotion/styled';

interface CodeViewerProps {
  language?: string;
  code: string;
  title?: string;
}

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
  padding: 8px var(--asharyu-spacing-base);
  background-color: #0d1117;
  border-bottom: 1px solid #30363d;
`;

const Left = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Dots = styled.div`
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

const Title = styled.span`
  font-family: var(--asharyu-font-family-mono);
  font-size: 0.75rem;
  color: #8b949e;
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

  /* Custom subtle scrollbar */
  &::-webkit-scrollbar {
    height: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: #30363d;
    border-radius: 3px;
  }
`;

export const CodeViewer: React.FC<CodeViewerProps> = ({
  language = 'TYPESCRIPT',
  code,
  title,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Wrapper>
      <Header>
        <Left>
          <Dots>
            <span />
            <span />
            <span />
          </Dots>
          <Title>{title || language}</Title>
        </Left>
        <CopyBtn onClick={handleCopy} copied={copied}>
          {copied ? '✓ 복사됨' : '복사'}
        </CopyBtn>
      </Header>
      <Pre>{code}</Pre>
    </Wrapper>
  );
};

export default CodeViewer;
