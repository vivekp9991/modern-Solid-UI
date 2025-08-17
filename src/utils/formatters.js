/**
 * Utility functions for formatting numbers, currency, and percentages
 */

export const parseMoney = (str) => {
  if (typeof str === 'number') return str;
  const cleaned = (str || '0').replace(/[^0-9.-]/g, '');
  return Number(cleaned) || 0;
};

export const parsePercent = (str) => {
  if (typeof str === 'number') return str;
  const cleaned = (str || '0').replace(/[^0-9.-]/g, '');
  return Number(cleaned) || 0;
};

export const formatCurrency = (num) => {
  const n = Number(num) || 0;
  const sign = n < 0 ? '-' : '';
  const formatted = Math.abs(n).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  return `${sign}$${formatted}`;
};

export const formatPercent = (num) => {
  const n = Number(num) || 0;
  return `${n.toFixed(2)}%`;
};

export const formatNumber = (num, decimals = 0) => {
  const n = Number(num) || 0;
  return n.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
};

export const formatCompactNumber = (num) => {
  const n = Number(num) || 0;
  if (Math.abs(n) >= 1e9) {
    return (n / 1e9).toFixed(1) + 'B';
  } else if (Math.abs(n) >= 1e6) {
    return (n / 1e6).toFixed(1) + 'M';
  } else if (Math.abs(n) >= 1e3) {
    return (n / 1e3).toFixed(1) + 'K';
  }
  return formatNumber(n, 2);
};

export const getPercentageClass = (value) => {
  const num = parsePercent(value);
  return num >= 0 ? 'positive' : 'negative';
};

export const formatReturnValue = (num) => {
  const n = Number(num) || 0;
  const sign = n >= 0 ? '+' : '';
  return `${sign}${formatCurrency(n)}`;
};