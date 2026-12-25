import React, { useState } from 'react';
import styled from '@emotion/styled';
import { Switch } from 'asharyu-design-react';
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

const DemoLabel = styled.div`
  width: 100%;
  font-size: var(--asharyu-font-semantic-caption);
  font-family: var(--asharyu-font-family-mono);
  color: var(--asharyu-color-semantic-info-soft);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 4px;
`;

const switchPropsList: PropItem[] = [
  {
    name: 'checked',
    type: 'boolean',
    defaultValue: 'undefined',
    description: '스위치 활성화 상태 (제어용).',
  },
  {
    name: 'defaultChecked',
    type: 'boolean',
    defaultValue: 'false',
    description: '스위치 기본 활성화 상태 (비제어용).',
  },
  {
    name: 'label',
    type: 'ReactNode',
    defaultValue: 'undefined',
    description: '스위치 우측 안내 라벨.',
  },
  {
    name: 'size',
    type: "'sm' | 'md' | 'lg'",
    defaultValue: "'md'",
    description: '스위치 크기 규격 (sm, md, lg).',
  },
  {
    name: 'variant',
    type: "'byeok' | 'muk'",
    defaultValue: "'byeok'",
    description: '활성화 시 트랙 색상 (byeok: 목 담청, muk: 심묵).',
  },
  {
    name: 'disabled',
    type: 'boolean',
    defaultValue: 'false',
    description: '비활성화 상태 여부입니다.',
  },
  {
    name: 'onChange',
    type: '(checked: boolean) => void',
    defaultValue: 'undefined',
    description: '상태 토글 시 호출되는 이벤트 콜백입니다.',
  },
];

const reactCodeSnippet = `import React, { useState } from 'react';
import { Switch } from 'asharyu-design-react';

export const SwitchDemo = () => {
  const [active, setActive] = useState(true);

  return (
    <Switch
      checked={active}
      onChange={setActive}
      label="음양(陰陽) 모드 자동 전환"
    />
  );
};`;

const webComponentCodeSnippet = `<!-- W3C Custom Element 선언적 사용 -->
<ash-switch checked="true" label="실시간 알림 수신"></ash-switch>`;

const specCodeSnippet = `import { ComponentSpec } from 'asharyu-design-web';

export const SwitchSpec: ComponentSpec<SwitchProps, SwitchState> = {
  name: 'ash-switch',
  defaultProps: { size: 'md', variant: 'byeok' },
  render: (props, state) => (
    <label className={cx('ash-switch-root', ...)}>
      <input type="checkbox" role="switch" ... />
      <span className="ash-switch-track"><span className="ash-switch-thumb" /></span>
      {props.label && <span className="ash-switch-label">{props.label}</span>}
    </label>
  ),
};`;

const SwitchContents: React.FC = () => {
  const { t } = useI18n();
  const [s1, setS1] = useState(true);
  const [s2, setS2] = useState(false);
  const [s3, setS3] = useState(true);

  return (
    <Container>
      <Header>
        <BadgeTag>{t.componentShowcase.badge} • SWITCH SPEC</BadgeTag>
        <Title>
          {t.componentShowcase.switchTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.componentShowcase.switchSubtitle}
        </Subtitle>
      </Header>

      {/* 1. Live Interactive Demo */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionVariants}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionVariantsDesc}
        </SectionDesc>

        <DemoSurface>
          <DemoLabel>Interactive Switches</DemoLabel>
          <Switch
            checked={s1}
            onChange={setS1}
            label={s1 ? '담청색 활성화 (On)' : '비활성 상태 (Off)'}
          />
          <Switch
            variant="muk"
            checked={s2}
            onChange={setS2}
            label="심묵(水) 트랙 스위치"
          />
          <Switch
            size="lg"
            checked={s3}
            onChange={setS3}
            label="라지(Large) 스위치 규격"
          />
          <Switch
            disabled
            checked
            label="비활성화된 켜짐 상태 (Disabled On)"
          />
        </DemoSurface>
      </Section>

      {/* 2. Code Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SpecCodeTabs
          componentName="Switch"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 3. Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SpecTable items={switchPropsList} />
      </Section>
    </Container>
  );
};

export default SwitchContents;
