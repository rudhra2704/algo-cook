import type { DietaryFlag } from './ingredients';

export interface SubstitutionOffset {
  description: string;
  adjustmentType: 'reduce-liquid' | 'increase-liquid' | 'reduce-sugar' | 'increase-sugar' | 'reduce-fat' | 'reduce-leavening' | 'note';
  factor?: number;
}

export interface SubstituteOption {
  ingredientId: string;
  name: string;
  ratio: number;
  compatibilityScore: number;
  dietaryFlags: DietaryFlag[];
  functionMatch: number;
  flavorMatch: number;
  offsets: SubstitutionOffset[];
  notes: string;
  textureImpact?: string;
  bakingImpact?: string;
}

export interface SubstitutionRule {
  originalId: string;
  originalName: string;
  description: string;
  substitutes: SubstituteOption[];
}

const substitutions: Record<string, SubstitutionRule> = {

  /* ─────────────────────────── BUTTER ─────────────────────────── */
  butter: {
    originalId: 'butter', originalName: 'Butter',
    description: 'Butter contributes fat, moisture, and rich flavour. Substitutes vary in moisture content and fat percentage, so adjustments are often needed.',
    substitutes: [
      {
        ingredientId: 'coconut-oil', name: 'Coconut Oil', ratio: 1.0, compatibilityScore: 88,
        dietaryFlags: ['vegan', 'dairy-free', 'gluten-free', 'nut-free'],
        functionMatch: 92, flavorMatch: 72,
        offsets: [],
        notes: 'Use in a 1:1 ratio. Adds a mild coconut flavour. Must be melted if solid before measuring.',
        textureImpact: 'Slightly crispier edges on cookies.',
        bakingImpact: 'Reduces spread slightly in cookies.',
      },
      {
        ingredientId: 'applesauce', name: 'Applesauce (unsweetened)', ratio: 0.75, compatibilityScore: 72,
        dietaryFlags: ['vegan', 'dairy-free', 'gluten-free', 'nut-free'],
        functionMatch: 65, flavorMatch: 68,
        offsets: [
          { description: 'Reduce other added liquids by 25% to compensate for extra moisture.', adjustmentType: 'reduce-liquid', factor: 0.25 },
          { description: 'Reduce sugar by 10% — applesauce adds natural sweetness.', adjustmentType: 'reduce-sugar', factor: 0.10 },
        ],
        notes: 'Use 3/4 cup per 1 cup butter. Best in moist quick breads, muffins, and dense cakes. Cuts fat dramatically.',
        textureImpact: 'Denser, moister crumb.',
        bakingImpact: 'May need 5 extra minutes in the oven.',
      },
      {
        ingredientId: 'greek-yogurt', name: 'Greek Yogurt', ratio: 0.75, compatibilityScore: 78,
        dietaryFlags: ['gluten-free', 'nut-free'],
        functionMatch: 78, flavorMatch: 62,
        offsets: [
          { description: 'Reduce other liquids by 20%.', adjustmentType: 'reduce-liquid', factor: 0.20 },
        ],
        notes: 'Use 3/4 cup per 1 cup butter. Adds tanginess and protein. Best in quick breads and muffins.',
        textureImpact: 'Moist, tender crumb with slight tang.',
      },
      {
        ingredientId: 'vegetable-oil', name: 'Vegetable Oil', ratio: 0.75, compatibilityScore: 82,
        dietaryFlags: ['vegan', 'dairy-free', 'gluten-free', 'nut-free'],
        functionMatch: 88, flavorMatch: 80,
        offsets: [],
        notes: 'Use 3/4 cup oil per 1 cup butter. Works well for cakes and quick breads. Neutral flavour.',
        textureImpact: 'Slightly moister, less flaky texture.',
      },
      {
        ingredientId: 'avocado', name: 'Mashed Avocado', ratio: 1.0, compatibilityScore: 74,
        dietaryFlags: ['vegan', 'dairy-free', 'gluten-free', 'nut-free'],
        functionMatch: 78, flavorMatch: 60,
        offsets: [],
        notes: 'Use 1:1 in brownies, chocolate cakes, and frostings. The fat profile is similar to butter. Adds green tint — best in dark-coloured recipes.',
        textureImpact: 'Fudgier, denser texture.',
        bakingImpact: 'Works best in chocolate recipes where colour is masked.',
      },
      {
        ingredientId: 'tahini', name: 'Tahini (Sesame Paste)', ratio: 1.0, compatibilityScore: 66,
        dietaryFlags: ['vegan', 'dairy-free', 'gluten-free'],
        functionMatch: 72, flavorMatch: 52,
        offsets: [],
        notes: 'Use 1:1 in savoury baking and some cookie recipes. Strong sesame flavour makes it best for savoury applications.',
        textureImpact: 'Denser, slightly sticky texture.',
      },
      {
        ingredientId: 'banana', name: 'Mashed Ripe Banana', ratio: 1.0, compatibilityScore: 68,
        dietaryFlags: ['vegan', 'dairy-free', 'gluten-free', 'nut-free'],
        functionMatch: 62, flavorMatch: 58,
        offsets: [
          { description: 'Reduce sugar by 15–20% — ripe banana is very sweet.', adjustmentType: 'reduce-sugar', factor: 0.18 },
        ],
        notes: 'Use 1:1 in breads, muffins, and pancakes. Very sweet with distinct banana flavour. Best when banana taste is welcome.',
        textureImpact: 'Dense, moist crumb.',
      },
    ],
  },

  /* ─────────────────────────── EGG ─────────────────────────── */
  egg: {
    originalId: 'egg', originalName: 'Egg',
    description: 'Eggs provide binding, structure, moisture, and slight leavening. Substitutes work best in recipes requiring 1–3 eggs.',
    substitutes: [
      {
        ingredientId: 'flaxseed-meal', name: 'Flax Egg (Flaxseed Meal + Water)', ratio: 1.0, compatibilityScore: 85,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 82, flavorMatch: 78,
        offsets: [],
        notes: 'Mix 1 tbsp ground flaxseed with 3 tbsp water. Rest 5 minutes until gel forms. Earthy, nutty flavour.',
        textureImpact: 'Slightly denser texture.',
        bakingImpact: 'Best for cookies, brownies, and dense muffins.',
      },
      {
        ingredientId: 'chia-seeds', name: 'Chia Egg (Chia Seeds + Water)', ratio: 1.0, compatibilityScore: 84,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 80, flavorMatch: 84,
        offsets: [],
        notes: 'Mix 1 tbsp chia seeds with 3 tbsp water. Rest 5–10 minutes until gel forms. Nearly flavourless — the most neutral egg replacer.',
        textureImpact: 'Similar density to flax egg.',
      },
      {
        ingredientId: 'aquafaba', name: 'Aquafaba (Chickpea Liquid)', ratio: 1.0, compatibilityScore: 88,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 86, flavorMatch: 85,
        offsets: [],
        notes: 'Use 3 tbsp aquafaba per egg. The liquid from a can of chickpeas. Can even be whipped for meringues. Virtually flavourless.',
        textureImpact: 'Light, airy structure similar to egg.',
        bakingImpact: 'Excellent for cakes, waffles, and meringues.',
      },
      {
        ingredientId: 'silken-tofu', name: 'Silken Tofu (blended)', ratio: 1.0, compatibilityScore: 80,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 82, flavorMatch: 76,
        offsets: [],
        notes: 'Blend 1/4 cup silken tofu per egg until smooth. High protein — excellent binder. Neutral to slightly savoury flavour.',
        textureImpact: 'Dense, moist, custard-like texture.',
        bakingImpact: 'Best in dense cakes, cheesecakes, and quiches.',
      },
      {
        ingredientId: 'applesauce', name: 'Unsweetened Applesauce', ratio: 1.0, compatibilityScore: 74,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 68, flavorMatch: 72,
        offsets: [
          { description: 'Reduce other liquids by 2 tbsp per egg replaced.', adjustmentType: 'reduce-liquid', factor: 0.1 },
        ],
        notes: 'Use 1/4 cup (60g) unsweetened applesauce per egg. Adds mild sweetness. Good for cakes and muffins.',
        textureImpact: 'Moister, slightly denser crumb.',
      },
      {
        ingredientId: 'banana', name: 'Mashed Ripe Banana', ratio: 1.0, compatibilityScore: 72,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 70, flavorMatch: 62,
        offsets: [
          { description: 'Reduce sugar by 10% as banana adds natural sweetness.', adjustmentType: 'reduce-sugar', factor: 0.10 },
        ],
        notes: 'Use 1/4 cup mashed banana per egg. Distinct banana flavour — best when it complements the recipe.',
        textureImpact: 'Moist, dense, slightly gummy.',
      },
      {
        ingredientId: 'greek-yogurt', name: 'Greek Yogurt', ratio: 1.0, compatibilityScore: 76,
        dietaryFlags: ['gluten-free', 'nut-free'],
        functionMatch: 74, flavorMatch: 65,
        offsets: [],
        notes: 'Use 3 tbsp Greek yogurt per egg. Adds tang, protein, and moisture. Works well in muffins and quick breads.',
      },
      {
        ingredientId: 'baking-powder-water', name: 'Baking Powder + Water + Oil', ratio: 1.0, compatibilityScore: 70,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 72, flavorMatch: 85,
        offsets: [],
        notes: 'Mix 1 tsp baking powder + 1 tbsp water + 1 tbsp vegetable oil per egg. Best for leavening — not great for binding.',
        bakingImpact: 'Good for pancakes, waffles, and light cakes.',
      },
    ],
  },

  /* ─────────────────────────── MILK ─────────────────────────── */
  milk: {
    originalId: 'milk', originalName: 'Whole Milk',
    description: 'Milk adds moisture, protein, and subtle flavour. Most plant-based alternatives substitute at a 1:1 ratio.',
    substitutes: [
      {
        ingredientId: 'oat-milk', name: 'Oat Milk', ratio: 1.0, compatibilityScore: 94,
        dietaryFlags: ['vegan', 'nut-free', 'dairy-free'],
        functionMatch: 92, flavorMatch: 90,
        offsets: [],
        notes: 'The closest plant-based match for creaminess and behaviour in baking. Use 1:1. Slight oat sweetness that works in both sweet and savoury.',
      },
      {
        ingredientId: 'soy-milk', name: 'Soy Milk', ratio: 1.0, compatibilityScore: 92,
        dietaryFlags: ['vegan', 'gluten-free', 'dairy-free'],
        functionMatch: 90, flavorMatch: 85,
        offsets: [],
        notes: 'Highest protein of all plant milks — most similar to dairy in baking. Use 1:1. Neutral to slightly beany flavour.',
        bakingImpact: 'Excellent for bread, cakes, and custards.',
      },
      {
        ingredientId: 'almond-milk', name: 'Almond Milk', ratio: 1.0, compatibilityScore: 86,
        dietaryFlags: ['vegan', 'gluten-free', 'dairy-free', 'low-FODMAP'],
        functionMatch: 85, flavorMatch: 80,
        offsets: [
          { description: 'Add 1 tsp extra fat per cup — almond milk is thinner than whole milk.', adjustmentType: 'note' },
        ],
        notes: 'Lower fat and protein than whole milk. Use 1:1. Subtle nutty flavour works well in baked goods.',
      },
      {
        ingredientId: 'coconut-milk', name: 'Full-Fat Coconut Milk', ratio: 1.0, compatibilityScore: 88,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 88, flavorMatch: 75,
        offsets: [],
        notes: 'Rich, creamy, and high fat. Use 1:1. Adds distinct coconut flavour — excellent in curries, soups, and coconut-friendly baked goods.',
      },
      {
        ingredientId: 'heavy-cream-diluted', name: 'Heavy Cream + Water (1:1)', ratio: 1.0, compatibilityScore: 90,
        dietaryFlags: ['gluten-free', 'nut-free'],
        functionMatch: 90, flavorMatch: 88,
        offsets: [],
        notes: 'Mix equal parts heavy cream and water to approximate whole milk. Richer and fattier than milk — best when extra creaminess is acceptable.',
      },
      {
        ingredientId: 'evaporated-milk', name: 'Evaporated Milk + Water (1:1)', ratio: 1.0, compatibilityScore: 92,
        dietaryFlags: ['gluten-free', 'nut-free'],
        functionMatch: 92, flavorMatch: 88,
        offsets: [],
        notes: 'Dilute evaporated milk with equal water. Slightly richer and slightly caramelised flavour. Use 1:1.',
      },
    ],
  },

  /* ─────────────────────────── BUTTERMILK ─────────────────────────── */
  buttermilk: {
    originalId: 'buttermilk', originalName: 'Buttermilk',
    description: 'Buttermilk adds tang and activates baking soda for leavening. Very easy to replicate at home.',
    substitutes: [
      {
        ingredientId: 'milk-vinegar', name: 'Milk + White Vinegar', ratio: 1.0, compatibilityScore: 96,
        dietaryFlags: ['nut-free', 'gluten-free'],
        functionMatch: 96, flavorMatch: 94,
        offsets: [],
        notes: 'Add 1 tbsp white vinegar to 1 cup milk. Stir and let sit 5 minutes until it curdles. Perfect functional replacement.',
        bakingImpact: 'Exact leavening and tenderising effect as buttermilk.',
      },
      {
        ingredientId: 'milk-lemon', name: 'Milk + Lemon Juice', ratio: 1.0, compatibilityScore: 94,
        dietaryFlags: ['nut-free', 'gluten-free'],
        functionMatch: 94, flavorMatch: 90,
        offsets: [],
        notes: 'Add 1 tbsp fresh lemon juice to 1 cup milk. Sit 5 minutes. Slightly citrus-forward flavour.',
      },
      {
        ingredientId: 'greek-yogurt', name: 'Greek Yogurt + Water', ratio: 1.0, compatibilityScore: 88,
        dietaryFlags: ['nut-free', 'gluten-free'],
        functionMatch: 86, flavorMatch: 88,
        offsets: [],
        notes: 'Mix 3/4 cup Greek yogurt with 1/4 cup water per 1 cup buttermilk. Tangy and protein-rich.',
      },
      {
        ingredientId: 'sour-cream', name: 'Sour Cream + Water', ratio: 1.0, compatibilityScore: 88,
        dietaryFlags: ['nut-free', 'gluten-free'],
        functionMatch: 86, flavorMatch: 88,
        offsets: [],
        notes: 'Mix 3/4 cup sour cream with 1/4 cup water per 1 cup buttermilk. Richer and fattier — adds extra tenderness.',
      },
      {
        ingredientId: 'oat-milk-lemon', name: 'Oat Milk + Lemon (Vegan)', ratio: 1.0, compatibilityScore: 84,
        dietaryFlags: ['vegan', 'nut-free', 'dairy-free'],
        functionMatch: 82, flavorMatch: 80,
        offsets: [],
        notes: 'Add 1 tbsp lemon juice to 1 cup oat milk. Rest 5 minutes. The most reliable vegan buttermilk substitute.',
      },
    ],
  },

  /* ─────────────────────────── HEAVY CREAM ─────────────────────────── */
  'heavy-cream': {
    originalId: 'heavy-cream', originalName: 'Heavy Cream',
    description: 'Heavy cream (36%+ fat) provides richness, body, and can be whipped. Substitutes vary by application.',
    substitutes: [
      {
        ingredientId: 'coconut-cream', name: 'Full-Fat Coconut Cream', ratio: 1.0, compatibilityScore: 90,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 88, flavorMatch: 78,
        offsets: [],
        notes: 'Use chilled coconut cream (from a refrigerated can) 1:1. Can be whipped when cold. Adds distinct coconut flavour.',
        textureImpact: 'Slightly softer whip than dairy cream.',
        bakingImpact: 'Excellent in soups, sauces, and cream-based desserts.',
      },
      {
        ingredientId: 'milk-butter', name: 'Whole Milk + Melted Butter', ratio: 1.0, compatibilityScore: 88,
        dietaryFlags: ['gluten-free', 'nut-free'],
        functionMatch: 86, flavorMatch: 92,
        offsets: [],
        notes: 'Mix 3/4 cup whole milk + 1/4 cup melted butter per 1 cup heavy cream. Very close flavour. Cannot be whipped.',
        textureImpact: 'Slightly less thick than cream.',
      },
      {
        ingredientId: 'cashew-cream', name: 'Cashew Cream', ratio: 1.0, compatibilityScore: 82,
        dietaryFlags: ['vegan', 'gluten-free', 'dairy-free'],
        functionMatch: 80, flavorMatch: 78,
        offsets: [],
        notes: 'Soak 1 cup raw cashews overnight, blend with 1 cup water. Thick, rich, and creamy. Subtle nutty flavour.',
        textureImpact: 'Silky and rich — closest vegan cream texture.',
      },
      {
        ingredientId: 'evaporated-milk', name: 'Evaporated Milk', ratio: 1.0, compatibilityScore: 80,
        dietaryFlags: ['gluten-free', 'nut-free'],
        functionMatch: 78, flavorMatch: 82,
        offsets: [],
        notes: 'Use 1:1 in sauces, soups, and baked goods. Lower fat than cream — cannot be whipped. Slightly caramelised flavour.',
      },
      {
        ingredientId: 'greek-yogurt', name: 'Greek Yogurt (full fat)', ratio: 1.0, compatibilityScore: 72,
        dietaryFlags: ['gluten-free', 'nut-free'],
        functionMatch: 70, flavorMatch: 68,
        offsets: [],
        notes: 'Works in baked goods and sauces — not for whipping. Adds tanginess. Can curdle at high heat — add off heat.',
        bakingImpact: 'Avoid using in recipes requiring cream to be boiled.',
      },
    ],
  },

  /* ─────────────────────────── SOUR CREAM ─────────────────────────── */
  'sour-cream': {
    originalId: 'sour-cream', originalName: 'Sour Cream',
    description: 'Sour cream adds tang, fat, and moisture. It tenderises baked goods and enriches savoury dishes.',
    substitutes: [
      {
        ingredientId: 'greek-yogurt', name: 'Greek Yogurt (full fat)', ratio: 1.0, compatibilityScore: 95,
        dietaryFlags: ['gluten-free', 'nut-free'],
        functionMatch: 94, flavorMatch: 92,
        offsets: [],
        notes: 'The best direct substitute — nearly identical in tang and creaminess. Use 1:1 in all applications.',
      },
      {
        ingredientId: 'coconut-cream-lemon', name: 'Coconut Cream + Lemon Juice (Vegan)', ratio: 1.0, compatibilityScore: 82,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 80, flavorMatch: 76,
        offsets: [],
        notes: 'Mix coconut cream with 1 tbsp lemon juice per cup. Use chilled. Adds coconut flavour — works best in dips and cold applications.',
      },
      {
        ingredientId: 'cream-cheese', name: 'Cream Cheese + Milk', ratio: 1.0, compatibilityScore: 78,
        dietaryFlags: ['gluten-free', 'nut-free'],
        functionMatch: 76, flavorMatch: 80,
        offsets: [],
        notes: 'Thin cream cheese with 1–2 tbsp milk per 1/2 cup. Richer and less tangy. Best in baked goods and dips.',
        textureImpact: 'Denser and richer than sour cream.',
      },
      {
        ingredientId: 'cashew-cream-lemon', name: 'Cashew Cream + Lemon (Vegan)', ratio: 1.0, compatibilityScore: 80,
        dietaryFlags: ['vegan', 'gluten-free', 'dairy-free'],
        functionMatch: 78, flavorMatch: 74,
        offsets: [],
        notes: 'Blend soaked cashews with lemon juice and a pinch of salt. Very convincing vegan sour cream.',
      },
    ],
  },

  /* ─────────────────────────── BAKING POWDER ─────────────────────────── */
  'baking-powder': {
    originalId: 'baking-powder', originalName: 'Baking Powder',
    description: 'Baking powder is a double-acting chemical leavener. It scales non-linearly — use caution above 3x.',
    substitutes: [
      {
        ingredientId: 'baking-soda-acid', name: 'Baking Soda + Cream of Tartar', ratio: 0.25, compatibilityScore: 92,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 92, flavorMatch: 88,
        offsets: [
          { description: 'Use 1/4 tsp baking soda + 1/2 tsp cream of tartar per 1 tsp baking powder.', adjustmentType: 'note' },
        ],
        notes: 'The most accurate substitute. Baking soda is 3–4x stronger — must have an acid source to activate.',
        bakingImpact: 'Works identically to baking powder when paired with cream of tartar.',
      },
      {
        ingredientId: 'baking-soda-lemon', name: 'Baking Soda + Lemon Juice', ratio: 0.25, compatibilityScore: 84,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 84, flavorMatch: 78,
        offsets: [
          { description: 'Use 1/4 tsp baking soda + 1/2 tsp lemon juice per 1 tsp baking powder.', adjustmentType: 'note' },
          { description: 'Reduce other liquids slightly to account for the added lemon juice.', adjustmentType: 'reduce-liquid' },
        ],
        notes: 'Works well but may add faint lemon taste. Use when a citrus note is acceptable or desirable.',
      },
      {
        ingredientId: 'baking-soda-buttermilk', name: 'Baking Soda + Buttermilk', ratio: 0.25, compatibilityScore: 86,
        dietaryFlags: ['nut-free', 'gluten-free'],
        functionMatch: 86, flavorMatch: 84,
        offsets: [
          { description: 'Replace 1/2 cup of other liquid with buttermilk when using this substitution.', adjustmentType: 'note' },
        ],
        notes: 'Use 1/4 tsp baking soda per 1 tsp baking powder, and replace some liquid with buttermilk. Good for pancakes and quick breads.',
      },
      {
        ingredientId: 'yeast', name: 'Active Dry Yeast (for bread)', ratio: 1.0, compatibilityScore: 55,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 60, flavorMatch: 40,
        offsets: [
          { description: 'Yeast requires proofing time (1–2 hours). Not suitable for quick breads.', adjustmentType: 'note' },
        ],
        notes: 'Use only in bread and yeasted doughs — not a substitute for quick-bread baking. Use 1 tsp yeast per 1 tsp baking powder. Requires rest time.',
        bakingImpact: 'Completely changes the texture and bake time of the recipe.',
      },
    ],
  },

  /* ─────────────────────────── BAKING SODA ─────────────────────────── */
  'baking-soda': {
    originalId: 'baking-soda', originalName: 'Baking Soda',
    description: 'Baking soda needs an acid to activate. Use substitutes that maintain the acid-base balance.',
    substitutes: [
      {
        ingredientId: 'baking-powder', name: 'Baking Powder', ratio: 3.0, compatibilityScore: 78,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 76, flavorMatch: 80,
        offsets: [
          { description: 'Use 3 tsp baking powder per 1 tsp baking soda. Baking powder is weaker.', adjustmentType: 'note' },
          { description: 'May leave a slightly metallic aftertaste at high quantities.', adjustmentType: 'note' },
        ],
        notes: 'Use 3x the amount of baking powder as baking soda. Works in a pinch but may taste slightly metallic in large quantities.',
      },
      {
        ingredientId: 'potassium-bicarb', name: 'Potassium Bicarbonate', ratio: 1.0, compatibilityScore: 88,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free', 'low-FODMAP'],
        functionMatch: 90, flavorMatch: 90,
        offsets: [],
        notes: 'Use 1:1. Sodium-free alternative with identical leavening power. Requires an acid in the recipe. Slightly less salty aftertaste.',
        bakingImpact: 'Ideal for low-sodium diets.',
      },
      {
        ingredientId: 'self-raising-flour', name: 'Self-Raising Flour (for flour substitution)', ratio: 1.0, compatibilityScore: 60,
        dietaryFlags: ['nut-free'],
        functionMatch: 62, flavorMatch: 80,
        offsets: [
          { description: 'Replace all-purpose flour with self-raising flour and omit baking soda entirely.', adjustmentType: 'note' },
        ],
        notes: 'Replace all-purpose flour with self-raising flour and omit baking soda. 1 cup self-raising flour = 1 cup all-purpose + 1.5 tsp baking powder + 1/4 tsp salt.',
      },
    ],
  },

  /* ─────────────────────────── SUGAR ─────────────────────────── */
  sugar: {
    originalId: 'sugar', originalName: 'Granulated Sugar',
    description: 'Sugar sweetens, helps with browning, and retains moisture. Liquid sweeteners add extra moisture.',
    substitutes: [
      {
        ingredientId: 'honey', name: 'Honey', ratio: 0.75, compatibilityScore: 82,
        dietaryFlags: ['gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 78, flavorMatch: 80,
        offsets: [
          { description: 'Reduce other liquids by 3 tbsp per cup of honey.', adjustmentType: 'reduce-liquid', factor: 0.2 },
          { description: 'Add 1/4 tsp baking soda per cup to balance honey\'s acidity.', adjustmentType: 'note' },
          { description: 'Reduce oven temperature by 15°C to prevent over-browning.', adjustmentType: 'note' },
        ],
        notes: 'Use 3/4 cup honey per 1 cup sugar. Darker colour, distinct floral flavour, retains more moisture.',
        bakingImpact: 'Baked goods brown faster — watch carefully.',
      },
      {
        ingredientId: 'maple-syrup', name: 'Pure Maple Syrup', ratio: 0.75, compatibilityScore: 80,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 75, flavorMatch: 78,
        offsets: [
          { description: 'Reduce other liquids by 3 tbsp per cup of maple syrup.', adjustmentType: 'reduce-liquid', factor: 0.2 },
        ],
        notes: 'Use 3/4 cup maple syrup per 1 cup sugar. Distinct maple flavour. Less sweet than honey.',
      },
      {
        ingredientId: 'brown-sugar', name: 'Brown Sugar', ratio: 1.0, compatibilityScore: 92,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 90, flavorMatch: 85,
        offsets: [],
        notes: 'Direct 1:1 swap. Adds molasses flavour and slightly more moisture. Produces chewier cookies.',
        bakingImpact: 'Chewier texture, darker colour, more moist crumb.',
      },
      {
        ingredientId: 'coconut-sugar', name: 'Coconut Sugar', ratio: 1.0, compatibilityScore: 88,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 88, flavorMatch: 82,
        offsets: [],
        notes: 'Direct 1:1 swap. Lower glycaemic index than white sugar. Tastes similar to brown sugar with a slight caramel note.',
      },
      {
        ingredientId: 'date-sugar', name: 'Date Sugar', ratio: 1.0, compatibilityScore: 76,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 74, flavorMatch: 78,
        offsets: [],
        notes: 'Use 1:1. Made from dehydrated dates — whole food sweetener. Does not dissolve fully. Rich, caramel-toffee flavour.',
        textureImpact: 'Slightly grainy texture in delicate applications.',
      },
      {
        ingredientId: 'agave-nectar', name: 'Agave Nectar', ratio: 0.67, compatibilityScore: 78,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 74, flavorMatch: 78,
        offsets: [
          { description: 'Reduce other liquids by 1/4 cup per cup of agave used.', adjustmentType: 'reduce-liquid', factor: 0.25 },
        ],
        notes: 'Use 2/3 cup agave per 1 cup sugar. Sweeter than sugar, very mild flavour. Low glycaemic index. Liquid form requires liquid reduction.',
      },
    ],
  },

  /* ─────────────────────────── FLOUR ─────────────────────────── */
  flour: {
    originalId: 'flour', originalName: 'All-Purpose Flour',
    description: 'Flour provides structure via gluten development. Gluten-free alternatives require binding agents to compensate.',
    substitutes: [
      {
        ingredientId: 'cake-flour', name: 'Cake Flour', ratio: 1.125, compatibilityScore: 88,
        dietaryFlags: ['nut-free'],
        functionMatch: 85, flavorMatch: 90,
        offsets: [],
        notes: 'Use 1 cup + 2 tbsp cake flour per 1 cup all-purpose. Finer texture, lower protein — ideal for cakes, cupcakes.',
        bakingImpact: 'Produces a more delicate, tender crumb.',
      },
      {
        ingredientId: 'almond-flour', name: 'Almond Flour', ratio: 1.0, compatibilityScore: 68,
        dietaryFlags: ['gluten-free', 'dairy-free', 'vegan', 'keto'],
        functionMatch: 55, flavorMatch: 65,
        offsets: [
          { description: 'Add 1 extra egg or flax egg per cup for better binding.', adjustmentType: 'note' },
          { description: 'Increase leavening by 25% — almond flour is denser.', adjustmentType: 'note' },
        ],
        notes: 'Not a 1:1 swap — texture changes significantly. Dense, moist, nutty results. Best in brownies, macaroons, and low-carb baking.',
        textureImpact: 'Denser, moister, crumbly unless well bound.',
        bakingImpact: 'May not rise as expected without extra binding.',
      },
      {
        ingredientId: 'oat-flour', name: 'Oat Flour', ratio: 1.0, compatibilityScore: 78,
        dietaryFlags: ['dairy-free', 'vegan'],
        functionMatch: 76, flavorMatch: 84,
        offsets: [
          { description: 'Add 1/2 tsp xanthan gum or extra egg per cup to improve binding.', adjustmentType: 'note' },
        ],
        notes: 'Use 1:1. Slightly denser than AP flour with a mild, oaty flavour. Best in pancakes, muffins, and cookies. Make your own by blending rolled oats.',
        textureImpact: 'Slightly denser, heartier crumb.',
      },
      {
        ingredientId: 'rice-flour', name: 'White Rice Flour', ratio: 1.0, compatibilityScore: 72,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 70, flavorMatch: 82,
        offsets: [
          { description: 'Add xanthan gum (1/4 tsp per cup) for better structure and binding.', adjustmentType: 'note' },
        ],
        notes: 'Very neutral flavour, fine texture. Can be gritty alone — best used as part of a gluten-free flour blend. Use 1:1 with xanthan gum.',
        textureImpact: 'Slightly gritty alone; smoother in a blend.',
      },
      {
        ingredientId: 'cassava-flour', name: 'Cassava Flour', ratio: 0.75, compatibilityScore: 80,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 78, flavorMatch: 85,
        offsets: [],
        notes: 'Use 3/4 cup per 1 cup all-purpose. Closest gluten-free flour to AP flour in texture — absorbs more liquid. Neutral flavour. Paleo-friendly.',
        textureImpact: 'Closest to wheat flour texture of all GF options.',
      },
      {
        ingredientId: 'bread-flour', name: 'Bread Flour', ratio: 1.0, compatibilityScore: 84,
        dietaryFlags: ['nut-free'],
        functionMatch: 82, flavorMatch: 90,
        offsets: [],
        notes: 'Use 1:1. Higher protein (12–14%) develops more gluten — gives chewier results. Best when more structure is desired. Avoid in delicate cakes.',
        textureImpact: 'Chewier, denser, more bread-like crumb.',
      },
    ],
  },

  /* ─────────────────────────── VEGETABLE OIL ─────────────────────────── */
  'vegetable-oil': {
    originalId: 'vegetable-oil', originalName: 'Vegetable Oil',
    description: 'Vegetable oil provides neutral fat and moisture. Most oils substitute at 1:1.',
    substitutes: [
      {
        ingredientId: 'coconut-oil', name: 'Coconut Oil', ratio: 1.0, compatibilityScore: 94,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 95, flavorMatch: 82,
        offsets: [],
        notes: '1:1 substitute. Melt if solid. Adds light coconut flavour. Excellent for baking — same fat content.',
      },
      {
        ingredientId: 'olive-oil', name: 'Olive Oil (light)', ratio: 1.0, compatibilityScore: 88,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 94, flavorMatch: 74,
        offsets: [],
        notes: '1:1 substitute. Use light or mild olive oil to minimise flavour impact. Good in savoury baking and quick breads.',
      },
      {
        ingredientId: 'butter', name: 'Melted Butter', ratio: 1.0, compatibilityScore: 88,
        dietaryFlags: ['gluten-free', 'nut-free'],
        functionMatch: 90, flavorMatch: 88,
        offsets: [],
        notes: '1:1 substitute. Adds richer dairy flavour and can improve browning. Use melted and cooled.',
        bakingImpact: 'Slightly richer flavour and better browning.',
      },
      {
        ingredientId: 'applesauce', name: 'Unsweetened Applesauce', ratio: 1.0, compatibilityScore: 70,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 60, flavorMatch: 65,
        offsets: [
          { description: 'Reduce oven temp by 10°C and check doneness earlier.', adjustmentType: 'note' },
        ],
        notes: 'Use for a lower-fat alternative in muffins and quick breads. Slightly sweeter result. Not suitable for frying or sautéing.',
      },
      {
        ingredientId: 'avocado-oil', name: 'Avocado Oil', ratio: 1.0, compatibilityScore: 92,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 95, flavorMatch: 88,
        offsets: [],
        notes: '1:1 substitute. High smoke point — excellent for both baking and high-heat cooking. Mild, buttery flavour.',
      },
    ],
  },

  /* ─────────────────────────── HONEY ─────────────────────────── */
  honey: {
    originalId: 'honey', originalName: 'Honey',
    description: 'Honey adds sweetness, moisture, and a floral flavour. Vegan alternatives match its consistency well.',
    substitutes: [
      {
        ingredientId: 'maple-syrup', name: 'Pure Maple Syrup', ratio: 1.0, compatibilityScore: 90,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 90, flavorMatch: 80,
        offsets: [],
        notes: '1:1 substitute. Slightly less sweet than honey with a distinct maple flavour. Vegan and widely available.',
      },
      {
        ingredientId: 'agave-nectar', name: 'Agave Nectar', ratio: 1.0, compatibilityScore: 88,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 88, flavorMatch: 84,
        offsets: [],
        notes: '1:1 substitute. Sweeter than honey with a very mild flavour. Vegan-friendly. Liquid consistency is identical.',
      },
      {
        ingredientId: 'brown-rice-syrup', name: 'Brown Rice Syrup', ratio: 1.0, compatibilityScore: 80,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 82, flavorMatch: 74,
        offsets: [],
        notes: '1:1 substitute. Less sweet than honey with a mild caramel flavour. Works well as a binding glaze.',
      },
      {
        ingredientId: 'sugar', name: 'Granulated Sugar + Water', ratio: 1.0, compatibilityScore: 74,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 74, flavorMatch: 78,
        offsets: [
          { description: 'Use 3/4 cup sugar + 1/4 cup warm water per 1 cup honey.', adjustmentType: 'note' },
          { description: 'Add 1/4 tsp cream of tartar or lemon juice to prevent crystallisation.', adjustmentType: 'note' },
        ],
        notes: 'Use 3/4 cup sugar dissolved in 1/4 cup water per 1 cup honey. Loses honey\'s distinctive flavour.',
      },
    ],
  },

  /* ─────────────────────────── COCOA POWDER ─────────────────────────── */
  'cocoa-powder': {
    originalId: 'cocoa-powder', originalName: 'Cocoa Powder',
    description: 'Unsweetened cocoa powder adds deep chocolate flavour and colour. Substitutes alter fat and sugar content.',
    substitutes: [
      {
        ingredientId: 'dark-chocolate', name: 'Melted Dark Chocolate (70%+)', ratio: 2.0, compatibilityScore: 82,
        dietaryFlags: ['vegan', 'gluten-free', 'dairy-free', 'nut-free'],
        functionMatch: 80, flavorMatch: 88,
        offsets: [
          { description: 'Use 2 tbsp melted dark chocolate per 3 tbsp cocoa powder (30g per 18g).', adjustmentType: 'note' },
          { description: 'Reduce fat in recipe by 1 tbsp per substitution — chocolate contains cocoa butter.', adjustmentType: 'reduce-fat' },
          { description: 'Reduce sugar slightly — dark chocolate contains some sugar.', adjustmentType: 'reduce-sugar', factor: 0.05 },
        ],
        notes: 'Richer flavour with higher fat content. Adjust liquids and fat accordingly.',
        textureImpact: 'Fudgier, richer, moister results.',
      },
      {
        ingredientId: 'carob-powder', name: 'Carob Powder', ratio: 1.0, compatibilityScore: 74,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 78, flavorMatch: 62,
        offsets: [],
        notes: '1:1 substitute. Naturally sweet, caffeine-free. Tastes similar but distinct — earthier, slightly caramel-like. Good for children\'s recipes.',
      },
      {
        ingredientId: 'dutch-cocoa', name: 'Dutch-Process Cocoa Powder', ratio: 1.0, compatibilityScore: 90,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 88, flavorMatch: 90,
        offsets: [
          { description: 'Dutch-process is alkalised — omit any acidic ingredient (vinegar, buttermilk) from the recipe or it won\'t react with baking soda.', adjustmentType: 'note' },
        ],
        notes: 'Darker, smoother, less bitter than natural cocoa. Use 1:1 but adjust leavening — do not pair with baking soda.',
        bakingImpact: 'Pairs with baking powder, not baking soda.',
      },
    ],
  },

  /* ─────────────────────────── VANILLA EXTRACT ─────────────────────────── */
  vanilla: {
    originalId: 'vanilla', originalName: 'Vanilla Extract',
    description: 'Vanilla adds a warm, sweet, aromatic background note. Most substitutes add a different aromatic character.',
    substitutes: [
      {
        ingredientId: 'vanilla-bean-paste', name: 'Vanilla Bean Paste', ratio: 1.0, compatibilityScore: 96,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 96, flavorMatch: 98,
        offsets: [],
        notes: '1:1 substitute. Contains real vanilla seeds — richer, more intense flavour with visible flecks.',
      },
      {
        ingredientId: 'vanilla-powder', name: 'Vanilla Powder', ratio: 0.5, compatibilityScore: 88,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 88, flavorMatch: 88,
        offsets: [],
        notes: 'Use 1/2 tsp vanilla powder per 1 tsp extract. Alcohol-free. Excellent for recipes where liquid must be minimised.',
      },
      {
        ingredientId: 'almond-extract', name: 'Almond Extract', ratio: 0.5, compatibilityScore: 72,
        dietaryFlags: ['vegan', 'gluten-free', 'dairy-free'],
        functionMatch: 80, flavorMatch: 55,
        offsets: [],
        notes: 'Use 1/2 tsp almond extract per 1 tsp vanilla. Very strong — use sparingly. Completely different flavour profile but works well in cakes.',
      },
      {
        ingredientId: 'maple-syrup', name: 'Maple Syrup', ratio: 1.0, compatibilityScore: 70,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 68, flavorMatch: 65,
        offsets: [
          { description: 'Adds 1 tsp of extra liquid — adjust recipe if needed.', adjustmentType: 'note' },
        ],
        notes: 'Use 1:1 as a flavouring substitute. Adds sweetness — reduce other sugars slightly. Distinct maple character.',
      },
    ],
  },

  /* ─────────────────────────── YEAST ─────────────────────────── */
  yeast: {
    originalId: 'yeast', originalName: 'Active Dry Yeast',
    description: 'Yeast provides biological leavening for bread through fermentation. Substitutes change the texture and flavour significantly.',
    substitutes: [
      {
        ingredientId: 'instant-yeast', name: 'Instant Yeast', ratio: 0.75, compatibilityScore: 92,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 92, flavorMatch: 90,
        offsets: [
          { description: 'Instant yeast does not require proofing — add directly to flour.', adjustmentType: 'note' },
        ],
        notes: 'Use 3/4 tsp instant yeast per 1 tsp active dry yeast. No proofing step required — mix directly into dry ingredients.',
        bakingImpact: 'Slightly faster rise time.',
      },
      {
        ingredientId: 'baking-powder-soda', name: 'Baking Powder + Baking Soda (quick bread only)', ratio: 1.0, compatibilityScore: 42,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 45, flavorMatch: 50,
        offsets: [
          { description: 'Only appropriate for quick breads, pancakes, and similar — NOT for yeast bread.', adjustmentType: 'note' },
        ],
        notes: 'Not a true substitute for yeast bread. Use 1 tsp baking powder + 1/4 tsp baking soda per cup of flour in quick breads only. No yeast flavour.',
        bakingImpact: 'Completely changes the flavour and texture profile.',
      },
      {
        ingredientId: 'sourdough-starter', name: 'Sourdough Starter', ratio: 1.0, compatibilityScore: 78,
        dietaryFlags: ['vegan', 'nut-free', 'dairy-free'],
        functionMatch: 76, flavorMatch: 82,
        offsets: [
          { description: 'Use 100g active starter to replace 7g active dry yeast. Increase rise time by 2–4 hours.', adjustmentType: 'note' },
        ],
        notes: 'Use an active, fed sourdough starter. Longer fermentation — 4–12 hours. Adds complex, tangy flavour.',
        bakingImpact: 'Much longer rise time required. More complex, tangy flavour.',
      },
    ],
  },

  /* ─────────────────────────── SALT ─────────────────────────── */
  salt: {
    originalId: 'salt', originalName: 'Salt',
    description: 'Salt enhances all flavours and strengthens gluten. Reduce cautiously — it is non-linear at large scales.',
    substitutes: [
      {
        ingredientId: 'sea-salt', name: 'Sea Salt (fine)', ratio: 1.0, compatibilityScore: 96,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 96, flavorMatch: 94,
        offsets: [],
        notes: '1:1 for fine sea salt. Slightly more complex mineral flavour. Use fine-ground only — coarse sea salt is less dense.',
      },
      {
        ingredientId: 'kosher-salt', name: 'Kosher Salt', ratio: 1.5, compatibilityScore: 88,
        dietaryFlags: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'],
        functionMatch: 90, flavorMatch: 88,
        offsets: [
          { description: 'Kosher salt flakes are less dense — use 1.5x the amount called for.', adjustmentType: 'note' },
        ],
        notes: 'Use 1.5x kosher salt per 1x table salt. Large, flaky crystals are less dense. Pure salt flavour — no additives.',
      },
      {
        ingredientId: 'soy-sauce', name: 'Low-Sodium Soy Sauce (savoury dishes)', ratio: 4.0, compatibilityScore: 62,
        dietaryFlags: ['vegan', 'dairy-free'],
        functionMatch: 64, flavorMatch: 58,
        offsets: [],
        notes: 'For savoury cooking only — adds umami alongside saltiness. Use 1/4 tsp soy sauce per 1/16 tsp salt. Not suitable for baking.',
      },
    ],
  },

};

export default substitutions;
