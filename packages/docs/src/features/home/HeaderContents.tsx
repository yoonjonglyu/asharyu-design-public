import React from 'react';
import styled from '@emotion/styled';
import { keyframes } from '@emotion/react';
import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nContext';
import { galleryCopy } from '../freeGallery/copy';

const rotateAnimation = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const breatheAnimation = keyframes`
  0%, 100% { transform: scale(0.97); opacity: 0.85; }
  50% { transform: scale(1.03); opacity: 1; }
`;

const HeroContainer = styled.section`
  padding: var(--asharyu-spacing-vast) 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  box-sizing: border-box;
  width: 100%;
`;

const HeaderTextGroup = styled.div`
  text-align: center;
  max-width: 760px;
  margin: 0 auto var(--asharyu-spacing-vast);
`;

const MainHeading = styled.h1`
  font-size: clamp(1.85rem, 4.5vw, 3.25rem);
  font-family: var(--asharyu-font-family-serif);
  font-weight: 400;
  letter-spacing: -0.02em;
  margin: 0 0 var(--asharyu-spacing-compact) 0;
  color: var(--asharyu-color-semantic-text);
  line-height: 1.25;

  span {
    font-weight: 700;
    color: var(--asharyu-color-semantic-action-primary);
  }
`;

const SubHeading = styled.p`
  font-size: clamp(0.95rem, 1.8vw, 1.2rem);
  color: var(--asharyu-color-semantic-info-primary);
  line-height: var(--asharyu-font-line-height-relaxed);
  margin: 0;
  font-family: var(--asharyu-font-family-sans);
`;

const DiagramWrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 1040px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 340px 1fr;
  align-items: center;
  gap: var(--asharyu-spacing-spacious);
  box-sizing: border-box;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: var(--asharyu-spacing-base);
  }
`;

const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--asharyu-spacing-vast);

  @media (max-width: 960px) {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: var(--asharyu-spacing-base);
  }
`;

const CenterArtContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  padding: 24px 0;

  @media (max-width: 960px) {
    order: -1;
    padding: 12px 0 24px;
  }
`;

const YinYangOrbitWrapper = styled.div`
  --orbit-size: 320px;
  --circle-size: 240px;
  width: var(--orbit-size);
  height: var(--orbit-size);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 600px) {
    --orbit-size: 260px;
    --circle-size: 190px;
  }
`;

const OrbitRing = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: 50%;
  border: 1px dashed var(--asharyu-color-semantic-border-primary);
  opacity: 0.6;
  pointer-events: none;
`;

const TaijituContainer = styled.div`
  width: var(--circle-size);
  height: var(--circle-size);
  position: relative;
  border-radius: 50%;
  overflow: hidden;
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
  box-shadow:
    0 0 50px var(--asharyu-color-semantic-bleed-soft),
    var(--asharyu-elevation-nong-muk);
  animation: ${rotateAnimation} 80s linear infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  svg {
    width: 100%;
    height: 100%;
    display: block;
  }
`;

const BleedHalo = styled.div`
  position: absolute;
  top: -15px;
  left: -15px;
  right: -15px;
  bottom: -15px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    var(--asharyu-color-semantic-bleed-soft) 25%,
    transparent 70%
  );
  animation: ${breatheAnimation} 12s ease-in-out infinite;
  z-index: -1;
  filter: blur(12px);

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const ElementDot = styled.div<{ color: string; angle: number; radiusPx: number }>`
  position: absolute;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background-color: ${props => props.color};
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) rotate(${props => props.angle}deg)
    translateY(-${props => props.radiusPx}px) rotate(-${props => props.angle}deg);
  box-shadow: 0 0 12px ${props => props.color};
  border: 2px solid var(--asharyu-color-semantic-background);
  transition: transform 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translate(-50%, -50%) rotate(${props => props.angle}deg)
      translateY(-${props => props.radiusPx}px) rotate(-${props => props.angle}deg) scale(1.25);
  }

  @media (max-width: 600px) {
    width: 18px;
    height: 18px;
    transform: translate(-50%, -50%) rotate(${props => props.angle}deg)
      translateY(-${props => props.radiusPx * 0.82}px) rotate(-${props => props.angle}deg);

    &:hover {
      transform: translate(-50%, -50%) rotate(${props => props.angle}deg)
        translateY(-${props => props.radiusPx * 0.82}px) rotate(-${props => props.angle}deg) scale(1.2);
    }
  }
