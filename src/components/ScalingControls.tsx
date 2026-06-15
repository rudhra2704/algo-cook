import { useState } from 'react';
import { Minus, Plus, RotateCcw, Percent } from 'lucide-react';
import { useRecipe } from '../context/RecipeContext';

const QUICK_MULTIPLIERS = [0.5, 1, 1.5, 2, 3, 4] as const;

export default function ScalingControls() {
  const { state, dispatch } = useRecipe();
  const { parsed, targetServings, unitSystem, bakersPercentageMode } = state;
  const originalServings = parsed?.servings ?? 4;
  const [multiplierInput, setMultiplierInput] = useState('');

  const factor = originalServings > 0 ? targetServings / originalServings : 1;
  const factorLabel = factor === 1 ? '1x' : `${factor % 1 === 0 ? factor.toFixed(0) : factor.toFixed(2)}x`;

  function setServings(n: number) {
    dispatch({ type: 'SET_TARGET_SERVINGS', payload: Math.max(1, Math.min(200, n)) });
  }

  function handleMultiplierApply() {
    const val = parseFloat(multiplierInput);
    if (!isNaN(val) && val > 0) {
      setServings(Math.round(originalServings * val));
      setMultiplierInput('');
    }
  }

  return (
    <div style={{ minWidth: 0, overflow: 'hidden' }}>

      {/* Scaling Controls header label */}
      <div className="flex items-center gap-2 mb-4">
        <span className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--color-text-faint)' }}>
          Scaling Controls
        </span>
      </div>

      {/* Unit system */}
      <section
        className="p-4 rounded-xl mb-3"
        style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', overflow: 'hidden' }}
      >
        <p className="font-mono text-xs uppercase tracking-widest mb-3" style={{ color: 'var(--color-text-faint)' }}>
          Unit System
        </p>
        <div className="grid grid-cols-2 gap-2">
          {(['imperial', 'metric'] as const).map(sys => (
            <button
              key={sys}
              onClick={() => dispatch({ type: 'SET_UNIT_SYSTEM', payload: sys })}
              className="py-2.5 rounded-lg font-body text-sm font-medium capitalize transition-all duration-300"
              style={{
                background: unitSystem === sys ? 'var(--color-text-primary)' : 'var(--color-surface-muted)',
                color: unitSystem === sys ? 'var(--color-surface)' : 'var(--color-text-muted)',
              }}
            >
              {sys}
            </button>
          ))}
        </div>
      </section>

      {/* Servings */}
      <section
        className="p-4 rounded-xl mb-3"
        style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', overflow: 'hidden' }}
      >
        <div className="flex items-center justify-between mb-4">
          <p className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--color-text-faint)' }}>
            Servings
          </p>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs" style={{ color: 'var(--color-text-faint)' }}>
              orig. {originalServings}
            </span>
            <span
              className="font-mono text-xs px-2 py-0.5 rounded"
              style={{
                background: factor === 1 ? 'var(--color-surface-muted)' : 'rgba(201,132,122,0.12)',
                color: factor === 1 ? 'var(--color-text-faint)' : 'var(--color-accent)',
              }}
            >
              {factorLabel}
            </span>
          </div>
        </div>

        {/* Slider */}
        <input
          type="range"
          min={1}
          max={Math.max(originalServings * 6, 24)}
          step={1}
          value={targetServings}
          onChange={e => setServings(parseInt(e.target.value))}
          className="w-full mb-5"
        />

        {/* Stepper */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setServings(targetServings - 1)}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:opacity-70 active:scale-90"
            style={{ background: 'var(--color-surface-muted)', color: 'var(--color-text-secondary)' }}
          >
            <Minus size={15} strokeWidth={2.5} />
          </button>
          <div className="flex-1 text-center">
            <span className="font-mono text-3xl font-medium block" style={{ color: 'var(--color-text-primary)', letterSpacing: '-0.02em' }}>
              {targetServings}
            </span>
            <span className="font-body text-xs" style={{ color: 'var(--color-text-faint)' }}>servings</span>
          </div>
          <button
            onClick={() => setServings(targetServings + 1)}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:opacity-70 active:scale-90"
            style={{ background: 'var(--color-surface-muted)', color: 'var(--color-text-secondary)' }}
          >
            <Plus size={15} strokeWidth={2.5} />
          </button>
        </div>
      </section>

      {/* Quick multipliers */}
      <section
        className="p-4 rounded-xl mb-3"
        style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', overflow: 'hidden' }}
      >
        <p className="font-mono text-xs uppercase tracking-widest mb-3" style={{ color: 'var(--color-text-faint)' }}>
          Quick Multipliers
        </p>
        <div className="grid grid-cols-3 gap-2">
          {QUICK_MULTIPLIERS.map(m => {
            const servs = Math.round(originalServings * m);
            const active = targetServings === servs;
            return (
              <button
                key={m}
                onClick={() => setServings(servs)}
                className="py-2 rounded-lg font-mono text-sm font-medium transition-all duration-300 hover:opacity-80"
                style={{
                  background: active ? 'var(--color-accent)' : 'var(--color-surface-muted)',
                  color: active ? '#fff' : 'var(--color-text-secondary)',
                }}
              >
                {m}x
              </button>
            );
          })}
        </div>
      </section>

      {/* Custom multiplier */}
      <section
        className="p-4 rounded-xl mb-3"
        style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', overflow: 'hidden' }}
      >
        <p className="font-mono text-xs uppercase tracking-widest mb-3" style={{ color: 'var(--color-text-faint)' }}>
          Custom Multiplier
        </p>
        <div className="flex gap-2" style={{ minWidth: 0 }}>
          <input
            type="number"
            placeholder="e.g. 2.5"
            step="0.1"
            min="0.1"
            value={multiplierInput}
            onChange={e => setMultiplierInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleMultiplierApply()}
            className="flex-1 px-3 py-2.5 rounded-lg font-mono text-sm focus:outline-none"
            style={{
              minWidth: 0,
              width: 0,
              background: 'var(--color-surface-dim)',
              border: '1px solid var(--color-border)',
              color: 'var(--color-text-primary)',
            }}
          />
          <button
            onClick={handleMultiplierApply}
            className="shrink-0 px-4 py-2.5 rounded-lg font-body text-sm font-medium transition-all duration-300 hover:opacity-80"
            style={{ background: 'var(--color-text-primary)', color: 'var(--color-surface)' }}
          >
            Apply
          </button>
        </div>
      </section>

      {/* Baker's percentage */}
      <section
        className="p-4 rounded-xl mb-3"
        style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', overflow: 'hidden' }}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <Percent size={14} strokeWidth={2} style={{ color: 'var(--color-gold)', marginTop: 2, flexShrink: 0 }} />
            <div>
              <p className="font-body text-sm font-medium mb-0.5" style={{ color: 'var(--color-text-primary)' }}>
                Baker's Percentage
              </p>
              <p className="font-body text-xs leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                Scale relative to flour weight
              </p>
            </div>
          </div>
          <button
            role="switch"
            aria-checked={bakersPercentageMode}
            onClick={() => dispatch({ type: 'TOGGLE_BAKERS_PERCENTAGE' })}
            className="relative shrink-0 w-10 h-5 rounded-full transition-all duration-300 focus:outline-none mt-0.5"
            style={{ background: bakersPercentageMode ? 'var(--color-gold)' : 'var(--color-surface-muted)' }}
          >
            <span
              className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full transition-all duration-300"
              style={{
                background: '#fff',
                transform: bakersPercentageMode ? 'translateX(20px)' : 'translateX(0)',
                boxShadow: '0 1px 3px rgba(0,0,0,0.15)',
              }}
            />
          </button>
        </div>
      </section>

      {/* Reset */}
      {factor !== 1 && (
        <button
          onClick={() => setServings(originalServings)}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-body text-xs font-medium transition-all duration-300 hover:opacity-80"
          style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }}
        >
          <RotateCcw size={12} strokeWidth={2} />
          Reset to original ({originalServings} servings)
        </button>
      )}
    </div>
  );
}
