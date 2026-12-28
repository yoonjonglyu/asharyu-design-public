export interface DataHeatmapLabel {
  key: string;
  label: string;
}

export type DataHeatmapValues = readonly (readonly (number | null)[])[];

export const axisLimit = 32;
export const hasText = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;

function validAxis(axis: readonly DataHeatmapLabel[]) {
  if (!Array.isArray(axis) || axis.length > axisLimit) return false;
  const keys = new Set<string>(), labels = new Set<string>();
  for (const item of axis) {
    if (!item || typeof item !== 'object' || Array.isArray(item) ||
        !hasText(item.key) || !hasText(item.label)) return false;
    const key = item.key.trim();
    const label = item.label.trim().replace(/\s+/gu, ' ').normalize();
    if (keys.has(key) || labels.has(label)) return false;
    keys.add(key);
    labels.add(label);
  }
  return true;
}

// Use the displayed round-trip decimals to interpolate cuts without overflowing
// opposite extremes or nudging a decimal boundary into the next band.
function cuts(low: number, high: number) {
  const decimal = (n: number) => {
    const [m = '', e = '0'] = String(n).split('e');
    return { digits: BigInt(m.replace('.', '')), power: Number(e) - (m.split('.')[1]?.length ?? 0) };
  };
  const a = decimal(low), b = decimal(high);
  const power = Math.min(a.power, b.power);
  const scaled = (n: typeof a) => n.digits * 10n ** BigInt(n.power - power);
  const start = scaled(a), span = scaled(b) - start;
  const result: number[] = [];
  for (let i = 1n; i < 5n; i++) {
    const cut = Number(`${start * 10n + span * 2n * i}e${power - 1}`);
    if (cut > low && cut < high && !result.includes(cut)) result.push(cut);
  }
  return result;
}

export function heatmapModel(rows: readonly DataHeatmapLabel[], columns: readonly DataHeatmapLabel[],
  values: DataHeatmapValues) {
  const invalid = { status: 'invalid' } as const;
  if (!validAxis(rows) || !validAxis(columns) || !Array.isArray(values) ||
      values.length !== rows.length || !columns.length && rows.length) return invalid;
  if (!rows.length) return { status: 'empty' } as const;

  let low = Infinity, high = -Infinity;
  for (const row of values) {
    if (!Array.isArray(row) || row.length !== columns.length) return invalid;
    for (const value of row) {
      if (value === null) continue;
      if (!Number.isFinite(value)) return invalid;
      low = Math.min(low, value);
      high = Math.max(high, value);
    }
  }

  const starts = low === Infinity ? [] : low === high ? [low] : [low, ...cuts(low, high)];
  // Adjacent floating point endpoints may have no representable interior cut.
  if (low < high && starts.length === 1) starts.push(high);
  const bands = starts.map((from, i) => {
    const next = starts[i + 1];
    const level = starts.length === 1 ? 3 : 1 + Math.round(i * 4 / (starts.length - 1));
    const range = from === high ? `x = ${from}` : `${from} ≤ x ${next === undefined ? '≤' : '<'} ${next ?? high}`;
    return { level, range };
  });
  return {
    status: 'ready' as const, bands,
    cells: values.map((row: DataHeatmapValues[number]) => row.map(value => value === null ? null : {
      text: String(value), level: bands[starts.findLastIndex(start => start <= value)]!.level,
    })),
  };
}
