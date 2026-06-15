import { normalizeUnit } from './units';

export interface ParsedIngredient {
  id: string;
  raw: string;
  quantity: number;
  unit: string;
  name: string;
  preparation?: string;
  /** Matched ingredient ID from the knowledge base, if found */
  knowledgeBaseId?: string;
  isSubstituted?: boolean;
  substituteFor?: string;
}

export interface ParsedRecipe {
  title: string;
  servings: number;
  ingredients: ParsedIngredient[];
  instructions: string[];
  rawText: string;
}

// Unit keywords
const UNIT_KEYWORDS = [
  'cups?', 'tbsp\\.?', 'tsp\\.?', 'tablespoons?', 'teaspoons?',
  'oz\\.?', 'ounces?', 'lbs?\\.?', 'pounds?',
  'grams?', 'g\\.?', 'kg\\.?', 'kilograms?',
  'ml\\.?', 'milliliters?', 'millilitres?',
  'l\\.?', 'liters?', 'litres?',
  'pints?', 'quarts?', 'gallons?',
  'fl\\.?\\s*oz\\.?', 'fluid\\s+ounces?',
  'pinch(?:es)?', 'cloves?', 'pieces?', 'slices?', 'stalks?', 'sprigs?',
].join('|');

// Preparation keywords (for extraction)
const PREP_PATTERNS = [
  /,\s*(diced|chopped|minced|sliced|grated|melted|softened|beaten|sifted|toasted|crushed|peeled|seeded|halved|quartered|roughly\s+\w+)(?:\s|$)/i,
  /\s*[-–]\s*(diced|chopped|minced|sliced|grated|melted|softened|beaten|sifted|toasted|crushed|peeled|seeded|halved|quartered)/i,
];

function extractQuantity(token: string): { value: number; rest: string } {
  const mixed = token.match(/^(\d+)\s+(\d+)\s*\/\s*(\d+)/);
  if (mixed) {
    const value = parseInt(mixed[1]) + parseInt(mixed[2]) / parseInt(mixed[3]);
    return { value, rest: token.slice(mixed[0].length).trim() };
  }
  const frac = token.match(/^(\d+)\s*\/\s*(\d+)/);
  if (frac) {
    const value = parseInt(frac[1]) / parseInt(frac[2]);
    return { value, rest: token.slice(frac[0].length).trim() };
  }
  const num = token.match(/^(\d+(?:\.\d+)?)/);
  if (num) {
    return { value: parseFloat(num[1]), rest: token.slice(num[0].length).trim() };
  }
  return { value: 1, rest: token };
}

function matchKnowledgeBase(name: string): string | undefined {
  const lower = name.toLowerCase();
  const KB_MAP: Record<string, string> = {
    'all-purpose flour': 'flour', 'all purpose flour': 'flour', 'flour': 'flour',
    'bread flour': 'bread-flour', 'cake flour': 'cake-flour',
    'almond flour': 'almond-flour', 'almond meal': 'almond-flour',
    'butter': 'butter', 'unsalted butter': 'butter', 'salted butter': 'butter',
    'egg': 'egg', 'eggs': 'egg', 'large egg': 'egg', 'large eggs': 'egg',
    'sugar': 'sugar', 'granulated sugar': 'sugar', 'white sugar': 'sugar',
    'brown sugar': 'brown-sugar', 'light brown sugar': 'brown-sugar', 'dark brown sugar': 'brown-sugar',
    'powdered sugar': 'powdered-sugar', 'icing sugar': 'powdered-sugar', 'confectioners sugar': 'powdered-sugar',
    'baking powder': 'baking-powder',
    'baking soda': 'baking-soda', 'bicarbonate of soda': 'baking-soda', 'bicarb soda': 'baking-soda',
    'salt': 'salt', 'kosher salt': 'salt', 'sea salt': 'salt', 'fine salt': 'salt',
    'yeast': 'yeast', 'active dry yeast': 'yeast', 'instant yeast': 'yeast',
    'milk': 'milk', 'whole milk': 'milk', 'full fat milk': 'milk',
    'buttermilk': 'buttermilk',
    'heavy cream': 'heavy-cream', 'double cream': 'heavy-cream', 'whipping cream': 'heavy-cream',
    'sour cream': 'sour-cream',
    'greek yogurt': 'greek-yogurt', 'greek yoghurt': 'greek-yogurt', 'yogurt': 'greek-yogurt',
    'vegetable oil': 'vegetable-oil', 'canola oil': 'vegetable-oil', 'sunflower oil': 'vegetable-oil',
    'coconut oil': 'coconut-oil',
    'olive oil': 'olive-oil', 'extra virgin olive oil': 'olive-oil',
    'honey': 'honey', 'maple syrup': 'maple-syrup',
    'applesauce': 'applesauce', 'unsweetened applesauce': 'applesauce',
    'cocoa powder': 'cocoa-powder', 'unsweetened cocoa': 'cocoa-powder',
    'vanilla': 'vanilla', 'vanilla extract': 'vanilla', 'pure vanilla extract': 'vanilla',
    'water': 'water', 'vinegar': 'vinegar', 'white vinegar': 'vinegar',
    'lemon juice': 'lemon-juice', 'fresh lemon juice': 'lemon-juice',
    'flaxseed meal': 'flaxseed-meal', 'ground flaxseed': 'flaxseed-meal',
    'chia seeds': 'chia-seeds',
    'oat milk': 'oat-milk', 'almond milk': 'almond-milk', 'coconut milk': 'coconut-milk',
  };
  return KB_MAP[lower] ?? Object.entries(KB_MAP).find(([k]) => lower.includes(k))?.[1];
}

