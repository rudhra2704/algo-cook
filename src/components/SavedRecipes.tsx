import { X, Clock, Trash2, ArrowUpRight, BookOpen } from 'lucide-react';
import { useRecipe } from '../context/RecipeContext';
import type { SavedRecipe } from '../context/RecipeContext';

interface Props {
  onClose: () => void;
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function SavedRecipes({ onClose }: Props) {
  const { state, dispatch } = useRecipe();
  const { savedRecipes } = state;

  function handleLoad(saved: SavedRecipe) {
    dispatch({ type: 'LOAD_SAVED_RECIPE', payload: saved });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 animate-fade-in"
        style={{ background: 'rgba(26,26,26,0.5)', backdropFilter: 'blur(2px)' }}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className="relative ml-auto h-full w-full max-w-sm animate-slide-right flex flex-col"
        style={{
          background: 'var(--color-surface)',
          boxShadow: '-8px 0 40px rgba(26,26,26,0.15)',
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-5 border-b"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <div>
            <h2 className="font-heading text-xl font-semibold" style={{ color: 'var(--color-text-primary)' }}>
              Saved Recipes
            </h2>
            <p className="font-body text-xs mt-0.5" style={{ color: 'var(--color-text-faint)' }}>
              {savedRecipes.length} recipe{savedRecipes.length !== 1 ? 's' : ''} saved locally
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 hover:opacity-70"
            style={{ background: 'var(--color-surface-muted)' }}
          >
            <X size={14} strokeWidth={2.5} style={{ color: 'var(--color-text-muted)' }} />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3">
          {savedRecipes.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 text-center">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                style={{ background: 'var(--color-surface-muted)' }}
              >
                <BookOpen size={20} strokeWidth={1.5} style={{ color: 'var(--color-text-faint)' }} />
              </div>
              <p className="font-heading text-base mb-1" style={{ color: 'var(--color-text-secondary)' }}>
                No saved recipes yet
              </p>
              <p className="font-body text-xs leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                Parse a recipe and click "Save Recipe" to keep it here for later.
              </p>
            </div>
          ) : (
            savedRecipes.map((saved, i) => (
              <div
                key={saved.id}
                className={`rounded-xl p-4 animate-fade-up stagger-${Math.min(i + 1, 5)} group`}
                style={{
                  background: 'var(--color-surface-dim)',
                  border: '1px solid var(--color-border)',
                }}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-heading text-sm font-semibold leading-snug" style={{ color: 'var(--color-text-primary)' }}>
                    {saved.title}
                  </h3>
                  <button
                    onClick={() => dispatch({ type: 'DELETE_SAVED_RECIPE', payload: saved.id })}
                    className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-6 h-6 rounded flex items-center justify-center hover:opacity-80"
                    style={{ color: 'var(--color-error)' }}
                    aria-label="Delete recipe"
                  >
                    <Trash2 size={12} strokeWidth={2} />
                  </button>
                </div>

                <div className="flex items-center gap-3 mb-3">
                  <div className="flex items-center gap-1.5">
                    <Clock size={11} strokeWidth={2} style={{ color: 'var(--color-text-faint)' }} />
                    <span className="font-body text-xs" style={{ color: 'var(--color-text-faint)' }}>
                      {formatDate(saved.savedAt)}
                    </span>
                  </div>
                  <span className="font-mono text-xs" style={{ color: 'var(--color-text-faint)' }}>·</span>
                  <span className="font-mono text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    {saved.targetServings} servings
                  </span>
                  <span className="font-mono text-xs" style={{ color: 'var(--color-text-faint)' }}>·</span>
                  <span className="font-mono text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    {saved.recipe.ingredients.length} ingredients
                  </span>
                </div>

                <button
                  onClick={() => handleLoad(saved)}
                  className="w-full flex items-center justify-center gap-2 py-2 rounded-lg font-body text-xs font-medium transition-all duration-300 hover:opacity-80"
                  style={{ background: 'var(--color-text-primary)', color: 'var(--color-surface)' }}
                >
                  <ArrowUpRight size={12} strokeWidth={2.5} />
                  Load this recipe
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer note */}
        <div
          className="px-6 py-4 border-t"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <p className="font-body text-xs text-center" style={{ color: 'var(--color-text-faint)' }}>
            Recipes are stored locally in your browser. Up to 20 recipes saved.
          </p>
        </div>
      </div>
    </div>
  );
}
