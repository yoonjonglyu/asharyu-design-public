import React, { useState } from 'react';
import styled from '@emotion/styled';
import { Navigation, NavigationItem } from 'asharyu-design-react';
import { useI18n } from '../../i18n/I18nContext';
import SpecCodeTabs from '../../components/common/SpecCodeTabs';
import SpecTable, { PropItem } from '../../components/common/SpecTable';

const Container = styled.div`
  max-width: 1040px;
  margin: 0 auto;
  color: var(--asharyu-color-semantic-text);
  font-family: var(--asharyu-font-family-sans);
  padding-bottom: var(--asharyu-spacing-vast);
`;

const Header = styled.header`
  padding: var(--asharyu-spacing-vast) 0 var(--asharyu-spacing-spacious);
  border-bottom: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-color-semantic-border-primary);
  margin-bottom: var(--asharyu-spacing-spacious);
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
  font-size: var(--asharyu-font-semantic-h1);
  font-family: var(--asharyu-font-family-serif);
  font-weight: 700;
  margin: 0 0 var(--asharyu-spacing-moderate) 0;
  line-height: var(--asharyu-font-line-height-tight);

  & span {
    color: var(--asharyu-color-semantic-action-primary);
  }
`;

const Subtitle = styled.p`
  font-size: var(--asharyu-font-semantic-h4);
  color: var(--asharyu-color-semantic-info-primary);
  line-height: var(--asharyu-font-line-height-relaxed);
  margin: 0;
  font-weight: 400;
  word-break: keep-all;
`;

const Section = styled.section`
  margin-bottom: var(--asharyu-spacing-vast);
`;

const SectionTitle = styled.h2`
  font-size: var(--asharyu-font-semantic-h2);
  font-family: var(--asharyu-font-family-serif);
  font-weight: 600;
  margin: 0 0 var(--asharyu-spacing-base) 0;
  display: flex;
  align-items: center;
  gap: var(--asharyu-spacing-compact);
`;

const SectionDesc = styled.p`
  font-size: var(--asharyu-font-semantic-body1);
  color: var(--asharyu-color-semantic-info-primary);
  line-height: var(--asharyu-font-line-height-normal);
  margin: 0 0 var(--asharyu-spacing-void) 0;
  word-break: keep-all;
`;

const DemoSurface = styled.div`
  padding: var(--asharyu-spacing-spacious);
  background-color: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  border-radius: var(--asharyu-radius-gentle);
  display: flex;
  flex-direction: column;
  gap: var(--asharyu-spacing-base);
  margin-bottom: var(--asharyu-spacing-void);
`;

const navPropsList: PropItem[] = [
  {
    name: 'label',
    type: 'string',
    defaultValue: '-',
    required: true,
    description: '네비게이션 탭의 명칭입니다.',
  },
  {
    name: 'active',
    type: 'boolean',
    defaultValue: 'false',
    description: '현재 탭의 활성화 여부입니다 (활성화 시 하단 묵선 애니메이션이 펼쳐집니다).',
  },
  {
    name: 'icon',
    type: 'ReactNode',
    defaultValue: '-',
    description: '탭 라벨 상단 또는 좌측에 배치되는 아이콘 슬롯입니다.',
  },
  {
    name: 'onClick',
    type: '() => void',
    defaultValue: '-',
    description: '탭 클릭 시 발생하는 콜백입니다.',
  },
];

const reactCodeSnippet = `import React, { useState } from 'react';
import { Navigation, NavigationItem } from 'asharyu-design-react';

export const MyNavBar = () => {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <Navigation>
      <NavigationItem
        icon={<span>🏛️</span>}
        label="기운 (Home)"
        active={activeTab === 'home'}
        onClick={() => setActiveTab('home')}
      />
      <NavigationItem
        icon={<span>🎨</span>}
        label="토큰 (Tokens)"
        active={activeTab === 'tokens'}
        onClick={() => setActiveTab('tokens')}
      />
      <NavigationItem
        icon={<span>📜</span>}
        label="스펙 (Specs)"
        active={activeTab === 'specs'}
        onClick={() => setActiveTab('specs')}
      />
      <NavigationItem
        icon={<span>☯️</span>}
        label="철학 (About)"
        active={activeTab === 'about'}
        onClick={() => setActiveTab('about')}
      />
    </Navigation>
  );
};`;

