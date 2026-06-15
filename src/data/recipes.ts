export interface SampleRecipe {
  id: string;
  title: string;
  category: 'baking' | 'breakfast' | 'dinner' | 'dessert' | 'bread' | 'pastry';
  servings: number;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  tags: string[];
  text: string;
}

const sampleRecipes: SampleRecipe[] = [
  {
    id: 'classic-chocolate-chip-cookies',
    title: 'Classic Chocolate Chip Cookies',
    category: 'baking',
    servings: 24,
    description: 'The definitive chocolate chip cookie — crisp edges, chewy centres, and pools of melted chocolate.',
    difficulty: 'easy',
    tags: ['cookies', 'chocolate', 'classic'],
    text: `Classic Chocolate Chip Cookies
Serves 24

Ingredients:
2 1/4 cups all-purpose flour
1 tsp baking soda
1 tsp salt
1 cup butter, softened
3/4 cup granulated sugar
3/4 cup brown sugar
2 large eggs
2 tsp vanilla extract
2 cups chocolate chips

Instructions:
1. Preheat oven to 375°F (190°C). Line baking sheets with parchment paper.
2. Whisk together the flour, baking soda, and salt in a medium bowl. Set aside.
3. Beat butter and both sugars in a large bowl until light and fluffy, about 3 minutes.
4. Add the eggs one at a time, beating well after each addition. Mix in the vanilla extract.
5. Gradually fold in the flour mixture until just combined — do not overmix.
6. Fold in the chocolate chips evenly throughout the dough.
7. Drop rounded tablespoons of dough onto the prepared baking sheets, spacing 2 inches apart.
8. Bake for 9 to 11 minutes or until the edges are golden but the centres look slightly underdone.
9. Cool on the baking sheet for 5 minutes before transferring to a wire rack.`,
  },

  {
    id: 'classic-banana-bread',
    title: 'Classic Banana Bread',
    category: 'baking',
    servings: 10,
    description: 'Moist, tender banana bread with a golden crust. Perfect for overripe bananas.',
    difficulty: 'easy',
    tags: ['quick-bread', 'banana', 'snack'],
    text: `Classic Banana Bread
Serves 10

Ingredients:
3 ripe bananas, mashed
1/3 cup melted butter
3/4 cup granulated sugar
1 egg, beaten
1 tsp vanilla extract
1 tsp baking soda
1/4 tsp salt
1 1/2 cups all-purpose flour

Instructions:
1. Preheat oven to 350°F (175°C). Grease a 9x5 inch loaf pan.
2. In a large bowl, mix the melted butter into the mashed bananas until well blended.
3. Stir in the sugar, beaten egg, and vanilla extract.
4. Sprinkle the baking soda and salt over the mixture and stir to combine.
5. Fold in the flour until just incorporated — a few lumps are fine. Do not overmix.
6. Pour the batter into the prepared loaf pan.
7. Bake for 55 to 65 minutes, until a toothpick inserted in the centre comes out clean.
8. Cool in the pan for 5 minutes, then turn out onto a wire rack to cool completely.`,
  },

  {
    id: 'fudgy-brownies',
    title: 'Fudgy Dark Chocolate Brownies',
    category: 'dessert',
    servings: 16,
    description: 'Dense, fudgy brownies with a crackled top and intensely chocolatey interior.',
    difficulty: 'easy',
    tags: ['chocolate', 'brownies', 'fudgy'],
    text: `Fudgy Dark Chocolate Brownies
Serves 16

Ingredients:
1/2 cup butter
1 cup granulated sugar
2 large eggs
1 tsp vanilla extract
1/3 cup cocoa powder
1/2 cup all-purpose flour
1/4 tsp salt
1/4 tsp baking powder

Instructions:
1. Preheat oven to 350°F (175°C). Grease an 8x8 inch baking pan.
2. Melt the butter in a medium saucepan over low heat. Remove from heat.
3. Stir the sugar, eggs, and vanilla extract into the melted butter until smooth.
4. Add the cocoa powder, flour, salt, and baking powder. Stir until just combined.
5. Spread the batter evenly into the prepared pan.
6. Bake for 25 to 30 minutes, until a toothpick inserted in the centre comes out with a few moist crumbs.
7. Do not overbake — the brownies should look slightly underdone in the centre when you remove them.
8. Cool completely in the pan before cutting into 16 squares.`,
  },

  {
    id: 'classic-pancakes',
    title: 'Fluffy Buttermilk Pancakes',
    category: 'breakfast',
    servings: 8,
    description: 'Tall, cloud-like pancakes with a slight tang from buttermilk and golden edges.',
    difficulty: 'easy',
    tags: ['breakfast', 'pancakes', 'buttermilk'],
    text: `Fluffy Buttermilk Pancakes
Serves 8

Ingredients:
2 cups all-purpose flour
2 tbsp granulated sugar
1 tsp baking powder
1/2 tsp baking soda
1/2 tsp salt
2 cups buttermilk
2 large eggs
3 tbsp melted butter
1 tsp vanilla extract

Instructions:
1. In a large bowl, whisk together the flour, sugar, baking powder, baking soda, and salt.
2. In a separate bowl, whisk together the buttermilk, eggs, melted butter, and vanilla extract.
3. Pour the wet ingredients into the dry ingredients and fold gently until just combined. Lumps are expected — do not overmix.
4. Let the batter rest for 5 minutes while you heat a non-stick griddle or skillet over medium heat.
5. Lightly grease the griddle with butter or cooking spray.
6. Pour 1/4 cup of batter per pancake onto the griddle.
7. Cook until bubbles form on the surface and edges look set, about 2 to 3 minutes.
8. Flip and cook for another 1 to 2 minutes until golden brown on both sides.
9. Serve immediately with maple syrup and butter.`,
  },

  {
    id: 'lemon-drizzle-cake',
    title: 'Lemon Drizzle Loaf Cake',
    category: 'baking',
    servings: 8,
    description: 'A sharp, citrus-soaked loaf cake with a crunchy sugar crust and bright lemon flavour.',
    difficulty: 'easy',
    tags: ['lemon', 'cake', 'british'],
    text: `Lemon Drizzle Loaf Cake
Serves 8

Ingredients:
1 cup butter, softened
1 cup granulated sugar
3 large eggs
1 1/2 cups all-purpose flour
1 tsp baking powder
4 tbsp milk
2 lemons, zest only

For the drizzle:
1/2 cup powdered sugar
3 tbsp lemon juice

Instructions:
1. Preheat oven to 350°F (175°C). Grease and line a 9x5 inch loaf pan.
2. Beat the butter and sugar together until pale and fluffy, about 4 minutes.
3. Beat in the eggs one at a time, adding a tablespoon of flour with the last egg to prevent curdling.
4. Fold in the remaining flour, baking powder, milk, and lemon zest until smooth.
5. Spoon into the prepared pan and level the surface.
6. Bake for 45 to 55 minutes until golden and a skewer comes out clean.
7. While the cake is still warm, mix the powdered sugar and lemon juice for the drizzle.
8. Prick the surface of the warm cake all over with a skewer and slowly pour the drizzle over the top.
9. Leave to cool completely in the pan before removing and slicing.`,
  },

  {
    id: 'blueberry-muffins',
    title: 'Bakery-Style Blueberry Muffins',
    category: 'baking',
    servings: 12,
    description: 'Tall, domed muffins with a crisp sugar top and bursting blueberries throughout.',
    difficulty: 'easy',
    tags: ['muffins', 'blueberry', 'breakfast'],
    text: `Bakery-Style Blueberry Muffins
Serves 12

Ingredients:
2 cups all-purpose flour
3/4 cup granulated sugar
2 tsp baking powder
1/2 tsp baking soda
1/4 tsp salt
1 cup buttermilk
2 large eggs
1/3 cup vegetable oil
2 tsp vanilla extract
1 1/2 cups fresh blueberries

For the top:
2 tbsp granulated sugar

Instructions:
1. Preheat oven to 425°F (220°C). Line a 12-cup muffin tin with paper liners.
2. In a large bowl, whisk together flour, sugar, baking powder, baking soda, and salt.
3. In another bowl, whisk buttermilk, eggs, oil, and vanilla extract together.
4. Pour the wet ingredients into the dry ingredients and fold until just combined.
5. Gently fold in the blueberries — be careful not to crush them.
6. Divide the batter evenly between the 12 muffin cups, filling each nearly to the top.
7. Sprinkle the tops with granulated sugar.
8. Bake at 425°F for 5 minutes, then reduce heat to 375°F (190°C) and bake for 15 to 18 more minutes.
9. The high initial heat creates the tall, domed bakery-style top.
10. Cool for 5 minutes in the tin before transferring to a wire rack.`,
  },

  {
    id: 'pizza-dough',
    title: 'New York-Style Pizza Dough',
    category: 'bread',
    servings: 4,
    description: 'A thin, chewy, crispy-edged pizza dough with a proper yeast fermentation for flavour.',
    difficulty: 'medium',
    tags: ['pizza', 'bread', 'yeast', 'italian'],
    text: `New York-Style Pizza Dough
Serves 4

Ingredients:
3 cups bread flour
2 tsp active dry yeast
1 1/2 tsp salt
1 tsp granulated sugar
2 tbsp olive oil
1 cup warm water

Instructions:
1. In a small bowl, combine warm water, sugar, and yeast. Let sit for 5 to 10 minutes until foamy.
2. In a large bowl, combine the bread flour and salt.
3. Add the yeast mixture and olive oil to the flour and mix until a shaggy dough forms.
4. Turn out onto a floured surface and knead for 8 to 10 minutes until smooth and elastic.
5. Shape into a ball, place in a lightly oiled bowl, and cover with plastic wrap.
6. Refrigerate for at least 24 hours and up to 72 hours for best flavour.
7. When ready to use, remove dough 1 hour before baking to come to room temperature.
8. Divide into 2 equal portions for two 12-inch pizzas.
9. Stretch gently with your hands — avoid using a rolling pin to preserve the air bubbles.
10. Top and bake at maximum oven temperature (500°F / 260°C) on a preheated pizza stone or steel.`,
  },

  {
    id: 'classic-shortbread',
    title: 'Classic Scottish Shortbread',
    category: 'pastry',
    servings: 16,
    description: 'Three-ingredient butter shortbread — rich, crumbly, and perfectly sandy in texture.',
    difficulty: 'easy',
    tags: ['cookies', 'shortbread', 'butter', 'british'],
    text: `Classic Scottish Shortbread
Serves 16

Ingredients:
1 cup butter, softened
1/2 cup powdered sugar
2 cups all-purpose flour
1/4 tsp salt

Instructions:
1. Preheat oven to 325°F (160°C). Line a baking sheet with parchment paper.
2. Beat the softened butter and powdered sugar together until light and creamy, about 3 minutes.
3. Sift in the flour and salt and mix on low speed until a crumbly dough forms.
4. Bring the dough together with your hands — it should be smooth but not sticky.
5. Press the dough into a 9x9 inch square on the prepared baking sheet, about 1/2 inch thick.
6. Score into 16 rectangles with a sharp knife, but do not cut all the way through.
7. Prick each piece several times with a fork to create the traditional shortbread pattern.
8. Bake for 25 to 30 minutes until pale golden — do not let it brown.
9. Cut along the scored lines while still warm, then cool completely before separating.`,
  },

  {
    id: 'creamy-pasta-carbonara',
    title: 'Classic Pasta Carbonara',
    category: 'dinner',
    servings: 4,
    description: 'The authentic Roman carbonara — silky, glossy sauce from eggs and Pecorino, no cream needed.',
    difficulty: 'medium',
    tags: ['pasta', 'italian', 'dinner', 'eggs'],
    text: `Classic Pasta Carbonara
Serves 4

Ingredients:
400g spaghetti
150g pancetta or guanciale, diced
4 large eggs
100g Pecorino Romano, finely grated
50g Parmesan, finely grated
2 cloves garlic, lightly crushed
1 tbsp olive oil
1 tsp freshly ground black pepper
1 tsp salt

Instructions:
1. Bring a large pot of generously salted water to a boil. Cook spaghetti until al dente.
2. Meanwhile, heat olive oil in a large skillet over medium heat. Add garlic cloves and cook until golden, then discard.
3. Add the pancetta and cook until crispy, about 5 minutes. Remove from heat.
4. In a bowl, whisk together the eggs, Pecorino, Parmesan, and black pepper until well combined.
5. Reserve 1 cup of pasta cooking water before draining the spaghetti.
6. Working quickly, add the hot drained pasta to the skillet with the pancetta off the heat.
7. Add 1/4 cup of the reserved pasta water and toss to combine.
8. Pour the egg mixture over the pasta and toss rapidly, adding more pasta water a tablespoon at a time until the sauce is silky and coats every strand.
9. The residual heat cooks the eggs — do not put the pan back on high heat or the eggs will scramble.
10. Serve immediately with extra Pecorino and black pepper.`,
  },

  {
    id: 'focaccia',
    title: 'Rosemary Sea Salt Focaccia',
    category: 'bread',
    servings: 8,
    description: 'Pillowy, olive oil-drenched focaccia with a crispy base and dimpled top.',
    difficulty: 'medium',
    tags: ['bread', 'italian', 'yeast', 'olive-oil'],
    text: `Rosemary Sea Salt Focaccia
Serves 8

Ingredients:
3 cups all-purpose flour
2 tsp active dry yeast
1 tsp granulated sugar
1 tsp salt
1 cup warm water
4 tbsp olive oil, divided
1 tbsp fresh rosemary, chopped
1 tsp sea salt flakes

Instructions:
1. Dissolve sugar and yeast in warm water. Let sit 5 minutes until foamy.
2. Combine flour and salt in a large bowl. Add the yeast mixture and 2 tbsp olive oil.
3. Mix until a soft, slightly sticky dough forms. Turn out and knead for 8 minutes until smooth.
4. Oil a large bowl, add the dough, cover, and let rise in a warm place for 1 to 2 hours until doubled.
5. Drizzle 1 tbsp olive oil into a 9x13 inch pan. Transfer the dough and gently stretch to fill the pan.
6. Drizzle the remaining 1 tbsp olive oil over the surface.
7. Cover loosely and rest for 30 minutes.
8. Preheat oven to 425°F (220°C).
9. Use your fingertips to press deep dimples all over the surface of the dough.
10. Scatter fresh rosemary into the dimples and sprinkle sea salt flakes over the top.
11. Bake for 20 to 25 minutes until deeply golden on top and the edges pull away from the pan.
12. Cool for 10 minutes before slicing.`,
  },

  {
    id: 'vanilla-sponge-cake',
    title: 'Classic Victoria Sponge',
    category: 'baking',
    servings: 8,
    description: 'The British classic — light, equal-weight sponge sandwiched with jam and fresh cream.',
    difficulty: 'easy',
    tags: ['cake', 'british', 'vanilla', 'classic'],
    text: `Classic Victoria Sponge
Serves 8

Ingredients:
1 cup butter, softened
1 cup granulated sugar
4 large eggs
2 cups all-purpose flour
2 tsp baking powder
1/4 tsp salt
2 tbsp milk
1 tsp vanilla extract

For the filling:
1/2 cup strawberry jam
1 cup heavy cream, whipped
1 tbsp powdered sugar

Instructions:
1. Preheat oven to 350°F (175°C). Grease and line two 8-inch round cake tins.
2. Beat butter and sugar together until very pale and fluffy, about 5 minutes.
3. Add the eggs one at a time, beating well after each. Add a tbsp of flour with the last egg.
4. Sift in the remaining flour, baking powder, and salt. Fold gently until just combined.
5. Fold in the milk and vanilla extract to loosen the batter slightly.
6. Divide evenly between the two tins and level the surfaces.
7. Bake for 20 to 25 minutes until golden and a skewer comes out clean.
8. Cool in tins for 5 minutes, then turn out and cool completely on a wire rack.
9. Spread strawberry jam over the flat side of one sponge.
10. Spread whipped cream over the jam layer.
11. Place the second sponge on top. Dust with powdered sugar and serve.`,
  },

  {
    id: 'oatmeal-raisin-cookies',
    title: 'Chewy Oatmeal Raisin Cookies',
    category: 'baking',
    servings: 24,
    description: 'Thick, chewy oatmeal cookies with plump raisins, warm cinnamon, and brown sugar depth.',
    difficulty: 'easy',
    tags: ['cookies', 'oatmeal', 'raisins'],
    text: `Chewy Oatmeal Raisin Cookies
Serves 24

Ingredients:
1 cup butter, softened
1 cup brown sugar, packed
1/2 cup granulated sugar
2 large eggs
1 tsp vanilla extract
1 1/2 cups all-purpose flour
1 tsp baking soda
1 tsp ground cinnamon
1/2 tsp salt
3 cups rolled oats
1 cup raisins

Instructions:
1. Preheat oven to 350°F (175°C). Line baking sheets with parchment paper.
2. Beat butter, brown sugar, and granulated sugar together until creamy, about 3 minutes.
3. Add eggs one at a time, then mix in the vanilla extract.
4. In a separate bowl, whisk together flour, baking soda, cinnamon, and salt.
5. Gradually add the dry ingredients to the butter mixture and mix until combined.
6. Stir in the oats and raisins by hand with a wooden spoon.
7. Drop rounded tablespoons of dough onto the prepared baking sheets, 2 inches apart.
8. Bake for 10 to 12 minutes until the edges are set but the centres look slightly soft.
9. Cool on the baking sheet for 5 minutes before transferring to a wire rack.`,
  },
];

export default sampleRecipes;
