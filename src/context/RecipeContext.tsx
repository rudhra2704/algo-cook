import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import type { ParsedRecipe, ParsedIngredient } from '../utils/parser';
import type { ScaledIngredient, ScalingWarning } from '../utils/scaling';
import type { UnitSystem } from '../utils/units';
import { scaleIngredients } from '../utils/scaling';

export interface SavedRecipe {
  id: string;
  title: string;
  savedAt: string;
  recipe: ParsedRecipe;
  targetServings: number;
}

interface RecipeState {
  parsed: ParsedRecipe | null;
  targetServings: number;
  unitSystem: UnitSystem;
  bakersPercentageMode: boolean;
  scaled: ScaledIngredient[];
  warnings: ScalingWarning[];
  savedRecipes: SavedRecipe[];
  selectedIngredientId: string | null;
  activeTab: 'input' | 'scale';
  dietaryPreferences: string[];
}

type RecipeAction =
  | { type: 'SET_PARSED'; payload: ParsedRecipe }
  | { type: 'SET_TARGET_SERVINGS'; payload: number }
  | { type: 'SET_UNIT_SYSTEM'; payload: UnitSystem }
  | { type: 'TOGGLE_BAKERS_PERCENTAGE' }
  | { type: 'SET_SCALED'; payload: { scaled: ScaledIngredient[]; warnings: ScalingWarning[] } }
  | { type: 'SAVE_RECIPE' }
  | { type: 'DELETE_SAVED_RECIPE'; payload: string }
  | { type: 'LOAD_SAVED_RECIPE'; payload: SavedRecipe }
  | { type: 'SELECT_INGREDIENT'; payload: string | null }
  | { type: 'SET_ACTIVE_TAB'; payload: 'input' | 'scale' }
  | { type: 'APPLY_SUBSTITUTION'; payload: { ingredientId: string; substituteId: string; substituteName: string } }
  | { type: 'REVERT_SUBSTITUTION'; payload: string }
  | { type: 'CLEAR_RECIPE' }
  | { type: 'SET_DIETARY_PREFERENCES'; payload: string[] }
  | { type: 'LOAD_SAVED_STATE'; payload: Partial<RecipeState> };

const STORAGE_KEY = 'algorithmic-cook-state';

function loadFromStorage(): Partial<RecipeState> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const data = JSON.parse(raw);
    return {
      savedRecipes: data.savedRecipes ?? [],
      dietaryPreferences: data.dietaryPreferences ?? [],
      unitSystem: data.unitSystem ?? 'imperial',
    };
  } catch {
    return {};
  }
}

function saveToStorage(state: RecipeState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      savedRecipes: state.savedRecipes,
      dietaryPreferences: state.dietaryPreferences,
      unitSystem: state.unitSystem,
    }));
  } catch {
    // LocalStorage quota exceeded — ignore silently
  }
}

const initialState: RecipeState = {
  parsed: null,
  targetServings: 4,
  unitSystem: 'imperial',
  bakersPercentageMode: false,
  scaled: [],
  warnings: [],
  savedRecipes: [],
  selectedIngredientId: null,
  activeTab: 'input',
  dietaryPreferences: [],
};

