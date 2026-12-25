import React from 'react';
import styled from '@emotion/styled';
import { useI18n } from '../../i18n/I18nContext';

const Container = styled.div`
  color: var(--asharyu-color-semantic-text);
  background-color: var(--asharyu-color-semantic-background);
  max-width: 1040px;
  width: 100%;
  margin: 0 auto;
  font-family: var(--asharyu-font-family-sans);
  padding-bottom: var(--asharyu-spacing-vast);
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding-bottom: var(--asharyu-spacing-spacious);
  }
`;

const HeaderSection = styled.header`
  padding: var(--asharyu-spacing-vast) 0 var(--asharyu-spacing-spacious);
  border-bottom: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
  margin-bottom: var(--asharyu-spacing-spacious);

  @media (max-width: 768px) {
    padding: var(--asharyu-spacing-base) 0 var(--asharyu-spacing-void);
    margin-bottom: var(--asharyu-spacing-void);
  }
`;

const Tag = styled.span`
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
`;

const Subtitle = styled.p`
  font-size: clamp(1.05rem, 2.5vw, var(--asharyu-font-semantic-h3));
  font-family: var(--asharyu-font-family-serif);
  color: var(--asharyu-color-semantic-action-primary);
  margin: 0 0 var(--asharyu-spacing-base) 0;
  font-weight: 600;
  line-height: var(--asharyu-font-line-height-tight);
  word-break: keep-all;
`;

const Description = styled.p`
  font-size: var(--asharyu-font-semantic-body1);
  color: var(--asharyu-color-semantic-info-primary);
  line-height: var(--asharyu-font-line-height-relaxed);
  margin: 0;
  max-width: 820px;
  word-break: keep-all;

  @media (max-width: 768px) {
    font-size: 0.95rem;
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
  margin: 0 0 var(--asharyu-spacing-compact) 0;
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
    font-size: 0.92rem;
    margin-bottom: var(--asharyu-spacing-base);
  }
`;

const PhilosophyGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--asharyu-spacing-void);

  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--asharyu-spacing-base);
  }
`;

const PhilosophyCard = styled.div`
  padding: var(--asharyu-spacing-void);
  background-color: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  border-radius: var(--asharyu-radius-gentle);
  transition: var(--asharyu-interaction-flow-sang-saeng);
  box-shadow: var(--asharyu-elevation-dam-muk);
  min-width: 0;
  box-sizing: border-box;

  h3 {
    font-size: clamp(1.05rem, 2.5vw, var(--asharyu-font-semantic-h4));
    font-family: var(--asharyu-font-family-serif);
    margin: 0 0 var(--asharyu-spacing-compact) 0;
    color: var(--asharyu-color-semantic-text);
    word-break: keep-all;
  }

  p {
    font-size: var(--asharyu-font-semantic-body2);
    color: var(--asharyu-color-semantic-info-primary);
    line-height: var(--asharyu-font-line-height-relaxed);
    margin: 0;
    word-break: keep-all;
  }

  &:hover {
    transform: translateY(-3px);
    box-shadow: var(--asharyu-elevation-jung-muk);
    border-color: var(--asharyu-color-semantic-action-primary);
  }

  @media (max-width: 768px) {
    padding: var(--asharyu-spacing-base);
  }
`;

const PhilosophyCardWide = styled(PhilosophyCard)`
  grid-column: span 2;

  @media (max-width: 768px) {
    grid-column: span 1;
  }
`;

const WuXingList = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--asharyu-spacing-base);
`;

const WuXingCard = styled.div<{ borderColor: string }>`
  display: flex;
  align-items: flex-start;
  gap: var(--asharyu-spacing-base);
  padding: var(--asharyu-spacing-base) var(--asharyu-spacing-void);
  background-color: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  border-left: 4px solid ${props => props.borderColor};
  border-radius: var(--asharyu-radius-gentle);
  transition: var(--asharyu-interaction-flow-sang-saeng);
  min-width: 0;
  box-sizing: border-box;

  &:hover {
    transform: translateX(4px);
    box-shadow: var(--asharyu-elevation-dam-muk);
  }

  @media (max-width: 768px) {
    flex-direction: column;
    padding: var(--asharyu-spacing-base);
    gap: var(--asharyu-spacing-compact);
  }
`;

