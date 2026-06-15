export type UnitSystem = 'metric' | 'imperial';

export interface UnitDef {
  abbr: string;
  fullName: string;
  system: UnitSystem | 'both';
  type: 'volume' | 'weight' | 'count' | 'other';
  /** Conversion to base unit (ml for volume, g for weight) */
  toBase: number;
}

export const UNITS: Record<string, UnitDef> = {
  // Volume - metric
  ml:   { abbr: 'ml',  fullName: 'milliliter',  system: 'metric',   type: 'volume', toBase: 1 },
  l:    { abbr: 'l',   fullName: 'liter',        system: 'metric',   type: 'volume', toBase: 1000 },
  // Volume - imperial
  tsp:  { abbr: 'tsp', fullName: 'teaspoon',     system: 'imperial', type: 'volume', toBase: 4.929 },
  tbsp: { abbr: 'tbsp',fullName: 'tablespoon',   system: 'imperial', type: 'volume', toBase: 14.787 },
  floz: { abbr: 'fl oz',fullName: 'fluid ounce', system: 'imperial', type: 'volume', toBase: 29.574 },
  cup:  { abbr: 'cup', fullName: 'cup',          system: 'imperial', type: 'volume', toBase: 236.588 },
  cups: { abbr: 'cups',fullName: 'cups',         system: 'imperial', type: 'volume', toBase: 236.588 },
  pt:   { abbr: 'pt',  fullName: 'pint',         system: 'imperial', type: 'volume', toBase: 473.176 },
  qt:   { abbr: 'qt',  fullName: 'quart',        system: 'imperial', type: 'volume', toBase: 946.353 },
  gal:  { abbr: 'gal', fullName: 'gallon',       system: 'imperial', type: 'volume', toBase: 3785.41 },
  // Weight - metric
  g:    { abbr: 'g',   fullName: 'gram',         system: 'metric',   type: 'weight', toBase: 1 },
  kg:   { abbr: 'kg',  fullName: 'kilogram',     system: 'metric',   type: 'weight', toBase: 1000 },
  mg:   { abbr: 'mg',  fullName: 'milligram',    system: 'metric',   type: 'weight', toBase: 0.001 },
  // Weight - imperial
  oz:   { abbr: 'oz',  fullName: 'ounce',        system: 'imperial', type: 'weight', toBase: 28.3495 },
  lb:   { abbr: 'lb',  fullName: 'pound',        system: 'imperial', type: 'weight', toBase: 453.592 },
  lbs:  { abbr: 'lbs', fullName: 'pounds',       system: 'imperial', type: 'weight', toBase: 453.592 },
  // Count
  piece:{ abbr: 'piece',fullName: 'piece',       system: 'both',     type: 'count', toBase: 1 },
  pinch:{ abbr: 'pinch',fullName: 'pinch',       system: 'both',     type: 'other', toBase: 1 },
  clove:{ abbr: 'clove',fullName: 'clove',       system: 'both',     type: 'count', toBase: 1 },
  cloves:{abbr: 'cloves',fullName:'cloves',      system: 'both',     type: 'count', toBase: 1 },
};

const UNIT_ALIASES: Record<string, string> = {
  teaspoon: 'tsp', teaspoons: 'tsp', 'tsp.': 'tsp',
  tablespoon: 'tbsp', tablespoons: 'tbsp', 'tbsp.': 'tbsp',
  'fluid ounce': 'floz', 'fluid ounces': 'floz',
  cup: 'cups', cups: 'cups',
  pint: 'pt', pints: 'pt',
  quart: 'qt', quarts: 'qt',
  gallon: 'gal', gallons: 'gal',
  gram: 'g', grams: 'g',
  kilogram: 'kg', kilograms: 'kg',
  milligram: 'mg', milligrams: 'mg',
  ounce: 'oz', ounces: 'oz',
  pound: 'lb', pounds: 'lbs',
  milliliter: 'ml', milliliters: 'ml', millilitre: 'ml', millilitres: 'ml',
  liter: 'l', liters: 'l', litre: 'l', litres: 'l',
  pinch: 'pinch', pinches: 'pinch',
  clove: 'clove', cloves: 'cloves',
};

export function normalizeUnit(raw: string): string {
  const lower = raw.toLowerCase().trim();
  return UNIT_ALIASES[lower] ?? lower;
}

/** Preferred display unit when converting to a target system */
const VOLUME_CONVERSIONS: Record<UnitSystem, Array<{ key: string; threshold: number }>> = {
  metric:   [
    { key: 'ml',  threshold: 0 },
    { key: 'l',   threshold: 1000 },
  ],
  imperial: [
    { key: 'tsp',  threshold: 0 },
    { key: 'tbsp', threshold: 14.787 * 3 },
    { key: 'cups', threshold: 236.588 * 0.5 },
    { key: 'pt',   threshold: 473.176 * 2 },
    { key: 'qt',   threshold: 946.353 * 4 },
  ],
};

const WEIGHT_CONVERSIONS: Record<UnitSystem, Array<{ key: string; threshold: number }>> = {
  metric:   [
    { key: 'g',  threshold: 0 },
    { key: 'kg', threshold: 1000 },
  ],
  imperial: [
    { key: 'oz', threshold: 0 },
    { key: 'lb', threshold: 453.592 },
  ],
};

export interface ConvertedUnit {
  value: number;
  unit: string;
}

export function convertUnit(value: number, fromUnit: string, toSystem: UnitSystem): ConvertedUnit {
  const normFrom = normalizeUnit(fromUnit);
  const fromDef = UNITS[normFrom];
  if (!fromDef) return { value, unit: fromUnit };

  // Already in the right system or 'both' — no conversion needed
  if (fromDef.system === toSystem || fromDef.system === 'both') {
    return { value, unit: normFrom };
  }

  const baseValue = value * fromDef.toBase;

  if (fromDef.type === 'volume') {
    const steps = VOLUME_CONVERSIONS[toSystem];
    let best = steps[0];
    for (const step of steps) {
      const def = UNITS[step.key];
      if (def && baseValue >= step.threshold) best = step;
    }
    return { value: baseValue / UNITS[best.key].toBase, unit: best.key };
  }

  if (fromDef.type === 'weight') {
    const steps = WEIGHT_CONVERSIONS[toSystem];
    let best = steps[0];
    for (const step of steps) {
      if (baseValue >= step.threshold) best = step;
    }
    return { value: baseValue / UNITS[best.key].toBase, unit: best.key };
  }

  return { value, unit: normFrom };
}

export function getUnitType(unit: string): 'volume' | 'weight' | 'count' | 'other' {
  const norm = normalizeUnit(unit);
  return UNITS[norm]?.type ?? 'other';
}
