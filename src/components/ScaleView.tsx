import { ArrowLeft, RefreshCw } from 'lucide-react';
import { useRecipe } from '../context/RecipeContext';
import ScalingControls from './ScalingControls';
import IngredientCard from './IngredientCard';
import SubstitutionModal from './SubstitutionModal';
import NutritionPanel from './NutritionPanel';

const DIETARY_OPTIONS = ['vegan', 'gluten-free', 'dairy-free', 'nut-free', 'low-FODMAP'];

export default function ScaleView() {
  const { state, dispatch } = useRecipe();
  const { parsed, scaled, selectedIngredientId, dietaryPreferences } = state;

  if (!parsed) return null;

  const substitutedCount = scaled.filter(i => i.isSubstituted).length;

  return (
    <div className="animate-fade-up" style={{ overflow: 'hidden' }}>
      {/* Back to input */}
      <button
        onClick={() => dispatch({ type: 'SET_ACTIVE_TAB', payload: 'input' })}
        className="flex items-center gap-1.5 mb-6 font-body text-sm transition-all duration-300 hover:opacity-70"
        style={{ color: 'var(--color-text-muted)' }}
      >
        <ArrowLeft size={14} strokeWidth={2} />
        Back to input
      </button>

      {/* Page header */}
      <div className="mb-6">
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
          className="mb-6 p-4 rounded-xl"
          style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
        >
          <p className="font-body text-sm mb-1" style={{ color: 'var(--color-text-secondary)' }}>
            Dietary preferences — filters substitution suggestions
          </p>
          <div className="flex flex-wrap gap-2 mt-3">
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
                    background: active ? 'var(--color-text-primary)' : 'var(--color-surface-muted)',
                    color: active ? 'var(--color-surface)' : 'var(--color-text-muted)',
                  }}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Mobile: controls on top, then ingredients ── */}
      <div className="lg:hidden mb-6">
        <ScalingControls />
        <NutritionPanel />
      </div>

      {/* ── Desktop: CSS Grid 2-column (sidebar | content) ── */}
      <div
        className="hidden lg:grid items-start"
        style={{
          gridTemplateColumns: '260px 1fr',
          gap: '2rem',
        }}
      >
        {/* Left: sticky sidebar */}
        <div style={{ position: 'sticky', top: '6.5rem', overflow: 'hidden' }}>
          <ScalingControls />
          <NutritionPanel />
        </div>

        {/* Right: ingredient cards */}
        <div style={{ minWidth: 0, overflow: 'hidden' }}>
          {selectedIngredientId ? (
            <SubstitutionModal />
          ) : (
            <>
              <p
                className="font-mono text-xs uppercase tracking-widest mb-5"
                style={{ color: 'var(--color-text-faint)' }}
              >
                Ingredients — click any card to substitute
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                  gap: '0.75rem',
                }}
              >
                {scaled.map((ing, i) => (
                  <IngredientCard key={ing.id} ingredient={ing} index={i} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* ── Mobile ingredient cards ── */}
      <div className="lg:hidden">
        {selectedIngredientId ? (
          <SubstitutionModal />
        ) : (
          <>
            <p
              className="font-mono text-xs uppercase tracking-widest mb-4"
              style={{ color: 'var(--color-text-faint)' }}
            >
              Ingredients — click any card to substitute
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {scaled.map((ing, i) => (
                <IngredientCard key={ing.id} ingredient={ing} index={i} />
              ))}
            </div>
          </>
        )}
      </div>

      {/* ── Instructions ── */}
      {!selectedIngredientId && parsed.instructions.length > 0 && (
        <div className="mt-12 pt-8" style={{ borderTop: '1px solid var(--color-border)' }}>
          <h2 className="font-heading text-2xl font-semibold mb-6" style={{ color: 'var(--color-text-primary)' }}>
            Instructions
          </h2>
          <div className="space-y-4 max-w-3xl">
            {parsed.instructions.map((step, idx) => (
              <div key={idx} className="flex gap-4 p-5 rounded-xl animate-fade-up" style={{ animationDelay: `${idx * 50}ms`, background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>
                <div className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-mono text-sm font-bold" style={{ background: 'var(--color-surface-muted)', color: 'var(--color-text-primary)' }}>
                  {idx + 1}
                </div>
                <p className="font-body text-base leading-relaxed pt-1" style={{ color: 'var(--color-text-secondary)' }}>
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
