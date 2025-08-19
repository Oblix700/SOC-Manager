
import type { PersonnelRole, Recipe, RecipeCategory, UnitOfMeasure, IngredientCategory, IngredientAdmin, UOM, Course, Personnel, Rank, CourseType, Enrollment, StockItem, ScheduledRecipe } from './types';

export const roles: PersonnelRole[] = ['Developer', 'Main Admin', 'Principal', 'Facilitator', 'Program Manager', 'Student'];

export const allRecipeCategories: RecipeCategory[] = [
  { id: 'cat-1', name: 'Main Course' },
  { id: 'cat-2', name: 'Dessert' },
  { id: 'cat-3', name: 'Appetizer' },
  { id: 'cat-4', name: 'Salad' },
  { id: 'cat-5', name: 'Soup' },
  { id: 'cat-6', name: 'Breakfast' },
  { id: 'cat-7', name: 'Side Dish' },
  { id: 'cat-8', name: 'Bakery' },
  { id: 'cat-9', name: 'Sauce' },
];

export const allIngredientCategories: IngredientCategory[] = [
    { id: 'ing-cat-1', name: 'Produce' },
    { id: 'ing-cat-2', name: 'Meat & Poultry' },
    { id: 'ing-cat-3', name: 'Seafood' },
    { id: 'ing-cat-4', name: 'Dairy & Eggs' },
    { id: 'ing-cat-5', name: 'Bakery & Grains' },
    { id: 'ing-cat-6', name: 'Pantry' },
    { id: 'ing-cat-7', name: 'Spices & Seasonings' },
];

export const allUOMs: UnitOfMeasure[] = [
    { id: 'uom-1', name: 'Kilogram', abbreviation: 'kg' },
    { id: 'uom-2', name: 'Gram', abbreviation: 'g' },
    { id: 'uom-3', name: 'Liter', abbreviation: 'l' },
    { id: 'uom-4', name: 'Milliliter', abbreviation: 'ml' },
    { id: 'uom-5', name: 'Pieces', abbreviation: 'pcs' },
    { id: 'uom-6', name: 'Each', abbreviation: 'each' },
    { id: 'uom-7', name: 'Teaspoon', abbreviation: 'tsp' },
    { id: 'uom-8', name: 'Tablespoon', abbreviation: 'tbsp' },
    { id: 'uom-9', name: 'Cup', abbreviation: 'cup' },
    { id: 'uom-10', name: 'Ounce', abbreviation: 'oz' },
    { id: 'uom-11', name: 'Pound', abbreviation: 'lb' },
    { id: 'uom-12', name: 'Bag', abbreviation: 'bag' },
    { id: 'uom-13', name: 'Punnet', abbreviation: 'punnet' },
];