const WuXingHeader = styled.div`
  min-width: 220px;
  flex-shrink: 0;

  h4 {
    font-family: var(--asharyu-font-family-serif);
    font-size: clamp(1rem, 2.3vw, var(--asharyu-font-semantic-h4));
    margin: 0;
    color: var(--asharyu-color-semantic-text);
    word-break: keep-all;
  }

  @media (max-width: 768px) {
    min-width: auto;
    width: 100%;
  }
`;

const WuXingBody = styled.p`
  font-size: var(--asharyu-font-semantic-body2);
  color: var(--asharyu-color-semantic-info-primary);
  margin: 0;
  line-height: var(--asharyu-font-line-height-normal);
  word-break: keep-all;

  @media (max-width: 768px) {
    font-size: 0.88rem;
    line-height: 1.6;
  }
`;

const AboutFeature: React.FC = () => {
  const { t } = useI18n();

  return (
    <Container>
      <HeaderSection>
        <Tag>{t.aboutPage.tag}</Tag>
        <Title>{t.aboutPage.heroTitle}</Title>
        <Subtitle>{t.aboutPage.heroSubtitle}</Subtitle>
        <Description>{t.aboutPage.heroDesc}</Description>
      </HeaderSection>

      <Section>
        <SectionTitle>{t.aboutPage.coreTitle}</SectionTitle>
        <SectionDesc>{t.aboutPage.coreDesc}</SectionDesc>

        <PhilosophyGrid>
          <PhilosophyCard>
            <h3>{t.aboutPage.yinYangTitle}</h3>
            <p>{t.aboutPage.yinYangText}</p>
          </PhilosophyCard>

          <PhilosophyCard>
            <h3>{t.aboutPage.strokeTitle}</h3>
            <p>{t.aboutPage.strokeText}</p>
          </PhilosophyCard>

          <PhilosophyCard>
            <h3>{t.aboutPage.voidTitle}</h3>
            <p>{t.aboutPage.voidText}</p>
          </PhilosophyCard>

          <PhilosophyCard>
            <h3>{t.aboutPage.nongdamTitle}</h3>
            <p>{t.aboutPage.nongdamText}</p>
          </PhilosophyCard>

          <PhilosophyCardWide>
            <h3>{t.aboutPage.kiunTitle}</h3>
            <p>{t.aboutPage.kiunText}</p>
          </PhilosophyCardWide>
        </PhilosophyGrid>
      </Section>

      <Section>
        <SectionTitle>{t.aboutPage.wuxingTitle}</SectionTitle>
        <SectionDesc>{t.aboutPage.wuxingDesc}</SectionDesc>

        <WuXingList>
          <WuXingCard borderColor="var(--asharyu-color-semantic-action-primary)">
            <WuXingHeader>
              <h4>{t.aboutPage.wuxingWood}</h4>
            </WuXingHeader>
            <WuXingBody>{t.aboutPage.wuxingWoodDesc}</WuXingBody>
          </WuXingCard>

          <WuXingCard borderColor="var(--asharyu-color-semantic-danger-primary)">
            <WuXingHeader>
              <h4>{t.aboutPage.wuxingFire}</h4>
            </WuXingHeader>
            <WuXingBody>{t.aboutPage.wuxingFireDesc}</WuXingBody>
          </WuXingCard>

          <WuXingCard borderColor="var(--asharyu-color-semantic-surface-primary)">
            <WuXingHeader>
              <h4>{t.aboutPage.wuxingEarth}</h4>
            </WuXingHeader>
            <WuXingBody>{t.aboutPage.wuxingEarthDesc}</WuXingBody>
          </WuXingCard>

          <WuXingCard borderColor="var(--asharyu-color-semantic-border-primary)">
            <WuXingHeader>
              <h4>{t.aboutPage.wuxingMetal}</h4>
            </WuXingHeader>
            <WuXingBody>{t.aboutPage.wuxingMetalDesc}</WuXingBody>
          </WuXingCard>

          <WuXingCard borderColor="var(--asharyu-color-semantic-text)">
            <WuXingHeader>
              <h4>{t.aboutPage.wuxingWater}</h4>
            </WuXingHeader>
            <WuXingBody>{t.aboutPage.wuxingWaterDesc}</WuXingBody>
          </WuXingCard>
        </WuXingList>
      </Section>
    </Container>
  );
};

export default AboutFeature;
