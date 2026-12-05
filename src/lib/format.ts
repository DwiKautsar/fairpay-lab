/**
 * Indonesian & multi-currency financial number formatting helpers
 */

import type { CurrencyCode } from '../types/fairpay';
import { getCurrencyConfig } from './currency';

export function formatIntegerId(val: number): string {
  return Math.round(val).toLocaleString('id-ID');
}

export function formatDecimalComma(val: number, decimals = 3): string {
  return val.toFixed(decimals).replace('.', ',');
}

export function formatPValueCompact(p: number): string {
  if (p < 0.001) return '<0.001';
  if (p < 0.1) return p.toFixed(3).replace(/^0/, '');
  return p.toFixed(3);
}

export function formatPValueFull(p: number, useComma = true): string {
  if (p < 0.001) return useComma ? '< 0,001' : '< 0.001';
  const s = p.toFixed(3);
  return useComma ? s.replace('.', ',') : s;
}

function currencyPrefix(currency: CurrencyCode): string {
  const cfg = getCurrencyConfig(currency);
  return cfg.spaceAfterSymbol ? `${cfg.symbol} ` : cfg.symbol;
}

function formatCompactNumber(
  val: number,
  currency: CurrencyCode,
  decimals: number,
  useComma: boolean,
  wholeOnly = false
): string {
  const cfg = getCurrencyConfig(currency);
  const abs = Math.abs(val);
  const sign = val < 0 ? '-' : '';
  const prefix = currencyPrefix(currency);

  const fmtNum = (n: number, dec: number) => {
    const raw = dec === 0 ? Math.round(n).toLocaleString('id-ID') : n.toFixed(dec);
    return useComma ? raw.replace('.', ',') : raw;
  };

  if (cfg.compactStyle === 'id') {
    if (abs >= 1e12) return `${sign}${prefix}${fmtNum(abs / 1e12, wholeOnly ? 1 : decimals)} T`;
    if (abs >= 1e9) return `${sign}${prefix}${fmtNum(abs / 1e9, wholeOnly ? 1 : decimals)} M`;
    if (abs >= 1e6) {
      const jt = abs / 1e6;
      const dec = wholeOnly ? (jt < 10 && Math.abs(jt - Math.round(jt)) > 0.05 ? 1 : 0) : decimals;
      return `${sign}${prefix}${fmtNum(jt, dec)} jt`;
    }
    if (abs >= 1e3) {
      const rb = abs / 1e3;
      const dec = wholeOnly ? 0 : rb >= 100 ? 0 : decimals;
      return `${sign}${prefix}${fmtNum(rb, dec)} rb`;
    }
    return `${sign}${prefix}${Math.round(abs).toLocaleString('id-ID')}`;
  }

  // International compact style (USD, EUR, GBP, SGD, MYR, etc.)
  if (abs >= 1e9) return `${sign}${prefix}${fmtNum(abs / 1e9, wholeOnly ? 1 : decimals)}B`;
  if (abs >= 1e6) {
    if (wholeOnly) return `${sign}${prefix}${fmtNum(abs / 1e6, 1)}M`;
    const k = abs / 1e3;
    return `${sign}${prefix}${Math.round(k).toLocaleString('id-ID')}k`;
  }
  if (abs >= 1e3) {
    const k = abs / 1e3;
    const dec = wholeOnly ? 0 : decimals;
    const s = dec === 0 ? String(Math.round(k)) : k.toFixed(dec);
    return `${sign}${prefix}${useComma ? s.replace('.', ',') : s}k`;
  }
  return `${sign}${prefix}${Math.round(abs).toLocaleString(cfg.locale)}`;
}

export function formatSalaryK(val: number, decimals = 1, currency: CurrencyCode = 'USD'): string {
  const cfg = getCurrencyConfig(currency);
  return formatCompactNumber(val, currency, decimals, cfg.compactStyle === 'id', false);
}

export function formatSalaryKComma(
  val: number,
  decimals = 1,
  currency: CurrencyCode = 'USD'
): string {
  return formatCompactNumber(val, currency, decimals, true, false);
}

export function formatSalaryKWhole(val: number, currency: CurrencyCode = 'USD'): string {
  if (Math.abs(val) < 1e-6) return `${currencyPrefix(currency)}0`;
  const cfg = getCurrencyConfig(currency);
  return formatCompactNumber(val, currency, 0, cfg.compactStyle === 'id', true);
}

export function formatBudgetK(val: number, currency: CurrencyCode = 'USD'): string {
  if (Math.abs(val) < 1e-6) return `${currencyPrefix(currency)}0`;
  const cfg = getCurrencyConfig(currency);
  if (cfg.compactStyle === 'id') {
    return formatCompactNumber(val, currency, 1, true, false);
  }
  const k = Math.round(val / 1000);
  const prefix = currencyPrefix(currency);
  if (k >= 1000) {
    return `${prefix}${k.toLocaleString('id-ID')}k`;
  }
  if (Math.abs(val) < 1000) {
    return `${prefix}${Math.round(val).toLocaleString(cfg.locale)}`;
  }
  return `${prefix}${k}k`;
}

export function formatCurrencyFull(val: number, currency: CurrencyCode = 'USD'): string {
  const cfg = getCurrencyConfig(currency);
  const sign = val < 0 ? '-' : '';
  const formatted = Math.round(Math.abs(val)).toLocaleString(cfg.locale);
  return `${sign}${currencyPrefix(currency)}${formatted}`;
}

export function formatCurrencyAxisLabel(
  currency: CurrencyCode = 'USD',
  logTransform = false
): string {
  if (logTransform) return `Skala ln(${currency})`;
  const cfg = getCurrencyConfig(currency);
  return cfg.compactStyle === 'id' ? `${currency} · Rupiah` : `${currency} · ribuan`;
}

export function formatPercentComma(val: number, decimals = 1): string {
  return `${val.toFixed(decimals).replace('.', ',')}%`;
}

export function formatPercentDot(val: number, decimals = 1): string {
  return `${val.toFixed(decimals)}%`;
}