export const allIngredients: IngredientAdmin[] = [
    { id: 'ing-beef', name: 'Beef Chuck', categoryId: 'ing-cat-2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'ing-carrot', name: 'Carrot', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'kg' }, { size: 1, uom: 'bag', remarks: '500g bag' }] },
    { id: 'ing-potato', name: 'Potato', categoryId: 'ing-cat-1', packSizes: [{ size: 5, uom: 'kg' }, { size: 1, uom: 'each' }] },
    { id: 'ing-onion', name: 'Onion', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'kg' }, { size: 1, uom: 'each' }] },
    { id: 'ing-beef-stock', name: 'Beef Stock', categoryId: 'ing-cat-6', packSizes: [{ size: 1, uom: 'l' }] },
    { id: 'ing-chocolate', name: 'Dark Chocolate', categoryId: 'ing-cat-6', packSizes: [{ size: 200, uom: 'g' }] },
    { id: 'ing-butter', name: 'Unsalted Butter', categoryId: 'ing-cat-4', packSizes: [{ size: 250, uom: 'g' }] },
    { id: 'ing-egg', name: 'Egg', categoryId: 'ing-cat-4', packSizes: [{ size: 12, uom: 'pcs' }] },
    { id: 'ing-sugar', name: 'Caster Sugar', categoryId: 'ing-cat-6', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'ing-flour', name: 'All-Purpose Flour', categoryId: 'ing-cat-5', packSizes: [{ size: 1.5, uom: 'kg' }] },
    { id: 'ing-baguette', name: 'Baguette', categoryId: 'ing-cat-5', packSizes: [{ size: 1, uom: 'each' }] },
    { id: 'ing-garlic', name: 'Garlic', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'each' }, { size: 250, uom: 'g' }] },
    { id: 'ing-parsley', name: 'Parsley', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'punnet' }] },
    { id: 'ing-chicken-breast', name: 'Chicken Breast', categoryId: 'ing-cat-2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'ing-lettuce', name: 'Romaine Lettuce', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'each' }] },
    { id: 'ing-parmesan', name: 'Parmesan Cheese', categoryId: 'ing-cat-4', packSizes: [{ size: 200, uom: 'g' }] },
    { id: 'ing-croutons', name: 'Croutons', categoryId: 'ing-cat-5', packSizes: [{ size: 1, uom: 'bag' }] },
    { id: 'ing-lemon', name: 'Lemon', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'each' }] },
    { id: 'ing-olive-oil', name: 'Olive Oil', categoryId: 'ing-cat-6', packSizes: [{ size: 500, uom: 'ml' }] },
    { id: 'ing-tomato', name: 'Tomatoes', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'ing-veg-stock', name: 'Vegetable Stock', categoryId: 'ing-cat-6', packSizes: [{ size: 1, uom: 'l' }] },
    { id: 'ing-cream', name: 'Heavy Cream', categoryId: 'ing-cat-4', packSizes: [{ size: 500, uom: 'ml' }] },
    { id: 'ing-bread', name: 'Sourdough Bread', categoryId: 'ing-cat-5', packSizes: [{ size: 1, uom: 'each' }] },
    { id: 'ing-milk', name: 'Milk', categoryId: 'ing-cat-4', packSizes: [{ size: 2, uom: 'l' }] },
    { id: 'ing-asparagus', name: 'Asparagus', categoryId: 'ing-cat-1', packSizes: [{ size: 500, uom: 'g' }] },
    { id: 'ing-salt', name: 'Salt', categoryId: 'ing-cat-7', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'ing-pepper', name: 'Black Pepper', categoryId: 'ing-cat-7', packSizes: [{ size: 100, uom: 'g' }] },
    { id: 'ing-spaghetti', name: 'Spaghetti', categoryId: 'ing-cat-5', packSizes: [{ size: 500, uom: 'g' }] },
    { id: 'ing-pancetta', name: 'Pancetta', categoryId: 'ing-cat-2', packSizes: [{ size: 150, uom: 'g' }] },
    { id: 'ing-apple', name: 'Cooking Apples', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'ing-oats', name: 'Rolled Oats', categoryId: 'ing-cat-5', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'ing-basil', name: 'Fresh Basil', categoryId: 'ing-cat-1', packSizes: [{ size: 1, uom: 'punnet' }] },
];

export const allRanks: Rank[] = [
    { id: 'rank-1', name: 'Mr' },
    { id: 'rank-2', name: 'Mrs' },
    { id: 'rank-3', name: 'Ms' },
    { id: 'rank-4', name: 'Dr' },
    { id: 'rank-5', name: 'Prof' },
    { id: 'rank-6', name: 'Chef' },
];

export const allCourseTypes: CourseType[] = [
    { id: 'ct-1', name: 'Full-Time Diploma', description: 'Comprehensive multi-month culinary program.' },
    { id: 'ct-2', name: 'Short Course', description: 'A focused course lasting a few days or weeks.' },
    { id: 'ct-3', name: 'Workshop', description: 'A single-day intensive class on a specific skill.' },
];

