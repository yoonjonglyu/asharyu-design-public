import React, { useState } from 'react';
import styled from '@emotion/styled';
import { useI18n } from '../../i18n/I18nContext';

const Container = styled.section`
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding-bottom: var(--asharyu-spacing-vast);
  color: var(--asharyu-color-semantic-text);
  font-family: var(--asharyu-font-family-sans);
  box-sizing: border-box;

  @media (max-width: 768px) {
    padding-bottom: var(--asharyu-spacing-spacious);
  }
`;

const Header = styled.div`
  margin-bottom: var(--asharyu-spacing-wide);
  border-bottom: var(--asharyu-stroke-weight-fine) solid
    var(--asharyu-color-semantic-border-primary);
  padding-bottom: var(--asharyu-spacing-void);

  @media (max-width: 768px) {
    margin-bottom: var(--asharyu-spacing-base);
    padding-bottom: var(--asharyu-spacing-base);
  }
`;

const PageTitle = styled.h1`
  font-family: var(--asharyu-font-family-serif);
  font-size: clamp(1.75rem, 4.5vw, var(--asharyu-font-semantic-h2));
  font-weight: 700;
  margin: 0 0 var(--asharyu-spacing-fine) 0;
  color: var(--asharyu-color-semantic-text);
  word-break: keep-all;
`;

const PageSubtitle = styled.p`
  font-size: clamp(0.95rem, 2.2vw, var(--asharyu-font-semantic-body1));
  color: var(--asharyu-color-semantic-info-soft);
  margin: 0;
  line-height: var(--asharyu-font-line-height-normal);
  word-break: keep-all;
`;

const Section = styled.div`
  margin-bottom: var(--asharyu-spacing-spacious);
`;

const SectionTitle = styled.h2`
  font-family: var(--asharyu-font-family-serif);
  font-size: clamp(1.15rem, 2.6vw, var(--asharyu-font-semantic-h4));
  font-weight: 700;
  margin-bottom: var(--asharyu-spacing-compact);
  color: var(--asharyu-color-semantic-text);
  display: flex;
  align-items: center;
  gap: var(--asharyu-spacing-fine);
  word-break: keep-all;
  flex-wrap: wrap;
`;

const SectionDescription = styled.p`
  font-size: var(--asharyu-font-semantic-body2);
  color: var(--asharyu-color-semantic-info-soft);
  margin-bottom: var(--asharyu-spacing-base);
  line-height: var(--asharyu-font-line-height-normal);
  word-break: keep-all;
`;

const TokenGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 180px), 1fr));
  gap: var(--asharyu-spacing-base);
`;

const TokenCard = styled.div`
  background: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  border-radius: var(--asharyu-radius-gentle);
  padding: var(--asharyu-spacing-base);
  transition: var(--asharyu-interaction-flow-sang-saeng);
  cursor: pointer;

  &:hover {
    border-color: var(--asharyu-color-semantic-stroke);
    box-shadow: var(--asharyu-elevation-dam-muk);
    transform: translateY(-2px);
  }
`;

const Swatch = styled.div<{ color: string }>`
  height: 60px;
  background-color: ${props => props.color};
  border-radius: var(--asharyu-radius-delicate);
  margin-bottom: var(--asharyu-spacing-fine);
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
`;

const TokenInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  span {
    font-size: var(--asharyu-font-semantic-body2);
    font-weight: 600;
    color: var(--asharyu-color-semantic-text);
  }

  code {
    font-family: var(--asharyu-font-family-mono);
    font-size: 0.72rem;
    color: var(--asharyu-color-semantic-info-soft);
    word-break: break-all;
  }
`;

const ColorScaleGroup = styled.div`
  margin-bottom: var(--asharyu-spacing-base);
  background: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  border-radius: var(--asharyu-radius-gentle);
  padding: var(--asharyu-spacing-base);
`;

