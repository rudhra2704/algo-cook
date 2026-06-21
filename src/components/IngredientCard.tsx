import { AlertTriangle, RefreshCw, Percent } from 'lucide-react';
import type { ScaledIngredient } from '../utils/scaling';
import { useRecipe } from '../context/RecipeContext';
import ingredientsDb from '../data/ingredients';

interface Props {
  ingredient: ScaledIngredient;
  index: number;
}

const CATEGORY_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  dairy:     { bg: 'var(--color-cat-dairy-bg, #f0ede8)', text: 'var(--color-cat-dairy-text, #6a5040)', border: 'var(--color-cat-dairy-border, #d8cfc4)' },
  grain:     { bg: 'var(--color-cat-grain-bg, #ede8df)', text: 'var(--color-cat-grain-text, #4a4030)', border: 'var(--color-cat-grain-border, #d4cbb8)' },
  fat:       { bg: 'var(--color-cat-fat-bg, #f5f0e0)', text: 'var(--color-cat-fat-text, #5a4a20)', border: 'var(--color-cat-fat-border, #ddd0a8)' },
  sweetener: { bg: 'var(--color-cat-sweetener-bg, #f5eedf)', text: 'var(--color-cat-sweetener-text, #5a4820)', border: 'var(--color-cat-sweetener-border, #e0d0a0)' },
  leavening: { bg: 'var(--color-cat-leavening-bg, #e8f0e8)', text: 'var(--color-cat-leavening-text, #2a4a2a)', border: 'var(--color-cat-leavening-border, #b8d4b8)' },
  egg:       { bg: 'var(--color-cat-egg-bg, #f5f0e0)', text: 'var(--color-cat-egg-text, #5a4820)', border: 'var(--color-cat-egg-border, #e0d0a0)' },
  liquid:    { bg: 'var(--color-cat-liquid-bg, #e8eef5)', text: 'var(--color-cat-liquid-text, #2a3a5a)', border: 'var(--color-cat-liquid-border, #b8c8dc)' },
  spice:     { bg: 'var(--color-cat-spice-bg, #f5e8e4)', text: 'var(--color-cat-spice-text, #5a2a28)', border: 'var(--color-cat-spice-border, #dcb8b4)' },
  vegetable: { bg: 'var(--color-cat-vegetable-bg, #e8f0e8)', text: 'var(--color-cat-vegetable-text, #284828)', border: 'var(--color-cat-vegetable-border, #b8d0b8)' },
  fruit:     { bg: 'var(--color-cat-fruit-bg, #f5e8ec)', text: 'var(--color-cat-fruit-text, #5a2838)', border: 'var(--color-cat-fruit-border, #dcb8c0)' },
  protein:   { bg: 'var(--color-cat-protein-bg, #f0ece8)', text: 'var(--color-cat-protein-text, #4a3830)', border: 'var(--color-cat-protein-border, #d4c8bc)' },
  nut:       { bg: 'var(--color-cat-nut-bg, #f5f0e4)', text: 'var(--color-cat-nut-text, #4a3c20)', border: 'var(--color-cat-nut-border, #dcd0a8)' },
  other:     { bg: 'var(--color-surface-dim)', text: 'var(--color-text-secondary)', border: 'var(--color-border)' },
};

