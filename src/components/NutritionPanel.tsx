import { useMemo } from 'react';
import { Activity } from 'lucide-react';
import { useRecipe } from '../context/RecipeContext';
import { nutritionData } from '../data/nutrition';
import ingredients from '../data/ingredients';
import { UNITS, normalizeUnit } from '../utils/units';

// Approximate grams for common "count" ingredients if unit is missing or "piece"
const COUNT_WEIGHTS: Record<string, number> = {
  'egg': 50,
  'banana': 118,
  'avocado': 150,
  'clove': 5, // garlic clove
  'lemon': 50, // juice of 1 lemon
};

export default function NutritionPanel() {
  const { state } = useRecipe();
  const { scaled, targetServings } = state;

  const nutritionPerServing = useMemo(() => {
    let totalCals = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;
    let mappedIngredients = 0;

    for (const ing of scaled) {
      if (!ing.knowledgeBaseId) continue;
      
      const macro = nutritionData[ing.knowledgeBaseId];
      if (!macro) continue;

      const kbData = ingredients[ing.knowledgeBaseId];
      const normUnit = normalizeUnit(ing.scaledUnit); // MUST use scaledUnit since we use scaledQuantity
      const unitDef = UNITS[normUnit];

      let grams = 0;

      if (unitDef) {
        if (unitDef.type === 'weight') {
          grams = ing.scaledQuantity * unitDef.toBase;
        } else if (unitDef.type === 'volume') {
          const ml = ing.scaledQuantity * unitDef.toBase;
          const densityGPerCup = kbData?.densityGPerCup ?? 200; // fallback density
          grams = ml * (densityGPerCup / 236.588);
        } else if (unitDef.type === 'count' || unitDef.type === 'other') {
          grams = ing.scaledQuantity * (COUNT_WEIGHTS[ing.knowledgeBaseId] ?? 0);
        }
      } else {
        // Fallback for missing/unknown units but known ingredient ID
        grams = ing.scaledQuantity * (COUNT_WEIGHTS[ing.knowledgeBaseId] ?? 0);
      }

      if (grams > 0) {
        mappedIngredients++;
        const factor = grams / 100;
        totalCals += macro.calories * factor;
        totalProtein += macro.protein * factor;
        totalCarbs += macro.carbs * factor;
        totalFat += macro.fat * factor;
      }
    }

    if (targetServings > 0) {
      totalCals /= targetServings;
      totalProtein /= targetServings;
      totalCarbs /= targetServings;
      totalFat /= targetServings;
    }

    return {
      calories: Math.round(totalCals),
      protein: Math.round(totalProtein),
      carbs: Math.round(totalCarbs),
      fat: Math.round(totalFat),
      mappedIngredients,
      totalIngredients: scaled.length,
    };
  }, [scaled, targetServings]);

  if (scaled.length === 0) return null;

  return (
    <div className="rounded-xl p-5 mt-6 animate-fade-up" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
      <div className="flex items-center gap-2 mb-4">
        <Activity size={16} color="var(--color-accent)" />
        <h3 className="font-heading text-lg font-semibold" style={{ color: 'var(--color-text-primary)' }}>
          Nutrition Estimator
        </h3>
      </div>
      
      <div className="grid grid-cols-4 gap-3 mb-4">
        <div className="text-center">
          <div className="font-heading text-2xl font-semibold" style={{ color: 'var(--color-text-primary)' }}>
            {nutritionPerServing.calories}
          </div>
          <div className="font-mono text-[10px] uppercase tracking-wider" style={{ color: 'var(--color-text-faint)' }}>
            kcal
          </div>
        </div>
        <div className="text-center border-l" style={{ borderColor: 'var(--color-border)' }}>
          <div className="font-heading text-2xl font-semibold" style={{ color: 'var(--color-text-primary)' }}>
            {nutritionPerServing.protein}g
          </div>
          <div className="font-mono text-[10px] uppercase tracking-wider" style={{ color: 'var(--color-text-faint)' }}>
            Protein
          </div>
        </div>
        <div className="text-center border-l" style={{ borderColor: 'var(--color-border)' }}>
          <div className="font-heading text-2xl font-semibold" style={{ color: 'var(--color-text-primary)' }}>
            {nutritionPerServing.carbs}g
          </div>
          <div className="font-mono text-[10px] uppercase tracking-wider" style={{ color: 'var(--color-text-faint)' }}>
            Carbs
          </div>
        </div>
        <div className="text-center border-l" style={{ borderColor: 'var(--color-border)' }}>
          <div className="font-heading text-2xl font-semibold" style={{ color: 'var(--color-text-primary)' }}>
            {nutritionPerServing.fat}g
          </div>
          <div className="font-mono text-[10px] uppercase tracking-wider" style={{ color: 'var(--color-text-faint)' }}>
            Fat
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 pt-3 border-t" style={{ borderColor: 'var(--color-border)' }}>
        <p className="font-mono text-[9px] uppercase tracking-widest" style={{ color: 'var(--color-text-faint)' }}>
          Per Serving
        </p>
        <p className="font-mono text-[9px] text-right" style={{ color: 'var(--color-text-muted)' }}>
          Based on {nutritionPerServing.mappedIngredients} / {nutritionPerServing.totalIngredients} items
        </p>
      </div>
    </div>
  );
}
