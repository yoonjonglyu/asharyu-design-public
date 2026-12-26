import React, { useState } from 'react';
import styled from '@emotion/styled';
import { Tag } from 'asharyu-design-react';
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
  flex-wrap: wrap;
  gap: var(--asharyu-spacing-base);
  align-items: center;
  margin-bottom: var(--asharyu-spacing-void);
`;

const tagPropsList: PropItem[] = [
  {
    name: 'variant',
    type: "'wood' | 'fire' | 'earth' | 'metal' | 'water' | 'nok'",
    defaultValue: "'wood'",
    description: '오행(五行) 색채 테마입니다.',
  },
  {
    name: 'size',
    type: "'small' | 'medium'",
    defaultValue: "'medium'",
    description: '태그의 높이 규격 (small: 20px, medium: 26px).',
  },
  {
    name: 'removable',
    type: 'boolean',
    defaultValue: 'false',
    description: '우측에 ✕ 삭제 버튼을 표시할지 여부입니다.',
  },
  {
    name: 'onRemove',
    type: '() => void',
    defaultValue: '-',
    description: '✕ 삭제 버튼을 클릭했을 때 호출되는 콜백입니다.',
  },
];

const reactCodeSnippet = `import React from 'react';
import { Tag } from 'asharyu-design-react';
import 'asharyu-design-token/index.css';
import 'asharyu-design-react/styles.css';

export const TagDemo = () => {
  return (
    <div style={{ display: 'flex', gap: '8px' }}>
      <Tag variant="wood">#디자인시스템</Tag>
      <Tag variant="fire" removable onRemove={() => alert('삭제')}>#수묵화</Tag>
      <Tag variant="water">#음양오행</Tag>
    </div>
  );
};`;

const webComponentCodeSnippet = `<!-- Vite HTML entry: npm install asharyu-design-web@1.0.1 -->
<ash-tag variant="wood">#디자인시스템</ash-tag>
<ash-tag variant="fire" removable="true">#수묵화</ash-tag>

<script type="module">
  import 'asharyu-design-token/index.css';
  import 'asharyu-design-web/styles.css';
  import 'asharyu-design-web';
</script>`;

const specCodeSnippet = `import { TagSpec } from 'asharyu-design-web';

// Inspect the actual published component contract.
console.log(TagSpec.name, TagSpec.defaultProps);`;

const TagContents: React.FC = () => {
  const { t } = useI18n();
  const [tags, setTags] = useState(['#수묵화', '#담채', '#0.5px묵선', '#기운생동']);

  const removeTag = (tToRemove: string) => {
    setTags(tags.filter(t => t !== tToRemove));
  };

  return (
    <Container>
      <Header>
        <BadgeTag>{t.componentShowcase.badge} • TAG SPEC</BadgeTag>
        <Title>
          {t.componentShowcase.tagTitle} <span>Spec</span>
        </Title>
        <Subtitle>
          {t.componentShowcase.tagSubtitle}
        </Subtitle>
      </Header>

      {/* 1. Live Interactive Demo */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionVariants}</SectionTitle>
        <SectionDesc>
          {t.componentShowcase.sectionVariantsDesc}
        </SectionDesc>

        <DemoSurface>
          {tags.map((tagItem, idx) => {
            const variants: Array<'wood' | 'fire' | 'earth' | 'water'> = ['wood', 'fire', 'earth', 'water'];
            const variant = variants[idx % variants.length];
            return (
              <Tag
                key={tagItem}
                variant={variant}
                removable
                onRemove={() => removeTag(tagItem)}
              >
                {tagItem}
              </Tag>
            );
          })}
          {tags.length === 0 && (
            <button
              style={{
                background: 'none',
                border: '1px dashed var(--asharyu-color-semantic-border-primary)',
                padding: '4px 10px',
                borderRadius: '4px',
                cursor: 'pointer',
                color: 'var(--asharyu-color-semantic-action-primary)',
              }}
              onClick={() => setTags(['#수묵화', '#담채', '#0.5px묵선', '#기운생동'])}
            >
              + 태그 초기화
            </button>
          )}
        </DemoSurface>
      </Section>

      {/* 2. Code Tabs */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionCode}</SectionTitle>
        <SpecCodeTabs
          componentName="Tag"
          reactCode={reactCodeSnippet}
          webComponentCode={webComponentCodeSnippet}
          specCode={specCodeSnippet}
        />
      </Section>

      {/* 3. Spec Table */}
      <Section>
        <SectionTitle>{t.componentShowcase.sectionProps}</SectionTitle>
        <SpecTable items={tagPropsList} />
      </Section>
    </Container>
  );
};

export default TagContents;
