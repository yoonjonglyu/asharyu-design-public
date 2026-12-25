import React from 'react';
import styled from '@emotion/styled';
import { Accordion } from 'asharyu-design-react';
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
  padding: var(--asharyu-spacing-spacious);
  background-color: var(--asharyu-surface-card, rgba(255, 255, 255, 0.88));
  border: var(--asharyu-stroke-weight-sharp) solid
    var(--asharyu-surface-card-border, var(--asharyu-color-semantic-border-primary));
  border-radius: var(--asharyu-radius-gentle);
  margin-bottom: var(--asharyu-spacing-void);
`;

const accordionPropsList: PropItem[] = [
  {
    name: 'items',
    type: 'AccordionItemData[]',
    defaultValue: '[]',
    description: '아코디언 항목 배열 ({ id, title, content, defaultOpen }).',
  },
  {
    name: 'multiple',
    type: 'boolean',
    defaultValue: 'false',
    description: '여러 패널의 동시 열림을 허용할지 여부입니다.',
  },
  {
    name: 'onChange',
    type: '(openIds: string[]) => void',
    defaultValue: 'undefined',
    description: '열린 항목 ID 목록이 변경될 때 호출되는 이벤트 콜백입니다.',
  },
];

const sampleItems = [
  {
    id: 'item-1',
    title: '陰陽 (음양) - 대립과 조화의 근원',
    content:
      '빛과 어둠, 한지의 여백과 짙은 묵선은 서로 배척하는 것이 아니라 상호 보완하며 화면의 입체적 질서를 완성합니다.',
    defaultOpen: true,
  },
  {
    id: 'item-2',
    title: '五行 (오행) - 인터페이스 기능 매핑',
    content:
      '목(木: 담청 액션), 화(火: 연적 경고), 토(土: 담황 서피스), 금(金: 은백 보더), 수(水: 심묵 텍스트)의 기능 체계입니다.',
  },
  {
    id: 'item-3',
    title: '氣韻生動 (기운생동) - 미세 모션 미학',
    content:
      '기계적인 직선 움직임을 배제하고 붓끝이 종이에 닿고 떼어지는 필압의 곡선 감속을 CSS 베지어 곡선으로 계승합니다.',
  },
];

const reactCodeSnippet = `import React from 'react';
import { Accordion } from 'asharyu-design-react';
import 'asharyu-design-token/index.css';
import 'asharyu-design-react/styles.css';

export const AccordionDemo = () => {
  const items = [
    { id: '1', title: '음양 원칙', content: '한지와 묵선의 조화', defaultOpen: true },
    { id: '2', title: '오행 체계', content: '기능별 색상 매핑' },
  ];

  return <Accordion items={items} multiple={false} />;
};`;

const webComponentCodeSnippet = `<!-- Vite HTML entry: npm install asharyu-design-web@1.0.0 -->
<ash-accordion id="topics" multiple="false"></ash-accordion>

<script type="module">
  import 'asharyu-design-token/index.css';
  import 'asharyu-design-web/styles.css';
  import 'asharyu-design-web';
  const topics = document.querySelector('#topics');
  topics.setProps({ items: [
    { id: '1', title: '음양 원칙', content: '한지와 묵선의 조화' },
    { id: '2', title: '오행 체계', content: '기능별 색상 매핑' }
  ] });
</script>`;

const specCodeSnippet = `import { AccordionSpec } from 'asharyu-design-web';

// Inspect the actual published component contract.
console.log(AccordionSpec.name, AccordionSpec.defaultProps);`;

const AccordionContents: React.FC = () => {
  const { t } = useI18n();

  return (
    <Container>
      <Header>
        <BadgeTag>{t.componentShowcase.badge} • ACCORDION SPEC</BadgeTag>
        <Title>
          {t.componentShowcase.accordionTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.componentShowcase.accordionSubtitle}
        </Subtitle>
      </Header>

      {/* 1. Live Interactive Demo */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionVariants}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionVariantsDesc}
        </SectionDesc>

        <DemoSurface>
          <Accordion items={sampleItems} multiple={false} />
        </DemoSurface>
      </Section>

      {/* 2. Code Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SpecCodeTabs
          componentName="Accordion"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 3. Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SpecTable items={accordionPropsList} />
      </Section>
    </Container>
  );
};

export default AccordionContents;
