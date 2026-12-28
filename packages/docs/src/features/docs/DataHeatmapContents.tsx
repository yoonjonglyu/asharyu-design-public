import React from 'react';
import styled from '@emotion/styled';
import { DataHeatmap } from 'asharyu-design-react';
import { useI18n } from '../../i18n/I18nContext';
import SpecCodeTabs from '../../components/common/SpecCodeTabs';
import SpecTable from '../../components/common/SpecTable';

export const dataHeatmapCopy = {
  en: {
    title: 'Data Heatmap', intro: 'Compare exact values across a matrix. All cells share one scale from the smallest to the largest measurement.',
    caption: 'Illustrative sample · Temperature change (°C)', row: 'Room', scale: 'Change (x), low to high',
    missing: 'Missing', empty: 'No data', invalid: 'Invalid matrix',
    demo: 'Read each range from left to right. Zero means no change. Missing measurements do not affect the scale.',
    name: 'Table caption and scroll region name. Include units here.',
    axes: 'Up to 32 entries per axis. Supply stable, unique keys and unique labels.',
    data: 'One array per row in column order. Use finite numbers or null for missing measurements.',
    labels: 'Row heading and legend title.', states: 'Messages for missing cells, empty rows and invalid data.',
  },
  ko: {
    title: '데이터 히트맵', intro: '행과 열에 따른 수치를 비교합니다. 모든 셀에 최솟값부터 최댓값까지 같은 척도를 적용합니다.',
    caption: '설명용 예시 · 온도 변화(°C)', row: '공간', scale: '변화량(x), 낮은 순',
    missing: '결측', empty: '데이터 없음', invalid: '잘못된 행렬',
    demo: '범례는 왼쪽부터 읽습니다. 0은 변화가 없다는 뜻이며 결측값은 척도 계산에서 제외합니다.',
    name: '표 제목과 스크롤 영역 이름입니다. 단위도 함께 적습니다.',
    axes: '축마다 최대 32개입니다. 고정된 고유 키와 중복 없는 레이블을 지정합니다.',
    data: '각 행에 열 순서대로 유한한 수를 넣습니다. 결측값은 null로 표시합니다.',
    labels: '행 머리글과 범례 제목입니다.', states: '결측값, 빈 행 목록, 잘못된 데이터에 표시할 문구입니다.',
  },
  ja: {
    title: 'データヒートマップ', intro: '行と列で数値を比較します。全セルで最小値から最大値まで同じ尺度を使います。',
    caption: '説明用の例 · 温度変化（°C）', row: '部屋', scale: '変化量（x）、昇順',
    missing: '欠測', empty: 'データなし', invalid: '無効な行列',
    demo: '凡例は左から読みます。0 は変化なしを示し、欠測値は尺度の計算から除きます。',
    name: '表のタイトルとスクロール領域の名前です。単位も含めます。',
    axes: '各軸に最大32件。固定の固有キーと重複しないラベルを指定します。',
    data: '行ごとに列順で有限の数値を並べ、欠測値には null を使います。',
    labels: '行見出しと凡例のタイトルです。', states: '欠測、行なし、無効な入力に対するメッセージです。',
  },
  'zh-TW': {
    title: '資料熱圖', intro: '按列與欄比較數值。所有儲存格共用從最小值到最大值的刻度。',
    caption: '示意範例 · 溫度變化（°C）', row: '房間', scale: '變化量（x），由低至高',
    missing: '缺值', empty: '沒有資料', invalid: '矩陣無效',
    demo: '由左至右閱讀圖例。0 表示沒有變化，缺值不列入刻度計算。',
    name: '表格標題及捲動區域名稱，請包含單位。',
    axes: '每軸最多 32 筆，請提供固定且唯一的鍵與不重複的標籤。',
    data: '每列按欄位順序填入有限數值，缺值用 null 表示。',
    labels: '列標題與圖例標題。', states: '缺值、空資料與輸入無效時的提示文字。',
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
  section { margin-block: var(--asharyu-spacing-vast); min-width: 0; }
  .examples, .props { overflow-x: auto; }
  .props table { table-layout: fixed; color: inherit; }
  .props code, .props td span { color: var(--asharyu-color-semantic-text); white-space: normal; }
  @media (max-width: 40rem) {
    .props th, .props td {
      padding: var(--asharyu-spacing-fine) var(--asharyu-spacing-compact);
      white-space: normal;
      overflow-wrap: anywhere;
    }
  }
`;

const sample = {
  rows: ['A', 'B', 'C'].map(label => ({ key: label, label })),
  columns: ['06:00', '09:00', '12:00', '15:00', '18:00'].map(label => ({ key: label, label })),
  values: [[-2, -1, 0, 2, 1], [-1, null, 1, 3, 2], [0, 1, 2, 1, 0]],
};

export default function DataHeatmapContents() {
  const { lang, t } = useI18n();
  const c = dataHeatmapCopy[lang];
  const props = { caption: c.caption, rowLabel: c.row, scaleLabel: c.scale,
    missingText: c.missing, emptyText: c.empty, invalidText: c.invalid, ...sample };
  const setup = `const props = ${JSON.stringify(props, null, 2)};`;
  const reactCode = `import { DataHeatmap } from 'asharyu-design-react';
${setup}
export const Example = () => <DataHeatmap {...props} />;`;
  const webCode = `import 'asharyu-design-web';
${setup}
const map = document.createElement('ash-data-heatmap');
map.setProps(props);
document.body.append(map);`;
  const specCode = `import { DataHeatmap } from 'asharyu-design-web';
${setup}
document.body.append(DataHeatmap(props));`;
  return <Page>
    <header><p>ASHARYU / WEB SPEC</p><h1>{c.title}</h1><p>{c.intro}</p></header>
    <section>
      <h2>{t.componentShowcase.sectionVariants}</h2>
      <p>{c.demo}</p>
      <DataHeatmap {...props} />
    </section>
    <section className="examples">
      <h2>{t.componentShowcase.sectionCode}</h2>
      <SpecCodeTabs componentName="DataHeatmap" reactCode={reactCode} webComponentCode={webCode} specCode={specCode} />
    </section>
    <section className="props">
      <h2>{t.componentShowcase.sectionProps}</h2>
      <SpecTable items={[
        { name: 'caption', type: 'string', required: true, description: c.name },
        { name: 'rows / columns', type: 'readonly DataHeatmapLabel[]', required: true, description: c.axes },
        { name: 'values', type: 'DataHeatmapValues', required: true, description: c.data },
        { name: 'rowLabel / scaleLabel', type: 'string', description: c.labels },
        { name: 'missingText / emptyText / invalidText', type: 'string', description: c.states },
      ]} />
    </section>
  </Page>;
}
