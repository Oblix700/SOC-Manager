
import type { Recipe, StockItem, Personnel, UnitOfMeasure, IngredientCategory, Course, RecipeCategory, PersonnelRole, Rank, IngredientAdmin } from './types';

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
];

export const allIngredients: IngredientAdmin[] = [
    { id: '1', name: 'Egg', categoryId: '1' },
    { id: '2', name: 'Sausage', categoryId: '2' },
    { id: '3', name: 'Chicken Breast', categoryId: '3' },
    { id: '4', name: 'Beef Mince', categoryId: '4' },
    { id: '5', name: 'White Bread', categoryId: '5' },
    { id: '6', name: 'Butter', categoryId: '9' },
    { id: '7', name: 'White Sugar', categoryId: '10' },
    { id: '8', name: 'Oats', categoryId: '11' },
    { id: '9', name: 'Corn Flakes', categoryId: '12' },
    { id: '10', name: 'Potato', categoryId: '13' },
    { id: '11', name: 'Carrots', categoryId: '14' },
    { id: '12', name: 'Apples', categoryId: '15' },
    { id: '13', name: 'Strawberry Jam', categoryId: '16' },
    { id: '14', name: 'Coffee', categoryId: '17' },
    { id: '15', name: 'Salt', categoryId: '21' },
    { id: '16', name: 'Tomatoes', categoryId: '14' },
    { id: '17', name: 'Baguette', categoryId: '5' },
    { id: '18', name: 'Garlic', categoryId: '14' },
    { id: '19', name: 'Basil', categoryId: '21' },
    { id: '20', name: 'Whole Chicken', categoryId: '4' },
    { id: '21', name: 'Lemon', categoryId: '15' },
    { id: '22', name: 'Rosemary', categoryId: '21' },
    { id: '23', name: 'Olive Oil', categoryId: '9' },
    { id: '24', name: 'Arborio Rice', categoryId: '13' },
    { id: '25', name: 'Mushrooms', categoryId: '14' },
    { id: '26', name: 'Parmesan Cheese', categoryId: '8' },
    { id: '27', name: 'Dark Chocolate', categoryId: '20' },
    { id: '28', name: 'Flour', categoryId: '20' },
];

export const allRecipes: Recipe[] = [
  {
    id: '1',
    name: 'Classic Tomato Bruschetta',
    description: 'A timeless Italian appetizer featuring fresh tomatoes, garlic, basil, and a hint of balsamic glaze on toasted bread.',
    imageUrl: 'https://placehold.co/400x250.png',
    category: allRecipeCategories[0],
    ingredients: [
      { id: '16', type: 'ingredient', quantity: 500, uom: 'g' },
      { id: '17', type: 'ingredient', quantity: 1, uom: 'pcs' },
      { id: '18', type: 'ingredient', quantity: 2, uom: 'pcs' },
      { id: '19', type: 'ingredient', quantity: 20, uom: 'g' },
    ],
  },
  {
    id: '2',
    name: 'Lemon Herb Roasted Chicken',
    description: 'Juicy and tender roasted chicken infused with the bright flavors of lemon, rosemary, and thyme.',
    imageUrl: 'https://placehold.co/400x250.png',
    category: allRecipeCategories[3],
    ingredients: [
      { id: '20', type: 'ingredient', quantity: 1, uom: 'pcs'},
      { id: '21', type: 'ingredient', quantity: 2, uom: 'pcs'},
      { id: '22', type: 'ingredient', quantity: 10, uom: 'g'},
      { id: '23', type: 'ingredient', quantity: 50, uom: 'ml'},
    ],
  },
  {
    id: '3',
    name: 'Creamy Mushroom Risotto',
    description: 'A rich and velvety risotto with sautéed mushrooms, Parmesan cheese, and a touch of white wine.',
    imageUrl: 'https://placehold.co/400x250.png',
    category: allRecipeCategories[8],
    ingredients: [
      { id: '24', type: 'ingredient', quantity: 300, uom: 'g' },
      { id: '25', type: 'ingredient', quantity: 250, uom: 'g' },
      { id: '26', type: 'ingredient', quantity: 100, uom: 'g' },
    ],
  },
  {
    id: '4',
    name: 'Decadent Chocolate Lava Cake',
    description: 'A rich chocolate cake with a gooey, molten center, served warm with a dusting of powdered sugar.',
    imageUrl: 'https://placehold.co/400x250.png',
    category: allRecipeCategories[12],
    ingredients: [
      { id: '27', type: 'ingredient', quantity: 200, uom: 'g' },
      { id: '6', type: 'ingredient', quantity: 100, uom: 'g' },
      { id: '1', type: 'ingredient', quantity: 4, uom: 'pcs' },
      { id: '28', type: 'ingredient', quantity: 50, uom: 'g' },
    ],
  },
];