export const allPersonnel: Personnel[] = [
    { id: 'user-1', forceNumber: '1001', rank: 'Chef', initials: 'J', surname: 'Oliver', email: 'joliver@test.com', role: 'Program Manager' },
    { id: 'user-2', forceNumber: '1002', rank: 'Chef', initials: 'G', surname: 'Ramsay', email: 'gramsay@test.com', role: 'Facilitator' },
    { id: 'user-3', forceNumber: '1003', rank: 'Chef', initials: 'N', surname: 'Lawson', email: 'nlawson@test.com', role: 'Facilitator' },
    { id: 'user-4', forceNumber: 'S001', rank: 'Mr', initials: 'A', surname: 'Student', email: 'astudent@test.com', role: 'Student' },
    { id: 'user-5', forceNumber: 'S002', rank: 'Ms', initials: 'B', surname: 'Learner', email: 'blearner@test.com', role: 'Student' },
    { id: 'user-6', forceNumber: '999', rank: 'Mr', initials: 'A', surname: 'Developer', email: 'dev@test.com', role: 'Developer' },
    { id: 'user-7', forceNumber: '1', rank: 'Mr', initials: 'I', surname: 'Principal', email: 'principal@test.com', role: 'Principal' },
];

export const allCourses: Course[] = [
    { id: 'course-1', name: 'Professional Culinary Arts', courseTypeId: 'ct-1', programManagerId: 'user-1', facilitatorIds: ['user-2'], enrollmentIds: ['enroll-1'] },
    { id: 'course-2', name: 'Artisan Bread Making', courseTypeId: 'ct-2', programManagerId: 'user-1', facilitatorIds: ['user-3'], enrollmentIds: ['enroll-2'] },
    { id: 'course-3', name: 'Introduction to Pastry', courseTypeId: 'ct-2', programManagerId: 'user-1', facilitatorIds: ['user-2', 'user-3'], enrollmentIds: [] },
];

export const allEnrollments: Enrollment[] = [
    { id: 'enroll-1', studentId: 'user-4', courseId: 'course-1', studentCourseNumber: 'PCA-2024-001', results: [{ examName: 'Mid-term Practical', score: 88 }] },
    { id: 'enroll-2', studentId: 'user-5', courseId: 'course-2', studentCourseNumber: 'ABM-2024-001', results: [] },
];