const webComponentCodeSnippet = `<!-- 1. 스크립트 및 스타일 로드 -->
<script type="module" src="asharyu-design-web/dist/index.es.js"></script>
<link rel="stylesheet" href="asharyu-design-web/dist/asharyu-design-web.css" />

<!-- 2. W3C Custom Element 선언적 사용 -->
<ash-navigation>
  <ash-nav-item label="홈" active="true"></ash-nav-item>
  <ash-nav-item label="디자인 토큰"></ash-nav-item>
  <ash-nav-item label="컴포넌트"></ash-nav-item>
</ash-navigation>

<script>
  const navItem = document.querySelector('ash-nav-item');
  navItem.addEventListener('select', (e) => {
    console.log('Selected:', e.detail.label);
  });
</script>`;

const specCodeSnippet = `import { ComponentSpec } from 'asharyu-design-web';

export const NavigationSpec: ComponentSpec<NavigationProps> = {
  name: 'ash-navigation',
  render: (props) => <nav className="ash-navigation"><div className="ash-nav-inner">{props.children}</div></nav>,
};

export const NavigationItemSpec: ComponentSpec<NavigationItemProps> = {
  name: 'ash-nav-item',
  defaultProps: { active: false },
  render: (props, _state, ctx) => (
    <button className={cx(['ash-nav-item', props.active && 'ash-active'])} onClick={() => ctx.emit('select', { label: props.label })}>
      {props.icon && <span className="ash-nav-icon">{props.icon}</span>}
      <span className="ash-nav-label">{props.label}</span>
      <div className="ash-nav-ink-line" />
    </button>
  ),
};`;

const NavigationContents: React.FC = () => {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState('home');

  return (
    <Container>
      <Header>
        <Badge>{t.componentShowcase.badge} • NAVIGATION SPEC</Badge>
        <Title>
          {t.componentShowcase.navTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.componentShowcase.navSubtitle}
        </Subtitle>
      </Header>

      {/* 1. Live Interactive Demo */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionVariants}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionVariantsDesc}
        </SectionDesc>

        <DemoSurface>
          <Navigation>
            <NavigationItem
              icon={<span style={{ fontSize: '1.1rem' }}>🏛️</span>}
              label="기운 (Home)"
              active={activeTab === 'home'}
              onClick={() => setActiveTab('home')}
            />
            <NavigationItem
              icon={<span style={{ fontSize: '1.1rem' }}>🎨</span>}
              label="토큰 (Tokens)"
              active={activeTab === 'tokens'}
              onClick={() => setActiveTab('tokens')}
            />
            <NavigationItem
              icon={<span style={{ fontSize: '1.1rem' }}>📜</span>}
              label="스펙 (Specs)"
              active={activeTab === 'specs'}
              onClick={() => setActiveTab('specs')}
            />
            <NavigationItem
              icon={<span style={{ fontSize: '1.1rem' }}>☯️</span>}
              label="철학 (Philosophy)"
              active={activeTab === 'philosophy'}
              onClick={() => setActiveTab('philosophy')}
            />
          </Navigation>

          <div style={{ marginTop: '8px', fontSize: '0.85rem', color: 'var(--asharyu-color-semantic-info-primary)' }}>
            선택된 탭: <strong>{activeTab}</strong>
          </div>
        </DemoSurface>
      </Section>

      {/* 2. Code Comparison Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionCodeDesc}
        </SectionDesc>
        <SpecCodeTabs
          componentName="Navigation"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 3. Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionPropsDesc}
        </SectionDesc>
        <SpecTable items={navPropsList} />
      </Section>
    </Container>
  );
};

export default NavigationContents;
