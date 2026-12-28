import { dataTableCopy } from '../../features/docs/DataTableContents';
import { dataChartCopy } from '../../features/docs/DataChartContents';
import { dataHeatmapCopy } from '../../features/docs/DataHeatmapContents';
import { treeViewCopy } from '../../features/docs/TreeViewContents';
import { notificationListCopy } from '../../features/docs/NotificationListContents';
import { multiSelectCopy } from '../../features/docs/MultiSelectContents';
import { commandPaletteCopy } from '../../features/docs/CommandPaletteContents';
import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import styled from '@emotion/styled';
import { Global, css } from '@emotion/react';
import { useI18n } from '../../i18n/I18nContext';
import { SupportedLang } from '../../i18n/translations';

const globalCardStyles = css`
  :root {
    --asharyu-surface-card: rgba(255, 255, 255, 0.88);
    --asharyu-surface-card-hover: rgba(255, 255, 255, 0.98);
    --asharyu-surface-card-border: var(--asharyu-color-semantic-border-primary);
  }
  [data-theme='dark'],
  [data-theme='yin'] {
    --asharyu-surface-card: rgba(22, 22, 26, 0.78);
    --asharyu-surface-card-hover: rgba(30, 30, 35, 0.92);
    --asharyu-surface-card-border: rgba(255, 255, 255, 0.12);
  }
`;

const SkipLink = styled.a`
  position: absolute;
  top: -100px;
  left: var(--asharyu-spacing-base);
  padding: 10px 18px;
  background-color: var(--asharyu-color-semantic-text);
  color: var(--asharyu-color-semantic-background);
  font-weight: 700;
  font-size: var(--asharyu-font-semantic-body2);
  border-radius: var(--asharyu-radius-gentle);
  z-index: 10000;
  text-decoration: none;
  box-shadow: var(--asharyu-elevation-nong-muk);
  transition: top 0.2s ease-in-out;

  &:focus {
    top: var(--asharyu-spacing-base);
    outline: 2px solid var(--asharyu-color-semantic-action-primary);
    outline-offset: 2px;
  }
`;

const Container = styled.div`
  [data-theme='dark'] &, [data-theme='yin'] & {
    --asharyu-color-semantic-info-primary: var(--asharyu-color-semantic-info-sharp);
    --asharyu-color-semantic-info-soft: var(--asharyu-color-semantic-info-sharp);
  }

  display: flex;
  width: 100%;
  min-height: 100vh;
  margin: 0 auto;
  background-color: var(--asharyu-color-semantic-background);
  background-image: repeating-linear-gradient(
    103deg, transparent 0 var(--asharyu-spacing-compact),
    color-mix(in srgb, var(--asharyu-color-semantic-text) 1.5%, transparent) var(--asharyu-spacing-compact) calc(var(--asharyu-spacing-compact) + var(--asharyu-stroke-weight-sharp))
  );
  color: var(--asharyu-color-semantic-text);
  transition: var(--asharyu-interaction-flow-sang-saeng);

  @media (max-width: 900px) {
    flex-direction: column;
  }
`;

const Sidebar = styled.aside`
  width: 290px;
  min-width: 290px;
  padding: var(--asharyu-spacing-void) var(--asharyu-spacing-base);
  border-right: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
  background-color: var(--asharyu-color-semantic-background);
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
  z-index: var(--asharyu-z-index-sticky);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-sizing: border-box;

  /* Custom subtle scrollbar */
  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-thumb {
    background: var(--asharyu-color-semantic-border-primary);
    border-radius: 4px;
  }

  @media (max-width: 900px) {
    width: 100%;
    min-width: 100%;
    height: auto;
    position: relative;
    border-right: none;
    border-bottom: var(--asharyu-stroke-weight-sharp) solid
      var(--asharyu-color-semantic-border-primary);
    padding: var(--asharyu-spacing-base);
  }
`;