function parseIngredientLine(line: string, index: number): ParsedIngredient | null {
  let raw = line.trim();
  if (!raw || raw.length < 2) return null;
  // Remove leading bullets/numbers
  raw = raw.replace(/^[-•*]\s*/, '').replace(/^\d+\.\s*/, '').trim();
  if (!raw) return null;

  const { value: quantity, rest } = extractQuantity(raw);
  let remainder = rest.trim();

  // Extract unit
  let unit = '';
  const unitMatch = remainder.match(new RegExp(`^(${UNIT_KEYWORDS})\\b`, 'i'));
  if (unitMatch) {
    unit = normalizeUnit(unitMatch[1]);
    remainder = remainder.slice(unitMatch[0].length).trim();
    // Remove leading 'of'
    remainder = remainder.replace(/^of\s+/i, '').trim();
  }

  // Extract preparation note
  let preparation: string | undefined;
  for (const pattern of PREP_PATTERNS) {
    const m = remainder.match(pattern);
    if (m) {
      preparation = m[1];
      remainder = remainder.slice(0, m.index ?? remainder.length).trim();
      break;
    }
  }

  // Clean up name
  const name = remainder
    .replace(/[,;]+$/, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (!name) return null;

  const knowledgeBaseId = matchKnowledgeBase(name);

  return {
    id: `ing-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 6)}`,
    raw: line.trim(),
    quantity,
    unit: unit || 'piece',
    name,
    preparation,
    knowledgeBaseId,
  };
}

function extractServings(text: string): number {
  const patterns = [
    /serves?\s+(\d+)/i,
    /servings?:?\s*(\d+)/i,
    /makes?\s+(\d+)/i,
    /yield:?\s*(\d+)/i,
    /for\s+(\d+)\s+(?:people|persons|servings)/i,
    /(\d+)\s+servings/i,
  ];
  for (const p of patterns) {
    const m = text.match(p);
    if (m) return parseInt(m[1]);
  }
  return 4;
}

function extractTitle(text: string): string {
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
  const first = lines[0] ?? '';
  // If first line looks like an ingredient, no title found
  if (/^\d|^[-•*]/.test(first)) return 'My Recipe';
  if (first.length < 100) return first;
  return 'My Recipe';
}

function isIngredientLine(line: string): boolean {
  const t = line.trim();
  if (!t) return false;
  // Lines that are likely ingredient lines start with quantity or bullet
  return (
    /^[\d\u00bc-\u00be]/.test(t) ||
    /^[-•*]\s*[\d\u00bc-\u00be]/.test(t) ||
    /^[-•*]\s*[a-z]/i.test(t)
  );
}

function isInstructionLine(line: string): boolean {
  const t = line.trim();
  if (!t) return false;
  return (
    /^\d+[\.\)]\s+[A-Z]/.test(t) ||
    /^(?:preheat|mix|stir|fold|bake|cook|heat|add|combine|whisk|beat|pour|spread|cover|let|allow|remove|place|set|transfer|serve|garnish)/i.test(t)
  );
}

export function parseRecipeText(text: string): ParsedRecipe {
  const lines = text.split('\n');
  const title = extractTitle(text);
  const servings = extractServings(text);

  const ingredients: ParsedIngredient[] = [];
  const instructions: string[] = [];

  let mode: 'unknown' | 'ingredients' | 'instructions' = 'unknown';
  let ingIndex = 0;

  for (const line of lines) {
    const t = line.trim();
    if (!t) continue;

    if (/^ingredients?:?\s*$/i.test(t)) { mode = 'ingredients'; continue; }
    if (/^(?:instructions?|directions?|method|steps?|preparation|how to make):?\s*$/i.test(t)) { mode = 'instructions'; continue; }
    if (/^(?:notes?|tips?|variations?):?\s*$/i.test(t)) continue;

    if (mode === 'ingredients' || (mode === 'unknown' && isIngredientLine(t))) {
      mode = 'ingredients';
      const ing = parseIngredientLine(t, ingIndex++);
      if (ing) ingredients.push(ing);
    } else if (mode === 'instructions' || isInstructionLine(t)) {
      mode = 'instructions';
      instructions.push(t.replace(/^\d+[\.\)]\s*/, '').trim());
    } else if (mode === 'unknown') {
      const ing = parseIngredientLine(t, ingIndex++);
      if (ing && ing.quantity > 0 && ing.name) {
        ingredients.push(ing);
        mode = 'ingredients';
      }
    }
  }

  return { title, servings, ingredients, instructions, rawText: text };
}
