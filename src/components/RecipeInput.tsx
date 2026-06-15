import { useState } from 'react';
import { ArrowRight, Clipboard, X, ChevronRight } from 'lucide-react';
import { useRecipe } from '../context/RecipeContext';
import { parseRecipeText } from '../utils/parser';
import sampleRecipes from '../data/recipes';
import type { SampleRecipe } from '../data/recipes';

type CategoryFilter = 'all' | SampleRecipe['category'];

const CATEGORY_LABELS: Record<string, string> = {
  all: 'All',
  baking: 'Baking',
  breakfast: 'Breakfast',
  dinner: 'Dinner',
  dessert: 'Dessert',
  bread: 'Bread',
  pastry: 'Pastry',
};

const DIFFICULTY_COLORS: Record<string, { bg: string; text: string }> = {
  easy:   { bg: 'var(--color-secondary-light)', text: 'var(--color-secondary)' },
  medium: { bg: 'var(--color-gold-light)',      text: 'var(--color-gold)' },
  hard:   { bg: 'var(--color-accent-light)',    text: 'var(--color-accent)' },
};

const CATEGORY_COLORS: Record<string, { bg: string; text: string }> = {
  baking:    { bg: '#f5eedf', text: '#5a4820' },
  breakfast: { bg: '#e8f0e8', text: '#284828' },
  dinner:    { bg: '#eeedf5', text: '#38286a' },
  dessert:   { bg: '#f5e8ec', text: '#5a2838' },
  bread:     { bg: '#f0ede8', text: '#5a4038' },
  pastry:    { bg: '#f0f5e8', text: '#384820' },
};

function RecipeCard({ recipe, onLoad }: { recipe: SampleRecipe; onLoad: () => void }) {
  const diffColors = DIFFICULTY_COLORS[recipe.difficulty];
  const catColors = CATEGORY_COLORS[recipe.category] ?? { bg: 'var(--color-surface-muted)', text: 'var(--color-text-muted)' };

  return (
    <button
      onClick={onLoad}
      className="text-left w-full rounded-xl p-5 transition-all duration-300 group hover:shadow-surface-md"
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
      }}
    >
      {/* Tags row */}
      <div className="flex items-center gap-2 mb-3 flex-wrap">
        <span
          className="px-2 py-0.5 rounded font-mono text-xs"
          style={{ background: catColors.bg, color: catColors.text }}
        >
          {CATEGORY_LABELS[recipe.category]}
        </span>
        <span
          className="px-2 py-0.5 rounded font-mono text-xs capitalize"
          style={{ background: diffColors.bg, color: diffColors.text }}
        >
          {recipe.difficulty}
        </span>
        <span
          className="ml-auto font-mono text-xs"
          style={{ color: 'var(--color-text-faint)' }}
        >
          {recipe.servings} servings
        </span>
      </div>

      {/* Title */}
      <h3
        className="font-heading text-base font-semibold mb-2 leading-snug group-hover:text-[var(--color-accent)] transition-colors duration-300"
        style={{ color: 'var(--color-text-primary)' }}
      >
        {recipe.title}
      </h3>

      {/* Description */}
      <p
        className="font-body text-xs leading-relaxed mb-4"
        style={{ color: 'var(--color-text-muted)', lineHeight: 1.65 }}
      >
        {recipe.description}
      </p>

      {/* Load button hint */}
      <div className="flex items-center gap-1.5 font-body text-xs font-medium transition-all duration-300" style={{ color: 'var(--color-accent)' }}>
        Load recipe
        <ChevronRight size={12} strokeWidth={2.5} className="group-hover:translate-x-0.5 transition-transform duration-300" />
      </div>
    </button>
  );
}

