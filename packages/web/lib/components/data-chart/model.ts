export interface DataChartPoint {
  key: string;
  label: string;
  value: number | null;
}

export const pointLimit = 64;
export const hasText = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;

export function chartModel(points: readonly DataChartPoint[], locale?: string) {
  const invalid = { status: 'invalid' } as const;
  if (!Array.isArray(points) || points.length > pointLimit) return invalid;

  const keys = new Set<string>();
  let low = 0, high = 0;
  for (const point of points) {
    if (!hasText(point?.key) || keys.has(point.key) || !hasText(point.label)) return invalid;
    keys.add(point.key);
    if (point.value === null) continue;
    if (!Number.isFinite(point.value)) return invalid;
    low = Math.min(low, point.value);
    high = Math.max(high, point.value);
  }

  // Normalize before scaling so opposite finite extremes never overflow.
  const extent = Math.max(-low, high);
  const mixed = low < 0 && high > 0;
  const zero = mixed ? 50 : low < 0 ? 100 : 0;
  const half = extent / 2;
  // A subnormal midpoint can round to an endpoint or land off center.
  const midpoint = half * 2 === extent ? [low < 0 ? -half : half] : [];
  const ticks = mixed ? [-extent, 0, extent]
    : extent ? [low, ...midpoint, high] : [0];

  let decimal: Intl.NumberFormat, scientific: Intl.NumberFormat;
  try {
    if (locale !== undefined && typeof locale !== 'string') return invalid;
    const options = { maximumSignificantDigits: 17 };
    decimal = new Intl.NumberFormat(locale, options);
    scientific = new Intl.NumberFormat(locale, { ...options, notation: 'scientific' });
  } catch {
    return invalid;
  }
  function format(value: number) {
    const n = Math.abs(value);
    return (n >= 1e9 || (n > 0 && n < 0.0001) ? scientific : decimal).format(value || 0);
  }

  if (!points.length) return { status: 'empty' } as const;
  return {
    status: 'ready' as const, zero,
    ticks: points.some(p => p.value !== null) ? ticks.map(format) : [],
    rows: points.map(({ key, label, value }) => {
      const width = value && extent ? Math.abs(value) / extent * (mixed ? 50 : 100) : 0;
      const negative = value !== null && value < 0;
      return { key, label, negative, width, start: negative ? zero - width : zero,
        text: value === null ? null : format(value) };
    }),
  };
}
