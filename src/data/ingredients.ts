export type IngredientCategory = 'dairy' | 'grain' | 'fat' | 'sweetener' | 'leavening' | 'egg' | 'liquid' | 'spice' | 'vegetable' | 'fruit' | 'protein' | 'nut' | 'other';
export type DietaryFlag = 'vegan' | 'gluten-free' | 'nut-free' | 'dairy-free' | 'low-FODMAP' | 'keto';
export type IngredientFunction = 'binding' | 'leavening' | 'moisture' | 'fat' | 'sweetening' | 'flavoring' | 'thickening' | 'structure' | 'color';
export type FlavorProfile = 'sweet' | 'savory' | 'neutral' | 'tangy' | 'bitter' | 'umami' | 'spicy';

export interface IngredientData {
  id: string;
  name: string;
  category: IngredientCategory;
  functions: IngredientFunction[];
  flavorProfile: FlavorProfile;
  dietary: DietaryFlag[];
  /** grams per cup (volume-to-weight reference) */
  densityGPerCup?: number;
  /** Whether this ingredient has non-linear scaling behaviour */
  nonLinear: boolean;
  /** Suggested ceiling multiplier before non-linear warning triggers */
  scalingCeiling?: number;
  /** If true, flag baker's percentage relevance */
  isBakingKey?: boolean;
}

