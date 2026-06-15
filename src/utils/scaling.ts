import ingredients from '../data/ingredients';
import type { ParsedIngredient } from './parser';
import { convertUnit, type UnitSystem } from './units';
import { formatQuantity } from './fractions';

export interface ScaledIngredient extends ParsedIngredient {
  scaledQuantity: number;
  scaledUnit: string;
  displayQuantity: string;
  hasNonLinearWarning: boolean;
  warningMessage?: string;
  /** For baker's percentage mode: percentage relative to flour weight */
  bakersPercentage?: number;
}

export interface ScalingWarning {
  ingredientId: string;
  ingredientName: string;
  message: string;
  severity: 'caution' | 'warning';
}

/** Non-linear scaling cap: returns a recommended ceiling for the multiplier */
function getNonLinearCeiling(kbId: string): number {
  return ingredients[kbId]?.scalingCeiling ?? 4;
}

/** Apply smart non-linear scaling. Returns adjusted quantity and warning if needed. */
function applyNonLinearScaling(
  quantity: number,
  factor: number,
  kbId: string,
): { adjustedQty: number; warning?: string } {
  const ceiling = getNonLinearCeiling(kbId);
  if (factor <= ceiling) {
    return { adjustedQty: quantity * factor };
  }
  // Apply sqrt-based dampening beyond ceiling
  const base = quantity * ceiling;
  const excess = factor - ceiling;
  const dampened = base + quantity * Math.sqrt(excess);
  return {
    adjustedQty: dampened,
    warning: `This ingredient scales non-linearly. At ${factor}x, use approximately ${formatQuantity(dampened, '')} instead of ${formatQuantity(quantity * factor, '')} — exceeding recommended ceiling of ${ceiling}x.`,
  };
}

/** Update instructions text when a substitution replaces an ingredient name */
export function applySubstitutionToInstructions(
  instructions: string[],
  originalName: string,
  substituteName: string,
): string[] {
  const lower = originalName.toLowerCase();
  return instructions.map(inst => {
    const re = new RegExp(`\\b${lower}\\b`, 'gi');
    return inst.replace(re, substituteName);
  });
}

export function scaleIngredients(
  parsedIngredients: ParsedIngredient[],
  originalServings: number,
  targetServings: number,
  unitSystem: UnitSystem,
  bakersPercentageMode: boolean,
): { scaled: ScaledIngredient[]; warnings: ScalingWarning[] } {
  const factor = originalServings > 0 ? targetServings / originalServings : 1;
  const warnings: ScalingWarning[] = [];

  // Find total flour weight for baker's percentage
  let totalFlourGrams = 0;
  if (bakersPercentageMode) {
    for (const ing of parsedIngredients) {
      if (ing.knowledgeBaseId && ['flour', 'bread-flour', 'cake-flour'].includes(ing.knowledgeBaseId)) {
        const kbData = ingredients[ing.knowledgeBaseId];
        const densityGPerCup = kbData?.densityGPerCup ?? 125;
        // Convert to grams
        if (ing.unit === 'g' || ing.unit === 'kg') {
          totalFlourGrams += ing.unit === 'kg' ? ing.quantity * 1000 : ing.quantity;
        } else if (ing.unit === 'cups' || ing.unit === 'cup') {
          totalFlourGrams += ing.quantity * densityGPerCup;
        } else {
          totalFlourGrams += ing.quantity * densityGPerCup;
        }
      }
    }
    // Scale flour to target servings
    totalFlourGrams *= factor;
  }

  const scaled: ScaledIngredient[] = parsedIngredients.map(ing => {
    const kbId = ing.knowledgeBaseId;
    const kbData = kbId ? ingredients[kbId] : null;
    const isNonLinear = kbData?.nonLinear ?? false;

    let scaledQty = ing.quantity * factor;
    let warningMsg: string | undefined;
    let hasNonLinearWarning = false;

    if (isNonLinear && kbId) {
      const result = applyNonLinearScaling(ing.quantity, factor, kbId);
      scaledQty = result.adjustedQty;
      if (result.warning) {
        warningMsg = result.warning;
        hasNonLinearWarning = true;
        warnings.push({
          ingredientId: ing.id,
          ingredientName: ing.name,
          message: result.warning,
          severity: factor > 6 ? 'warning' : 'caution',
        });
      }
    }

    const converted = convertUnit(scaledQty, ing.unit, unitSystem);

    // Baker's percentage
    let bakersPercentage: number | undefined;
    if (bakersPercentageMode && totalFlourGrams > 0 && kbData) {
      const densityGPerCup = kbData.densityGPerCup ?? 200;
      let ingGrams = 0;
      if (ing.unit === 'g') ingGrams = scaledQty;
      else if (ing.unit === 'kg') ingGrams = scaledQty * 1000;
      else if (ing.unit === 'cups' || ing.unit === 'cup') ingGrams = scaledQty * densityGPerCup;
      else ingGrams = scaledQty * densityGPerCup;
      bakersPercentage = (ingGrams / totalFlourGrams) * 100;
    }

    return {
      ...ing,
      scaledQuantity: converted.value,
      scaledUnit: converted.unit,
      displayQuantity: formatQuantity(converted.value, converted.unit),
      hasNonLinearWarning,
      warningMessage: warningMsg,
      bakersPercentage,
    };
  });

  return { scaled, warnings };
}
