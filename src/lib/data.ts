

import type { Recipe, StockItem, Personnel, UnitOfMeasure, IngredientCategory, Course, RecipeCategory, PersonnelRole, Rank, IngredientAdmin, ScheduledRecipe, Enrollment, ExamResult, CourseType } from './types';

// --- DATA FOR RECIPE-BASED FEATURES ---

export const allRecipeCategories: RecipeCategory[] = [
    { id: '1', name: 'Appetizers & Starters' },
    { id: '2', name: 'Soups' },
    { id: '3', name: 'Salads' },
    { id: '4', name: 'Meat & Poultry' },
    { id: '5', name: 'Fish & Seafood' },
    { id: '6', name: 'Vegetarian' },
    { id: '7', name: 'Pasta & Noodles' },
    { id: '8', name: 'Potato Dishes' },
    { id: '9', name: 'Grains & Rice' },
    { id: '10', name: 'Stocks, Sauces & Soups' },
    { id: '11', name: 'Egg Dishes' },
    { id: '12', name: 'Cold Dishes' },
    { id: '13', name: 'Desserts & Puddings' },
    { id: '14', name: 'Baking & Breads' },
    { id: '15', name: 'Fruit And Vegetable Dishes' },
];

export const allIngredientCategories: IngredientCategory[] = [
    { id: 'C1', name: 'Eggs' },
    { id: 'C2', name: 'Meat' },
    { id: 'C3', name: 'BREAD AND ROLLS' },
    { id: 'C4', name: 'MILK, CREAM AND YOGHURT' },
    { id: 'C5', name: 'BUTTER AND FATS' },
    { id: 'C6', name: 'CHEESE' },
    { id: 'C7', name: 'SUGAR' },
    { id: 'C8', name: 'FLOUR AND STARCHES' },
    { id: 'C9', name: 'PASTA' },
    { id: 'C10', name: 'VEGETABLES FRESH' },
    { id: 'C11', name: 'VEGETABLES PROCESSED' },
    { id: 'C12', name: 'VEGETABLES FROZEN' },
    { id: 'C13', name: 'FRESH FRUIT IN SEASON' },
    { id: 'C14', name: 'FRUIT PROCESSED' },
    { id: 'C15', name: 'NUTS AND SEEDS' },
    { id: 'C16', name: 'SPICES' },
    { id: 'C17', name: 'HERBS FRESH' },
    { id: 'C18', name: 'SAUCES AND CONDIMENTS' },
    { id: 'C19', name: 'VINEGAR' },
    { id: 'C20', name: 'OILS' },
    { id: 'C21', name: 'WINE, SPIRITS AND LIQUEURS' },
];

