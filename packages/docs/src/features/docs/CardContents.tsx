import React, { useState } from 'react';
import styled from '@emotion/styled';
import { Card, Button } from 'asharyu-design-react';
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

const Grid = styled.div<{ columns?: number }>`
  display: grid;
  grid-template-columns: repeat(${props => props.columns || 3}, 1fr);
  gap: var(--asharyu-spacing-void);

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const cardPropsList: PropItem[] = [
  {
    name: 'elevation',
    type: "'dam-muk' | 'jung-muk' | 'nong-muk'",
    defaultValue: "'dam-muk'",
    description: '수묵화 농담(濃淡)의 깊이에 따른 입체감 및 그림자 깊이 단계입니다.',
  },
  {
    name: 'title',
    type: 'string',
    defaultValue: '-',
    description: '카드의 메인 제목 (Batang Serif 글꼴로 기품 있게 표현됩니다).',
  },
  {
    name: 'subtitle',
    type: 'string',
    defaultValue: '-',
    description: '상단 묵선 태그 형태의 부제목 (Mono 글꼴).',
  },
  {
    name: 'media',
    type: 'ReactNode',
    defaultValue: '-',
    description: '카드 상단에 16:9 비율로 안착되는 화폭 이미지 또는 일러스트 영역입니다.',
  },
  {
    name: 'footer',
    type: 'ReactNode',
    defaultValue: '-',
    description: '카드 하단 메타 정보 및 액션 버튼 슬롯입니다.',
  },
  {
    name: 'onClick',
    type: '() => void',
    defaultValue: '-',
    description: '카드가 클릭 가능할 때 상생 모션 호버와 함께 트리거되는 콜백입니다.',
  },
];

const reactCodeSnippet = `import React from 'react';
import { Card, Button } from 'asharyu-design-react';

export const MyCardList = () => {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
      {/* 1. 담묵(淡墨) 기본 카드 */}
      <Card
        elevation="dam-muk"
        subtitle="NO. 01 • DAM-MUK"
        title="담묵의 은은한 화폭"
        footer={<span>0.5px 정교한 묵선</span>}
      >
        가장 기초가 되는 맑은 먹의 깊이로, 한지의 평온함을 해치지 않으며 정보의 구획을 세웁니다.
      </Card>

      {/* 2. 중묵(中墨) 클릭 가능 카드 */}
      <Card
        elevation="jung-muk"
        subtitle="NO. 02 • JUNG-MUK"
        title="중묵의 깊이와 집중"
        onClick={() => console.log('Card clicked')}
        footer={<Button size="sm" variant="wood">상세보기</Button>}
      >
        적절한 농도로 시선을 집중시키는 인터랙티브 카드입니다.
      </Card>

      {/* 3. 농묵(濃墨) 모달/강조 카드 */}
      <Card
        elevation="nong-muk"
        subtitle="NO. 03 • NONG-MUK"
        title="농묵의 무게감"
        footer={<span style={{ color: 'var(--asharyu-color-semantic-action-primary)' }}>중요 문서</span>}
      >
        짙고 강렬한 묵흔으로 최상위 정보의 경계와 엄정함을 전달합니다.
      </Card>
    </div>
  );
};`;

const webComponentCodeSnippet = `<!-- 1. 스타일 및 스크립트 로드 -->
<script type="module" src="asharyu-design-web/dist/index.es.js"></script>
<link rel="stylesheet" href="asharyu-design-web/dist/asharyu-design-web.css" />

<!-- 2. W3C Custom Element 선언적 렌더링 -->
<ash-card
  elevation="dam-muk"
  subtitle="FOLIO • 01"
  title="수묵화 화폭 구조"
>
  한지의 여백(Void)과 0.5px 예리한 묵선을 담은 W3C 표준 커스텀 엘리먼트입니다.
</ash-card>

<ash-card
  elevation="jung-muk"
  title="상생 인터랙션"
>
  클릭 시 elevation-change 이벤트를 방출합니다.
</ash-card>