export const recentRecipes = allRecipes.slice(0, 4);

export const lowStockItems: StockItem[] = [
  { id: '1', name: 'Flour', uom: 'kg', stock: 5, reorderLevel: 10, supplier: 'Bulk Foods Inc.', category: 'Baking' },
  { id: '2', name: 'Sugar', uom: 'kg', stock: 8, reorderLevel: 10, supplier: 'Sweet Supply Co.', category: 'Baking' },
  { id: '3', name: 'Olive Oil', uom: 'l', stock: 2, reorderLevel: 5, supplier: 'Italian Imports', category: 'Oils & Vinegars' },
  { id: '4', name: 'Balsamic Vinegar', uom: 'l', stock: 1, reorderLevel: 2, supplier: 'Italian Imports', category: 'Oils & Vinegars' },
  { id: '5', name: 'Tomatoes', uom: 'kg', stock: 3, reorderLevel: 5, supplier: 'Fresh Farms', category: 'Produce' },
];

export const allStockItems: StockItem[] = [
    ...lowStockItems,
    { id: '6', name: 'Chicken Breast', uom: 'kg', stock: 15, reorderLevel: 10, supplier: 'Poultry Palace', category: 'Meat & Poultry' },
    { id: '7', name: 'Pasta', uom: 'kg', stock: 25, reorderLevel: 10, supplier: 'Bulk Foods Inc.', category: 'Grains, Rice & Pasta' },
    { id: '8', name: 'Garlic', uom: 'kg', stock: 4, reorderLevel: 2, supplier: 'Fresh Farms', category: 'Produce' },
    { id: '9', name: 'Onions', uom: 'kg', stock: 7, reorderLevel: 5, supplier: 'Fresh Farms', category: 'Produce' },
]

export const roles: PersonnelRole[] = ['Developer', 'Main Admin', 'Principal', 'Facilitator', 'Program Manager', 'Student'];
export const ranks: Rank[] = ['Mr', 'Mrs', 'Ms', 'Dr', 'Prof'];

export const allPersonnel: Personnel[] = [
    { id: '1', forceNumber: 'FN001', rank: 'Mr', initials: 'A', surname: 'Ryder', role: 'Developer' },
    { id: '2', forceNumber: 'FN002', rank: 'Mrs', initials: 'B', surname: 'Smith', role: 'Main Admin' },
    { id: '3', forceNumber: 'FN003', rank: 'Prof', initials: 'C', surname: 'Xavier', role: 'Principal' },
    { id: '4', forceNumber: 'FN101', rank: 'Ms', initials: 'D', surname: 'Prince', role: 'Facilitator' },
    { id: '5', forceNumber: 'FN102', rank: 'Mr', initials: 'E', surname: 'Hunt', role: 'Facilitator' },
    { id: '6', forceNumber: 'FN103', rank: 'Ms', initials: 'F', surname: 'Glenanne', role: 'Facilitator' },
    { id: '7', forceNumber: 'FN104', rank: 'Mr', initials: 'G', surname: 'Kirk', role: 'Facilitator' },
    { id: '8', forceNumber: 'FN105', rank: 'Ms', initials: 'H', surname: 'Troy', role: 'Facilitator' },
    { id: '9', forceNumber: 'FN201', rank: 'Dr', initials: 'I', surname: 'Malcolm', role: 'Program Manager' },
    { id: '10', forceNumber: 'FN202', rank: 'Dr', initials: 'J', surname: 'Foster', role: 'Program Manager' },
    { id: '11', forceNumber: 'FN203', rank: 'Mr', initials: 'K', surname: 'Reese', role: 'Program Manager' },
    { id: '12', forceNumber: 'FN204', rank: 'Ms', initials: 'L', surname: 'Croft', role: 'Program Manager' },
    { id: '13', forceNumber: 'FN205', rank: 'Mr', initials: 'M D', surname: 'Maximus', role: 'Program Manager' },
    { id: '14', forceNumber: 'FN206', rank: 'Mr', initials: 'N', surname: 'Anderson', role: 'Program Manager' },
];

