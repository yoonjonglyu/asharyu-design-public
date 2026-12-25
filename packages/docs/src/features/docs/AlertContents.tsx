import React, { useState } from 'react';
import styled from '@emotion/styled';
import { Alert, Button } from 'asharyu-design-react';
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
  display: flex;
  flex-direction: column;
  gap: var(--asharyu-spacing-base);
  margin-bottom: var(--asharyu-spacing-void);
`;

const alertPropsList: PropItem[] = [
  {
    name: 'variant',
    type: "'wood' | 'fire' | 'earth' | 'water' | 'nok'",
    defaultValue: "'wood'",
    description: '오행(五行) 시맨틱 알림 유형입니다 (Wood 실행안내, Fire 경고/위험, Earth 주의, Water 정보안내, Nok 성공).',
  },
  {
    name: 'title',
    type: 'string',
    defaultValue: '-',
    description: '알림 상단 헤드라인 제목입니다.',
  },
  {
    name: 'description',
    type: 'string',
    defaultValue: '-',
    description: '알림 상세 설명 본문입니다.',
  },
  {
    name: 'closable',
    type: 'boolean',
    defaultValue: 'false',
    description: '우측 상단 ✕ 닫기 버튼 노출 여부입니다.',
  },
  {
    name: 'onClose',
    type: '() => void',
    defaultValue: '-',
    description: '✕ 닫기 버튼 클릭 시 호출되는 콜백입니다.',
  },
];

const reactCodeSnippet = `import React from 'react';
import { Alert } from 'asharyu-design-react';

export const AlertDemo = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <Alert
        variant="wood"
        title="목(木) — 담청색 안내"
        description="시스템 토큰이 v2.1 최신 스펙으로 자동 동기화되었습니다."
      />
      <Alert
        variant="fire"
        closable
        title="화(火) — 연적색 주의"
        description="보안 토큰 만료가 임박했습니다. 즉시 재발급하십시오."
      />
      <Alert
        variant="nok"
        title="녹(綠) — 작업 완료"
        description="모든 컴포넌트 스펙 무결성 검증을 성공적으로 통과했습니다."
      />
    </div>
  );
};`;

const webComponentCodeSnippet = `<!-- W3C Custom Element 선언적 사용 -->
<ash-alert
  variant="wood"
  title="담청색 실행 알림"
  description="한지의 여백과 좌측 묵선 강조바가 적용됩니다."
></ash-alert>

<ash-alert
  variant="fire"
  closable="true"
  title="위험 감지"
></ash-alert>`;

const specCodeSnippet = `import { ComponentSpec } from 'asharyu-design-web';

export const AlertSpec: ComponentSpec<AlertProps> = {
  name: 'ash-alert',
  defaultProps: { variant: 'wood', closable: false },
  render: (props) => (
    <div className={...}>
      <div className="ash-alert-ink-line" />
      <div className="ash-alert-content">
        <h4 className="ash-alert-title">{props.title}</h4>
        <p className="ash-alert-description">{props.description}</p>
      </div>
    </div>
  ),
};`;

const AlertContents: React.FC = () => {
  const { t } = useI18n();
  const [alertsVisible, setAlertsVisible] = useState({
    wood: true,
    fire: true,
    earth: true,
    water: true,
    nok: true,
  });

  return (
    <Container>
      <Header>
        <BadgeTag>{t.componentShowcase.badge} • ALERT SPEC</BadgeTag>
        <Title>
          {t.componentShowcase.alertTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.componentShowcase.alertSubtitle}
        </Subtitle>
      </Header>

      {/* 1. Live Interactive Demo */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionVariants}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionVariantsDesc}
        </SectionDesc>

        <DemoSurface>
          {alertsVisible.wood && (
            <Alert
              variant="wood"
              closable
              onClose={() => setAlertsVisible(p => ({ ...p, wood: false }))}
              title="木 (Wood) • 담청색 실행 안내"
              description="디자인 시스템 토큰과 Figma Variables가 완벽하게 일치합니다."
            />
          )}

          {alertsVisible.nok && (
            <Alert
              variant="nok"
              closable
              onClose={() => setAlertsVisible(p => ({ ...p, nok: false }))}
              title="綠 (Nok) • 오간색 완료 상태"
              description="컴포넌트 스펙 무결성 및 WCAG 2.1 AAA 명도 대비 검증이 완료되었습니다."
            />
          )}

          {alertsVisible.fire && (
            <Alert
              variant="fire"
              closable
              onClose={() => setAlertsVisible(p => ({ ...p, fire: false }))}
              title="火 (Fire) • 연적색 경고"
              description="미사용 의존성이 감지되었습니다. 불필요한 번들 크기 증가를 주의하십시오."
            />
          )}

          {alertsVisible.water && (
            <Alert
              variant="water"
              closable
              onClose={() => setAlertsVisible(p => ({ ...p, water: false }))}
              title="水 (Water) • 심묵색 정보"
              description="동양의 음양오행과 수묵화의 농담을 적용한 유니버설 아키텍처입니다."
            />
          )}

          {(!alertsVisible.wood || !alertsVisible.fire || !alertsVisible.nok || !alertsVisible.water) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setAlertsVisible({ wood: true, fire: true, earth: true, water: true, nok: true })}
            >
              닫힌 알림 모두 복원
            </Button>
          )}
        </DemoSurface>
      </Section>

      {/* 2. Code Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SpecCodeTabs
          componentName="Alert"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 3. Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SpecTable items={alertPropsList} />
      </Section>
    </Container>
  );
};

export default AlertContents;
