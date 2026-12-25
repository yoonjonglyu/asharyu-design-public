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

const ElementGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--asharyu-spacing-base);
`;

const ElementCard = styled.div<{ bgColor: string; textColor: string }>`
  padding: var(--asharyu-spacing-void) var(--asharyu-spacing-base);
  border-radius: var(--asharyu-radius-gentle);
  background-color: ${props => props.bgColor};
  color: ${props => props.textColor};
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  cursor: pointer;
  transition: var(--asharyu-interaction-flow-sang-saeng);
  position: relative;
  box-shadow: var(--asharyu-elevation-dam-muk);

  &:hover {
    transform: translateY(-4px);
    box-shadow: var(--asharyu-elevation-jung-muk);
  }

  &:focus-visible {
    outline: 2px solid var(--asharyu-color-semantic-action-primary);
    outline-offset: 3px;
    transform: translateY(-2px);
  }
`;

const ElementName = styled.span`
  font-family: var(--asharyu-font-family-serif);
  font-weight: 700;
  font-size: 1.15rem;
  margin-bottom: 4px;
`;

const SemanticRole = styled.span`
  font-size: 0.8rem;
  font-weight: 600;
  opacity: 0.85;
  margin-bottom: var(--asharyu-spacing-moderate);
`;

const VarBadge = styled.code`
  font-size: 0.65rem;
  font-family: var(--asharyu-font-family-mono);
  background: rgba(0, 0, 0, 0.15);
  padding: 3px 8px;
  border-radius: 4px;
  word-break: break-all;
  backdrop-filter: blur(4px);
`;

const CopyToast = styled.div`
  position: absolute;
  top: 8px;
  right: 8px;
  font-size: 0.65rem;
  background: rgba(0, 0, 0, 0.7);
  color: #ffffff;
  padding: 2px 6px;
  border-radius: 4px;
`;

const elements = [
  {
    key: 'wood' as const,
    name: '木 (Wood)',
    var: '--asharyu-color-semantic-action-primary',
    bg: '#357285',
    text: '#FFFFFF',
  },
  {
    key: 'fire' as const,
    name: '火 (Fire)',
    var: '--asharyu-color-semantic-danger-primary',
    bg: '#C94E44',
    text: '#FFFFFF',
  },
  {
    key: 'earth' as const,
    name: '土 (Earth)',
    var: '--asharyu-color-semantic-surface-primary',
    bg: '#FAF8F5',
    text: '#1C242C',
  },
  {
    key: 'metal' as const,
    name: '金 (Metal)',
    var: '--asharyu-color-semantic-border-primary',
    bg: '#DDD7CC',
    text: '#1C242C',
  },
  {
    key: 'water' as const,
    name: '水 (Water)',
    var: '--asharyu-color-semantic-text',
    bg: '#1C242C',
    text: '#FAF8F5',
  },
  {
    key: 'nok' as const,
    name: '綠 (Nok)',
    var: '--asharyu-color-semantic-status-success-primary',
    bg: '#5A9458',
    text: '#FFFFFF',
  },
  {
    key: 'hong' as const,
    name: '紅 (Hong)',
    var: '--asharyu-color-semantic-status-alert-hover-primary',
    bg: '#D17C7C',
    text: '#FFFFFF',
  },
  {
    key: 'byeok' as const,
    name: '碧 (Byeok)',
    var: '--asharyu-color-semantic-status-action-focus-primary',
    bg: '#5C90A8',
    text: '#FFFFFF',
  },
  {
    key: 'yuhwang' as const,
    name: '硫黃 (Yuhwang)',
    var: '--asharyu-color-semantic-status-sub-surface-primary',
    bg: '#B8AF74',
    text: '#1C242C',
  },
  {
    key: 'ja' as const,
    name: '紫 (Ja)',
    var: '--asharyu-color-semantic-status-info-active-primary',
    bg: '#8E6288',
    text: '#FFFFFF',
  },
];

const ConceptContents: React.FC = () => {
  const [copiedVar, setCopiedVar] = useState<string | null>(null);
  const { t } = useI18n();

  const handleCopy = (varName: string) => {
    navigator.clipboard.writeText(`var(${varName})`);
    setCopiedVar(varName);
    setTimeout(() => setCopiedVar(null), 1800);
  };

  return (
    <Container>
      <SectionHeader>
        <Tag>{t.concept.tag}</Tag>
        <Title>{t.concept.title}</Title>
        <Subtitle>
          {t.concept.subtitle}
        </Subtitle>
      </SectionHeader>

      <ElementGrid role="region" aria-label={t.concept.title}>
        {elements.map(el => (
          <ElementCard
            key={el.name}
            bgColor={el.bg}
            textColor={el.text}
            onClick={() => handleCopy(el.var)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleCopy(el.var);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`${el.name}, ${t.concept.roles[el.key]}, var(${el.var}). ${t.concept.clickToCopy}`}
            title={t.concept.clickToCopy}
          >
            {copiedVar === el.var && <CopyToast role="status" aria-live="polite">{t.concept.copied}</CopyToast>}
            <ElementName>{el.name}</ElementName>
            <SemanticRole>{t.concept.roles[el.key]}</SemanticRole>
            <VarBadge>{el.var}</VarBadge>
          </ElementCard>
        ))}
      </ElementGrid>
    </Container>
  );
};

export default ConceptContents;
