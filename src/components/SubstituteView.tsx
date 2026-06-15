import { RefreshCw } from 'lucide-react';
import { useRecipe } from '../context/RecipeContext';
import IngredientCard from './IngredientCard';
import SubstitutionModal from './SubstitutionModal';

const DIETARY_OPTIONS = ['vegan', 'gluten-free', 'dairy-free', 'nut-free', 'low-FODMAP'];

export default function SubstituteView() {
  const { state, dispatch } = useRecipe();
  const { parsed, scaled, selectedIngredientId, dietaryPreferences } = state;

  if (!parsed) return null;

  const substitutedCount = scaled.filter(i => i.isSubstituted).length;

  return (
    <div className="animate-fade-up">
      {/* Page header */}
      <div className="mb-8">
        <h1
          className="font-heading text-3xl sm:text-4xl font-semibold mb-2 leading-tight"
          style={{ color: 'var(--color-text-primary)', letterSpacing: '-0.02em' }}
        >
          {parsed.title}
        </h1>
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-sm" style={{ color: 'var(--color-text-muted)' }}>
            {parsed.ingredients.length} ingredients
          </span>
          {substitutedCount > 0 && (
            <>
              <span style={{ color: 'var(--color-border-strong)' }}>·</span>
              <span className="flex items-center gap-1.5 font-mono text-sm" style={{ color: 'var(--color-secondary)' }}>
                <RefreshCw size={12} strokeWidth={2.5} />
                {substitutedCount} substituted
              </span>
            </>
          )}
        </div>
      </div>

      {/* Dietary preference filter */}
      {!selectedIngredientId && (
        <div
          className="mb-8 p-5 rounded-xl"
          style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
        >
          <p className="font-mono text-xs uppercase tracking-widest mb-3" style={{ color: 'var(--color-text-faint)' }}>
            Dietary Preferences
          </p>
          <p className="font-body text-xs mb-4" style={{ color: 'var(--color-text-muted)' }}>
            Select your dietary requirements to prioritise matching substitutes.
          </p>
          <div className="flex flex-wrap gap-2">
            {DIETARY_OPTIONS.map(opt => {
              const active = dietaryPreferences.includes(opt);
              return (
                <button
                  key={opt}
                  onClick={() => {
                    const next = active
                      ? dietaryPreferences.filter(p => p !== opt)
                      : [...dietaryPreferences, opt];
                    dispatch({ type: 'SET_DIETARY_PREFERENCES', payload: next });
                  }}
                  className="px-4 py-2 rounded-full font-mono text-xs font-medium transition-all duration-300 hover:opacity-80"
                  style={{
                    background: active ? 'var(--color-secondary)' : 'var(--color-surface-muted)',
                    color: active ? '#fff' : 'var(--color-text-muted)',
                  }}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Substitution modal (detail view) */}
      {selectedIngredientId ? (
        <SubstitutionModal />
      ) : (
        <>
          <p className="font-mono text-xs uppercase tracking-widest mb-5" style={{ color: 'var(--color-text-faint)' }}>
            Select an ingredient to find substitutes
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {scaled.map((ing, i) => (
              <IngredientCard key={ing.id} ingredient={ing} index={i} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
