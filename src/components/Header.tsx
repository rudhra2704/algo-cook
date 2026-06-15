import { Bookmark, ChefHat, Sun, Moon } from 'lucide-react';
import { useRecipe } from '../context/RecipeContext';

interface HeaderProps {
  onSavedClick: () => void;
  savedOpen: boolean;
  isDark: boolean;
  toggleDark: () => void;
}

const TABS = [
  { id: 'input' as const, label: 'Parse Recipe' },
  { id: 'scale' as const, label: 'Scale + Substitute' },
] as const;

export default function Header({ onSavedClick, savedOpen, isDark, toggleDark }: HeaderProps) {
  const { state, dispatch } = useRecipe();
  const savedCount = state.savedRecipes.length;

  const availableTabs = state.parsed ? TABS : TABS.slice(0, 1);

  return (
    <header
      className="sticky top-0 z-40 w-full"
      style={{ background: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Top bar: logo + nav + actions */}
        <div className="h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
              style={{ background: 'var(--color-accent)' }}
            >
              <ChefHat size={18} strokeWidth={2} className="text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="font-heading text-lg font-semibold"
                style={{ color: 'var(--color-text-primary)', letterSpacing: '-0.01em' }}
              >
                Algorithmic Cook
              </span>
              <span
                className="font-mono text-[10px] uppercase tracking-widest mt-0.5"
                style={{ color: 'var(--color-text-faint)' }}
              >
                Ingredient Engine
              </span>
            </div>
          </div>

          {/* Center: tabs */}
          <nav className="hidden sm:flex items-center gap-1">
            {availableTabs.map(tab => {
              const active = state.activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => dispatch({ type: 'SET_ACTIVE_TAB', payload: tab.id })}
                  className="relative px-5 py-2 rounded-lg font-body text-sm font-medium transition-all duration-300"
                  style={{
                    background: active ? 'var(--color-text-primary)' : 'transparent',
                    color: active ? 'var(--color-surface)' : 'var(--color-text-muted)',
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Dark toggle + Save + Saved */}
          <div className="flex items-center gap-2">
            {/* Dark mode toggle */}
            <button
              id="dark-mode-toggle"
              onClick={toggleDark}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 hover:opacity-70"
              style={{ background: 'var(--color-surface-muted)', color: 'var(--color-text-muted)' }}
            >
              {isDark ? <Sun size={16} strokeWidth={2} /> : <Moon size={16} strokeWidth={2} />}
            </button>
            {state.parsed && (
              <button
                onClick={() => dispatch({ type: 'SAVE_RECIPE' })}
                className="flex items-center gap-2 px-4 py-2 rounded-lg font-body text-sm font-medium transition-all duration-300 hover:opacity-80"
                style={{ background: 'var(--color-accent)', color: '#fff' }}
              >
                Save Recipe
              </button>
            )}
            <button
              onClick={onSavedClick}
              className="relative flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-body transition-all duration-300"
              style={{
                color: savedOpen ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
                background: savedOpen ? 'var(--color-surface-muted)' : 'transparent',
              }}
            >
              <Bookmark size={15} strokeWidth={1.8} />
              <span className="hidden sm:inline">Saved</span>
              {savedCount > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center"
                  style={{ background: 'var(--color-accent)', color: '#fff', fontSize: '9px', fontFamily: 'DM Mono, monospace' }}
                >
                  {savedCount > 9 ? '9+' : savedCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile tabs */}
        <div className="sm:hidden flex items-center gap-1 pb-3">
          {availableTabs.map(tab => {
            const active = state.activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => dispatch({ type: 'SET_ACTIVE_TAB', payload: tab.id })}
                className="relative px-4 py-2 rounded-lg font-body text-sm font-medium transition-all duration-300"
                style={{
                  background: active ? 'var(--color-text-primary)' : 'transparent',
                  color: active ? 'var(--color-surface)' : 'var(--color-text-muted)',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
