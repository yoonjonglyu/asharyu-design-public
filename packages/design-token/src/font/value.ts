/**
 * @description 16px 기준으로 자주 쓰이는 px을 모두 rem 단위로 계산한 사이즈. 반응형 대응시 용이함
 * @todo calc
 */
export interface FontSizeValueProps {
  $rem: Record<
    MakeSizeSet<
      [
        8,
        10,
        12,
        14,
        16,
        18,
        20,
        22,
        24,
        26,
        28,
        30,
        32,
        34,
        36,
        38,
        40,
        42,
        44,
        46,
        48,
        50,
        52,
        54,
        56,
        58,
        60,
        62,
        64,
        66,
        68,
      ]
    >,
    string
  >;
}
export const fontSizeValue: Readonly<FontSizeValueProps> = Object.freeze({
  $rem: {
    $8: '0.5rem',
    $10: '0.625rem',
    $12: '0.75rem',
    $14: '0.875rem',
    $16: '1rem',
    $18: '1.125rem',
    $20: '1.25rem',
    $22: '1.375rem',
    $24: '1.5rem',
    $26: '1.625rem',
    $28: '1.75rem',
    $30: '1.875rem',
    $32: '2rem',
    $34: '2.125rem',
    $36: '2.25rem',
    $38: '2.375rem',
    $40: '2.5rem',
    $42: '2.625rem',
    $44: '2.75rem',
    $46: '2.875rem',
    $48: '3rem',
    $50: '3.125rem',
    $52: '3.25rem',
    $54: '3.375rem',
    $56: '3.5rem',
    $58: '3.625rem',
    $60: '3.75rem',
    $62: '3.875rem',
    $64: '4rem',
    $66: '4.125rem',
    $68: '4.25rem',
  },
});

type MakeSizeSet<T extends number[]> = `$${T[number]}`;
