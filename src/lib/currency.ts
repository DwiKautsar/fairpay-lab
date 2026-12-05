import type { CurrencyCode, DataRow } from '../types/fairpay';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  locale: string;
  spaceAfterSymbol: boolean;
  excelNumFmt: string;
  compactStyle: 'id' | 'intl';
}

export const CURRENCY_CONFIGS: Record<CurrencyCode, CurrencyConfig> = {
  IDR: {
    code: 'IDR',
    symbol: 'Rp',
    label: 'Rupiah Indonesia (IDR · Rp)',
    locale: 'id-ID',
    spaceAfterSymbol: true,
    excelNumFmt: '"Rp"#,##0',
    compactStyle: 'id',
  },
  USD: {
    code: 'USD',
    symbol: '$',
    label: 'US Dollar (USD · $)',
    locale: 'en-US',
    spaceAfterSymbol: false,
    excelNumFmt: '$#,##0',
    compactStyle: 'intl',
  },
  EUR: {
    code: 'EUR',
    symbol: '€',
    label: 'Euro (EUR · €)',
    locale: 'de-DE',
    spaceAfterSymbol: false,
    excelNumFmt: '€#,##0',
    compactStyle: 'intl',
  },
  GBP: {
    code: 'GBP',
    symbol: '£',
    label: 'Pound Sterling (GBP · £)',
    locale: 'en-GB',
    spaceAfterSymbol: false,
    excelNumFmt: '£#,##0',
    compactStyle: 'intl',
  },
  SGD: {
    code: 'SGD',
    symbol: 'S$',
    label: 'Singapore Dollar (SGD · S$)',
    locale: 'en-SG',
    spaceAfterSymbol: false,
    excelNumFmt: '"S$"#,##0',
    compactStyle: 'intl',
  },
  MYR: {
    code: 'MYR',
    symbol: 'RM',
    label: 'Malaysian Ringgit (MYR · RM)',
    locale: 'ms-MY',
    spaceAfterSymbol: true,
    excelNumFmt: '"RM"#,##0',
    compactStyle: 'intl',
  },
  AUD: {
    code: 'AUD',
    symbol: 'A$',
    label: 'Australian Dollar (AUD · A$)',
    locale: 'en-AU',
    spaceAfterSymbol: false,
    excelNumFmt: '"A$"#,##0',
    compactStyle: 'intl',
  },
  JPY: {
    code: 'JPY',
    symbol: '¥',
    label: 'Japanese Yen (JPY · ¥)',
    locale: 'ja-JP',
    spaceAfterSymbol: false,
    excelNumFmt: '¥#,##0',
    compactStyle: 'intl',
  },
  CNY: {
    code: 'CNY',
    symbol: 'CN¥',
    label: 'Chinese Yuan (CNY · ¥)',
    locale: 'zh-CN',
    spaceAfterSymbol: false,
    excelNumFmt: '"CN¥"#,##0',
    compactStyle: 'intl',
  },
  INR: {
    code: 'INR',
    symbol: '₹',
    label: 'Indian Rupee (INR · ₹)',
    locale: 'en-IN',
    spaceAfterSymbol: false,
    excelNumFmt: '₹#,##0',
    compactStyle: 'intl',
  },
  KRW: {
    code: 'KRW',
    symbol: '₩',
    label: 'South Korean Won (KRW · ₩)',
    locale: 'ko-KR',
    spaceAfterSymbol: false,
    excelNumFmt: '₩#,##0',
    compactStyle: 'intl',
  },
};

export const CURRENCY_OPTIONS: CurrencyConfig[] = Object.values(CURRENCY_CONFIGS);

export function getCurrencyConfig(code: CurrencyCode = 'USD'): CurrencyConfig {
  return CURRENCY_CONFIGS[code] ?? CURRENCY_CONFIGS.USD;
}