const ScaleRow = styled.div`
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: var(--asharyu-spacing-fine);
  margin-top: var(--asharyu-spacing-compact);

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(110px, 1fr));
  }
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const ScaleItem = styled.div<{ bg: string }>`
  height: 56px;
  background: ${props => props.bg};
  border-radius: var(--asharyu-radius-delicate);
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
  padding: var(--asharyu-spacing-compact);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  cursor: pointer;
  transition: var(--asharyu-interaction-flow-sang-saeng);

  &:hover {
    transform: scale(1.03);
    box-shadow: var(--asharyu-elevation-dam-muk);
  }

  small {
    font-size: 0.68rem;
    font-family: var(--asharyu-font-family-mono);
    background: rgba(0, 0, 0, 0.4);
    color: #ffffff;
    padding: 2px 4px;
    border-radius: 2px;
    width: fit-content;
  }
`;

/* Spacing Visualizer */
const SpacingList = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--asharyu-spacing-fine);
`;

const SpacingRow = styled.div`
  display: flex;
  align-items: center;
  gap: var(--asharyu-spacing-base);
  padding: var(--asharyu-spacing-fine) var(--asharyu-spacing-base);
  background: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  border-radius: var(--asharyu-radius-gentle);
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  overflow: hidden;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--asharyu-spacing-compact);
  }
`;

const SpacingLabel = styled.div`
  width: 140px;
  flex-shrink: 0;
  font-family: var(--asharyu-font-family-mono);
  font-size: var(--asharyu-font-semantic-caption);
  font-weight: 600;

  @media (max-width: 600px) {
    width: 100%;
  }
`;

const SpacingBar = styled.div<{ widthRem: string }>`
  height: 16px;
  width: calc(${props => props.widthRem} * 2);
  max-width: 100%;
  min-width: 6px;
  background-color: var(--asharyu-color-semantic-action-primary);
  border-radius: var(--asharyu-radius-delicate);
  transition: width 0.3s ease;
`;

/* Radius Visualizer */
const RadiusGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 140px), 1fr));
  gap: var(--asharyu-spacing-base);
`;

const RadiusBox = styled.div<{ r: string }>`
  height: 110px;
  background: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  border: var(--asharyu-stroke-weight-fine) solid
    var(--asharyu-color-semantic-action-primary);
  border-radius: ${props => props.r};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  text-align: center;
  box-shadow: var(--asharyu-elevation-dam-muk);

  span {
    font-size: var(--asharyu-font-semantic-body2);
    font-weight: 700;
  }
  code {
    font-family: var(--asharyu-font-family-mono);
    font-size: 0.72rem;
    color: var(--asharyu-color-semantic-info-soft);
  }
`;

/* Elevation Visualizer */
const ElevationGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr));
  gap: var(--asharyu-spacing-wide);

  @media (max-width: 768px) {
    gap: var(--asharyu-spacing-base);
  }
`;

const ElevationCard = styled.div<{ shadow: string }>`
  padding: var(--asharyu-spacing-void);
  background: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  border-radius: var(--asharyu-radius-gentle);
  box-shadow: ${props => props.shadow};
  transition: var(--asharyu-interaction-flow-sang-saeng);

  &:hover {
    transform: translateY(-3px);
  }

  h4 {
    font-family: var(--asharyu-font-family-serif);
    font-size: var(--asharyu-font-semantic-body1);
    margin: 0 0 6px 0;
  }
  p {
    font-size: var(--asharyu-font-semantic-caption);
    color: var(--asharyu-color-semantic-info-soft);
    margin: 0;
  }
`;

/* Table with responsive horizontal scroll wrapper */
const TableResponsiveWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
  border-radius: var(--asharyu-radius-gentle);
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  box-shadow: var(--asharyu-elevation-dam-muk);
  background: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  -webkit-overflow-scrolling: touch;

  &::-webkit-scrollbar {
    height: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: var(--asharyu-color-semantic-stroke);
    border-radius: var(--asharyu-radius-delicate);
  }
`;

const Table = styled.table`
  width: 100%;
  min-width: 580px;
  border-collapse: collapse;
  background: transparent;

  th,
  td {
    text-align: left;
    padding: var(--asharyu-spacing-moderate);
    border-bottom: var(--asharyu-stroke-weight-sharp) solid
      var(--asharyu-color-semantic-border-primary);
  }
  th {
    font-size: var(--asharyu-font-semantic-caption);
    color: var(--asharyu-color-semantic-info-soft);
    text-transform: uppercase;
  }
  td {
    font-size: var(--asharyu-font-semantic-body2);
  }
  tr:last-child td {
    border-bottom: none;
  }
