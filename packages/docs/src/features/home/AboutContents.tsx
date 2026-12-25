import React from 'react';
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

const BentoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: var(--asharyu-spacing-void);

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const BentoCard = styled.div<{ cols?: number }>`
  grid-column: span ${props => props.cols || 6};
  background-color: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  border-radius: var(--asharyu-radius-smooth);
  padding: var(--asharyu-spacing-void);
  box-shadow: var(--asharyu-elevation-dam-muk);
  transition: var(--asharyu-interaction-flow-sang-saeng);
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;

  &:hover {
    transform: translateY(-3px);
    background-color: var(--asharyu-surface-card-hover, rgba(255, 255, 255, 0.98));
    box-shadow: var(--asharyu-elevation-jung-muk);
    border-color: var(--asharyu-color-semantic-action-primary);
  }

  @media (max-width: 860px) {
    grid-column: span 1;
  }
`;

const CardBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  font-family: var(--asharyu-font-family-mono);
  color: var(--asharyu-color-semantic-info-soft);
  margin-bottom: var(--asharyu-spacing-moderate);
`;

const CardHeading = styled.h3`
  font-size: var(--asharyu-font-semantic-h3);
  font-family: var(--asharyu-font-family-serif);
  font-weight: 700;
  margin: 0 0 var(--asharyu-spacing-compact) 0;
  color: var(--asharyu-color-semantic-text);
`;

const CardDesc = styled.p`
  font-size: var(--asharyu-font-semantic-body2);
  color: var(--asharyu-color-semantic-info-primary);
  line-height: var(--asharyu-font-line-height-relaxed);
  margin: 0 0 var(--asharyu-spacing-base) 0;
`;

const VisualSample = styled.div`
  margin-top: auto;
  padding: var(--asharyu-spacing-moderate);
  background-color: var(--asharyu-color-semantic-background);
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
  border-radius: var(--asharyu-radius-gentle);
  display: flex;
  align-items: center;
  justify-content: center;
`;

const AboutContents: React.FC = () => {
  const { t } = useI18n();

  return (
    <Container>
      <SectionHeader>
        <Tag>{t.about.tag}</Tag>
        <Title>{t.about.title}</Title>
        <Subtitle>
          {t.about.subtitle}
        </Subtitle>
      </SectionHeader>

      <BentoGrid>
        {/* 1. 묵선 */}
        <BentoCard cols={7}>
          <CardBadge>{t.about.p1Badge}</CardBadge>
          <CardHeading>{t.about.p1Title}</CardHeading>
          <CardDesc>{t.about.p1Desc}</CardDesc>
          <VisualSample>
            <div style={{ width: '100%', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'space-around', border: '0.5px solid var(--asharyu-color-semantic-stroke)' }}>
              <span style={{ fontSize: '0.8rem', fontFamily: 'var(--asharyu-font-family-mono)' }}>0.5px Sharp Stroke Boundary</span>
            </div>
          </VisualSample>
        </BentoCard>

        {/* 2. 여백 */}
        <BentoCard cols={5}>
          <CardBadge>{t.about.p2Badge}</CardBadge>
          <CardHeading>{t.about.p2Title}</CardHeading>
          <CardDesc>{t.about.p2Desc}</CardDesc>
          <VisualSample>
            <span style={{ fontSize: '0.8rem', color: 'var(--asharyu-color-semantic-action-primary)', fontWeight: 600 }}>
              Void (余白): 24px
            </span>
          </VisualSample>
        </BentoCard>

        {/* 3. 농담 */}
        <BentoCard cols={5}>
          <CardBadge>{t.about.p3Badge}</CardBadge>
          <CardHeading>{t.about.p3Title}</CardHeading>
          <CardDesc>{t.about.p3Desc}</CardDesc>
          <VisualSample>
            <div style={{ display: 'flex', gap: '8px' }}>
              <span style={{ padding: '6px 12px', background: 'var(--asharyu-surface-card, rgba(255, 255, 255, 0.88))', border: 'var(--asharyu-stroke-weight-sharp) solid var(--asharyu-surface-card-border)', boxShadow: 'var(--asharyu-elevation-dam-muk)', fontSize: '0.75rem', borderRadius: '4px' }}>Dam-muk</span>
              <span style={{ padding: '6px 12px', background: 'var(--asharyu-surface-card, rgba(255, 255, 255, 0.88))', border: 'var(--asharyu-stroke-weight-sharp) solid var(--asharyu-surface-card-border)', boxShadow: 'var(--asharyu-elevation-jung-muk)', fontSize: '0.75rem', borderRadius: '4px' }}>Jung-muk</span>
              <span style={{ padding: '6px 12px', background: 'var(--asharyu-surface-card, rgba(255, 255, 255, 0.88))', border: 'var(--asharyu-stroke-weight-sharp) solid var(--asharyu-surface-card-border)', boxShadow: 'var(--asharyu-elevation-nong-muk)', fontSize: '0.75rem', borderRadius: '4px' }}>Nong-muk</span>
            </div>
          </VisualSample>
        </BentoCard>

        {/* 4. 기운생동 */}
        <BentoCard cols={7}>
          <CardBadge>{t.about.p4Badge}</CardBadge>
          <CardHeading>{t.about.p4Title}</CardHeading>
          <CardDesc>{t.about.p4Desc}</CardDesc>
          <VisualSample>
            <span style={{ fontSize: '0.8rem', fontFamily: 'var(--asharyu-font-family-serif)' }}>
              transition: var(--asharyu-interaction-flow-sang-saeng)
            </span>
          </VisualSample>
        </BentoCard>
      </BentoGrid>
    </Container>
  );
};

export default AboutContents;
