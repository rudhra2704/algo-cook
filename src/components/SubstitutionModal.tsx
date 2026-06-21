import { X, AlertCircle, RefreshCw, ArrowLeft } from 'lucide-react';
import { useRecipe } from '../context/RecipeContext';
import substitutions from '../data/substitutions';
import ingredients from '../data/ingredients';
import type { SubstituteOption } from '../data/substitutions';
import { useToast } from '../hooks/use-toast';

const DIETARY_COLORS: Record<string, { bg: string; text: string }> = {
  'vegan':       { bg: 'var(--color-diet-vegan-bg, #e8f0e8)', text: 'var(--color-diet-vegan-text, #3a6a3a)' },
  'gluten-free': { bg: 'var(--color-diet-gf-bg, #e8eef5)', text: 'var(--color-diet-gf-text, #2a3a5a)' },
  'dairy-free':  { bg: 'var(--color-diet-df-bg, #f5eee8)', text: 'var(--color-diet-df-text, #5a3a2a)' },
  'nut-free':    { bg: 'var(--color-diet-nf-bg, #f5f0e4)', text: 'var(--color-diet-nf-text, #4a3c20)' },
  'low-FODMAP':  { bg: 'var(--color-diet-lf-bg, #e8f5f0)', text: 'var(--color-diet-lf-text, #1a4a3a)' },
  'keto':        { bg: 'var(--color-diet-keto-bg, #f0e8f5)', text: 'var(--color-diet-keto-text, #3a1a5a)' },
};

function CompatibilityBar({ score }: { score: number }) {
  const color = score >= 85 ? 'var(--color-secondary)' : score >= 70 ? 'var(--color-gold)' : 'var(--color-accent)';
  return (
    <div className="flex items-center gap-3">
      <div
        className="flex-1 h-1.5 rounded-full overflow-hidden"
        style={{ background: 'var(--color-surface-muted)' }}
      >
        <div
          className="h-full rounded-full animate-fill-bar"
          style={{
            width: `${score}%`,
            background: color,
            transition: 'width 600ms ease',
          }}
        />
      </div>
      <span className="font-mono text-xs font-medium w-8 text-right" style={{ color }}>
        {score}%
      </span>
    </div>
  );
}