export default function RecipeInput() {
  const { dispatch } = useRecipe();
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');

  function handleParse() {
    const trimmed = text.trim();
    if (!trimmed) { setError('Please paste or type a recipe first.'); return; }
    setError('');
    const result = parseRecipeText(trimmed);
    if (result.ingredients.length === 0) {
      setError('No ingredients detected. Make sure the recipe includes lines like "2 cups flour" or "1 tsp salt".');
      return;
    }
    dispatch({ type: 'SET_PARSED', payload: result });
  }

  function handleLoadSample(recipe: SampleRecipe) {
    setText('');
    setError('');
    const result = parseRecipeText(recipe.text);
    dispatch({ type: 'SET_PARSED', payload: result });
  }

  function handlePasteFromClipboard() {
    navigator.clipboard.readText().then(t => {
      setText(t);
      setError('');
    }).catch(() => {
      setError('Clipboard access denied. Please paste manually with Ctrl+V or Cmd+V.');
    });
  }

  const categories = ['all', ...Array.from(new Set(sampleRecipes.map(r => r.category)))] as CategoryFilter[];
  const filtered = activeCategory === 'all'
    ? sampleRecipes
    : sampleRecipes.filter(r => r.category === activeCategory);

  return (
    <div className="animate-fade-up">
      {/* Hero */}
      <div className="mb-10 max-w-2xl">
        <h1
          className="font-heading text-4xl sm:text-5xl font-semibold mb-4 leading-tight"
          style={{ color: 'var(--color-text-primary)', letterSpacing: '-0.02em', lineHeight: 1.12 }}
        >
          Paste any recipe.
          <br />
          <em className="font-normal" style={{ color: 'var(--color-accent)' }}>We handle the rest.</em>
        </h1>
        <p className="font-body text-base leading-relaxed" style={{ color: 'var(--color-text-muted)', lineHeight: 1.7 }}>
          Scale to any serving size, convert units, and find smart ingredient substitutions — all in your browser.
        </p>
      </div>

      {/* Input card */}
      <div
        className="rounded-xl overflow-hidden mb-16"
        style={{
          background: 'var(--color-surface)',
          boxShadow: '0 4px 24px rgba(26,26,26,0.09)',
          border: '1px solid var(--color-border)',
        }}
      >
        {/* Toolbar */}
        <div
          className="flex items-center justify-between px-5 py-3 border-b"
          style={{ borderColor: 'var(--color-border)', background: 'var(--color-surface-dim)' }}
        >
          <span className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--color-text-faint)' }}>
            Recipe Input
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePasteFromClipboard}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-body font-medium transition-all duration-300 hover:opacity-80"
              style={{ background: 'var(--color-surface-muted)', color: 'var(--color-text-secondary)' }}
            >
              <Clipboard size={11} strokeWidth={2} />
              Paste from clipboard
            </button>
            {text && (
              <button
                onClick={() => { setText(''); setError(''); }}
                className="px-2 py-1.5 rounded-md text-xs transition-all duration-300 hover:opacity-80"
                style={{ color: 'var(--color-text-faint)' }}
              >
                <X size={12} strokeWidth={2} />
              </button>
            )}
          </div>
        </div>

        {/* Textarea */}
        <textarea
          value={text}
          onChange={e => { setText(e.target.value); setError(''); }}
          placeholder={`Paste a recipe here, for example:\n\nChocolate Cake — Serves 8\n\n2 cups all-purpose flour\n1 tsp baking powder\n1/2 tsp salt\n3/4 cup butter\n...`}
          className="w-full font-body text-sm leading-relaxed resize-none focus:outline-none bg-transparent"
          style={{
            minHeight: '260px',
            padding: '20px 24px',
            color: 'var(--color-text-primary)',
            caretColor: 'var(--color-accent)',
          }}
          spellCheck={false}
        />

        {/* Footer */}
        <div
          className="flex items-center justify-between px-5 py-4 border-t"
          style={{ borderColor: 'var(--color-border)', background: 'var(--color-surface-dim)' }}
        >
          <div>
            {error ? (
              <p className="font-body text-xs" style={{ color: 'var(--color-error)' }}>{error}</p>
            ) : text ? (
              <p className="font-mono text-xs" style={{ color: 'var(--color-text-faint)' }}>
                {text.split('\n').filter(l => l.trim()).length} lines
              </p>
            ) : null}
          </div>
          <button
            onClick={handleParse}
            className="flex items-center gap-2 px-6 py-2.5 rounded-lg font-body font-medium text-sm transition-all duration-300 hover:opacity-90 active:scale-95"
            style={{ background: 'var(--color-text-primary)', color: 'var(--color-surface)' }}
          >
            Parse Recipe
            <ArrowRight size={15} strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* ── Sample Recipes ── */}
      <div>
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="font-heading text-2xl font-semibold mb-1" style={{ color: 'var(--color-text-primary)' }}>
              Sample Recipes
            </h2>
            <p className="font-body text-sm" style={{ color: 'var(--color-text-muted)' }}>
              Click any recipe below to load it instantly — no pasting required.
            </p>
          </div>
          <span className="font-mono text-xs" style={{ color: 'var(--color-text-faint)' }}>
            {filtered.length} recipe{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-4 py-1.5 rounded-full font-mono text-xs font-medium capitalize transition-all duration-300 hover:opacity-80"
              style={{
                background: activeCategory === cat ? 'var(--color-text-primary)' : 'var(--color-surface)',
                color: activeCategory === cat ? 'var(--color-surface)' : 'var(--color-text-muted)',
                border: `1px solid ${activeCategory === cat ? 'transparent' : 'var(--color-border)'}`,
              }}
            >
              {CATEGORY_LABELS[cat] ?? cat}
            </button>
          ))}
        </div>

        {/* Recipe grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((recipe, i) => (
            <div key={recipe.id} className={`animate-fade-up stagger-${Math.min(i + 1, 5)}`}>
              <RecipeCard recipe={recipe} onLoad={() => handleLoadSample(recipe)} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