const ingredients: Record<string, IngredientData> = {
  flour: {
    id: 'flour', name: 'All-Purpose Flour', category: 'grain',
    functions: ['structure', 'thickening'], flavorProfile: 'neutral',
    dietary: ['nut-free'], densityGPerCup: 125, nonLinear: false, isBakingKey: true,
  },
  'bread-flour': {
    id: 'bread-flour', name: 'Bread Flour', category: 'grain',
    functions: ['structure'], flavorProfile: 'neutral',
    dietary: ['nut-free'], densityGPerCup: 130, nonLinear: false, isBakingKey: true,
  },
  'cake-flour': {
    id: 'cake-flour', name: 'Cake Flour', category: 'grain',
    functions: ['structure'], flavorProfile: 'neutral',
    dietary: ['nut-free'], densityGPerCup: 114, nonLinear: false, isBakingKey: true,
  },
  'almond-flour': {
    id: 'almond-flour', name: 'Almond Flour', category: 'nut',
    functions: ['structure', 'moisture', 'fat'], flavorProfile: 'sweet',
    dietary: ['gluten-free', 'dairy-free', 'vegan', 'keto'], densityGPerCup: 96, nonLinear: false,
  },
  butter: {
    id: 'butter', name: 'Butter', category: 'dairy',
    functions: ['fat', 'moisture', 'flavoring'], flavorProfile: 'savory',
    dietary: ['nut-free', 'gluten-free'], densityGPerCup: 227, nonLinear: false,
  },
  egg: {
    id: 'egg', name: 'Egg', category: 'egg',
    functions: ['binding', 'moisture', 'leavening', 'structure'], flavorProfile: 'neutral',
    dietary: ['gluten-free', 'nut-free', 'dairy-free'], nonLinear: true, scalingCeiling: 3,
  },
  sugar: {
    id: 'sugar', name: 'Granulated Sugar', category: 'sweetener',
    functions: ['sweetening', 'moisture', 'structure'], flavorProfile: 'sweet',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 200, nonLinear: false,
  },
  'brown-sugar': {
    id: 'brown-sugar', name: 'Brown Sugar', category: 'sweetener',
    functions: ['sweetening', 'moisture', 'flavoring'], flavorProfile: 'sweet',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 220, nonLinear: false,
  },
  'powdered-sugar': {
    id: 'powdered-sugar', name: 'Powdered Sugar', category: 'sweetener',
    functions: ['sweetening', 'thickening'], flavorProfile: 'sweet',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 120, nonLinear: false,
  },
  'baking-powder': {
    id: 'baking-powder', name: 'Baking Powder', category: 'leavening',
    functions: ['leavening'], flavorProfile: 'neutral',
    dietary: ['vegan', 'nut-free', 'dairy-free'], nonLinear: true, scalingCeiling: 4,
  },
  'baking-soda': {
    id: 'baking-soda', name: 'Baking Soda', category: 'leavening',
    functions: ['leavening'], flavorProfile: 'neutral',
    dietary: ['vegan', 'nut-free', 'dairy-free'], nonLinear: true, scalingCeiling: 4,
  },
  salt: {
    id: 'salt', name: 'Salt', category: 'spice',
    functions: ['flavoring'], flavorProfile: 'savory',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], nonLinear: true, scalingCeiling: 4,
  },
  yeast: {
    id: 'yeast', name: 'Active Dry Yeast', category: 'leavening',
    functions: ['leavening'], flavorProfile: 'neutral',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], nonLinear: true, scalingCeiling: 3,
  },
  milk: {
    id: 'milk', name: 'Whole Milk', category: 'dairy',
    functions: ['moisture', 'flavoring', 'binding'], flavorProfile: 'neutral',
    dietary: ['nut-free', 'gluten-free'], densityGPerCup: 244, nonLinear: false,
  },
  buttermilk: {
    id: 'buttermilk', name: 'Buttermilk', category: 'dairy',
    functions: ['moisture', 'leavening', 'flavoring'], flavorProfile: 'tangy',
    dietary: ['nut-free', 'gluten-free'], densityGPerCup: 245, nonLinear: false,
  },
  'heavy-cream': {
    id: 'heavy-cream', name: 'Heavy Cream', category: 'dairy',
    functions: ['fat', 'moisture', 'flavoring'], flavorProfile: 'neutral',
    dietary: ['nut-free', 'gluten-free'], densityGPerCup: 238, nonLinear: false,
  },
  'sour-cream': {
    id: 'sour-cream', name: 'Sour Cream', category: 'dairy',
    functions: ['fat', 'moisture', 'flavoring'], flavorProfile: 'tangy',
    dietary: ['nut-free', 'gluten-free'], densityGPerCup: 230, nonLinear: false,
  },
  'greek-yogurt': {
    id: 'greek-yogurt', name: 'Greek Yogurt', category: 'dairy',
    functions: ['moisture', 'binding', 'flavoring'], flavorProfile: 'tangy',
    dietary: ['nut-free', 'gluten-free'], densityGPerCup: 245, nonLinear: false,
  },
  'vegetable-oil': {
    id: 'vegetable-oil', name: 'Vegetable Oil', category: 'fat',
    functions: ['fat', 'moisture'], flavorProfile: 'neutral',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 218, nonLinear: true, scalingCeiling: 6,
  },
  'coconut-oil': {
    id: 'coconut-oil', name: 'Coconut Oil', category: 'fat',
    functions: ['fat', 'moisture', 'flavoring'], flavorProfile: 'sweet',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 218, nonLinear: false,
  },
  'olive-oil': {
    id: 'olive-oil', name: 'Olive Oil', category: 'fat',
    functions: ['fat', 'moisture', 'flavoring'], flavorProfile: 'savory',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 216, nonLinear: false,
  },
  honey: {
    id: 'honey', name: 'Honey', category: 'sweetener',
    functions: ['sweetening', 'moisture', 'flavoring'], flavorProfile: 'sweet',
    dietary: ['gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 340, nonLinear: false,
  },
  'maple-syrup': {
    id: 'maple-syrup', name: 'Maple Syrup', category: 'sweetener',
    functions: ['sweetening', 'moisture', 'flavoring'], flavorProfile: 'sweet',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 322, nonLinear: false,
  },
  applesauce: {
    id: 'applesauce', name: 'Applesauce', category: 'fruit',
    functions: ['moisture', 'sweetening', 'binding'], flavorProfile: 'sweet',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 244, nonLinear: false,
  },
  'cocoa-powder': {
    id: 'cocoa-powder', name: 'Cocoa Powder', category: 'other',
    functions: ['flavoring', 'color'], flavorProfile: 'bitter',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 85, nonLinear: false,
  },
  vanilla: {
    id: 'vanilla', name: 'Vanilla Extract', category: 'spice',
    functions: ['flavoring'], flavorProfile: 'sweet',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], nonLinear: true, scalingCeiling: 3,
  },
  water: {
    id: 'water', name: 'Water', category: 'liquid',
    functions: ['moisture'], flavorProfile: 'neutral',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 237, nonLinear: false,
  },
  vinegar: {
    id: 'vinegar', name: 'White Vinegar', category: 'liquid',
    functions: ['leavening', 'flavoring'], flavorProfile: 'tangy',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], nonLinear: true, scalingCeiling: 3,
  },
  'lemon-juice': {
    id: 'lemon-juice', name: 'Lemon Juice', category: 'fruit',
    functions: ['flavoring', 'leavening'], flavorProfile: 'tangy',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], nonLinear: true, scalingCeiling: 3,
  },
  'flaxseed-meal': {
    id: 'flaxseed-meal', name: 'Flaxseed Meal', category: 'other',
    functions: ['binding', 'structure'], flavorProfile: 'neutral',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 140, nonLinear: false,
  },
  'chia-seeds': {
    id: 'chia-seeds', name: 'Chia Seeds', category: 'other',
    functions: ['binding', 'thickening'], flavorProfile: 'neutral',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], nonLinear: false,
  },
  'oat-milk': {
    id: 'oat-milk', name: 'Oat Milk', category: 'liquid',
    functions: ['moisture', 'binding'], flavorProfile: 'sweet',
    dietary: ['vegan', 'nut-free', 'dairy-free'], densityGPerCup: 240, nonLinear: false,
  },
  'almond-milk': {
    id: 'almond-milk', name: 'Almond Milk', category: 'liquid',
    functions: ['moisture'], flavorProfile: 'sweet',
    dietary: ['vegan', 'gluten-free', 'dairy-free', 'low-FODMAP'], densityGPerCup: 240, nonLinear: false,
  },
  'coconut-milk': {
    id: 'coconut-milk', name: 'Coconut Milk', category: 'dairy',
    functions: ['fat', 'moisture', 'flavoring'], flavorProfile: 'sweet',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 240, nonLinear: false,
  },
  'soy-milk': {
    id: 'soy-milk', name: 'Soy Milk', category: 'liquid',
    functions: ['moisture', 'binding'], flavorProfile: 'neutral',
    dietary: ['vegan', 'gluten-free', 'dairy-free'], densityGPerCup: 244, nonLinear: false,
  },
  'coconut-cream': {
    id: 'coconut-cream', name: 'Coconut Cream', category: 'fat',
    functions: ['fat', 'moisture', 'flavoring'], flavorProfile: 'sweet',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 240, nonLinear: false,
  },
  avocado: {
    id: 'avocado', name: 'Avocado', category: 'fat',
    functions: ['fat', 'moisture', 'binding'], flavorProfile: 'neutral',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 230, nonLinear: false,
  },
  'avocado-oil': {
    id: 'avocado-oil', name: 'Avocado Oil', category: 'fat',
    functions: ['fat', 'moisture'], flavorProfile: 'neutral',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 218, nonLinear: false,
  },
  banana: {
    id: 'banana', name: 'Ripe Banana', category: 'fruit',
    functions: ['binding', 'moisture', 'sweetening'], flavorProfile: 'sweet',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 225, nonLinear: false,
  },
  aquafaba: {
    id: 'aquafaba', name: 'Aquafaba', category: 'liquid',
    functions: ['binding', 'leavening', 'thickening'], flavorProfile: 'neutral',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 240, nonLinear: false,
  },
  'silken-tofu': {
    id: 'silken-tofu', name: 'Silken Tofu', category: 'protein',
    functions: ['binding', 'moisture', 'thickening'], flavorProfile: 'neutral',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 245, nonLinear: false,
  },
  'oat-flour': {
    id: 'oat-flour', name: 'Oat Flour', category: 'grain',
    functions: ['structure', 'thickening'], flavorProfile: 'sweet',
    dietary: ['vegan', 'dairy-free', 'nut-free'], densityGPerCup: 92, nonLinear: false,
  },
  'rice-flour': {
    id: 'rice-flour', name: 'White Rice Flour', category: 'grain',
    functions: ['structure', 'thickening'], flavorProfile: 'neutral',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 158, nonLinear: false,
  },
  'cassava-flour': {
    id: 'cassava-flour', name: 'Cassava Flour', category: 'grain',
    functions: ['structure', 'thickening'], flavorProfile: 'neutral',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 130, nonLinear: false,
  },
  'coconut-sugar': {
    id: 'coconut-sugar', name: 'Coconut Sugar', category: 'sweetener',
    functions: ['sweetening', 'flavoring'], flavorProfile: 'sweet',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 200, nonLinear: false,
  },
  'agave-nectar': {
    id: 'agave-nectar', name: 'Agave Nectar', category: 'sweetener',
    functions: ['sweetening', 'moisture'], flavorProfile: 'sweet',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 340, nonLinear: false,
  },
  'dark-chocolate': {
    id: 'dark-chocolate', name: 'Dark Chocolate (70%+)', category: 'other',
    functions: ['flavoring', 'fat', 'sweetening', 'color'], flavorProfile: 'bitter',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 170, nonLinear: false,
  },
  tahini: {
    id: 'tahini', name: 'Tahini', category: 'nut',
    functions: ['fat', 'binding', 'flavoring'], flavorProfile: 'savory',
    dietary: ['vegan', 'gluten-free', 'dairy-free'], densityGPerCup: 240, nonLinear: false,
  },
  'cream-cheese': {
    id: 'cream-cheese', name: 'Cream Cheese', category: 'dairy',
    functions: ['fat', 'binding', 'flavoring'], flavorProfile: 'tangy',
    dietary: ['gluten-free', 'nut-free'], densityGPerCup: 240, nonLinear: false,
  },
  'evaporated-milk': {
    id: 'evaporated-milk', name: 'Evaporated Milk', category: 'dairy',
    functions: ['moisture', 'fat', 'flavoring'], flavorProfile: 'sweet',
    dietary: ['gluten-free', 'nut-free'], densityGPerCup: 252, nonLinear: false,
  },
  'cashew-cream': {
    id: 'cashew-cream', name: 'Cashew Cream', category: 'nut',
    functions: ['fat', 'moisture', 'thickening'], flavorProfile: 'neutral',
    dietary: ['vegan', 'gluten-free', 'dairy-free'], densityGPerCup: 240, nonLinear: false,
  },
  'vanilla-bean-paste': {
    id: 'vanilla-bean-paste', name: 'Vanilla Bean Paste', category: 'spice',
    functions: ['flavoring'], flavorProfile: 'sweet',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], nonLinear: true, scalingCeiling: 3,
  },
  'almond-extract': {
    id: 'almond-extract', name: 'Almond Extract', category: 'spice',
    functions: ['flavoring'], flavorProfile: 'sweet',
    dietary: ['vegan', 'gluten-free', 'dairy-free'], nonLinear: true, scalingCeiling: 2,
  },
  'brown-rice-syrup': {
    id: 'brown-rice-syrup', name: 'Brown Rice Syrup', category: 'sweetener',
    functions: ['sweetening', 'moisture', 'binding'], flavorProfile: 'sweet',
    dietary: ['vegan', 'gluten-free', 'nut-free', 'dairy-free'], densityGPerCup: 330, nonLinear: false,
  },
};

export default ingredients;