export default function IngredientCard({ ingredient, index }: Props) {
  const { state, dispatch } = useRecipe();
  const isSelected = state.selectedIngredientId === ingredient.id;

  const kbData = ingredient.knowledgeBaseId ? ingredientsDb[ingredient.knowledgeBaseId] ?? null : null;
  const category = kbData?.category ?? 'other';
  const cardColors = CATEGORY_COLORS[category] ?? CATEGORY_COLORS.other;

  const staggerClass = `stagger-${Math.min(index + 1, 5)}`;

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => dispatch({ type: 'SELECT_INGREDIENT', payload: ingredient.id })}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          dispatch({ type: 'SELECT_INGREDIENT', payload: ingredient.id });
        }
      }}
      className={`animate-fade-up ${staggerClass} relative cursor-pointer rounded-xl p-4 transition-all duration-300 select-none group`}
      style={{
        background: isSelected ? 'var(--color-accent-light)' : cardColors.bg,
        border: `1px solid ${isSelected ? 'var(--color-accent)' : cardColors.border}`,
        boxShadow: isSelected
          ? '0 0 0 2px rgba(201,132,122,0.2), 0 4px 12px rgba(26,26,26,0.08)'
          : '0 1px 3px rgba(26,26,26,0.06)',
        transform: isSelected ? 'translateY(-1px)' : 'translateY(0)',
      }}
    >
      {/* Substitution badge */}
      {ingredient.isSubstituted && (
        <div
          className="absolute -top-1.5 -right-1.5 flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-mono"
          style={{ background: 'var(--color-secondary)', color: '#fff', fontSize: '10px' }}
        >
          <RefreshCw size={8} strokeWidth={2.5} />
          sub
        </div>
      )}

      {/* Non-linear warning badge */}
      {ingredient.hasNonLinearWarning && (
        <div
          className="absolute -top-1.5 left-3 flex items-center gap-1 px-2 py-0.5 rounded-full"
          style={{ background: 'var(--color-warning)', color: '#fff', fontSize: '10px' }}
        >
          <AlertTriangle size={8} strokeWidth={2.5} />
          <span className="font-mono">non-linear</span>
        </div>
      )}

      {/* Quantity */}
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-baseline gap-1.5 flex-wrap">
          <span
            className="font-mono font-medium text-lg leading-none"
            style={{ color: 'var(--color-accent)', letterSpacing: '-0.01em' }}
          >
            {ingredient.displayQuantity}
          </span>
          <span
            className="font-mono text-sm"
            style={{ color: 'var(--color-text-muted)' }}
          >
            {ingredient.scaledUnit !== 'piece' ? ingredient.scaledUnit : ''}
          </span>
        </div>

        {/* Baker's % */}
        {ingredient.bakersPercentage !== undefined && (
          <div
            className="flex items-center gap-1 px-2 py-0.5 rounded text-xs font-mono shrink-0"
            style={{ background: 'var(--color-gold-light)', color: 'var(--color-gold)' }}
          >
            <Percent size={9} strokeWidth={2.5} />
            {ingredient.bakersPercentage.toFixed(0)}
          </div>
        )}
      </div>

      {/* Name */}
      <div>
        <p
          className="font-heading text-sm font-medium leading-snug mb-0.5"
          style={{
            color: ingredient.isSubstituted ? 'var(--color-secondary)' : 'var(--color-text-primary)',
          }}
        >
          {ingredient.name}
        </p>
        {ingredient.isSubstituted && ingredient.substituteFor && (
          <p className="font-body text-xs" style={{ color: 'var(--color-text-faint)' }}>
            Was: {ingredient.substituteFor}
          </p>
        )}
        {ingredient.preparation && (
          <p className="font-body text-xs mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
            {ingredient.preparation}
          </p>
        )}
      </div>

      {/* Warning message */}
      {ingredient.hasNonLinearWarning && ingredient.warningMessage && (
        <div
          className="mt-3 p-2 rounded-lg text-xs font-body leading-relaxed animate-warn-pulse"
          style={{
            background: 'rgba(168,120,32,0.08)',
            color: 'var(--color-warning)',
            border: '1px solid rgba(168,120,32,0.2)',
          }}
        >
          {ingredient.warningMessage}
        </div>
      )}

      {/* Hover hint */}
      <div
        className="mt-3 pt-2 border-t opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <p className="font-body text-xs" style={{ color: 'var(--color-text-faint)' }}>
          Click to find substitutes
        </p>
      </div>
    </div>
  );
}