const Content = styled.main`
  flex: 1;
  min-width: 0;
  width: 100%;
  background-color: var(--asharyu-color-semantic-background);
  padding: var(--asharyu-spacing-vast) var(--asharyu-spacing-spacious);
  overflow-y: auto;
  max-width: 1240px;
  box-sizing: border-box;
  outline: none;

  & :is(h1, h2, p) {
    overflow-wrap: anywhere;
  }

  @media (max-width: 600px) {
    & h1 { --asharyu-font-semantic-h1: var(--asharyu-font-semantic-h3); }
    & h2 { --asharyu-font-semantic-h2: var(--asharyu-font-semantic-h4); }
  }

  @media (max-width: 900px) {
    padding: var(--asharyu-spacing-base);
  }
`;

const HeaderTop = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--asharyu-spacing-compact);
  margin-bottom: var(--asharyu-spacing-void);
  padding-bottom: var(--asharyu-spacing-moderate);
  border-bottom: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
`;

const BrandRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

const ControlsRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
`;

const LangSelect = styled.select`
  background: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  border-radius: var(--asharyu-radius-gentle);
  padding: 5px 8px;
  color: var(--asharyu-color-semantic-text);
  font-size: 0.75rem;
  font-family: var(--asharyu-font-family-sans);
  font-weight: 600;
  cursor: pointer;
  outline: none;
  flex: 1;
  max-width: 140px;
  transition: var(--asharyu-interaction-flow-sang-saeng);

  &:hover,
  &:focus-visible {
    border-color: var(--asharyu-color-semantic-action-primary);
    box-shadow: var(--asharyu-elevation-dam-muk);
    outline: 2px solid var(--asharyu-color-semantic-action-primary);
    outline-offset: 1px;
  }
`;

const Brand = styled(Link)`
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: var(--asharyu-spacing-compact);

  & .seal {
    width: 28px;
    height: 28px;
    background-color: var(--asharyu-color-semantic-danger-primary);
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--asharyu-font-family-serif);
    font-size: 0.95rem;
    font-weight: 700;
    border-radius: var(--asharyu-radius-delicate);
    box-shadow: 0 2px 6px rgba(201, 78, 68, 0.3);
  }

  & .name {
    font-family: var(--asharyu-font-family-serif);
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--asharyu-color-semantic-text);
    letter-spacing: -0.02em;
    display: flex;
    align-items: center;
    gap: 4px;

    & span {
      color: var(--asharyu-color-semantic-action-primary);
    }
  }

  & .version {
    font-size: 0.65rem;
    font-family: var(--asharyu-font-family-mono);
    color: var(--asharyu-color-semantic-info-soft);
    background-color: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
    border: var(--asharyu-stroke-weight-sharp) solid
      var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
    border-radius: var(--asharyu-radius-delicate);
    padding: 1px 5px;
    margin-left: 2px;
  }
`;

const ThemeButton = styled.button`
  background: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  border-radius: var(--asharyu-radius-gentle);
  padding: 5px 9px;
  color: var(--asharyu-color-semantic-text);
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  white-space: nowrap;
  transition: var(--asharyu-interaction-flow-sang-saeng);

  &:hover,
  &:focus-visible {
    border-color: var(--asharyu-color-semantic-action-primary);
    box-shadow: var(--asharyu-elevation-dam-muk);
    outline: 2px solid var(--asharyu-color-semantic-action-primary);
    outline-offset: 1px;
  }
`;

const MobileMenuBtn = styled.button`
  display: none;
  background: none;
  border: none;
  color: var(--asharyu-color-semantic-text);
  font-size: 1.5rem;
  cursor: pointer;

  @media (max-width: 900px) {
    display: block;
  }
`;

const Nav = styled.nav<{ isOpen: boolean }>`
  @media (max-width: 900px) {
    display: ${props => (props.isOpen ? 'block' : 'none')};
  }
`;

const Group = styled.div`
  margin-bottom: var(--asharyu-spacing-base);
`;

const GroupLabel = styled.div`
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--asharyu-color-semantic-info-soft);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 4px var(--asharyu-spacing-moderate);
  margin-bottom: 4px;
`;

