# Algorithmic Cook

**Smart Ingredient Scaling Engine**

![Algorithmic Cook Interface](./screenshots/hero.png)

Algorithmic Cook is a mathematically precise ingredient engine built for serious cooks and bakers. Paste any recipe text, and the engine will instantly parse the ingredients, scale them to your exact desired servings, and offer culinary-aware substitution suggestions based on dietary preferences.

It goes beyond simple multiplication. The application understands that scaling baking powder by a factor of 5 will ruin a cake (non-linear scaling), and that swapping milk for coconut milk requires structural and fat-ratio adjustments.

---

## Core Features

### Natural Language Recipe Parsing
Paste unstructured recipe text from a blog, cookbook, or personal note. The system instantly extracts quantities, units, core ingredients, and preparation steps using a custom regex-based Natural Language Processing engine.

### Mathematically Precise Scaling
Scales ingredients with exact precision. The engine triggers "caution" warnings for non-linear ingredients (such as salt, yeast, and baking powder) when scaled beyond their standard culinary ceiling to prevent failed recipes.

### Intelligent Substitutions
If you are missing an ingredient, the engine suggests the best culinary substitutes ranked by chemical and structural compatibility. It automatically calculates the required quantity conversions for the replacement ingredient.

### Dietary-Aware Filtering
Features single-click toggles for Vegan, Gluten-Free, Dairy-Free, Nut-Free, and Low-FODMAP diets. The substitution engine instantly processes these filters and removes any incompatible suggestions.

### Baker's Percentage Mode
A professional tool built for baking. Toggle this mode to view all ingredients scaled as a precise mathematical percentage relative to the total flour weight.

### Seamless Unit Conversion
Instantly convert entire recipes between Imperial (cups, ounces, tablespoons) and Metric (grams, milliliters) systems with a single click.

### Live Nutrition Estimator
Dynamically calculates estimated Calories, Protein, Carbohydrates, and Fat per serving. The estimator updates in real-time based on the ingredients in your scaled recipe.

---

## Technology Stack

This project is built from the ground up using a modern frontend architecture designed for performance and strict type safety:

| Layer | Technology | Purpose |
|---|---|---|
| **Framework** | React 18 | Component-based UI architecture |
| **Language** | TypeScript | Strict type safety and bug prevention |
| **Styling** | Tailwind CSS | Utility-first styling alongside custom CSS variables for dynamic theming (Light/Dark mode) |
| **Build Tool** | Vite | Instant Hot Module Replacement and optimized production builds |
| **State** | Context API | Global application state management using `useReducer` |
| **Icons** | Lucide React | Minimalist, clean iconography |

---

## Live Demo

**[View the Live Demo Here](#)** 
*(Note: Insert your Vercel, Netlify, or GitHub Pages deployment link here)*

---

## Setup Instructions

To run the Algorithmic Cook engine locally, follow these steps:

### Prerequisites
Ensure you have Node.js (v18 or higher) installed on your machine.

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/algorithmic-cook.git
cd algorithmic-cook
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```

### 4. Open the application
Open your web browser and navigate to `http://localhost:5173` (or the specific port Vite provides in your terminal output).

---

## Project Architecture

For developers reviewing the codebase, the core logic is distributed across the following key files:

- `/src/utils/parser.ts`: The NLP regex engine that extracts ingredients from raw text.
- `/src/utils/scaling.ts`: The core mathematical engine handling linear and non-linear scaling, as well as baker's percentages.
- `/src/utils/units.ts`: Advanced conversion matrix for Imperial to Metric systems.
- `/src/data/ingredients.ts`: The knowledge base containing density, category, and culinary behaviors for over 50 ingredients.
- `/src/data/substitutions.ts`: The mapping logic connecting ingredients to their best culinary replacements.
- `/src/data/nutrition.ts`: The macronutrient database powering the live nutrition estimator.

---

*Built with precision for cooks who care about the math.*
