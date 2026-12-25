import React from 'react';
import styled from '@emotion/styled';
import { Tooltip, Button } from 'asharyu-design-react';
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
  gap: var(--asharyu-spacing-void);
  align-items: center;
  justify-content: center;
  margin-bottom: var(--asharyu-spacing-void);
`;

const tooltipPropsList: PropItem[] = [
  {
    name: 'content',
    type: 'ReactNode | string',
    defaultValue: 'undefined',
    description: '툴팁 내부에 표시될 주석 내용입니다.',
  },
  {
    name: 'position',
    type: "'top' | 'bottom' | 'left' | 'right'",
    defaultValue: "'top'",
    description: '툴팁이 나타날 위치를 결정합니다.',
  },
  {
    name: 'variant',
    type: "'water' | 'wood' | 'fire' | 'ja' | 'dark'",
    defaultValue: "'water'",
    description: '기운의 성격 및 배경 색상 (water: 수 심묵, wood: 목 담청, fire: 화 연적, dark: 흑묵).',
  },
];

const reactCodeSnippet = `import React from 'react';
import { Tooltip, Button } from 'asharyu-design-react';

export const TooltipDemo = () => {
  return (
    <Tooltip content="0.5px 예리한 묵선 주석" position="top" variant="water">
      <Button variant="secondary">마우스를 올려보세요</Button>
    </Tooltip>
  );
};`;

const webComponentCodeSnippet = `<!-- W3C Custom Element 선언적 사용 -->
<ash-tooltip content="수묵 주석 설명" position="top">
  <button>도움말 확인</button>
</ash-tooltip>`;

const specCodeSnippet = `import { ComponentSpec } from 'asharyu-design-web';

export const TooltipSpec: ComponentSpec<TooltipProps, TooltipState> = {
  name: 'ash-tooltip',
  defaultProps: { position: 'top', variant: 'water' },
  render: (props) => (
    <div className={cx('ash-tooltip-container', ...)}>
      {props.children}
      <div className="ash-tooltip-content" role="tooltip">
        <span className="ash-tooltip-text">{props.content}</span>
        <div className="ash-tooltip-arrow" />
      </div>
    </div>
  ),
};`;

const TooltipContents: React.FC = () => {
  const { t } = useI18n();

  return (
    <Container>
      <Header>
        <BadgeTag>{t.componentShowcase.badge} • TOOLTIP SPEC</BadgeTag>
        <Title>
          {t.componentShowcase.tooltipTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.componentShowcase.tooltipSubtitle}
        </Subtitle>
      </Header>

      {/* 1. Live Interactive Demo */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionVariants}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionVariantsDesc}
        </SectionDesc>

        <DemoSurface>
          <Tooltip content="상단(Top) 각주: 한지의 여백" position="top" variant="water">
            <Button variant="secondary">상단 (Top)</Button>
          </Tooltip>

          <Tooltip content="하단(Bottom) 각주: 수묵의 농담" position="bottom" variant="wood">
            <Button variant="secondary">하단 (Bottom)</Button>
          </Tooltip>

          <Tooltip content="좌측(Left) 주석" position="left" variant="dark">
            <Button variant="secondary">좌측 (Left)</Button>
          </Tooltip>

          <Tooltip content="우측(Right) 주석" position="right" variant="fire">
            <Button variant="secondary">우측 (Right)</Button>
          </Tooltip>
        </DemoSurface>
      </Section>

      {/* 2. Code Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SpecCodeTabs
          componentName="Tooltip"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 3. Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SpecTable items={tooltipPropsList} />
      </Section>
    </Container>
  );
};

export default TooltipContents;
