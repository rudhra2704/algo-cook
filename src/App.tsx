import { useState } from 'react';
import { RecipeProvider, useRecipe } from './context/RecipeContext';
import Header from './components/Header';
import RecipeInput from './components/RecipeInput';
import ScaleView from './components/ScaleView';
import SavedRecipes from './components/SavedRecipes';
import LandingPage from './components/LandingPage';
import { useDarkMode } from './hooks/useDarkMode';
import { Toaster } from './components/ui/toaster';

function AppContent() {
  const { state } = useRecipe();
  const [savedOpen, setSavedOpen] = useState(false);
  const [showLanding, setShowLanding] = useState(true);
  const { isDark, toggle: toggleDark } = useDarkMode();

  // Landing page gets dark mode toggle too
  if (showLanding) {
    return (
      <LandingPage
        onEnter={() => setShowLanding(false)}
        isDark={isDark}
        toggleDark={toggleDark}
      />
    );
  }

  function renderView() {
    if (!state.parsed || state.activeTab === 'input') return <RecipeInput />;
    return <ScaleView />;
  }

  return (
    <div style={{ background: 'var(--color-surface-dim)', minHeight: '100vh', overflowX: 'hidden' }}>
      <Header
        onSavedClick={() => setSavedOpen(o => !o)}
        savedOpen={savedOpen}
        isDark={isDark}
        toggleDark={toggleDark}
      />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        {renderView()}
      </main>
      {savedOpen && <SavedRecipes onClose={() => setSavedOpen(false)} />}
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <RecipeProvider>
      <AppContent />
    </RecipeProvider>
  );
}