export const allUOMs: UnitOfMeasure[] = [
    { id: '1', name: 'Kilogram', abbreviation: 'kg' },
    { id: '2', name: 'Gram', abbreviation: 'g' },
    { id: '3', name: 'Liter', abbreviation: 'lt' },
    { id: '4', name: 'Milliliter', abbreviation: 'ml' },
    { id: '5', name: 'Each', abbreviation: 'each' },
    { id: '6', name: 'Pieces', abbreviation: 'pcs' },
];

export const allIngredientCategories: IngredientCategory[] = [
    {id: '1', name: 'BREAKFAST EGG'},
    {id: '2', name: 'BREAKFAST PROTEIN RICH FOOD'},
    {id: '3', name: 'LUNCH PROTEIN RICH FOOD'},
    {id: '4', name: 'SUPPER PROTEIN RICH FOOD'},
    {id: '5', name: 'BREAD AND ROLLS'},
    {id: '6', name: 'RUSKS and BISCUITS'},
    {id: '7', name: 'MILK PRODUCTS'},
    {id: '8', name: 'DAIRY PRODUCTS'},
    {id: '9', name: 'FATS'},
    {id: '10', name: 'SUGAR'},
    {id: '11', name: 'PORRIDGES'},
    {id: '12', name: 'CEREALS'},
    {id: '13', name: 'STARCH'},
    {id: '14', name: 'VEGETABLES FRESH, FROZEN, PRE-PREPARED'},
    {id: '15', name: 'FRESH FRUIT IN SEASON'},
    {id: '16', name: 'JAMS and SPREADS'},
    {id: '17', name: 'BEVERAGES'},
    {id: '18', name: 'FRUIT JUICE'},
    {id: '19', name: 'DINNING / KITCHEN COMMODITIES'},
    {id: '20', name: 'GENERAL ITEMS'},
    {id: '21', name: 'HERBS AND SPICES'},
    {id: '22', name: 'JELLY POWDERS AND DESSERTS'},
    {id: '23', name: 'SOUP POWDER'},
    {id: '24', name: 'SACHET/PORTIONS FOR TAKE-AWAY MEALS'},
    {id: '25', name: 'DESSERT SAUCES'},
];

export const allCourses: Course[] = [
    { id: '1', name: 'Culinary Arts Basics', programManagerId: '9', facilitatorIds: ['4', '5'] },
    { id: '2', name: 'Advanced Pastry', programManagerId: '10', facilitatorIds: ['6', '7'] },
    { id: '3', name: 'International Cuisine', programManagerId: '11', facilitatorIds: ['8', '4'] },
    { id: '4', name: 'Farm to Table', programManagerId: '12', facilitatorIds: ['5', '6'] },
    { id: '5', name: 'Molecular Gastronomy', programManagerId: '13', facilitatorIds: ['7', '8'] },
    { id: '6', name: 'Sourdough Baking', programManagerId: '14', facilitatorIds: ['4', '6'] },
];

    