`;

const CopyToast = styled.div<{ visible: boolean }>`
  position: fixed;
  bottom: 24px;
  right: 24px;
  background: var(--asharyu-color-semantic-text);
  color: var(--asharyu-color-semantic-background);
  padding: var(--asharyu-spacing-fine) var(--asharyu-spacing-base);
  border-radius: var(--asharyu-radius-gentle);
  box-shadow: var(--asharyu-elevation-jung-muk);
  font-size: var(--asharyu-font-semantic-caption);
  font-weight: 600;
  opacity: ${props => (props.visible ? 1 : 0)};
  transform: ${props => (props.visible ? 'translateY(0)' : 'translateY(10px)')};
  transition: all 0.25s ease;
  pointer-events: none;
  z-index: var(--asharyu-z-index-max);
`;

const TokenContents: React.FC = () => {
  const [toastMsg, setToastMsg] = useState('');
  const [isToastVisible, setIsToastVisible] = useState(false);
  const { t } = useI18n();

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setToastMsg(`${t.tokensPage.copiedToast}: ${text}`);
    setIsToastVisible(true);
    setTimeout(() => setIsToastVisible(false), 1800);
  };

  return (
    <Container>
      <Header>
        <PageTitle>{t.tokensPage.title} (v2.1)</PageTitle>
        <PageSubtitle>{t.tokensPage.subtitle}</PageSubtitle>
      </Header>

      {/* 1. Theme Base */}
      <Section>
        <SectionTitle>☯️ Theme Base (Yin-Yang)</SectionTitle>
        <SectionDescription>
          {t.aboutPage.yinYangText}
        </SectionDescription>
        <TokenGrid>
          <TokenCard
            onClick={() =>
              copyToClipboard('var(--asharyu-color-semantic-background)')
            }
          >
            <Swatch color="var(--asharyu-color-semantic-background)" />
            <TokenInfo>
              <span>Background</span>
              <code>--asharyu-color-semantic-background</code>
            </TokenInfo>
          </TokenCard>
          <TokenCard
            onClick={() =>
              copyToClipboard('var(--asharyu-color-semantic-text)')
            }
          >
            <Swatch color="var(--asharyu-color-semantic-text)" />
            <TokenInfo>
              <span>Text Primary</span>
              <code>--asharyu-color-semantic-text</code>
            </TokenInfo>
          </TokenCard>
          <TokenCard
            onClick={() =>
              copyToClipboard('var(--asharyu-color-semantic-stroke)')
            }
          >
            <Swatch color="var(--asharyu-color-semantic-stroke)" />
            <TokenInfo>
              <span>Sword Stroke (묵선)</span>
              <code>--asharyu-color-semantic-stroke</code>
            </TokenInfo>
          </TokenCard>
        </TokenGrid>
      </Section>

      {/* 2. Wu Xing (Primary Semantic) */}
      <Section>
        <SectionTitle>✵ {t.tokensPage.colorSemanticTitle}</SectionTitle>
        <SectionDescription>{t.tokensPage.colorSemanticDesc}</SectionDescription>

        {[
          {
            name: `木 (Wood) — ${t.concept.roles.wood}`,
            key: 'action',
            desc: t.aboutPage.wuxingWoodDesc,
          },
          {
            name: `火 (Fire) — ${t.concept.roles.fire}`,
            key: 'danger',
            desc: t.aboutPage.wuxingFireDesc,
          },
          {
            name: `土 (Earth) — ${t.concept.roles.earth}`,
            key: 'surface',
            desc: t.aboutPage.wuxingEarthDesc,
          },
          {
            name: `金 (Metal) — ${t.concept.roles.metal}`,
            key: 'border',
            desc: t.aboutPage.wuxingMetalDesc,
          },
          {
            name: `水 (Water) — ${t.concept.roles.water}`,
            key: 'info',
            desc: t.aboutPage.wuxingWaterDesc,
          },
        ].map(elem => (
          <ColorScaleGroup key={elem.key}>
            <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>
              {elem.name}
            </div>
            <small
              style={{
                color: 'var(--asharyu-color-semantic-info-soft)',
                fontSize: '0.8rem',
              }}
            >
              {elem.desc}
            </small>
            <ScaleRow>
              {['subtle', 'soft', 'primary', 'deep', 'sharp'].map(step => (
                <ScaleItem
                  key={step}
                  bg={`var(--asharyu-color-semantic-${elem.key}-${step})`}
                  onClick={() =>
                    copyToClipboard(
                      `var(--asharyu-color-semantic-${elem.key}-${step})`
                    )
                  }
                >
                  <small>{step}</small>
                </ScaleItem>
              ))}
            </ScaleRow>
          </ColorScaleGroup>
        ))}
      </Section>

      {/* 3. Intermediate Colors (Secondary Status) */}
      <Section>
        <SectionTitle>🌿 Intermediate Palette (五間色)</SectionTitle>
        <SectionDescription>{t.tokensPage.colorScaleDesc}</SectionDescription>
        <TokenGrid>
          <TokenCard
            onClick={() =>
              copyToClipboard(
                'var(--asharyu-color-semantic-status-success-primary)'
              )
            }
          >
            <Swatch color="var(--asharyu-color-semantic-status-success-primary)" />
            <TokenInfo>
              <span>녹(綠, Nok) — {t.concept.roles.nok}</span>
              <code>--asharyu-color-semantic-status-success-primary</code>
            </TokenInfo>
          </TokenCard>
          <TokenCard
            onClick={() =>
              copyToClipboard(
                'var(--asharyu-color-semantic-status-alert-hover-primary)'
              )
            }
          >
            <Swatch color="var(--asharyu-color-semantic-status-alert-hover-primary)" />
            <TokenInfo>
              <span>홍(紅, Hong) — {t.concept.roles.hong}</span>
              <code>--asharyu-color-semantic-status-alert-hover-primary</code>
            </TokenInfo>
          </TokenCard>
          <TokenCard
            onClick={() =>
              copyToClipboard(
                'var(--asharyu-color-semantic-status-action-focus-primary)'
              )
            }
          >
            <Swatch color="var(--asharyu-color-semantic-status-action-focus-primary)" />
            <TokenInfo>
              <span>벽(碧, Byeok) — {t.concept.roles.byeok}</span>
              <code>--asharyu-color-semantic-status-action-focus-primary</code>
            </TokenInfo>
          </TokenCard>
          <TokenCard
            onClick={() =>
              copyToClipboard(
                'var(--asharyu-color-semantic-status-sub-surface-primary)'
              )
            }
          >
            <Swatch color="var(--asharyu-color-semantic-status-sub-surface-primary)" />
            <TokenInfo>
              <span>유황(硫黃, Yu) — {t.concept.roles.yuhwang}</span>
              <code>--asharyu-color-semantic-status-sub-surface-primary</code>
            </TokenInfo>
          </TokenCard>
          <TokenCard
            onClick={() =>
              copyToClipboard(
                'var(--asharyu-color-semantic-status-info-active-primary)'
              )
            }
          >
            <Swatch color="var(--asharyu-color-semantic-status-info-active-primary)" />
            <TokenInfo>
              <span>자(紫, Ja) — {t.concept.roles.ja}</span>
              <code>--asharyu-color-semantic-status-info-active-primary</code>
            </TokenInfo>
          </TokenCard>
        </TokenGrid>
      </Section>

      {/* 4. Spacing & Void */}
      <Section>
        <SectionTitle>🔲 {t.tokensPage.spacingTitle}</SectionTitle>
        <SectionDescription>{t.tokensPage.spacingDesc}</SectionDescription>
        <SpacingList>
          {[
            {
              name: 'compact',
              rem: '0.25rem',
              px: '4px',
              desc: '4px (Icon gap, badge)',
            },
            {
              name: 'fine',
              rem: '0.5rem',
              px: '8px',
              desc: '8px (Inline elements)',
            },
            {
              name: 'moderate',
              rem: '0.75rem',
              px: '12px',
              desc: '12px (Form controls & lists)',
            },
            {
              name: 'base',
              rem: '1rem',
              px: '16px',
              desc: '16px (Standard card padding)',
            },
            {
              name: 'void',
              rem: '1.5rem',
              px: '24px',
              desc: '24px (Hanji void breathing space)',
            },
            {
              name: 'wide',
              rem: '2rem',
              px: '32px',
              desc: '32px (Section internal gap)',
            },
            {
              name: 'spacious',
              rem: '3rem',
              px: '48px',
              desc: '48px (Large card & section spacing)',
            },
            {
              name: 'vast',
              rem: '4rem',
              px: '64px',
              desc: '64px (Page level hero spacing)',
            },
          ].map(s => (
            <SpacingRow
              key={s.name}
              onClick={() =>
                copyToClipboard(`var(--asharyu-spacing-${s.name})`)
              }
              style={{ cursor: 'pointer' }}
            >
              <SpacingLabel>
                {s.name} ({s.px})
              </SpacingLabel>
              <SpacingBar widthRem={s.rem} />
              <small
                style={{
                  color: 'var(--asharyu-color-semantic-info-soft)',
                  marginLeft: 'auto',
                }}
              >
                {s.desc}
              </small>
            </SpacingRow>
          ))}
        </SpacingList>
      </Section>

      {/* 5. Border Radius */}
      <Section>
        <SectionTitle>🔘 {t.tokensPage.radiusTitle}</SectionTitle>
        <SectionDescription>{t.tokensPage.radiusDesc}</SectionDescription>
        <RadiusGrid>
          {[
            { name: 'sharp', val: '0px', label: '0px (Sharp edge)' },
            { name: 'delicate', val: '0.25rem', label: '4px (Delicate)' },
            { name: 'gentle', val: '0.5rem', label: '8px (Gentle)' },
            { name: 'smooth', val: '0.75rem', label: '12px (Smooth)' },
            { name: 'prominent', val: '1rem', label: '16px (Prominent)' },
            { name: 'full', val: '9999px', label: 'Full (Taegeuk Circle)' },
          ].map(r => (
            <RadiusBox
              key={r.name}
              r={r.val}
              onClick={() => copyToClipboard(`var(--asharyu-radius-${r.name})`)}
              style={{ cursor: 'pointer' }}
            >
              <span>{r.name}</span>
              <code>{r.label}</code>
            </RadiusBox>
          ))}
        </RadiusGrid>
      </Section>

      {/* 6. Elevation & Depth */}
      <Section>
        <SectionTitle>🌫️ {t.tokensPage.elevationTitle}</SectionTitle>
        <SectionDescription>{t.tokensPage.elevationDesc}</SectionDescription>
        <ElevationGrid>
          {[
            {
              name: 'damMuk',
              varName: 'dam-muk',
              title: '담묵 (淡墨, Dam-muk)',
              desc: 'Hover lift, dropdown surfaces',
            },
            {
              name: 'jungMuk',
              varName: 'jung-muk',
              title: '중묵 (中墨, Jung-muk)',
              desc: 'Popovers, floating cards',
            },
            {
              name: 'nongMuk',
              varName: 'nong-muk',
              title: '농묵 (濃墨, Nong-muk)',
              desc: 'Modal dialogs, drawers',
            },
            {
              name: 'gukMuk',
              varName: 'guk-muk',
              title: '극묵 (極墨, Guk-muk)',
              desc: 'Top-level toasts & alerts',
            },
          ].map(e => (
            <ElevationCard
              key={e.name}
              shadow={`var(--asharyu-elevation-${e.varName})`}
              onClick={() =>
                copyToClipboard(`var(--asharyu-elevation-${e.varName})`)
              }
              style={{ cursor: 'pointer' }}
            >
              <h4>{e.title}</h4>
              <p>{e.desc}</p>
              <code
                style={{
                  display: 'block',
                  marginTop: '8px',
                  fontSize: '0.72rem',
                  fontFamily: 'var(--asharyu-font-family-mono)',
                  color: 'var(--asharyu-color-semantic-action-primary)',
                }}
              >
                --asharyu-elevation-{e.varName}
              </code>
            </ElevationCard>
          ))}
        </ElevationGrid>
      </Section>

      {/* 7. Typography */}
      <Section>
        <SectionTitle>✍️ {t.tokensPage.typographyTitle}</SectionTitle>
        <SectionDescription>{t.tokensPage.typographyDesc}</SectionDescription>
        <TableResponsiveWrapper>
          <Table>
            <thead>
              <tr>
                <th>Category</th>
                <th>Token Name</th>
                <th>Preview</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Family</td>
                <td>
                  <code>--asharyu-font-family-serif</code>
                </td>
                <td style={{ fontFamily: 'var(--asharyu-font-family-serif)' }}>
                  Batang / Noto Serif KR (Serif with traditional Hanji texture)
                </td>
              </tr>
              <tr>
                <td>Family</td>
                <td>
                  <code>--asharyu-font-family-sans</code>
                </td>
                <td style={{ fontFamily: 'var(--asharyu-font-family-sans)' }}>
                  Pretendard / Modern Sans-Serif with high UI legibility
                </td>
              </tr>
              <tr>
                <td>Family</td>
                <td>
                  <code>--asharyu-font-family-mono</code>
                </td>
                <td style={{ fontFamily: 'var(--asharyu-font-family-mono)' }}>
                  JetBrains Mono (Fixed-width code font)
                </td>
              </tr>
              {[
                {
                  weight: 'light',
                  val: '300',
                  name: 'Light (300) — Subtle brush stroke',
                },
                {
                  weight: 'regular',
                  val: '400',
                  name: 'Regular (400) — Standard body text',
                },
                {
                  weight: 'semibold',
                  val: '600',
                  name: 'SemiBold (600) — Emphasized titles',
                },
                {
                  weight: 'bold',
                  val: '700',
                  name: 'Bold (700) — Firm ink press',
                },
              ].map(w => (
                <tr key={w.weight}>
                  <td>Weight</td>
                  <td>
                    <code>--asharyu-font-weight-{w.weight}</code>
                  </td>
                  <td style={{ fontWeight: Number(w.val) }}>{w.name}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </TableResponsiveWrapper>
      </Section>

      {/* 8. Stroke & Texture */}
      <Section>
        <SectionTitle>🖌️ {t.tokensPage.strokeTitle}</SectionTitle>
        <SectionDescription>{t.tokensPage.strokeDesc}</SectionDescription>
        <TableResponsiveWrapper>
          <Table>
            <thead>
              <tr>
                <th>Weight</th>
                <th>Token Name</th>
                <th>Value & Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Sharp (0.5px)</td>
                <td>
                  <code>--asharyu-stroke-weight-sharp</code>
                </td>
                <td>0.5px (Sword edge demarcation)</td>
              </tr>
              <tr>
                <td>Fine (1px)</td>
                <td>
                  <code>--asharyu-stroke-weight-fine</code>
                </td>
                <td>1px (Standard divider)</td>
              </tr>
              <tr>
                <td>Heavy (3px)</td>
                <td>
                  <code>--asharyu-stroke-weight-heavy</code>
                </td>
                <td>3px (Active interaction accent)</td>
              </tr>
              <tr>
                <td>Bleed (Ink Diffusion)</td>
                <td>
                  <code>--asharyu-stroke-ink-bleed</code>
                </td>
                <td>blur(1.2px) (Soft watercolor bleeding)</td>
              </tr>
            </tbody>
          </Table>
        </TableResponsiveWrapper>
      </Section>

      {/* 9. Motion */}
      <Section>
        <SectionTitle>🌊 {t.tokensPage.motionTitle}</SectionTitle>
        <SectionDescription>{t.tokensPage.motionDesc}</SectionDescription>
        <TableResponsiveWrapper>
          <Table>
            <thead>
              <tr>
                <th>Pattern</th>
                <th>Token Name</th>
                <th>Recommended Context</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Sang-Saeng Flow</td>
                <td>
                  <code>--asharyu-interaction-flow-sang-saeng</code>
                </td>
                <td>Gentle hover, page transitions, organic state changes</td>
              </tr>
              <tr>
                <td>Sang-Geuk Decisive</td>
                <td>
                  <code>--asharyu-interaction-feedback-sang-geuk-decisive</code>
                </td>
                <td>Sharp button clicks, validation errors, dismissals</td>
              </tr>
              <tr>
                <td>Theme Bleed</td>
                <td>
                  <code>--asharyu-interaction-theme-bleed</code>
                </td>
                <td>Smooth ink diffusion during Yin-Yang dark/light mode toggle</td>
              </tr>
            </tbody>
          </Table>
        </TableResponsiveWrapper>
      </Section>

      <CopyToast visible={isToastVisible}>{toastMsg}</CopyToast>
    </Container>
  );
};

export default TokenContents;