<script>
  const card = document.querySelector('ash-card');
  card.addEventListener('card-mounted', (e) => console.log('Mounted:', e.detail));
  card.addEventListener('click', () => alert('Card clicked!'));
</script>`;

const specCodeSnippet = `import { ComponentSpec } from 'asharyu-design-web';

export const CardSpec: ComponentSpec<CardProps, CardState> = {
  name: 'ash-card',
  defaultProps: {
    elevation: 'dam-muk',
    className: '',
  },
  lifecycle: {
    onMount: (ctx) => {
      ctx.emit('card-mounted', { elevation: ctx.props.elevation });
    },
    onUpdate: (prev, next, ctx) => {
      if (prev.elevation !== next.elevation) {
        ctx.emit('elevation-change', { from: prev.elevation, to: next.elevation });
      }
    },
  },
  render: (props, _state, ctx) => {
    return (
      <div className={...}>
        {props.subtitle && <span className="ash-card-subtitle">{props.subtitle}</span>}
        {props.title && <h3 className="ash-card-title">{props.title}</h3>}
        {props.children && <div className="ash-card-body">{props.children}</div>}
        {props.footer && <div className="ash-card-footer">{props.footer}</div>}
      </div>
    );
  },
};`;

const CardContents: React.FC = () => {
  const { t } = useI18n();
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  return (
    <Container>
      <Header>
        <Badge>{t.componentShowcase.badge} • CARD SPEC</Badge>
        <Title>
          {t.componentShowcase.cardTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.componentShowcase.cardSubtitle}
        </Subtitle>
      </Header>

      {/* 1. Nong-dam Elevation Live Demo */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionVariants}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionVariantsDesc}
        </SectionDesc>

        <Grid columns={3}>
          <Card
            elevation="dam-muk"
            subtitle="淡墨 • DAM-MUK"
            title="담묵의 은은한 깊이"
            onClick={() => setSelectedCard('담묵 (Dam-muk)')}
            footer={
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>0.5px Sharp Stroke</span>
                <Button size="sm" variant="ghost">선택</Button>
              </div>
            }
          >
            맑고 묽은 먹빛으로 표현되는 일상적 평온함. 한지의 여백과 조화를 이루는 표준 카드입니다.
          </Card>

          <Card
            elevation="jung-muk"
            subtitle="中墨 • JUNG-MUK"
            title="중묵의 또렷한 경계"
            onClick={() => setSelectedCard('중묵 (Jung-muk)')}
            footer={
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>Damcheong Action</span>
                <Button size="sm" variant="wood">탐색하기</Button>
              </div>
            }
          >
            먹의 농도가 짙어져 입체적 존재감이 돋보이는 단계입니다. 호버 시 유려한 상생 모션이 발동합니다.
          </Card>

          <Card
            elevation="nong-muk"
            subtitle="濃墨 • NONG-MUK"
            title="농묵의 무게감"
            onClick={() => setSelectedCard('농묵 (Nong-muk)')}
            footer={
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--asharyu-color-semantic-action-primary)', fontWeight: 600 }}>우선순위 높음</span>
                <Button size="sm" variant="danger">경고 확인</Button>
              </div>
            }
          >
            가장 짙고 응축된 묵선으로 최상위 레벨의 주의를 환기합니다. 모달이나 하이라이트 패널에 적합합니다.
          </Card>
        </Grid>

        {selectedCard && (
          <div style={{ marginTop: '16px', padding: '12px 16px', background: 'var(--asharyu-surface-card)', borderRadius: '6px', border: 'var(--asharyu-stroke-weight-sharp) solid var(--asharyu-color-semantic-action-primary)', fontSize: '0.85rem' }}>
            선택된 카드: <strong>{selectedCard}</strong>
          </div>
        )}
      </Section>

      {/* 2. Code Comparison Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionCodeDesc}
        </SectionDesc>
        <SpecCodeTabs
          componentName="Card"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 3. Component Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionPropsDesc}
        </SectionDesc>
        <SpecTable items={cardPropsList} />
      </Section>
    </Container>
  );
};

export default CardContents;