`;

const FeatureCard = styled.div`
  background-color: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  border-radius: var(--asharyu-radius-gentle);
  padding: var(--asharyu-spacing-void);
  box-shadow: var(--asharyu-elevation-dam-muk);
  transition: var(--asharyu-interaction-flow-sang-saeng);
  display: flex;
  flex-direction: column;
  gap: var(--asharyu-spacing-compact);
  position: relative;
  text-align: left;

  &:hover {
    transform: translateY(-2px);
    background-color: var(--asharyu-surface-card-hover, rgba(255, 255, 255, 0.98));
    box-shadow: var(--asharyu-elevation-jung-muk);
    border-color: var(--asharyu-color-semantic-action-primary);
  }

  @media (max-width: 600px) {
    padding: var(--asharyu-spacing-base);
  }
`;

const VisualBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  height: 28px;
  margin-bottom: 2px;
`;

const BlockTitle = styled.h2`
  font-size: clamp(1.1rem, 2vw, 1.35rem);
  font-family: var(--asharyu-font-family-serif);
  font-weight: 700;
  color: var(--asharyu-color-semantic-text);
  margin: 0;
  letter-spacing: -0.02em;
  word-break: keep-all;
  line-height: 1.35;
`;

const BlockDesc = styled.p`
  font-size: var(--asharyu-font-semantic-body2);
  color: var(--asharyu-color-semantic-info-primary);
  line-height: 1.65;
  margin: 0;
  word-break: keep-all;
`;

const ActionButtonGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--asharyu-spacing-base);
  margin-top: var(--asharyu-spacing-vast);
`;

const PrimaryAction = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 28px;
  background-color: var(--asharyu-color-semantic-text);
  color: var(--asharyu-color-semantic-background);
  font-size: var(--asharyu-font-semantic-button);
  font-weight: 600;
  text-decoration: none;
  border-radius: var(--asharyu-radius-gentle);
  transition: var(--asharyu-interaction-flow-sang-saeng);
  border: var(--asharyu-stroke-weight-sharp) solid transparent;

  &:hover,
  &:focus-visible {
    background-color: var(--asharyu-color-semantic-background);
    color: var(--asharyu-color-semantic-text);
    border-color: var(--asharyu-color-semantic-stroke);
    transform: translateY(-2px);
    box-shadow: var(--asharyu-elevation-jung-muk);
    outline: 2px solid var(--asharyu-color-semantic-action-primary);
    outline-offset: 2px;
  }
`;

const SecondaryAction = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  background-color: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  color: var(--asharyu-color-semantic-text);
  font-size: var(--asharyu-font-semantic-button);
  font-weight: 600;
  text-decoration: none;
  border-radius: var(--asharyu-radius-gentle);
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  transition: var(--asharyu-interaction-flow-sang-saeng);

  &:hover,
  &:focus-visible {
    border-color: var(--asharyu-color-semantic-action-primary);
    transform: translateY(-2px);
    outline: 2px solid var(--asharyu-color-semantic-action-primary);
    outline-offset: 2px;
  }