export const allRecipes: Recipe[] = [
    {
        id: 'recipe-1',
        name: 'Classic Beef Stew',
        category: allRecipeCategories[0],
        courseIds: ['course-1'],
        description: 'A hearty and warming beef stew with root vegetables, perfect for a cold day. Slow-cooked to bring out the rich flavors.',
        ingredients: [
          { id: 'ing-beef', type: 'ingredient', quantity: 1, uom: 'kg' },
          { id: 'ing-carrot', type: 'ingredient', quantity: 2, uom: 'pcs' },
          { id: 'ing-potato', type: 'ingredient', quantity: 3, uom: 'pcs' },
          { id: 'ing-onion', type: 'ingredient', quantity: 1, uom: 'pcs' },
          { id: 'ing-beef-stock', type: 'ingredient', quantity: 500, uom: 'ml' },
          { id: 'ing-garlic', type: 'ingredient', quantity: 2, uom: 'pcs' },
          { id: 'ing-flour', type: 'ingredient', quantity: 30, uom: 'g' },
        ],
    },
    {
        id: 'recipe-2',
        name: 'Chocolate Lava Cake',
        category: allRecipeCategories[1],
        courseIds: ['course-3'],
        description: 'Indulgent and decadent chocolate cakes with a molten, gooey center. A dessert that is sure to impress.',
        ingredients: [
          { id: 'ing-chocolate', type: 'ingredient', quantity: 200, uom: 'g' },
          { id: 'ing-butter', type: 'ingredient', quantity: 100, uom: 'g' },
          { id: 'ing-egg', type: 'ingredient', quantity: 2, uom: 'pcs' },
          { id: 'ing-sugar', type: 'ingredient', quantity: 50, uom: 'g' },
          { id: 'ing-flour', type: 'ingredient', quantity: 30, uom: 'g' },
        ],
    },
    {
        id: 'recipe-3',
        name: 'Garlic Bread',
        category: allRecipeCategories[6],
        courseIds: ['course-1', 'course-2'],
        description: 'Crispy, buttery, and loaded with garlic. The perfect side for any pasta dish or soup.',
        ingredients: [
          { id: 'ing-baguette', type: 'ingredient', quantity: 1, uom: 'each' },
          { id: 'ing-butter', type: 'ingredient', quantity: 100, uom: 'g' },
          { id: 'ing-garlic', type: 'ingredient', quantity: 3, uom: 'pcs' },
          { id: 'ing-parsley', type: 'ingredient', quantity: 10, uom: 'g' },
        ],
    },
    {
        id: 'recipe-4',
        name: 'Chicken Caesar Salad',
        category: allRecipeCategories[3],
        courseIds: ['course-1'],
        description: 'A classic salad with grilled chicken, romaine lettuce, croutons, and creamy Caesar dressing.',
        ingredients: [
          { id: 'ing-chicken-breast', type: 'ingredient', quantity: 200, uom: 'g' },
          { id: 'ing-lettuce', type: 'ingredient', quantity: 1, uom: 'each' },
          { id: 'ing-croutons', type: 'ingredient', quantity: 50, uom: 'g' },
          { id: 'ing-parmesan', type: 'ingredient', quantity: 30, uom: 'g' },
          { id: 'ing-lemon', type: 'ingredient', quantity: 1, uom: 'each' },
          { id: 'ing-olive-oil', type: 'ingredient', quantity: 2, uom: 'tbsp' },
        ],
    },
    {
        id: 'recipe-5',
        name: 'Creamy Tomato Soup',
        category: allRecipeCategories[4],
        courseIds: ['course-1'],
        description: 'A creamy and rich tomato soup, perfect for a light lunch or as a starter.',
        ingredients: [
          { id: 'ing-tomato', type: 'ingredient', quantity: 800, uom: 'g' },
          { id: 'ing-onion', type: 'ingredient', quantity: 1, uom: 'each' },
          { id: 'ing-garlic', type: 'ingredient', quantity: 2, uom: 'pcs' },
          { id: 'ing-veg-stock', type: 'ingredient', quantity: 500, uom: 'ml' },
          { id: 'ing-cream', type: 'ingredient', quantity: 100, uom: 'ml' },
        ],
    },
    {
        id: 'recipe-6',
        name: 'Scrambled Eggs on Toast',
        category: allRecipeCategories[5],
        courseIds: [],
        description: 'A simple and delicious breakfast classic. Fluffy scrambled eggs served on toasted bread.',
        ingredients: [
          { id: 'ing-egg', type: 'ingredient', quantity: 3, uom: 'pcs' },
          { id: 'ing-bread', type: 'ingredient', quantity: 2, uom: 'pcs' },
          { id: 'ing-butter', type: 'ingredient', quantity: 20, uom: 'g' },
          { id: 'ing-milk', type: 'ingredient', quantity: 30, uom: 'ml' },
        ],
    },
    {
        id: 'recipe-7',
        name: 'Roasted Asparagus',
        category: allRecipeCategories[6],
        courseIds: ['course-1'],
        description: 'Tender-crisp asparagus spears roasted with olive oil, salt, and pepper.',
        ingredients: [
          { id: 'ing-asparagus', type: 'ingredient', quantity: 500, uom: 'g' },
          { id: 'ing-olive-oil', type: 'ingredient', quantity: 1, uom: 'tbsp' },
          { id: 'ing-salt', type: 'ingredient', quantity: 1, uom: 'tsp' },
          { id: 'ing-pepper', type: 'ingredient', quantity: 0.5, uom: 'tsp' },
        ],
    },
    {
        id: 'recipe-8',
        name: 'Spaghetti Carbonara',
        category: allRecipeCategories[0],
        courseIds: ['course-1'],
        description: 'A classic Italian pasta dish with eggs, cheese, pancetta, and pepper.',
        ingredients: [
          { id: 'ing-spaghetti', type: 'ingredient', quantity: 400, uom: 'g' },
          { id: 'ing-egg', type: 'ingredient', quantity: 4, uom: 'pcs' },
          { id: 'ing-parmesan', type: 'ingredient', quantity: 100, uom: 'g' },
          { id: 'ing-pancetta', type: 'ingredient', quantity: 150, uom: 'g' },
          { id: 'ing-garlic', type: 'ingredient', quantity: 2, uom: 'pcs' },
        ],
    },
    {
        id: 'recipe-9',
        name: 'Apple Crumble',
        category: allRecipeCategories[1],
        courseIds: ['course-3'],
        description: 'Warm and comforting baked apples with a crunchy oat topping.',
        ingredients: [
          { id: 'ing-apple', type: 'ingredient', quantity: 4, uom: 'pcs' },
          { id: 'ing-flour', type: 'ingredient', quantity: 150, uom: 'g' },
          { id: 'ing-butter', type: 'ingredient', quantity: 75, uom: 'g' },
          { id: 'ing-sugar', type: 'ingredient', quantity: 100, uom: 'g' },
          { id: 'ing-oats', type: 'ingredient', quantity: 50, uom: 'g' },
        ],
    },
    {
        id: 'recipe-10',
        name: 'Bruschetta with Tomato & Basil',
        category: allRecipeCategories[2],
        courseIds: ['course-2'],
        description: 'Toasted bread topped with fresh tomatoes, garlic, basil, and olive oil.',
        ingredients: [
          { id: 'ing-baguette', type: 'ingredient', quantity: 1, uom: 'each' },
          { id: 'ing-tomato', type: 'ingredient', quantity: 4, uom: 'pcs' },
          { id: 'ing-garlic', type: 'ingredient', quantity: 1, uom: 'pcs' },
          { id: 'ing-basil', type: 'ingredient', quantity: 1, uom: 'punnet' },
          { id: 'ing-olive-oil', type: 'ingredient', quantity: 3, uom: 'tbsp' },
        ],
    },
    {
        id: 'recipe-11',
        name: 'French Onion Soup',
        category: allRecipeCategories[4],
        courseIds: ['course-1'],
        description: 'A classic French soup made with caramelized onions and beef stock, topped with croutons and melted cheese.',
        ingredients: [
            { id: 'ing-onion', type: 'ingredient', quantity: 4, uom: 'pcs' },
            { id: 'ing-butter', type: 'ingredient', quantity: 50, uom: 'g' },
            { id: 'ing-beef-stock', type: 'ingredient', quantity: 1, uom: 'l' },
            { id: 'ing-baguette', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: 'ing-parmesan', name: 'Gruyère Cheese', type: 'ingredient', quantity: 100, uom: 'g' },
        ]
    },
    {
        id: 'recipe-12',
        name: 'Hollandaise Sauce',
        category: allRecipeCategories[8],
        courseIds: ['course-1'],
        description: 'A rich and creamy sauce made from egg yolk, melted butter, and lemon juice. A mother sauce of French cuisine.',
        ingredients: [
            { id: 'ing-egg', type: 'ingredient', quantity: 3, uom: 'pcs' },
            { id: 'ing-butter', type: 'ingredient', quantity: 200, uom: 'g' },
            { id: 'ing-lemon', type: 'ingredient', quantity: 1, uom: 'each' },
            { id: 'ing-salt', type: 'ingredient', quantity: 1, uom: 'tsp' },
        ]
    }
];

export const lowStockItems: StockItem[] = [];

export const allScheduledRecipes: ScheduledRecipe[] = [];

    