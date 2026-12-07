import type { CurrencyCode, DataRow } from '../types/fairpay';
import { parseNumericValue } from './statistics';

export const LIVE_RATES_API_URL = 'https://open.er-api.com/v6/latest/USD';
const LIVE_RATES_STORAGE_KEY = 'fairpay_idr_rates_v1';
const LIVE_RATES_TTL_MS = 6 * 60 * 60 * 1000;

export const EXCHANGE_RATES_TO_IDR: Record<CurrencyCode, number> = {
  IDR: 1,
  USD: 18407,
  EUR: 19918,
  GBP: 23896,
  SGD: 14207,
  MYR: 4395,
  AUD: 12118,
  JPY: 114.53,
  CNY: 2758,
  INR: 197.6,
  KRW: 13.97,
};

export interface LiveExchangeRateState {
  rates: Record<CurrencyCode, number>;
  source: 'live' | 'cache' | 'fallback';
  provider: string;
  updatedAtLabel: string;
  fetchedAt: number;
}

export function getRateToIdr(
  sourceCurrency: CurrencyCode,
  ratesOverride?: Partial<Record<CurrencyCode, number>>
): number {
  const overrideRate = ratesOverride?.[sourceCurrency];
  if (typeof overrideRate === 'number' && Number.isFinite(overrideRate) && overrideRate > 0) {
    return overrideRate;
  }
  return EXCHANGE_RATES_TO_IDR[sourceCurrency] ?? 1;
}

export function getFallbackExchangeRateState(): LiveExchangeRateState {
  return {
    rates: { ...EXCHANGE_RATES_TO_IDR },
    source: 'fallback',
    provider: 'Kurs Acuan Bawaan',
    updatedAtLabel: '7 Des 2026',
    fetchedAt: 0,
  };
}

function formatRateDateId(utcString?: string): string {
  const parsed = utcString ? new Date(utcString) : new Date();
  const validDate = Number.isNaN(parsed.getTime()) ? new Date() : parsed;
  return validDate.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function readCachedRates(): LiveExchangeRateState | null {
  if (typeof window === 'undefined' || !window.localStorage) return null;
  try {
    const raw = window.localStorage.getItem(LIVE_RATES_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LiveExchangeRateState>;
    if (!parsed || typeof parsed.fetchedAt !== 'number' || !parsed.rates) return null;
    if (typeof parsed.rates.USD !== 'number' || parsed.rates.USD <= 0) return null;
    return {
      rates: { ...EXCHANGE_RATES_TO_IDR, ...parsed.rates, IDR: 1 },
      source: 'cache',
      provider: parsed.provider || 'open.er-api.com',
      updatedAtLabel: parsed.updatedAtLabel || formatRateDateId(),
      fetchedAt: parsed.fetchedAt,
    };
  } catch {
    return null;
  }
}

/**
 * Fetches latest daily IDR exchange rates from open.er-api.com (free, no API key),
 * caches in localStorage for 6 hours, and falls back gracefully when offline.
 */
export async function fetchLatestIdrRates(options?: {
  forceRefresh?: boolean;
}): Promise<LiveExchangeRateState> {
  const cached = readCachedRates();
  if (!options?.forceRefresh && cached && Date.now() - cached.fetchedAt < LIVE_RATES_TTL_MS) {
    return cached;
  }

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutId =
    controller !== null ? globalThis.setTimeout(() => controller.abort(), 6000) : null;

  try {
    const res = await fetch(LIVE_RATES_API_URL, {
      signal: controller?.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as {
      result?: string;
      time_last_update_utc?: string;
      rates?: Record<string, number>;
    };

    const idrPerUsd = data?.rates?.IDR;
    if (data?.result !== 'success' || typeof idrPerUsd !== 'number' || !Number.isFinite(idrPerUsd) || idrPerUsd <= 0) {
      throw new Error('Invalid exchange rate response');
    }

    const nextRates: Record<CurrencyCode, number> = { ...EXCHANGE_RATES_TO_IDR, IDR: 1 };
    for (const code of Object.keys(EXCHANGE_RATES_TO_IDR) as CurrencyCode[]) {
      if (code === 'IDR') continue;
      const rawRate = data.rates?.[code];
      if (typeof rawRate === 'number' && Number.isFinite(rawRate) && rawRate > 0) {
        nextRates[code] = Number((idrPerUsd / rawRate).toFixed(2));
      }
    }

    const liveState: LiveExchangeRateState = {
      rates: nextRates,
      source: 'live',
      provider: 'open.er-api.com',
      updatedAtLabel: formatRateDateId(data.time_last_update_utc),
      fetchedAt: Date.now(),
    };

    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        window.localStorage.setItem(LIVE_RATES_STORAGE_KEY, JSON.stringify(liveState));
      } catch {
        // Ignore storage quota errors
      }
    }

    return liveState;
  } catch {
    return cached ?? getFallbackExchangeRateState();
  } finally {
    if (timeoutId !== null) {
      globalThis.clearTimeout(timeoutId);
    }
  }
}

/**
 * Converts monetary columns in a dataset to IDR on an in-memory copy without mutating source rows.
 */
export function convertRowsToIdr(
  rows: DataRow[],
  salaryCol: string,
  sourceCurrency: CurrencyCode,
  ratesOverride?: Partial<Record<CurrencyCode, number>>
): DataRow[] {
  const rate = getRateToIdr(sourceCurrency, ratesOverride);
  if (sourceCurrency === 'IDR' || rate === 1 || !salaryCol) {
    return rows;
  }

  return rows.map((row) => {
    const nextRow: DataRow = { ...row };
    for (const key of Object.keys(nextRow)) {
      const isTargetMonetary =
        key === salaryCol || /bonus|allowance|tunjangan|basepay|salary|gaji/i.test(key);
      if (!isTargetMonetary) continue;
      const parsed = parseNumericValue(nextRow[key]);
      if (parsed !== null) {
        nextRow[key] = Math.round(parsed * rate);
      }
    }
    return nextRow;
  });
}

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