const NavLinkStyled = styled(Link, {
  shouldForwardProp: (prop) => prop !== 'active',
})<{ active: boolean }>`
  display: flex;
  align-items: center;
  gap: var(--asharyu-spacing-compact);
  padding: 7px var(--asharyu-spacing-moderate);
  font-size: var(--asharyu-font-semantic-body2);
  font-weight: ${props => (props.active ? '700' : '500')};
  color: ${props =>
    props.active
      ? 'var(--asharyu-color-semantic-action-primary)'
      : 'var(--asharyu-color-semantic-text)'};
  background-color: ${props =>
    props.active ? 'rgba(53, 114, 133, 0.08)' : 'transparent'};
  border-left: ${props =>
    props.active
      ? '3px solid var(--asharyu-color-semantic-action-primary)'
      : '3px solid transparent'};
  border-radius: 0 var(--asharyu-radius-gentle) var(--asharyu-radius-gentle) 0;
  text-decoration: none;
  transition: var(--asharyu-interaction-flow-sang-saeng);

  & .icon {
    font-size: 1rem;
    opacity: ${props => (props.active ? '1' : '0.7')};
  }

  &:hover {
    background-color: rgba(53, 114, 133, 0.06);
    color: var(--asharyu-color-semantic-action-primary);
  }
`;

const FreeBlocksLink = styled.a`
  display: flex; align-items: center; gap: var(--asharyu-spacing-compact);
  padding: 7px var(--asharyu-spacing-moderate);
  border-left: 3px solid transparent; border-radius: 0 var(--asharyu-radius-gentle) var(--asharyu-radius-gentle) 0;
  font-size: var(--asharyu-font-semantic-body2); font-weight: 500;
  color: var(--asharyu-color-semantic-text); text-decoration: none;
  &:hover, &:focus-visible { color: var(--asharyu-color-semantic-action-primary); text-decoration: underline; }
`;

const FooterBox = styled.div`
  padding-top: var(--asharyu-spacing-base);
  border-top: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.75rem;
  color: var(--asharyu-color-semantic-info-soft);

  & a {
    color: inherit;
    text-decoration: none;
    font-weight: 600;
    &:hover,
    &:focus-visible {
      color: var(--asharyu-color-semantic-action-primary);
      text-decoration: underline;
    }
  }

  @media (max-width: 900px) {
    display: none;
  }
`;

const MobileNavFooter = styled.div`
  display: none;
  padding-top: var(--asharyu-spacing-base);
  border-top: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
  justify-content: space-between;
  align-items: center;
  font-size: 0.75rem;
  color: var(--asharyu-color-semantic-info-soft);

  & a {
    color: inherit;
    text-decoration: none;
    font-weight: 600;
    &:hover,
    &:focus-visible {
      color: var(--asharyu-color-semantic-action-primary);
    }
  }

  @media (max-width: 900px) {
    display: flex;
    margin-top: var(--asharyu-spacing-base);
  }
`;

const SiteFooter = styled.footer`
  margin-top: var(--asharyu-spacing-vast);
  padding: var(--asharyu-spacing-spacious) 0 var(--asharyu-spacing-base);
  border-top: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.8rem;
  color: var(--asharyu-color-semantic-info-soft);
  flex-wrap: wrap;
  gap: var(--asharyu-spacing-base);

  & a {
    color: inherit;
    text-decoration: none;
    font-weight: 600;
    &:hover,
    &:focus-visible {
      color: var(--asharyu-color-semantic-action-primary);
      text-decoration: underline;
    }
  }
`;

const repository = 'https://github.com/yoonjonglyu/asharyu-design-public';