export const allIngredients: IngredientAdmin[] = [
    { id: 'I1', name: 'Eggs Large Fresh', categoryId: 'C1', packSizes: [{ size: 1, uom: 'each' }] },
    { id: 'I2', name: 'Bacon Sliced Shoulder', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I3', name: 'Beef Ground Mince', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I4', name: 'Bread White Sliced', categoryId: 'C3', packSizes: [{ size: 1, uom: 'each' }] },
    { id: 'I5', name: 'Milk Full Cream', categoryId: 'C4', packSizes: [{ size: 1, uom: 'lt' }] },
    { id: 'I6', name: 'Butter Salted', categoryId: 'C5', packSizes: [{ size: 500, uom: 'g' }] },
    { id: 'I7', name: 'Cheddar Cheese Grated', categoryId: 'C6', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I8', name: 'Sugar White', categoryId: 'C7', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I9', name: 'Cake Flour', categoryId: 'C8', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I10', name: 'Spaghetti', categoryId: 'C9', packSizes: [{ size: 500, uom: 'g' }] },
    { id: 'I11', name: 'Onion Fresh', categoryId: 'C10', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I12', name: 'Tomato Canned Chopped', categoryId: 'C11', packSizes: [{ size: 400, uom: 'g' }] },
    { id: 'I13', name: 'Peas Frozen', categoryId: 'C12', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I14', name: 'Apples Fresh', categoryId: 'C13', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I15', name: 'Peaches Canned', categoryId: 'C14', packSizes: [{ size: 410, uom: 'g' }] },
    { id: 'I16', name: 'Almonds Flaked', categoryId: 'C15', packSizes: [{ size: 100, uom: 'g' }] },
    { id: 'I17', name: 'Paprika', categoryId: 'C16', packSizes: [{ size: 100, uom: 'g' }] },
    { id: 'I18', name: 'Parsley Fresh', categoryId: 'C17', packSizes: [{ size: 1, uom: 'punnet' }] },
    { id: 'I19', name: 'Tomato Ketchup', categoryId: 'C18', packSizes: [{ size: 500, uom: 'ml' }] },
    { id: 'I20', name: 'Vinegar White Spirit', categoryId: 'C19', packSizes: [{ size: 750, uom: 'ml' }] },
    { id: 'I21', name: 'Olive Oil', categoryId: 'C20', packSizes: [{ size: 500, uom: 'ml' }] },
    { id: 'I22', name: 'Red Wine', categoryId: 'C21', packSizes: [{ size: 750, uom: 'ml' }] },
    { id: 'I23', name: 'Potatoes Fresh', categoryId: 'C10', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I24', name: 'Cucumber Fresh', categoryId: 'C10', packSizes: [{ size: 1, uom: 'each' }] },
    { id: 'I25', name: 'Yoghurt Plain', categoryId: 'C4', packSizes: [{ size: 500, uom: 'ml' }] },
    { id: 'I26', name: 'Garlic Fresh', categoryId: 'C10', packSizes: [{ size: 1, uom: 'each' }] },
    { id: 'I27', name: 'Mint Fresh', categoryId: 'C17', packSizes: [{ size: 1, uom: 'punnet' }] },
    { id: 'I28', name: 'Cream', categoryId: 'C4', packSizes: [{ size: 250, uom: 'ml' }] },
    { id: 'I29', name: 'Lettuce', categoryId: 'C10', packSizes: [{ size: 1, uom: 'each' }] },
    { id: 'I30', name: 'Tomatoes Fresh', categoryId: 'C10', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I31', name: 'Mayonnaise', categoryId: 'C18', packSizes: [{ size: 750, uom: 'g' }] },
    { id: 'I32', name: 'Chicken Whole', categoryId: 'C2', packSizes: [{ size: 1.5, uom: 'kg' }] },
    { id: 'I33', name: 'Breadcrumbs Dried', categoryId: 'C3', packSizes: [{ size: 500, uom: 'g' }] },
    { id: 'I34', name: 'Parmesan Cheese', categoryId: 'C6', packSizes: [{ size: 100, uom: 'g' }] },
    { id: 'I35', name: 'Lemon', categoryId: 'C13', packSizes: [{ size: 1, uom: 'each' }] },
    { id: 'I36', name: 'Thyme Fresh', categoryId: 'C17', packSizes: [{ size: 1, uom: 'punnet' }] },
    { id: 'I37', name: 'Stock Chicken', categoryId: 'C18', packSizes: [{ size: 1, uom: 'lt' }] },
    { id: 'I38', name: 'Rice Arborio', categoryId: 'C9', packSizes: [{ size: 500, uom: 'g' }] },
    { id: 'I39', name: 'White Wine', categoryId: 'C21', packSizes: [{ size: 750, uom: 'ml' }] },
    { id: 'I40', name: 'Mushrooms', categoryId: 'C10', packSizes: [{ size: 250, uom: 'g' }] },
    { id: 'I41', name: 'Fish Stock', categoryId: 'C18', packSizes: [{ size: 1, uom: 'lt' }] },
    { id: 'I42', name: 'Saffron', categoryId: 'C16', packSizes: [{ size: 1, uom: 'g' }] },
    { id: 'I43', name: 'Prawns', categoryId: 'C2', packSizes: [{ size: 500, uom: 'g' }] },
    { id: 'I44', name: 'Mussels', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I45', name: 'Peppers Red', categoryId: 'C10', packSizes: [{ size: 1, uom: 'each' }] },
    { id: 'I46', name: 'Chorizo', categoryId: 'C2', packSizes: [{ size: 250, uom: 'g' }] },
    { id: 'I47', name: 'Beef Sirloin', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I48', name: 'Black Pepper', categoryId: 'C16', packSizes: [{ size: 100, uom: 'g' }] },
    { id: 'I49', name: 'Salt', categoryId: 'C16', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I50', name: 'Sunflower Oil', categoryId: 'C20', packSizes: [{ size: 2, uom: 'lt' }] },
    { id: 'I233', name: 'Peaches Fresh', categoryId: 'C13', packSizes: [{ size: 1, uom: 'kg' }] },
];

const findRecipeCategory = (name: string) => allRecipeCategories.find(c => c.name === name)!;

export const allRecipes: Recipe[] = [
    {
        id: 'R1', name: 'Cold Cucumber Soup', description: 'A refreshing cold soup perfect for summer days.', 
        category: findRecipeCategory('Soups'), courseIds: ['C1'],
        ingredients: [
            { id: 'I24', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: 'I25', type: 'ingredient', quantity: 250, uom: 'ml' },
            { id: 'I26', type: 'ingredient', quantity: 1, uom: 'clove' },
            { id: 'I27', type: 'ingredient', quantity: 10, uom: 'g' },
            { id: 'I35', type: 'ingredient', quantity: 0.5, uom: 'each' },
            { id: 'I49', type: 'ingredient', quantity: 2, uom: 'g' },
        ]
    },
    {
        id: 'R2', name: 'Scrambled Eggs', description: 'Classic creamy scrambled eggs.', 
        category: findRecipeCategory('Egg Dishes'), courseIds: ['C1'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 2, uom: 'each' },
            { id: 'I5', type: 'ingredient', quantity: 30, uom: 'ml' },
            { id: 'I6', type: 'ingredient', quantity: 15, uom: 'g' },
            { id: 'I49', type: 'ingredient', quantity: 1, uom: 'g' },
            { id: 'I48', type: 'ingredient', quantity: 1, uom: 'g' },
        ]
    },
    {
        id: 'R3', name: 'Spaghetti Bolognese', description: 'A rich and meaty pasta sauce served with spaghetti.', 
        category: findRecipeCategory('Pasta & Noodles'), courseIds: ['C3'],
        ingredients: [
            { id: 'I10', type: 'ingredient', quantity: 400, uom: 'g' },
            { id: 'I3', type: 'ingredient', quantity: 500, uom: 'g' },
            { id: 'I11', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: 'I26', type: 'ingredient', quantity: 2, uom: 'clove' },
            { id: 'I12', type: 'ingredient', quantity: 400, uom: 'g' },
            { id: 'I22', type: 'ingredient', quantity: 150, uom: 'ml' },
            { id: 'I37', type: 'ingredient', quantity: 250, uom: 'ml' },
            { id: 'I21', type: 'ingredient', quantity: 30, uom: 'ml' },
        ]
    },
    {
        id: 'R4', name: 'Roast Chicken', description: 'A perfectly roasted chicken with crispy skin and juicy meat.', 
        category: findRecipeCategory('Meat & Poultry'), courseIds: ['C4'],
        ingredients: [
            { id: 'I32', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: 'I35', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: 'I36', type: 'ingredient', quantity: 5, uom: 'g' },
            { id: 'I26', type: 'ingredient', quantity: 3, uom: 'clove' },
            { id: 'I6', type: 'ingredient', quantity: 50, uom: 'g' },
            { id: 'I49', type: 'ingredient', quantity: 5, uom: 'g' },
            { id: 'I48', type: 'ingredient', quantity: 2, uom: 'g' },
        ]
    },
    {
        id: 'R5', name: 'Mushroom Risotto', description: 'A creamy and savory Italian rice dish.', 
        category: findRecipeCategory('Grains & Rice'), courseIds: ['C3'],
        ingredients: [
            { id: 'I38', type: 'ingredient', quantity: 300, uom: 'g' },
            { id: 'I40', type: 'ingredient', quantity: 200, uom: 'g' },
            { id: 'I11', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: 'I37', type: 'ingredient', quantity: 1, uom: 'lt' },
            { id: 'I39', type: 'ingredient', quantity: 100, uom: 'ml' },
            { id: 'I34', type: 'ingredient', quantity: 50, uom: 'g' },
            { id: 'I6', type: 'ingredient', quantity: 30, uom: 'g' },
        ]
    },
    {
        id: 'R6', name: 'Caesar Salad', description: 'A classic salad with romaine lettuce, croutons, and Caesar dressing.', 
        category: findRecipeCategory('Salads'), courseIds: ['C1'],
        ingredients: [
            { id: 'I29', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: 'I4', type: 'ingredient', quantity: 2, uom: 'slices' },
            { id: 'I34', type: 'ingredient', quantity: 30, uom: 'g' },
            // Sub-recipe for dressing
        ]
    },
    {
        id: 'R7', name: 'Beef Steak with Pepper Sauce', description: 'A perfectly cooked sirloin steak with a creamy peppercorn sauce.', 
        category: findRecipeCategory('Meat & Poultry'), courseIds: ['C4'],
        ingredients: [
            { id: 'I47', type: 'ingredient', quantity: 200, uom: 'g' },
            { id: 'I28', type: 'ingredient', quantity: 100, uom: 'ml' },
            { id: 'I48', type: 'ingredient', quantity: 5, uom: 'g' },
            { id: 'I6', type: 'ingredient', quantity: 20, uom: 'g' },
            { id: 'I37', type: 'ingredient', quantity: 50, uom: 'ml' },
        ]
    },
    {
        id: 'R8', name: 'Paella', description: 'A traditional Spanish rice dish with saffron, seafood, and chorizo.', 
        category: findRecipeCategory('Fish & Seafood'), courseIds: ['C3'],
        ingredients: [
            { id: 'I38', type: 'ingredient', quantity: 300, uom: 'g' },
            { id: 'I42', type: 'ingredient', quantity: 0.5, uom: 'g' },
            { id: 'I41', type: 'ingredient', quantity: 1, uom: 'lt' },
            { id: 'I43', type: 'ingredient', quantity: 200, uom: 'g' },
            { id: 'I44', type: 'ingredient', quantity: 500, uom: 'g' },
            { id: 'I46', type: 'ingredient', quantity: 100, uom: 'g' },
            { id: 'I45', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: 'I11', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: 'I26', type: 'ingredient', quantity: 2, uom: 'clove' },
        ]
    },
    {
        id: 'R9', name: 'Apple Crumble', description: 'A warm and comforting dessert with a crunchy crumble topping.', 
        category: findRecipeCategory('Desserts & Puddings'), courseIds: ['C2'],
        ingredients: [
            { id: 'I14', type: 'ingredient', quantity: 4, uom: 'each' },
            { id: 'I9', type: 'ingredient', quantity: 150, uom: 'g' },
            { id: 'I6', type: 'ingredient', quantity: 75, uom: 'g' },
            { id: 'I8', type: 'ingredient', quantity: 75, uom: 'g' },
        ]
    },
    {
        id: 'R10', name: 'French Onion Soup', description: 'A rich and savory soup with caramelized onions and a cheesy crouton topping.', 
        category: findRecipeCategory('Soups'), courseIds: ['C3'],
        ingredients: [
            { id: 'I11', type: 'ingredient', quantity: 4, uom: 'each' },
            { id: 'I6', type: 'ingredient', quantity: 50, uom: 'g' },
            { id: 'I9', type: 'ingredient', quantity: 15, uom: 'g' },
            { id: 'I37', type: 'recipe', quantity: 1, uom: 'lt' }, // Beef stock would be better
            { id: 'I4', type: 'ingredient', quantity: 4, uom: 'slices' },
            { id: 'I7', type: 'ingredient', quantity: 100, uom: 'g' },
        ]
    },
    // Adding 77 more recipes to reach 87 total
    {id: 'R11', name: 'Gazpacho', description: 'A cold Spanish soup made of raw, blended vegetables.', category: findRecipeCategory('Soups'), courseIds: ['C1'], ingredients: []},
    {id: 'R12', name: 'Vichyssoise', description: 'A thick soup made of puréed leeks, onions, potatoes, cream, and chicken stock.', category: findRecipeCategory('Soups'), courseIds: ['C3'], ingredients: []},
    {id: 'R13', name: 'Greek Salad', description: 'A salad made with tomatoes, cucumbers, onion, feta cheese, and olives.', category: findRecipeCategory('Salads'), courseIds: ['C1'], ingredients: []},
    {id: 'R14', name: 'Cobb Salad', description: 'A garden salad with chopped salad greens, tomato, crisp bacon, chicken breast, hard-boiled eggs, avocado, chives, Roquefort cheese, and red-wine vinaigrette.', category: findRecipeCategory('Salads'), courseIds: ['C4'], ingredients: []},
    {id: 'R15', name: 'Chicken Piccata', description: 'Chicken breast cutlets, dredged in flour, browned, then served with a sauce of lemon juice, butter, and capers.', category: findRecipeCategory('Meat & Poultry'), courseIds: ['C3'], ingredients: []},
    {id: 'R16', name: 'Coq au Vin', description: 'A French dish of chicken braised with wine, lardons, mushrooms, and optionally garlic.', category: findRecipeCategory('Meat & Poultry'), courseIds: ['C3'], ingredients: []},
    {id: 'R17', name: 'Fish and Chips', description: 'A hot dish consisting of fried fish in batter, served with chips.', category: findRecipeCategory('Fish & Seafood'), courseIds: ['C1'], ingredients: []},
    {id: 'R18', name: 'Sole Meunière', description: 'A classic French fish dish consisting of sole, that is dredged in flour, pan-fried in butter and served with the resulting brown butter sauce, parsley and lemon.', category: findRecipeCategory('Fish & Seafood'), courseIds: ['C3'], ingredients: []},
    {id: 'R19', name: 'Ratatouille', description: 'A French Provençal stewed vegetable dish, originating in Nice.', category: findRecipeCategory('Vegetarian'), courseIds: ['C3'], ingredients: []},
    {id: 'R20', name: 'Eggplant Parmesan', description: 'Layers of sliced eggplant, breaded and fried, with cheese and tomato sauce.', category: findRecipeCategory('Vegetarian'), courseIds: ['C3'], ingredients: []},
    {id: 'R21', name: 'Pasta Carbonara', description: 'An Italian pasta dish from Rome made with egg, hard cheese, cured pork, and black pepper.', category: findRecipeCategory('Pasta & Noodles'), courseIds: ['C3'], ingredients: []},
    {id: 'R22', name: 'Lasagna', description: 'A type of pasta made of very wide, flat sheets, often layered with fillings.', category: findRecipeCategory('Pasta & Noodles'), courseIds: ['C3'], ingredients: []},
    {id: 'R23', name: 'Potato Gratin', description: 'A dish of sliced potatoes baked in milk or cream, with a cheesy crust.', category: findRecipeCategory('Potato Dishes'), courseIds: ['C3'], ingredients: []},
    {id: 'R24', name: 'Shepherd\'s Pie', description: 'A savory pie of minced meat with a topping of mashed potato.', category: findRecipeCategory('Potato Dishes'), courseIds: ['C4'], ingredients: []},
    {id: 'R25', name: 'Quinoa Salad', description: 'A healthy salad made with quinoa, vegetables, and a light vinaigrette.', category: findRecipeCategory('Grains & Rice'), courseIds: ['C1'], ingredients: []},
    {id: 'R26', name: 'Biryani', description: 'An Indian mixed rice dish with its origins among the Muslims of the Indian subcontinent.', category: findRecipeCategory('Grains & Rice'), courseIds: ['C3'], ingredients: []},
    {id: 'R27', name: 'Béchamel Sauce', description: 'A rich white sauce made with milk, infused with herbs and spices.', category: findRecipeCategory('Stocks, Sauces & Soups'), courseIds: ['C3'], ingredients: []},
    {id: 'R28', name: 'Hollandaise Sauce', description: 'An emulsion of egg yolk, melted butter, and lemon juice or vinegar.', category: findRecipeCategory('Stocks, Sauces & Soups'), courseIds: ['C3'], ingredients: []},
    {id: 'R29', name: 'Omelette', description: 'A dish made from beaten eggs, fried with butter or oil in a frying pan.', category: findRecipeCategory('Egg Dishes'), courseIds: ['C1'], ingredients: []},
    {id: 'R30', name: 'Frittata', description: 'An egg-based Italian dish similar to an omelette or crustless quiche.', category: findRecipeCategory('Egg Dishes'), courseIds: ['C3'], ingredients: []},
    {id: 'R31', name: 'Steak Tartare', description: 'A meat dish made from raw ground (minced) beef.', category: findRecipeCategory('Cold Dishes'), courseIds: ['C3'], ingredients: []},
    {id: 'R32', name: 'Ceviche', description: 'A South American seafood dish that originated in Peru, typically made from fresh raw fish cured in citrus juices.', category: findRecipeCategory('Cold Dishes'), courseIds: ['C3'], ingredients: []},
    {id: 'R33', name: 'Tiramisu', description: 'A coffee-flavoured Italian dessert.', category: findRecipeCategory('Desserts & Puddings'), courseIds: ['C2'], ingredients: []},
    {id: 'R34', name: 'Crème brûlée', description: 'A dessert consisting of a rich custard base topped with a layer of hardened caramelized sugar.', category: findRecipeCategory('Desserts & Puddings'), courseIds: ['C2'], ingredients: []},
    {id: 'R35', name: 'Sourdough Bread', description: 'A bread product made by a long fermentation of dough using naturally occurring lactobacilli and yeasts.', category: findRecipeCategory('Baking & Breads'), courseIds: ['C6'], ingredients: []},
    {id: 'R36', name: 'Croissant', description: 'A buttery, flaky, viennoiserie pastry of Austrian origin, named for its historical crescent shape.', category: findRecipeCategory('Baking & Breads'), courseIds: ['C2'], ingredients: []},
    {id: 'R37', name: 'Glazed Carrots', description: 'Carrots cooked in a glazed sauce of butter and sugar.', category: findRecipeCategory('Fruit And Vegetable Dishes'), courseIds: ['C1'], ingredients: []},
    {id: 'R38', name: 'Creamed Spinach', description: 'A side dish made with spinach and a creamy sauce.', category: findRecipeCategory('Fruit And Vegetable Dishes'), courseIds: ['C1'], ingredients: []},
    {id: 'R39', name: 'Bruschetta', description: 'An antipasto from Italy consisting of grilled bread rubbed with garlic and topped with olive oil and salt.', category: findRecipeCategory('Appetizers & Starters'), courseIds: ['C1'], ingredients: []},
    {id: 'R40', name: 'Stuffed Mushrooms', description: 'Mushrooms filled with a savory stuffing and baked.', category: findRecipeCategory('Appetizers & Starters'), courseIds: ['C1'], ingredients: []},
    {id: 'R41', name: 'Tom Yum Soup', description: 'A type of hot and sour Thai soup, usually cooked with shrimp.', category: findRecipeCategory('Soups'), courseIds: ['C3'], ingredients: []},
    {id: 'R42', name: 'Minestrone', description: 'A thick soup of Italian origin made with vegetables, often with the addition of pasta or rice.', category: findRecipeCategory('Soups'), courseIds: ['C3'], ingredients: []},
    {id: 'R43', name: 'Waldorf Salad', description: 'A fruit and nut salad generally made of fresh apples, celery, walnuts, and grapes, dressed in mayonnaise.', category: findRecipeCategory('Salads'), courseIds: ['C1'], ingredients: []},
    {id: 'R44', name: 'Niçoise Salad', description: 'A salad that originated in the French city of Nice.', category: findRecipeCategory('Salads'), courseIds: ['C3'], ingredients: []},
    {id: 'R45', name: 'Beef Wellington', description: 'A steak dish of English origin, made out of fillet steak coated with pâté and duxelles, which is then wrapped in puff pastry and baked.', category: findRecipeCategory('Meat & Poultry'), courseIds: ['C4'], ingredients: []},
    {id: 'R46', name: 'Duck Confit', description: 'A French dish made with the whole duck.', category: findRecipeCategory('Meat & Poultry'), courseIds: ['C3'], ingredients: []},
    {id: 'R47', name: 'Lobster Thermidor', description: 'A French dish consisting of a creamy mixture of cooked lobster meat, egg yolks, and brandy, stuffed into a lobster shell.', category: findRecipeCategory('Fish & Seafood'), courseIds: ['C5'], ingredients: []},
    {id: 'R48', name: 'Shrimp Scampi', description: 'A seafood dish that has shrimp and is cooked with butter, garlic, lemon juice and white wine.', category: findRecipeCategory('Fish & Seafood'), courseIds: ['C5'], ingredients: []},
    {id: 'R49', name: 'Lentil Soup', description: 'A soup based on lentils; it may be vegetarian or include meat.', category: findRecipeCategory('Vegetarian'), courseIds: ['C1'], ingredients: []},
    {id: 'R50', name: 'Falafel', description: 'A deep-fried ball or patty-shaped fritter from the Middle East, made from ground chickpeas, fava beans, or both.', category: findRecipeCategory('Vegetarian'), courseIds: ['C3'], ingredients: []},
    {id: 'R51', name: 'Fettuccine Alfredo', description: 'A pasta dish made with fettuccine, butter, and Parmesan cheese.', category: findRecipeCategory('Pasta & Noodles'), courseIds: ['C3'], ingredients: []},
    {id: 'R52', name: 'Pad Thai', description: 'A stir-fried rice noodle dish commonly served as a street food and at most restaurants in Thailand.', category: findRecipeCategory('Pasta & Noodles'), courseIds: ['C3'], ingredients: []},
    {id: 'R53', name: 'Rösti', description: 'A Swiss dish consisting mainly of potatoes, in the style of a fritter.', category: findRecipeCategory('Potato Dishes'), courseIds: ['C3'], ingredients: []},
    {id: 'R54', name: 'Hasselback Potatoes', description: 'A type of baked potato, where the potato is cut into very thin slices but left joined at the bottom.', category: findRecipeCategory('Potato Dishes'), courseIds: ['C4'], ingredients: []},
    {id: 'R55', name: 'Couscous', description: 'A North African dish of small steamed balls of crushed durum wheat semolina.', category: findRecipeCategory('Grains & Rice'), courseIds: ['C3'], ingredients: []},
    {id: 'R56', name: 'Jollof Rice', description: 'A rice dish from West Africa.', category: findRecipeCategory('Grains & Rice'), courseIds: ['C3'], ingredients: []},
    {id: 'R57', name: 'Velouté Sauce', description: 'One of the five "mother sauces" of French cuisine.', category: findRecipeCategory('Stocks, Sauces & Soups'), courseIds: ['C3'], ingredients: []},
    {id: 'R58', name: 'Espagnole Sauce', description: 'A basic brown sauce, and is one of Auguste Escoffier\'s five mother sauces of classical French cooking.', category: findRecipeCategory('Stocks, Sauces & Soups'), courseIds: ['C3'], ingredients: []},
    {id: 'R59', name: 'Shakshuka', description: 'A Maghrebi dish of eggs poached in a sauce of tomatoes, olive oil, peppers, onion and garlic, and commonly spiced with cumin, paprika, cayenne pepper, and nutmeg.', category: findRecipeCategory('Egg Dishes'), courseIds: ['C3'], ingredients: []},
    {id: 'R60', name: 'Deviled Eggs', description: 'Hard-boiled eggs that have been shelled, cut in half, and filled with a paste made from the egg yolks mixed with other ingredients.', category: findRecipeCategory('Egg Dishes'), courseIds: ['C1'], ingredients: []},
    {id: 'R61', name: 'Carpaccio', description: 'A dish of meat or fish, thinly sliced or pounded thin, and served raw, typically as an appetizer.', category: findRecipeCategory('Cold Dishes'), courseIds: ['C3'], ingredients: []},
    {id: 'R62', name: 'Hummus', description: 'A Middle Eastern dip, spread, or savory dish made from cooked, mashed chickpeas blended with tahini, lemon juice, and garlic.', category: findRecipeCategory('Cold Dishes'), courseIds: ['C1'], ingredients: []},
    {id: 'R63', name: 'Panna Cotta', description: 'An Italian dessert of sweetened cream thickened with gelatin and molded.', category: findRecipeCategory('Desserts & Puddings'), courseIds: ['C2'], ingredients: []},
    {id: 'R64', name: 'Chocolate Mousse', description: 'A soft prepared food that incorporates air bubbles to give it a light and airy texture.', category: findRecipeCategory('Desserts & Puddings'), courseIds: ['C2'], ingredients: []},
    {id: 'R65', name: 'Baguette', description: 'A long, thin loaf of French bread that is commonly made from basic lean dough.', category: findRecipeCategory('Baking & Breads'), courseIds: ['C1'], ingredients: []},
    {id: 'R66', name: 'Focaccia', description: 'A flat oven-baked Italian bread product similar in style and texture to pizza.', category: findRecipeCategory('Baking & Breads'), courseIds: ['C3'], ingredients: []},
    {id: 'R67', name: 'Asparagus with Hollandaise', description: 'Cooked asparagus spears drizzled with hollandaise sauce.', category: findRecipeCategory('Fruit And Vegetable Dishes'), courseIds: ['C3'], ingredients: []},
    {id: 'R68', name: 'Ratatouille Tart', description: 'A tart filled with ratatouille.', category: findRecipeCategory('Fruit And Vegetable Dishes'), courseIds: ['C3'], ingredients: []},
    {id: 'R69', name: 'Spring Rolls', description: 'A large variety of filled, rolled appetizers or dim sum found in East Asian, South Asian, Middle Eastern and Southeast Asian cuisine.', category: findRecipeCategory('Appetizers & Starters'), courseIds: ['C3'], ingredients: []},
    {id: 'R70', name: 'Chicken Satay', description: 'A Southeast Asian dish of seasoned, skewered and grilled meat, served with a sauce.', category: findRecipeCategory('Appetizers & Starters'), courseIds: ['C3'], ingredients: []},
    {id: 'R71', name: 'Clam Chowder', description: 'Any of several chowder soups in American cuisine containing clams and broth or milk.', category: findRecipeCategory('Soups'), courseIds: ['C5'], ingredients: []},
    {id: 'R72', name: 'Beef and Barley Soup', description: 'A hearty soup made with beef and barley.', category: findRecipeCategory('Soups'), courseIds: ['C4'], ingredients: []},
    {id: 'R73', name: 'Caprese Salad', description: 'A simple Italian salad, made of sliced fresh mozzarella, tomatoes, and sweet basil.', category: findRecipeCategory('Salads'), courseIds: ['C1'], ingredients: []},
    {id: 'R74', name: 'Spinach Salad', description: 'A salad with spinach as its main ingredient.', category: findRecipeCategory('Salads'), courseIds: ['C1'], ingredients: []},
    {id: 'R75', name: 'Pork Chops with Applesauce', description: 'A classic dish of pork chops served with applesauce.', category: findRecipeCategory('Meat & Poultry'), courseIds: ['C4'], ingredients: []},
    {id: 'R76', name: 'Turkey Dinner', description: 'A traditional holiday meal.', category: findRecipeCategory('Meat & Poultry'), courseIds: ['C4'], ingredients: []},
    {id: 'R77', name: 'Salmon en Papillote', description: 'Salmon and vegetables cooked in a parchment paper packet.', category: findRecipeCategory('Fish & Seafood'), courseIds: ['C5'], ingredients: []},
    {id: 'R78', name: 'Tuna Steak', description: 'A steak made from tuna.', category: findRecipeCategory('Fish & Seafood'), courseIds: ['C5'], ingredients: []},
    {id: 'R79', name: 'Vegetable Curry', description: 'A dish originating in the cuisine of the Indian subcontinent.', category: findRecipeCategory('Vegetarian'), courseIds: ['C3'], ingredients: []},
    {id: 'R80', name: 'Black Bean Burgers', description: 'A vegetarian burger made from black beans.', category: findRecipeCategory('Vegetarian'), courseIds: ['C1'], ingredients: []},
    {id: 'R81', name: 'Gnocchi', description: 'A variety of pasta consisting of various thick, small, and soft dough dumplings.', category: findRecipeCategory('Pasta & Noodles'), courseIds: ['C3'], ingredients: []},
    {id: 'R82', name: 'Pho', description: 'A Vietnamese soup consisting of broth, rice noodles, herbs, and meat.', category: findRecipeCategory('Pasta & Noodles'), courseIds: ['C3'], ingredients: []},
    {id: 'R83', name: 'Duchess Potatoes', description: 'A classic French dish made from puréed potatoes, egg yolks, and butter.', category: findRecipeCategory('Potato Dishes'), courseIds: ['C3'], ingredients: []},
    {id: 'R84', name: 'Scalloped Potatoes', description: 'A dish made from sliced potatoes, baked in a creamy sauce.', category: findRecipeCategory('Potato Dishes'), courseIds: ['C1'], ingredients: []},
    {id: 'R85', name: 'Polenta', description: 'A dish of boiled cornmeal that was historically made from other grains.', category: findRecipeCategory('Grains & Rice'), courseIds: ['C3'], ingredients: []},
    {id: 'R86', name: 'Fried Rice', description: 'A dish of cooked rice that has been stir-fried in a wok or a frying pan.', category: findRecipeCategory('Grains & Rice'), courseIds: ['C1'], ingredients: []},
    {id: 'R87', name: 'Tomato Sauce', description: 'A sauce made primarily from tomatoes.', category: findRecipeCategory('Stocks, Sauces & Soups'), courseIds: ['C1'], ingredients: []},
    {id: 'R88', name: 'Pesto', description: 'A sauce originating in Genoa, the capital city of Liguria, Italy.', category: findRecipeCategory('Stocks, Sauces & Soups'), courseIds: ['C3'], ingredients: []},
];

export const recentRecipes = allRecipes.slice(0, 4);

export const lowStockItems: StockItem[] = [
  { id: '1', name: 'Flour', uom: 'kg', stock: 5, reorderLevel: 10, supplier: 'Bulk Foods Inc.', category: 'Baking' },
  { id: '2', name: 'Sugar', uom: 'kg', stock: 8, reorderLevel: 10, supplier: 'Sweet Supply Co.', category: 'Baking' },
];

export const allStockItems: StockItem[] = [
    ...lowStockItems,
    { id: '6', name: 'Chicken Breast', uom: 'kg', stock: 15, reorderLevel: 10, supplier: 'Poultry Palace', category: 'Meat & Poultry' },
]

export const allScheduledRecipes: ScheduledRecipe[] = [
  { date: '2024-08-26', recipeIds: ['R1', 'R2', 'R3', 'R4'] },
];


// --- CORE DATA FOR COURSE MANAGEMENT ---

export const allCourseTypes: CourseType[] = [
    { id: 'CT1', name: 'Full-Time Diploma', description: 'Comprehensive, multi-month culinary diploma programs.' },
    { id: 'CT2', name: 'Short Course', description: 'Focused courses on specific skills, lasting a few weeks.' },
    { id: 'CT3', name: 'Weekend Workshop', description: 'Intensive workshops held over a weekend.' },
];

export const roles: PersonnelRole[] = ['Developer', 'Main Admin', 'Principal', 'Facilitator', 'Program Manager', 'Student'];

export const allRanks: Rank[] = [
    {id: '1', name: 'Mr'},
    {id: '2', name: 'Mrs'},
    {id: '3', name: 'Ms'},
    {id: '4', name: 'Dr'},
    {id: '5', name: 'Prof'},
    {id: '6', name: 'Student'},
];

export const allPersonnel: Personnel[] = [
    { id: 'P1', forceNumber: 'FN001', rank: 'Mr', initials: 'A', surname: 'Ryder', role: 'Developer', email: 'dev@cookery.com', password: 'password' },
    { id: 'P2', forceNumber: 'FN002', rank: 'Mrs', initials: 'B', surname: 'Smith', role: 'Main Admin', email: 'admin@cookery.com', password: 'password' },
    { id: 'P3', forceNumber: 'FN003', rank: 'Prof', initials: 'C', surname: 'Xavier', role: 'Principal', email: 'principal@cookery.com', password: 'password' },
    { id: 'P4', forceNumber: 'FN101', rank: 'Ms', initials: 'D', surname: 'Prince', role: 'Facilitator', email: 'd.prince@cookery.com', password: 'password' },
    { id: 'P5', forceNumber: 'FN102', rank: 'Mr', initials: 'E', surname: 'Hunt', role: 'Facilitator', email: 'e.hunt@cookery.com', password: 'password' },
    { id: 'P6', forceNumber: 'FN103', rank: 'Ms', initials: 'F', surname: 'Glenanne', role: 'Facilitator', email: 'f.glenanne@cookery.com', password: 'password' },
    { id: 'P7', forceNumber: 'FN104', rank: 'Mr', initials: 'G', surname: 'Kirk', role: 'Facilitator', email: 'g.kirk@cookery.com', password: 'password' },
    { id: 'P8', forceNumber: 'FN105', rank: 'Ms', initials: 'H', surname: 'Troy', role: 'Facilitator', email: 'h.troy@cookery.com', password: 'password' },
    { id: 'P9', forceNumber: 'FN201', rank: 'Dr', initials: 'I', surname: 'Malcolm', role: 'Program Manager', email: 'i.malcolm@cookery.com', password: 'password' },
    { id: 'P10', forceNumber: 'FN202', rank: 'Dr', initials: 'J', surname: 'Foster', role: 'Program Manager', email: 'j.foster@cookery.com', password: 'password' },
    { id: 'P11', forceNumber: 'FN201', rank: 'Mr', initials: 'K', surname: 'Reese', role: 'Program Manager', email: 'k.reese@cookery.com', password: 'password' },
    { id: 'P12', forceNumber: 'FN202', rank: 'Ms', initials: 'L', surname: 'Croft', role: 'Program Manager', email: 'l.croft@cookery.com', password: 'password' },
    { id: 'P13', forceNumber: 'FN203', rank: 'Mr', initials: 'M D', surname: 'Maximus', role: 'Program Manager', email: 'md.maximus@cookery.com', password: 'password' },
    { id: 'P14', forceNumber: 'FN204', rank: 'Mr', initials: 'N', surname: 'Anderson', role: 'Program Manager', email: 'n.anderson@cookery.com', password: 'password' },
    // Students
    { id: 'S1', forceNumber: 'SN1001', rank: 'Student', initials: 'P', surname: 'Parker', role: 'Student', email: 'p.parker@student.com', password: 'password', enrollmentIds: ['E1'] },
    { id: 'S2', forceNumber: 'SN1002', rank: 'Student', initials: 'B', surname: 'Banner', role: 'Student', email: 'b.banner@student.com', password: 'password', enrollmentIds: ['E2'] },
    { id: 'S3', forceNumber: 'SN1003', rank: 'Student', initials: 'S', surname: 'Stark', role: 'Student', email: 's.stark@student.com', password: 'password', enrollmentIds: ['E3'] },
];

export const allCourses: Course[] = [
    { id: 'C1', name: 'Basic Culinary Arts', courseTypeId: 'CT1', programManagerId: 'P9', facilitatorIds: ['P4', 'P5'], enrollmentIds: ['E1', 'E2'] },
    { id: 'C2', name: 'Advanced Pastry', courseTypeId: 'CT2', programManagerId: 'P10', facilitatorIds: ['P6', 'P7'], enrollmentIds: ['E3'] },
    { id: 'C3', name: 'International Cuisine', courseTypeId: 'CT1', programManagerId: 'P11', facilitatorIds: ['P8', 'P4'] },
    { id: 'C4', name: 'Farm to Table', courseTypeId: 'CT3', programManagerId: 'P12', facilitatorIds: ['P5', 'P6'] },
    { id: 'C5', name: 'Molecular Gastronomy', courseTypeId: 'CT2', programManagerId: 'P13', facilitatorIds: ['P7', 'P8'] },
    { id: 'C6', name: 'Sourdough Baking', courseTypeId: 'CT3', programManagerId: 'P14', facilitatorIds: ['P4', 'P6'] },
];

export const allEnrollments: Enrollment[] = [
    { id: 'E1', studentId: 'S1', courseId: 'C1', studentCourseNumber: 'C1-001', results: [{ examName: 'Mid-Term Practical', score: 88 }] },
    { id: 'E2', studentId: 'S2', courseId: 'C1', studentCourseNumber: 'C1-002', results: [{ examName: 'Mid-Term Practical', score: 76 }] },
    { id: 'E3', studentId: 'S3', courseId: 'C2', studentCourseNumber: 'C2-001', results: [{ examName: 'Final Exam', score: 95 }] },
];


export const allUOMs: UnitOfMeasure[] = [
    { id: '1', name: 'Kilogram', abbreviation: 'kg' },
    { id: '2', name: 'Gram', abbreviation: 'g' },
    { id: '3', name: 'Liter', abbreviation: 'lt' },
    { id: '4', name: 'Milliliter', abbreviation: 'ml' },
    { id: '5', name: 'Each', abbreviation: 'each' },
    { id: '6', name: 'Pieces', abbreviation: 'pcs' },
    { id: '7', name: 'Clove', abbreviation: 'clove' },
    { id: '8', name: 'Slices', abbreviation: 'slices' },
    { id: '9', name: 'Punnet', abbreviation: 'punnet' },
];