export function detectCurrencyFromText(text: string): CurrencyCode | null {
  if (!text) return null;
  if (/(?:^|[\s([\-])(?:rp\.?|idr)\b|\brupiah\b/i.test(text) || /Rp/i.test(text)) return 'IDR';
  if (/\b(?:myr|ringgit)\b|(?:^|[\s([\-])rm\s?\d/i.test(text) || /\(rm\)/i.test(text)) return 'MYR';
  if (/s\$|\bsgd\b/i.test(text)) return 'SGD';
  if (/a\$|\baud\b/i.test(text)) return 'AUD';
  if (/€|\b(?:eur|euro)\b/i.test(text)) return 'EUR';
  if (/£|\b(?:gbp|pound)\b/i.test(text)) return 'GBP';
  if (/₹|\b(?:inr|rupee)\b/i.test(text)) return 'INR';
  if (/₩|\b(?:krw|won)\b/i.test(text)) return 'KRW';
  if (/cn¥|\b(?:cny|rmb|yuan)\b/i.test(text)) return 'CNY';
  if (/¥|\b(?:jpy|yen)\b/i.test(text)) return 'JPY';
  if (/\$|\b(?:usd|dollar)\b/i.test(text)) return 'USD';
  return null;
}

/**
 * Automatically detects the dataset's currency from cell formatting, raw string prefixes,
 * column names, file name, or numeric magnitude heuristics.
 */
export function detectDatasetCurrency(
  rows: DataRow[],
  salaryCol: string,
  extraHints?: { fileName?: string; excelNumFmts?: string[]; formattedSamples?: string[] }
): CurrencyCode {
  const votes = new Map<CurrencyCode, number>();
  const addVote = (code: CurrencyCode | null, weight = 1) => {
    if (!code) return;
    votes.set(code, (votes.get(code) ?? 0) + weight);
  };

  // 1) Inspect Excel cell number formats and formatted display strings (highest fidelity for .xlsx)
  if (extraHints?.excelNumFmts) {
    for (const fmt of extraHints.excelNumFmts) {
      addVote(detectCurrencyFromText(fmt), 4);
    }
  }
  if (extraHints?.formattedSamples) {
    for (const sample of extraHints.formattedSamples) {
      addVote(detectCurrencyFromText(sample), 3);
    }
  }

  // 2) Inspect raw string values in the salary column
  const sampleRows = rows.slice(0, 80);
  const numericVals: number[] = [];
  for (const row of sampleRows) {
    const raw = row[salaryCol];
    if (raw === null || raw === undefined || raw === '') continue;
    if (typeof raw === 'string') {
      addVote(detectCurrencyFromText(raw), 3);
      const digitsOnly = raw.replace(/[^0-9]/g, '');
      if (digitsOnly) {
        const approx = Number(digitsOnly);
        if (Number.isFinite(approx) && approx > 0) numericVals.push(approx);
      }
    } else if (typeof raw === 'number' && Number.isFinite(raw) && raw > 0) {
      numericVals.push(raw);
    }
  }

  // 3) Inspect salary column name & file name
  addVote(detectCurrencyFromText(salaryCol), 3);
  if (extraHints?.fileName) {
    addVote(detectCurrencyFromText(extraHints.fileName), 2);
  }

  if (votes.size > 0) {
    let bestCode: CurrencyCode = 'USD';
    let bestScore = -1;
    for (const [code, score] of votes) {
      if (score > bestScore) {
        bestScore = score;
        bestCode = code;
      }
    }
    return bestCode;
  }

  // 4) Magnitude & Indonesian column name heuristic for plain unformatted numeric datasets
  if (numericVals.length > 0) {
    const sorted = [...numericVals].sort((a, b) => a - b);
    const med = sorted[Math.floor(sorted.length / 2)];
    const hasIndoColHint = /gaji|upah|penghasilan|tunjangan|kompensasi|pendapatan/i.test(salaryCol);
    if (med >= 1_000_000 || (hasIndoColHint && med >= 500_000)) {
      return 'IDR';
    }
  }

  return 'USD';
}

/**
 * Computes clean, human-readable axis bounds for any currency magnitude (from hundreds to billions).
 */
export function computeNiceAxisBounds(
  minVal: number,
  maxVal: number,
  forceZeroMin = false
): { yMin: number; yMax: number; step: number } {
  const safeMin = Number.isFinite(minVal) ? minVal : 0;
  const safeMax = Number.isFinite(maxVal) ? maxVal : 100;
  const low = forceZeroMin ? 0 : Math.max(0, safeMin);
  const high = Math.max(low + 1, safeMax);
  const rawSpan = high - low;

  const roughStep = rawSpan / 4;
  const magnitude = Math.pow(10, Math.floor(Math.log10(Math.max(1e-9, roughStep))));
  const normalized = roughStep / magnitude;
  const niceFactor = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 2.5 ? 2.5 : normalized <= 5 ? 5 : 10;
  const step = niceFactor * magnitude;

  const yMin = forceZeroMin ? 0 : Math.max(0, Math.floor(low / step) * step);
  const yMax = Math.max(yMin + step * 2, Math.ceil(high / step) * step);

  return { yMin, yMax, step };
}