function SubstituteCard({
  option,
  onApply,
  preferences,
}: {
  option: SubstituteOption;
  onApply: () => void;
  preferences: string[];
}) {
  const prefMatches = preferences.filter(p => option.dietaryFlags.includes(p as never)).length;
  const prefTotal = preferences.length;

  return (
    <div
      className="rounded-xl p-5 animate-fade-up"
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        boxShadow: '0 2px 8px rgba(26,26,26,0.06)',
      }}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <h4 className="font-heading text-base font-semibold" style={{ color: 'var(--color-text-primary)' }}>
            {option.name}
          </h4>
          {option.ratio !== 1 && (
            <p className="font-mono text-xs mt-0.5" style={{ color: 'var(--color-accent)' }}>
              Use {option.ratio}× the original quantity
            </p>
          )}
        </div>
        <button
          onClick={onApply}
          className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-body text-xs font-medium transition-all duration-300 hover:opacity-80 active:scale-95"
          style={{ background: 'var(--color-text-primary)', color: 'var(--color-surface)' }}
        >
          <RefreshCw size={11} strokeWidth={2.5} />
          Substitute
        </button>
      </div>

      {/* Compatibility score */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="font-body text-xs" style={{ color: 'var(--color-text-muted)' }}>
            Overall compatibility
          </span>
        </div>
        <CompatibilityBar score={option.compatibilityScore} />

        <div className="mt-2 grid grid-cols-2 gap-2">
          <div>
            <p className="font-body text-xs mb-1" style={{ color: 'var(--color-text-faint)' }}>Function</p>
            <CompatibilityBar score={option.functionMatch} />
          </div>
          <div>
            <p className="font-body text-xs mb-1" style={{ color: 'var(--color-text-faint)' }}>Flavour</p>
            <CompatibilityBar score={option.flavorMatch} />
          </div>
        </div>
      </div>

      {/* Dietary flags */}
      {option.dietaryFlags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {option.dietaryFlags.map(flag => {
            const colors = DIETARY_COLORS[flag] ?? { bg: 'var(--color-surface-muted)', text: 'var(--color-text-secondary)' };
            const matched = preferences.includes(flag);
            return (
              <span
                key={flag}
                className="px-2 py-0.5 rounded-full text-xs font-mono"
                style={{
                  background: colors.bg,
                  color: colors.text,
                  boxShadow: matched ? `0 0 0 1.5px ${colors.text}40` : 'none',
                  fontWeight: matched ? 600 : 400,
                }}
              >
                {flag}
              </span>
            );
          })}
          {prefTotal > 0 && prefMatches < prefTotal && (
            <span className="px-2 py-0.5 rounded-full text-xs font-mono" style={{ background: 'rgba(168,64,64,0.08)', color: 'var(--color-error)' }}>
              {prefTotal - prefMatches} pref. not met
            </span>
          )}
        </div>
      )}

      {/* Notes */}
      <p className="font-body text-xs leading-relaxed mb-3" style={{ color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
        {option.notes}
      </p>

      {/* Offsets */}
      {option.offsets.length > 0 && (
        <div
          className="rounded-lg p-3 space-y-2"
          style={{ background: 'rgba(196,164,90,0.08)', border: '1px solid rgba(196,164,90,0.2)' }}
        >
          <p className="font-mono text-xs font-medium" style={{ color: 'var(--color-gold)' }}>
            Adjustment notes
          </p>
          {option.offsets.map((offset, i) => (
            <div key={i} className="flex items-start gap-2">
              <AlertCircle size={11} strokeWidth={2} className="shrink-0 mt-0.5" style={{ color: 'var(--color-gold)' }} />
              <p className="font-body text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
                {offset.description}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Texture / Baking impact */}
      {(option.textureImpact || option.bakingImpact) && (
        <div className="mt-3 space-y-1.5">
          {option.textureImpact && (
            <p className="font-body text-xs" style={{ color: 'var(--color-text-muted)' }}>
              <span className="font-medium" style={{ color: 'var(--color-text-secondary)' }}>Texture: </span>
              {option.textureImpact}
            </p>
          )}
          {option.bakingImpact && (
            <p className="font-body text-xs" style={{ color: 'var(--color-text-muted)' }}>
              <span className="font-medium" style={{ color: 'var(--color-text-secondary)' }}>Baking: </span>
              {option.bakingImpact}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default function SubstitutionModal() {
  const { state, dispatch } = useRecipe();
  const { selectedIngredientId, scaled, dietaryPreferences } = state;

  if (!selectedIngredientId) return null;

  const ingredient = scaled.find(i => i.id === selectedIngredientId);
  if (!ingredient) return null;

  const kbId = ingredient.knowledgeBaseId;
  const rule = kbId ? substitutions[kbId] : null;
  const kbData = kbId ? ingredients[kbId] : null;

  const sortedSubstitutes = rule
    ? [...rule.substitutes].sort((a, b) => {
        const aMatch = dietaryPreferences.filter(p => a.dietaryFlags.includes(p as never)).length;
        const bMatch = dietaryPreferences.filter(p => b.dietaryFlags.includes(p as never)).length;
        if (aMatch !== bMatch) return bMatch - aMatch;
        return b.compatibilityScore - a.compatibilityScore;
      })
    : [];

  const { toast } = useToast();

  function handleApply(option: SubstituteOption) {
    dispatch({
      type: 'APPLY_SUBSTITUTION',
      payload: {
        ingredientId: selectedIngredientId!,
        substituteId: option.ingredientId,
        substituteName: option.name,
      },
    });

    toast({
      title: "Substitution Applied",
      description: `Successfully substituted with ${option.name}.`,
    });
  }

  return (
    <div className="animate-fade-in">
      {/* Back button */}
      <button
        onClick={() => dispatch({ type: 'SELECT_INGREDIENT', payload: null })}
        className="flex items-center gap-2 mb-6 font-body text-sm transition-all duration-300 hover:opacity-80"
        style={{ color: 'var(--color-text-muted)' }}
      >
        <ArrowLeft size={14} strokeWidth={2} />
        Back to ingredients
      </button>

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-heading text-2xl font-semibold mb-1" style={{ color: 'var(--color-text-primary)' }}>
              {ingredient.name}
            </h2>
            <p className="font-mono text-sm" style={{ color: 'var(--color-accent)' }}>
              {ingredient.displayQuantity} {ingredient.scaledUnit !== 'piece' ? ingredient.scaledUnit : ''}
            </p>
          </div>
          {ingredient.isSubstituted && (
            <button
              onClick={() => dispatch({ type: 'REVERT_SUBSTITUTION', payload: selectedIngredientId })}
              className="flex items-center gap-2 px-4 py-2 rounded-lg font-body text-sm font-medium transition-all duration-300 hover:opacity-80"
              style={{ background: 'var(--color-surface-muted)', color: 'var(--color-text-secondary)' }}
            >
              <X size={14} strokeWidth={2} />
              Revert substitution
            </button>
          )}
        </div>

        {/* Dietary flags from KB */}
        {kbData && kbData.dietary.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {kbData.dietary.map(flag => {
              const colors = DIETARY_COLORS[flag] ?? { bg: 'var(--color-surface-muted)', text: 'var(--color-text-secondary)' };
              return (
                <span key={flag} className="px-2 py-0.5 rounded-full text-xs font-mono" style={{ background: colors.bg, color: colors.text }}>
                  {flag}
                </span>
              );
            })}
          </div>
        )}
      </div>

      {rule ? (
        <>
          {/* Rule description */}
          <p className="font-body text-sm leading-relaxed mb-6" style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
            {rule.description}
          </p>

          {/* Non-linear warning */}
          {ingredient.hasNonLinearWarning && (
            <div
              className="flex items-start gap-3 p-4 rounded-xl mb-6 animate-warn-pulse"
              style={{
                background: 'rgba(168,120,32,0.07)',
                border: '1px solid rgba(168,120,32,0.25)',
              }}
            >
              <AlertCircle size={16} strokeWidth={2} style={{ color: 'var(--color-warning)', flexShrink: 0, marginTop: 2 }} />
              <div>
                <p className="font-body text-sm font-medium mb-1" style={{ color: 'var(--color-warning)' }}>
                  Non-linear scaling detected
                </p>
                <p className="font-body text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>
                  {ingredient.warningMessage}
                </p>
              </div>
            </div>
          )}

          <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--color-text-faint)' }}>
            Substitutes — ranked by compatibility
          </p>

          <div className="space-y-4">
            {sortedSubstitutes.map(option => (
              <SubstituteCard
                key={option.ingredientId}
                option={option}
                onApply={() => handleApply(option)}
                preferences={dietaryPreferences}
              />
            ))}
          </div>
        </>
      ) : (
        <div
          className="rounded-xl p-8 text-center"
          style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
        >
          <p className="font-heading text-lg mb-2" style={{ color: 'var(--color-text-secondary)' }}>
            No substitutions found
          </p>
          <p className="font-body text-sm" style={{ color: 'var(--color-text-muted)' }}>
            This ingredient is not in our knowledge base yet. Try common substitutions from your own experience.
          </p>
        </div>
      )}
    </div>
  );
}