function recipeReducer(state: RecipeState, action: RecipeAction): RecipeState {
  switch (action.type) {
    case 'SET_PARSED':
      return {
        ...state,
        parsed: action.payload,
        targetServings: action.payload.servings,
        activeTab: 'scale',
      };

    case 'SET_TARGET_SERVINGS':
      return { ...state, targetServings: action.payload };

    case 'SET_UNIT_SYSTEM':
      return { ...state, unitSystem: action.payload };

    case 'TOGGLE_BAKERS_PERCENTAGE':
      return { ...state, bakersPercentageMode: !state.bakersPercentageMode };

    case 'SET_SCALED':
      return { ...state, scaled: action.payload.scaled, warnings: action.payload.warnings };

    case 'SAVE_RECIPE': {
      if (!state.parsed) return state;
      const saved: SavedRecipe = {
        id: `saved-${Date.now()}`,
        title: state.parsed.title,
        savedAt: new Date().toISOString(),
        recipe: state.parsed,
        targetServings: state.targetServings,
      };
      return { ...state, savedRecipes: [saved, ...state.savedRecipes].slice(0, 20) };
    }

    case 'DELETE_SAVED_RECIPE':
      return { ...state, savedRecipes: state.savedRecipes.filter(r => r.id !== action.payload) };

    case 'LOAD_SAVED_RECIPE':
      return {
        ...state,
        parsed: action.payload.recipe,
        targetServings: action.payload.targetServings,
        activeTab: 'scale',
      };

    case 'SELECT_INGREDIENT':
      return { ...state, selectedIngredientId: action.payload };

    case 'SET_ACTIVE_TAB':
      return { ...state, activeTab: action.payload };

    case 'APPLY_SUBSTITUTION': {
      if (!state.parsed) return state;
      const { ingredientId, substituteId: _sid, substituteName } = action.payload;
      const updatedIngredients: ParsedIngredient[] = state.parsed.ingredients.map(ing => {
        if (ing.id !== ingredientId) return ing;
        return {
          ...ing,
          isSubstituted: true,
          substituteFor: ing.name,
          name: substituteName,
          knowledgeBaseId: action.payload.substituteId,
        };
      });
      const originalName = state.parsed.ingredients.find(i => i.id === ingredientId)?.name ?? '';
      const updatedInstructions = state.parsed.instructions.map(inst => {
        const re = new RegExp(`\\b${originalName}\\b`, 'gi');
        return inst.replace(re, substituteName);
      });
      return {
        ...state,
        parsed: { ...state.parsed, ingredients: updatedIngredients, instructions: updatedInstructions },
        selectedIngredientId: null,
      };
    }

    case 'REVERT_SUBSTITUTION': {
      if (!state.parsed) return state;
      const updatedIngredients: ParsedIngredient[] = state.parsed.ingredients.map(ing => {
        if (ing.id !== action.payload || !ing.isSubstituted) return ing;
        return {
          ...ing,
          name: ing.substituteFor ?? ing.name,
          knowledgeBaseId: undefined,
          isSubstituted: false,
          substituteFor: undefined,
        };
      });
      return { ...state, parsed: { ...state.parsed, ingredients: updatedIngredients } };
    }

    case 'CLEAR_RECIPE':
      return { ...state, parsed: null, scaled: [], warnings: [], activeTab: 'input', selectedIngredientId: null };

    case 'SET_DIETARY_PREFERENCES':
      return { ...state, dietaryPreferences: action.payload };

    case 'LOAD_SAVED_STATE':
      return { ...state, ...action.payload };

    default:
      return state;
  }
}

interface RecipeContextValue {
  state: RecipeState;
  dispatch: React.Dispatch<RecipeAction>;
  recomputeScaling: () => void;
}

const RecipeContext = createContext<RecipeContextValue | null>(null);

export function RecipeProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(recipeReducer, initialState);

  // Hydrate from localStorage on mount
  useEffect(() => {
    const saved = loadFromStorage();
    if (Object.keys(saved).length > 0) {
      dispatch({ type: 'LOAD_SAVED_STATE', payload: saved });
    }
  }, []);

  // Persist to localStorage whenever relevant state changes
  useEffect(() => {
    saveToStorage(state);
  }, [state.savedRecipes, state.dietaryPreferences, state.unitSystem]);

  const recomputeScaling = useCallback(() => {
    if (!state.parsed) return;
    const result = scaleIngredients(
      state.parsed.ingredients,
      state.parsed.servings,
      state.targetServings,
      state.unitSystem,
      state.bakersPercentageMode,
    );
    dispatch({ type: 'SET_SCALED', payload: result });
  }, [state.parsed, state.targetServings, state.unitSystem, state.bakersPercentageMode]);

  // Recompute scaling whenever key state changes
  useEffect(() => {
    recomputeScaling();
  }, [recomputeScaling]);

  return (
    <RecipeContext.Provider value={{ state, dispatch, recomputeScaling }}>
      {children}
    </RecipeContext.Provider>
  );
}

export function useRecipe() {
  const ctx = useContext(RecipeContext);
  if (!ctx) throw new Error('useRecipe must be used within RecipeProvider');
  return ctx;
}