`;

const SrOnly = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;

const HeaderContents: React.FC = () => {
  const { t, lang } = useI18n();

  return (
    <HeroContainer aria-labelledby="hero-heading">
      <HeaderTextGroup>
        <MainHeading id="hero-heading">
          {t.hero.mainTitle}<span>{t.hero.mainTitleHighlight}</span>
        </MainHeading>
        <SubHeading>
          {t.hero.subTitle}
        </SubHeading>
      </HeaderTextGroup>

      <DiagramWrapper role="region" aria-label={t.hero.mainTitle}>
        {/* Left Column: 음양 & 필치 */}
        <Column>
          {/* Card 1: 음양 */}
          <FeatureCard>
            <VisualBadge aria-hidden="true">
              <svg width="48" height="24" viewBox="0 0 48 24" fill="none">
                <rect width="48" height="24" rx="12" fill="var(--asharyu-color-semantic-border-primary)" />
                <circle cx="12" cy="12" r="9" fill="var(--asharyu-color-raw-yang-0)" />
                <circle cx="12" cy="12" r="4" fill="var(--asharyu-color-semantic-action-primary)" />
                <path d="M34 8a5 5 0 0 0 0 8 4 4 0 0 1 0-8z" fill="var(--asharyu-color-semantic-text)" opacity="0.7" />
              </svg>
            </VisualBadge>
            <BlockTitle>{t.hero.yinyangTitle}</BlockTitle>
            <BlockDesc>{t.hero.yinyangDesc}</BlockDesc>
          </FeatureCard>

          {/* Card 3: 필치 */}
          <FeatureCard>
            <VisualBadge aria-hidden="true">
              {/* Sharp 0.5px line tapering + ink blot */}
              <svg width="120" height="24" viewBox="0 0 120 24" fill="none">
                <path d="M4 12 L50 12" stroke="var(--asharyu-color-semantic-text)" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M20 12 L60 12" stroke="var(--asharyu-color-semantic-text)" strokeWidth="0.5" strokeLinecap="round" />
                <text x="70" y="15" fill="var(--asharyu-color-semantic-info-soft)" fontSize="11" fontFamily="sans-serif">+</text>
                <circle cx="95" cy="12" r="7" fill="var(--asharyu-color-semantic-text)" opacity="0.8" />
                <circle cx="95" cy="12" r="10" fill="var(--asharyu-color-semantic-bleed-soft)" opacity="0.5" />
              </svg>
            </VisualBadge>
            <BlockTitle>{t.hero.strokeTitle}</BlockTitle>
            <BlockDesc>{t.hero.strokeDesc}</BlockDesc>
          </FeatureCard>
        </Column>

        {/* Center: Taijitu & Five Elements */}
        <CenterArtContainer>
          <YinYangOrbitWrapper>
            <OrbitRing aria-hidden="true" />
            <BleedHalo aria-hidden="true" />

            {/* Taijitu S-Curve SVG */}
            <TaijituContainer aria-hidden="true">
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Light Side Background (Yang: Always Pure White) */}
                <circle cx="50" cy="50" r="50" fill="var(--asharyu-color-raw-yang-0)" />

                {/* Dark Side Fish (Yin: Always Deep Ink) */}
                <path
                  d="M50,0
                     A25,25 0 0,1 50,50
                     A25,25 0 0,0 50,100
                     A50,50 0 0,1 50,0 Z"
                  fill="var(--asharyu-color-raw-yin-2)"
                />

                {/* White Eye in Dark Fish */}
                <circle cx="50" cy="25" r="7" fill="var(--asharyu-color-raw-yang-0)" />

                {/* Dark Eye in Light Fish */}
                <circle cx="50" cy="75" r="7" fill="var(--asharyu-color-raw-yin-2)" />
              </svg>
            </TaijituContainer>

            {/* Five Elements Orbital Dots */}
            {/* 1. 木 (Action: 담청) - Top */}
            <ElementDot
              color="var(--asharyu-color-semantic-action-primary)"
              angle={0}
              radiusPx={150}
              role="img"
              aria-label={t.hero.orbitWood}
              title={t.hero.orbitWood}
            >
              <SrOnly>{t.hero.orbitWood}</SrOnly>
            </ElementDot>

            {/* 2. 火 (Danger: 연적) - Left */}
            <ElementDot
              color="var(--asharyu-color-semantic-danger-primary)"
              angle={270}
              radiusPx={150}
              role="img"
              aria-label={t.hero.orbitFire}
              title={t.hero.orbitFire}
            >
              <SrOnly>{t.hero.orbitFire}</SrOnly>
            </ElementDot>

            {/* 3. 土 (Surface: 담황) - Right */}
            <ElementDot
              color="var(--asharyu-color-semantic-surface-deep)"
              angle={90}
              radiusPx={150}
              role="img"
              aria-label={t.hero.orbitEarth}
              title={t.hero.orbitEarth}
            >
              <SrOnly>{t.hero.orbitEarth}</SrOnly>
            </ElementDot>

            {/* 4. 金 (Border: 은백) - Bottom-Right */}
            <ElementDot
              color="var(--asharyu-color-semantic-border-deep)"
              angle={144}
              radiusPx={150}
              role="img"
              aria-label={t.hero.orbitMetal}
              title={t.hero.orbitMetal}
            >
              <SrOnly>{t.hero.orbitMetal}</SrOnly>
            </ElementDot>

            {/* 5. 水 (Text/Info: 심묵) - Bottom-Left */}
            <ElementDot
              color="var(--asharyu-color-semantic-info-primary)"
              angle={216}
              radiusPx={150}
              role="img"
              aria-label={t.hero.orbitWater}
              title={t.hero.orbitWater}
            >
              <SrOnly>{t.hero.orbitWater}</SrOnly>
            </ElementDot>
          </YinYangOrbitWrapper>
        </CenterArtContainer>

        {/* Right Column: 오행 & 기운생동 */}
        <Column>
          {/* Card 2: 오행 */}
          <FeatureCard>
            <VisualBadge aria-hidden="true">
              <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--asharyu-color-semantic-action-primary)', display: 'inline-block' }} />
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--asharyu-color-semantic-danger-primary)', display: 'inline-block' }} />
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--asharyu-color-semantic-surface-deep)', display: 'inline-block' }} />
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--asharyu-color-semantic-border-deep)', display: 'inline-block' }} />
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--asharyu-color-semantic-info-primary)', display: 'inline-block' }} />
              </div>
            </VisualBadge>
            <BlockTitle>{t.hero.wuxingTitle}</BlockTitle>
            <BlockDesc>{t.hero.wuxingDesc}</BlockDesc>
          </FeatureCard>

          {/* Card 4: 기운생동 */}
          <FeatureCard>
            <VisualBadge aria-hidden="true">
              <svg width="110" height="24" viewBox="0 0 110 24" fill="none">
                <path d="M4 14 Q 14 7, 24 14 T 44 14" stroke="var(--asharyu-color-semantic-action-primary)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
                <path d="M4 18 Q 14 11, 24 18 T 44 18" stroke="var(--asharyu-color-semantic-action-primary)" strokeWidth="0.8" fill="none" opacity="0.6" strokeLinecap="round" />
                <path d="M64 18 L 74 6 L 84 18 L 94 6 L 104 18" stroke="var(--asharyu-color-semantic-danger-primary)" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </VisualBadge>
            <BlockTitle>{t.hero.kiunTitle}</BlockTitle>
            <BlockDesc>{t.hero.kiunDesc}</BlockDesc>
          </FeatureCard>
        </Column>
      </DiagramWrapper>

      <ActionButtonGroup>
        <PrimaryAction to="/blocks/">{galleryCopy[lang].nav} ↗</PrimaryAction>
        <SecondaryAction to="/ai-command/">AI Command <span className="pro-chip">PRO</span></SecondaryAction>
        <SecondaryAction to="/docs">{t.hero.exploreBtn}</SecondaryAction>
        <SecondaryAction to="/docs/tokens">{t.hero.tokenSpecBtn}</SecondaryAction>
      </ActionButtonGroup>
    </HeroContainer>
  );
};

export default HeaderContents;
