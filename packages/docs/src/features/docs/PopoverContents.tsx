import React, { useState } from 'react';
import styled from '@emotion/styled';
import { Popover, Button } from 'asharyu-design-react';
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

const BadgeTag = styled.span`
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
  padding: var(--asharyu-spacing-vast) var(--asharyu-spacing-spacious);
  background-color: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  border-radius: var(--asharyu-radius-gentle);
  display: flex;
  flex-wrap: wrap;
  gap: var(--asharyu-spacing-vast);
  align-items: center;
  justify-content: center;
  margin-bottom: var(--asharyu-spacing-void);
  min-height: 220px;
`;

const popoverPropsList: PropItem[] = [
  {
    name: 'trigger',
    type: 'ReactNode',
    defaultValue: 'undefined',
    description: '팝오버를 열고 닫을 트리거 요소입니다.',
  },
  {
    name: 'position',
    type: "'top' | 'bottom' | 'left' | 'right'",
    defaultValue: "'bottom'",
    description: '팝오버가 표시될 위치입니다.',
  },
  {
    name: 'variant',
    type: "'earth' | 'water'",
    defaultValue: "'earth'",
    description: '기운의 성격 (earth: 토/담황 머무름, water: 수/심묵 흐름).',
  },
  {
    name: 'isOpen',
    type: 'boolean',
    defaultValue: 'undefined',
    description: '열림 상태를 외부에서 제어할 때 사용합니다.',
  },
];

const reactCodeSnippet = `import React from 'react';
import { Popover, Button } from 'asharyu-design-react';
import 'asharyu-design-token/index.css';
import 'asharyu-design-react/styles.css';

export const PopoverDemo = () => {
  return (
    <Popover
      trigger={<Button variant="primary">설정 패널 열기</Button>}
      position="bottom"
    >
      <div style={{ padding: '8px' }}>
        <h4>수묵 농담 제어</h4>
        <p>원하는 묵색의 농도를 선택하세요.</p>
      </div>
    </Popover>
  );
};`;

const webComponentCodeSnippet = `<!-- Vite HTML entry: npm install asharyu-design-web@1.0.0 -->
<ash-popover id="settings" position="bottom">
  <p>팝오버 내용</p>
</ash-popover>

<script type="module">
  import 'asharyu-design-token/index.css';
  import 'asharyu-design-web/styles.css';
  import 'asharyu-design-web';
  const popover = document.querySelector('#settings');
  const trigger = document.createElement('button');
  trigger.textContent = '열기';
  let open = false;
  trigger.addEventListener('click', () => {
    open = !open;
    popover.setProps({ isOpen: open });
  });
  popover.setProps({ trigger });
</script>`;

const specCodeSnippet = `import { PopoverSpec } from 'asharyu-design-web';

// Inspect the actual published component contract.
console.log(PopoverSpec.name, PopoverSpec.defaultProps);`;

const PopoverContents: React.FC = () => {
  const { t } = useI18n();

  return (
    <Container>
      <Header>
        <BadgeTag>{t.componentShowcase.badge} • POPOVER SPEC</BadgeTag>
        <Title>
          {t.componentShowcase.popoverTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.componentShowcase.popoverSubtitle}
        </Subtitle>
      </Header>

      {/* 1. Live Interactive Demo */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionVariants}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionVariantsDesc}
        </SectionDesc>

        <DemoSurface>
          <Popover
            trigger={<Button variant="primary">하단 팝오버 열기</Button>}
            position="bottom"
          >
            <div style={{ padding: '8px 4px', minWidth: '200px' }}>
              <div style={{ fontWeight: 700, marginBottom: '6px' }}>음양오행 설정</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--asharyu-color-semantic-info-soft)' }}>
                토(土)의 담황색 서피스 위에 조화롭게 올라선 팝오버 패널입니다.
              </div>
            </div>
          </Popover>

          <Popover
            trigger={<Button variant="secondary">상단 팝오버 열기</Button>}
            position="top"
          >
            <div style={{ padding: '8px 4px', minWidth: '180px' }}>
              <div style={{ fontWeight: 700, marginBottom: '6px' }}>상생(相生) 안내</div>
              <div style={{ fontSize: '0.85rem' }}>
                목생화, 화생토, 토생금, 금생수, 수생목
              </div>
            </div>
          </Popover>
        </DemoSurface>
      </Section>

      {/* 2. Code Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SpecCodeTabs
          componentName="Popover"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 3. Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SpecTable items={popoverPropsList} />
      </Section>
    </Container>
  );
};

export default PopoverContents;