const Layout: React.FC = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const { lang, setLang, t } = useI18n();

  useEffect(() => {
    const savedTheme =
      (localStorage.getItem('asharyu-theme') as 'light' | 'dark') ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light');
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  // Dynamic SEO & Open Graph meta updater based on active route and language
  useEffect(() => {
    let pageTitle = t.nav.systemTitle;
    let pageDesc = t.hero.subTitle;

    switch (location.pathname) {
      case '/':
        pageTitle = `${t.nav.systemTitle} | 雅使流`;
        pageDesc = t.hero.subTitle;
        break;
      case '/about':
        pageTitle = `${t.nav.philosophy} | ${t.nav.systemTitle}`;
        pageDesc = t.aboutPage.heroDesc;
        break;
      case '/docs':
        pageTitle = `${t.nav.overview} | ${t.nav.systemTitle}`;
        pageDesc = t.docsOverview.subtitle;
        break;
      case '/docs/tokens':
        pageTitle = `${t.nav.tokens} | ${t.nav.systemTitle}`;
        pageDesc = t.tokensPage.subtitle;
        break;
      case '/docs/integration':
        pageTitle = `${t.nav.figmaAi} | ${t.nav.systemTitle}`;
        pageDesc = t.integrationPage.subtitle;
        break;
      case '/docs/button':
        pageTitle = `${t.nav.button} | ${t.nav.systemTitle}`;
        pageDesc = t.componentShowcase.buttonSubtitle;
        break;
      case '/docs/card':
        pageTitle = `${t.nav.card} | ${t.nav.systemTitle}`;
        pageDesc = t.componentShowcase.cardSubtitle;
        break;
      case '/docs/modal':
        pageTitle = `${t.nav.modal} | ${t.nav.systemTitle}`;
        pageDesc = t.componentShowcase.modalSubtitle;
        break;
      case '/docs/input':
        pageTitle = `${t.nav.input} | ${t.nav.systemTitle}`;
        pageDesc = t.componentShowcase.inputSubtitle;
        break;
      case '/docs/navigation':
        pageTitle = `${t.nav.navigation} | ${t.nav.systemTitle}`;
        pageDesc = t.componentShowcase.navSubtitle;
        break;
      case '/docs/badge':
        pageTitle = `${t.nav.badge} | ${t.nav.systemTitle}`;
        pageDesc = t.componentShowcase.badgeSubtitle;
        break;
      case '/docs/tag':
        pageTitle = `${t.nav.tag} | ${t.nav.systemTitle}`;
        pageDesc = t.componentShowcase.tagSubtitle;
        break;
      case '/docs/loading':
        pageTitle = `${t.nav.loading} | ${t.nav.systemTitle}`;
        pageDesc = t.componentShowcase.loadingSubtitle;
        break;
      case '/docs/alert':
        pageTitle = `${t.nav.alert} | ${t.nav.systemTitle}`;
        pageDesc = t.componentShowcase.alertSubtitle;
        break;
      case '/docs/avatar':
        pageTitle = `${t.nav.avatar} | ${t.nav.systemTitle}`;
        pageDesc = t.componentShowcase.avatarSubtitle;
        break;
      case '/docs/accordion':
        pageTitle = `${t.nav.accordion} | ${t.nav.systemTitle}`;
        pageDesc = t.componentShowcase.accordionSubtitle;
        break;
      case '/docs/checkbox':
        pageTitle = `${t.nav.checkbox} | ${t.nav.systemTitle}`;
        pageDesc = t.componentShowcase.checkboxSubtitle;
        break;
      case '/docs/radio':
        pageTitle = `${t.nav.radio} | ${t.nav.systemTitle}`;
        pageDesc = t.componentShowcase.radioSubtitle;
        break;
      case '/docs/switch':
        pageTitle = `${t.nav.switch} | ${t.nav.systemTitle}`;
        pageDesc = t.componentShowcase.switchSubtitle;
        break;
      case '/docs/select':
        pageTitle = `${t.nav.select} | ${t.nav.systemTitle}`;
        pageDesc = t.componentShowcase.selectSubtitle;
        break;
      case '/docs/command-palette':
        pageTitle = commandPaletteCopy[lang].title + ' | ' + t.nav.systemTitle;
        pageDesc = commandPaletteCopy[lang].intro;
        break;
      case '/docs/notification-list':
        pageTitle = notificationListCopy[lang].title + ' | ' + t.nav.systemTitle;
        pageDesc = notificationListCopy[lang].intro;
        break;
      case '/docs/multi-select':
        pageTitle = multiSelectCopy[lang].title + ' | ' + t.nav.systemTitle;
        pageDesc = multiSelectCopy[lang].intro;
        break;
      case '/docs/tree-view':
        pageTitle = treeViewCopy[lang].title + ' | ' + t.nav.systemTitle;
        pageDesc = treeViewCopy[lang].intro;
        break;
      case '/docs/data-chart':
        pageTitle = dataChartCopy[lang].title + ' | ' + t.nav.systemTitle;
        pageDesc = dataChartCopy[lang].intro;
        break;
      case '/docs/data-heatmap':
        pageTitle = dataHeatmapCopy[lang].title + ' | ' + t.nav.systemTitle;
        pageDesc = dataHeatmapCopy[lang].intro;
        break;
      case '/docs/data-table':
        pageTitle = dataTableCopy[lang].title + ' | ' + t.nav.systemTitle;
        pageDesc = dataTableCopy[lang].intro;
        break;
      case '/docs/slider':
        pageTitle = `${t.nav.slider} | ${t.nav.systemTitle}`;
        pageDesc = t.componentShowcase.sliderSubtitle;
        break;
      case '/docs/textarea':
        pageTitle = `${t.nav.textarea} | ${t.nav.systemTitle}`;
        pageDesc = t.componentShowcase.textareaSubtitle;
        break;
      case '/docs/textfield':
        pageTitle = `${t.nav.textfield} | ${t.nav.systemTitle}`;
        pageDesc = t.componentShowcase.textfieldSubtitle;
        break;
      case '/docs/toast':
        pageTitle = `${t.nav.toast} | ${t.nav.systemTitle}`;
        pageDesc = t.componentShowcase.toastSubtitle;
        break;
      case '/docs/progress':
        pageTitle = `${t.nav.progress} | ${t.nav.systemTitle}`;
        pageDesc = t.componentShowcase.progressSubtitle;
        break;
      case '/docs/tooltip':
        pageTitle = `${t.nav.tooltip} | ${t.nav.systemTitle}`;
        pageDesc = t.componentShowcase.tooltipSubtitle;
        break;
      case '/docs/popover':
        pageTitle = `${t.nav.popover} | ${t.nav.systemTitle}`;
        pageDesc = t.componentShowcase.popoverSubtitle;
        break;
      case '/docs/divider':
        pageTitle = `${t.nav.divider} | ${t.nav.systemTitle}`;
        pageDesc = t.foundations.dividerSubtitle;
        break;
      case '/docs/typography':
        pageTitle = `${t.nav.typography} | ${t.nav.systemTitle}`;
        pageDesc = t.foundations.typographySubtitle;
        break;
      case '/docs/field':
        pageTitle = `${t.nav.field} | ${t.nav.systemTitle}`;
        pageDesc = t.componentShowcase.fieldSubtitle;
        break;
      case '/docs/surface':
        pageTitle = `${t.nav.surface} | ${t.nav.systemTitle}`;
        pageDesc = t.foundations.surfaceSubtitle;
        break;
      case '/docs/box':
        pageTitle = `${t.nav.box} | ${t.nav.systemTitle}`;
        pageDesc = t.foundations.boxSubtitle;
        break;
      default:
        pageTitle = `${t.nav.systemTitle}`;
    }

    document.title = pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', pageDesc);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', pageTitle);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', pageDesc);

    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute('content', pageTitle);

    const twitterDesc = document.querySelector('meta[name="twitter:description"]');
    if (twitterDesc) twitterDesc.setAttribute('content', pageDesc);
  }, [location.pathname, lang, t]);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('asharyu-theme', nextTheme);
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <Global styles={globalCardStyles} />
      <Container>
      <SkipLink href="#main-content">{t.nav.skipLink}</SkipLink>
      <Sidebar aria-label={t.nav.systemTitle}>
        <div>
          <HeaderTop>
            <BrandRow>
              <Brand to="/" onClick={closeMenu} aria-label={`${t.nav.systemTitle} ${t.nav.home}`}>
                <div className="seal" aria-hidden="true">雅</div>
                <div className="name">
                  Asharyu<span>Design</span>
                  <span className="version">v2.1</span>
                </div>
              </Brand>
              <MobileMenuBtn
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={isMenuOpen ? t.nav.menuClose : t.nav.menuOpen}
                aria-expanded={isMenuOpen}
                aria-controls="main-sidebar-nav"
              >
                <span aria-hidden="true">{isMenuOpen ? '✕' : '☰'}</span>
              </MobileMenuBtn>
            </BrandRow>

            <ControlsRow>
              <LangSelect
                value={lang}
                onChange={(e) => setLang(e.target.value as SupportedLang)}
                aria-label="Language Selector"
              >
                <option value="en">🇺🇸 English</option>
                <option value="ko">🇰🇷 한국어</option>
                <option value="zh-TW">🇹🇼 繁體中文</option>
                <option value="ja">🇯🇵 日本語</option>
              </LangSelect>

              <ThemeButton
                onClick={toggleTheme}
                title={theme === 'light' ? t.nav.themeToggleLight : t.nav.themeToggleDark}
                aria-label={theme === 'light' ? t.nav.themeToggleLight : t.nav.themeToggleDark}
                role="switch"
                aria-checked={theme === 'dark'}
              >
                <span aria-hidden="true">{theme === 'light' ? '☯️' : '🌙'}</span>
                <span>{theme === 'light' ? 'Light' : 'Dark'}</span>
              </ThemeButton>
            </ControlsRow>
          </HeaderTop>

          <Nav id="main-sidebar-nav" isOpen={isMenuOpen} aria-label={t.nav.systemTitle}>
            <Group>
              <GroupLabel id="nav-group-overview">{t.nav.groupOverview}</GroupLabel>
              <NavLinkStyled to="/" active={location.pathname === '/'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">🏛️</span>
                <span>{t.nav.home}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs" active={location.pathname === '/docs'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">📜</span>
                <span>{t.nav.overview}</span>
              </NavLinkStyled>
              <FreeBlocksLink href="/blocks/" onClick={closeMenu}>
                <span aria-hidden="true">◇</span>
                <span>{{ en: "Free Blocks", ko: "무료 블록", ja: "無料ブロック", "zh-TW": "免費區塊" }[lang]}</span>
              </FreeBlocksLink>
              <NavLinkStyled to="/about" active={location.pathname === '/about'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">☯️</span>
                <span>{t.nav.philosophy}</span>
              </NavLinkStyled>
            </Group>

            <Group>
              <GroupLabel id="nav-group-foundation">{t.nav.groupFoundation}</GroupLabel>
              <NavLinkStyled to="/docs/tokens" active={location.pathname === '/docs/tokens'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">🎨</span>
                <span>{t.nav.tokens}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/integration" active={location.pathname === '/docs/integration'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">🤖</span>
                <span>{t.nav.figmaAi}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/typography" active={location.pathname === '/docs/typography'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">🔤</span>
                <span>{t.nav.typography}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/divider" active={location.pathname === '/docs/divider'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">📏</span>
                <span>{t.nav.divider}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/surface" active={location.pathname === '/docs/surface'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">🏞️</span>
                <span>{t.nav.surface}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/box" active={location.pathname === '/docs/box'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">📦</span>
                <span>{t.nav.box}</span>
              </NavLinkStyled>
            </Group>

            <Group>
              <GroupLabel id="nav-group-components">{t.nav.groupComponents}</GroupLabel>
              <NavLinkStyled to="/docs/button" active={location.pathname === '/docs/button'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">🔘</span>
                <span>{t.nav.button}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/card" active={location.pathname === '/docs/card'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">🎴</span>
                <span>{t.nav.card}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/badge" active={location.pathname === '/docs/badge'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">🏷️</span>
                <span>{t.nav.badge}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/tag" active={location.pathname === '/docs/tag'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">🔖</span>
                <span>{t.nav.tag}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/avatar" active={location.pathname === '/docs/avatar'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">🪪</span>
                <span>{t.nav.avatar}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/accordion" active={location.pathname === '/docs/accordion'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">📜</span>
                <span>{t.nav.accordion}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/input" active={location.pathname === '/docs/input'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">⌨️</span>
                <span>{t.nav.input}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/textarea" active={location.pathname === '/docs/textarea'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">✍️</span>
                <span>{t.nav.textarea}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/textfield" active={location.pathname === '/docs/textfield'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">📋</span>
                <span>{t.nav.textfield}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/field" active={location.pathname === '/docs/field'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">🔲</span>
                <span>{t.nav.field}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/select" active={location.pathname === '/docs/select'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">🔽</span>
                <span>{t.nav.select}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/command-palette" active={location.pathname === '/docs/command-palette'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">⌕</span>
                <span>{commandPaletteCopy[lang].title}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/data-table" active={location.pathname === '/docs/data-table'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">▦</span>
                <span>{dataTableCopy[lang].title}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/data-chart" active={location.pathname === '/docs/data-chart'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">▥</span>
                <span>{dataChartCopy[lang].title}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/data-heatmap" active={location.pathname === '/docs/data-heatmap'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">▦</span>
                <span>{dataHeatmapCopy[lang].title}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/tree-view" active={location.pathname === '/docs/tree-view'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">↳</span>
                <span>{treeViewCopy[lang].title}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/notification-list" active={location.pathname === '/docs/notification-list'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">✉</span>
                <span>{notificationListCopy[lang].title}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/multi-select" active={location.pathname === '/docs/multi-select'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">☷</span>
                <span>{multiSelectCopy[lang].title}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/checkbox" active={location.pathname === '/docs/checkbox'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">☑️</span>
                <span>{t.nav.checkbox}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/radio" active={location.pathname === '/docs/radio'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">🔘</span>
                <span>{t.nav.radio}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/switch" active={location.pathname === '/docs/switch'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">⚡</span>
                <span>{t.nav.switch}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/slider" active={location.pathname === '/docs/slider'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">🎚️</span>
                <span>{t.nav.slider}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/alert" active={location.pathname === '/docs/alert'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">📢</span>
                <span>{t.nav.alert}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/toast" active={location.pathname === '/docs/toast'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">🍞</span>
                <span>{t.nav.toast}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/loading" active={location.pathname === '/docs/loading'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">🌀</span>
                <span>{t.nav.loading}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/progress" active={location.pathname === '/docs/progress'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">📈</span>
                <span>{t.nav.progress}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/modal" active={location.pathname === '/docs/modal'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">🪟</span>
                <span>{t.nav.modal}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/tooltip" active={location.pathname === '/docs/tooltip'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">💬</span>
                <span>{t.nav.tooltip}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/popover" active={location.pathname === '/docs/popover'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">🪟</span>
                <span>{t.nav.popover}</span>
              </NavLinkStyled>
              <NavLinkStyled to="/docs/navigation" active={location.pathname === '/docs/navigation'} onClick={closeMenu}>
                <span className="icon" aria-hidden="true">🌊</span>
                <span>{t.nav.navigation}</span>
              </NavLinkStyled>
            </Group>

            <MobileNavFooter>
              <span>Asharyu System</span>
              <a href={repository} target="_blank" rel="noreferrer">GitHub ↗</a>
            </MobileNavFooter>
          </Nav>
        </div>

        <FooterBox>
          <span>Asharyu System</span>
          <a href={repository} target="_blank" rel="noreferrer">GitHub ↗</a>
        </FooterBox>
      </Sidebar>

      <Content id="main-content" tabIndex={-1}>
        <Outlet />
        <SiteFooter>
          <div>{t.footer.copyright}</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--asharyu-spacing-base)' }}>
            <a href="https://docs.ryuislabs.com/storybook/" target="_blank" rel="noreferrer">Storybook ↗</a>
            <a href={repository} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a
              href="https://www.npmjs.com/package/asharyu-design-token"
              target="_blank"
              rel="noreferrer"
            >
              npm ↗
            </a>
          </div>
        </SiteFooter>
      </Content>
    </Container>
    </>
  );
};

export default Layout;
