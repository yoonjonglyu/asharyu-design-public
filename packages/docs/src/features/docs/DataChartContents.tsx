import React from 'react';
import styled from '@emotion/styled';
import { DataChart } from 'asharyu-design-react';
import { useI18n } from '../../i18n/I18nContext';
import SpecCodeTabs from '../../components/common/SpecCodeTabs';
import SpecTable from '../../components/common/SpecTable';

export const dataChartCopy = {
  en: {
    title: 'Data Chart', intro: 'Compare one numeric series with horizontal bars and a native data table.',
    caption: 'Asharyu spacing', category: 'Token', value: 'Spacing',
    demo: 'Bars start at zero. These lengths come from the Asharyu spacing tokens.',
    name: 'Visible chart title and table caption.',
    data: 'Up to 64 points with unique keys and labels. Use a finite number or null for a gap.',
    format: 'Unit label and number locale. Values are never converted.',
    labels: 'Category and value column headings.', states: 'Missing value, empty series and invalid input messages.',
  },
  ko: {
    title: '데이터 차트', intro: '가로 막대와 HTML 표로 한 계열의 수치를 비교합니다.',
    caption: '아샤류 여백', category: '토큰', value: '여백',
    demo: '막대는 0에서 시작합니다. 길이는 아샤류 여백 토큰의 실제 값입니다.',
    name: '차트 제목과 표 제목입니다.',
    data: '고유 키와 레이블이 있는 항목을 최대 64개 전달합니다. 값은 유한한 수이며 결측값은 null로 표시합니다.',
    format: '단위와 숫자 표시 언어를 지정합니다. 값은 변환하지 않습니다.',
    labels: '범주와 값의 열 제목입니다.', states: '결측값, 빈 계열, 잘못된 입력에 표시할 문구입니다.',
  },
  ja: {
    title: 'データチャート', intro: '横棒とHTMLの表で一系列の数値を比較します。',
    caption: 'Asharyu の余白', category: 'トークン', value: '余白',
    demo: '棒はゼロから始まります。長さは Asharyu の余白トークンの実際の値です。',
    name: 'グラフと表のタイトルです。',
    data: '固有のキーとラベルを持つ最大64件のデータです。有限の数値を指定し、欠損値には null を使います。',
    format: '単位と数値の表示言語です。値は変換しません。',
    labels: 'カテゴリと値の列見出しです。', states: '欠損値、空の系列、不正な入力に対するメッセージです。',
  },
  'zh-TW': {
    title: '資料圖表', intro: '用橫條圖與原生表格比較單一數列。',
    caption: 'Asharyu 間距', category: '設計代碼', value: '間距',
    demo: '橫條從零開始，長度取自 Asharyu 間距設計代碼的實際數值。',
    name: '圖表與表格的標題。',
    data: '最多 64 筆，每筆需有唯一鍵與標籤。數值須為有限數，缺值請用 null。',
    format: '單位與數字顯示語系，不會換算數值。',
    labels: '類別與數值的欄位標題。', states: '缺值、空數列與無效輸入的提示文字。',
  },
};

const Page = styled.div`
  max-width: 1040px;
  margin-inline: auto;
  min-width: 0;
  overflow-wrap: anywhere;
  color: var(--asharyu-color-semantic-text);
  font-family: var(--asharyu-font-family-sans);
  h1, h2 { font-family: var(--asharyu-font-family-serif); }
  h1 { font-size: var(--asharyu-font-semantic-h1); }
  h2 { font-size: var(--asharyu-font-semantic-h2); }
  section { margin-block: var(--asharyu-spacing-vast); }
  .demo {
    padding: var(--asharyu-spacing-base);
    border: var(--asharyu-stroke-weight-sharp) solid var(--asharyu-color-semantic-border-primary);
    border-radius: var(--asharyu-radius-gentle);
  }
  .props table { table-layout: fixed; }
  .props code, .props td span { color: var(--asharyu-color-semantic-text); white-space: normal; }
  @media (max-width: 40rem) {
    .props th, .props td {
      padding: var(--asharyu-spacing-fine) var(--asharyu-spacing-compact);
      white-space: normal;
      overflow-wrap: anywhere;
    }
  }
`;

// packages/design-token/dist/index.css, spacing in rem
const points = [
  { key: 'fine', label: 'fine', value: 0.5 },
  { key: 'base', label: 'base', value: 1 },
  { key: 'void', label: 'void', value: 1.5 },
];

const setup = `const points = ${JSON.stringify(points, null, 2)};`;
const reactCode = `import { DataChart } from 'asharyu-design-react';
${setup}
export const Spacing = () =>
  <DataChart caption="Asharyu spacing" points={points} unit="rem" />;`;
const webCode = `import 'asharyu-design-web';
${setup}
const chart = document.createElement('ash-data-chart');
chart.setProps({ caption: 'Asharyu spacing', points, unit: 'rem' });
document.body.append(chart);`;
const specCode = `import { DataChartSpec, DataChart } from 'asharyu-design-web';
${setup}
const chart = DataChart({ caption: 'Asharyu spacing', points, unit: 'rem' });
console.log(DataChartSpec.name);
document.body.append(chart);`;

export default function DataChartContents() {
  const { lang, t } = useI18n();
  const c = dataChartCopy[lang];
  return <Page>
    <header><p>ASHARYU / WEB SPEC</p><h1>{c.title}</h1><p>{c.intro}</p></header>
    <section>
      <h2>{t.componentShowcase.sectionVariants}</h2>
      <p>{c.demo}</p>
      <div className="demo">
        <DataChart caption={c.caption} categoryLabel={c.category} valueLabel={c.value}
          points={points} locale={lang} unit="rem" />
      </div>
    </section>
    <section>
      <h2>{t.componentShowcase.sectionCode}</h2>
      <SpecCodeTabs componentName="DataChart" reactCode={reactCode} webComponentCode={webCode} specCode={specCode} />
    </section>
    <section className="props">
      <h2>{t.componentShowcase.sectionProps}</h2>
      <SpecTable items={[
        { name: 'caption', type: 'string', required: true, description: c.name },
        { name: 'points', type: 'readonly DataChartPoint[]', required: true, description: c.data },
        { name: 'unit / locale', type: 'string', description: c.format },
        { name: 'categoryLabel / valueLabel', type: 'string', description: c.labels },
        { name: 'missingText / emptyText / invalidText', type: 'string', description: c.states },
      ]} />
    </section>
  </Page>;
}
