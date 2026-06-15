const FRACTIONS: Array<[number, string]> = [
  [1/8, '1/8'], [1/4, '1/4'], [1/3, '1/3'], [3/8, '3/8'],
  [1/2, '1/2'], [5/8, '5/8'], [2/3, '2/3'], [3/4, '3/4'], [7/8, '7/8'],
];

export function toFraction(value: number): string {
  if (value === 0) return '0';
  if (!isFinite(value)) return String(value);

  const whole = Math.floor(value);
  const decimal = value - whole;

  if (decimal < 0.05) return whole > 0 ? String(whole) : '0';
  if (decimal > 0.95) return String(whole + 1);

  let closestFrac = FRACTIONS[0];
  let minDiff = Math.abs(decimal - FRACTIONS[0][0]);
  for (const frac of FRACTIONS) {
    const diff = Math.abs(decimal - frac[0]);
    if (diff < minDiff) { minDiff = diff; closestFrac = frac; }
  }

  if (whole === 0) return closestFrac[1];
  return `${whole} ${closestFrac[1]}`;
}

export function formatQuantity(value: number, unit: string): string {
  if (value <= 0) return '—';

  const u = unit.toLowerCase().trim();

  // ── Metric weight units → decimal ──────────────────────────────────────
  if (u === 'g' || u === 'mg') {
    if (u === 'mg') return `${Math.round(value)}`;
    if (value >= 1000) return `${(value / 1000).toFixed(2).replace(/\.?0+$/, '')} kg`;
    return value < 10 ? value.toFixed(1) : String(Math.round(value));
  }
  if (u === 'kg') {
    return value < 10 ? value.toFixed(2).replace(/\.?0+$/, '') : value.toFixed(1).replace(/\.0$/, '');
  }

  // ── Metric volume units → decimal (NEVER fractions) ────────────────────
  if (u === 'ml') {
    if (value >= 1000) return `${(value / 1000).toFixed(2).replace(/\.?0+$/, '')} l`;
    return value < 10 ? value.toFixed(1) : String(Math.round(value));
  }
  if (u === 'l') {
    return value < 10 ? value.toFixed(2).replace(/\.?0+$/, '') : value.toFixed(1).replace(/\.0$/, '');
  }

  // ── Imperial weight units → decimal ────────────────────────────────────
  if (u === 'oz' || u === 'lb' || u === 'lbs') {
    if (u === 'lb' || u === 'lbs') {
      return value < 10 ? value.toFixed(2).replace(/\.?0+$/, '') : value.toFixed(1).replace(/\.0$/, '');
    }
    return value < 10 ? value.toFixed(1) : String(Math.round(value));
  }

  // ── Everything else (imperial volumes: cups, tsp, tbsp, etc.) → fractions
  return toFraction(value);
}

