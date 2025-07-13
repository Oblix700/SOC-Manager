import type { Recipe, StockItem, Personnel, UnitOfMeasure, IngredientCategory, Course, RecipeCategory } from './types';

export const recentRecipes: Recipe[] = [
  {
    id: '1',
    name: 'Classic Tomato Bruschetta',
    description: 'A timeless Italian appetizer featuring fresh tomatoes, garlic, basil, and a hint of balsamic glaze on toasted bread.',
    imageUrl: 'https://placehold.co/400x250.png',
    category: 'Appetizer',
    ingredients: [
      { id: '1', name: 'Tomatoes', quantity: 500, uom: 'g', category: 'Produce' },
      { id: '2', name: 'Baguette', quantity: 1, uom: 'pcs', category: 'Bakery' },
      { id: '3', name: 'Garlic', quantity: 2, uom: 'pcs', category: 'Produce' },
      { id: '4', name: 'Basil', quantity: 20, uom: 'g', category: 'Produce' },
    ],
  },
  {
    id: '2',
    name: 'Lemon Herb Roasted Chicken',
    description: 'Juicy and tender roasted chicken infused with the bright flavors of lemon, rosemary, and thyme.',
    imageUrl: 'https://placehold.co/400x250.png',
    category: 'Main Course',
    ingredients: [
      { id: '5', name: 'Whole Chicken', quantity: 1, uom: 'pcs', category: 'Meat & Poultry' },
      { id: '6', name: 'Lemon', quantity: 2, uom: 'pcs', category: 'Produce' },
      { id: '7', name: 'Rosemary', quantity: 10, uom: 'g', category: 'Produce' },
      { id: '8', name: 'Olive Oil', quantity: 50, uom: 'ml', category: 'Oils & Vinegars' },
    ],
  },
];

export const allRecipes: Recipe[] = [
    ...recentRecipes,
    {
      id: '3',
      name: 'Creamy Mushroom Risotto',
      description: 'A rich and velvety risotto with sautéed mushrooms, Parmesan cheese, and a touch of white wine.',
      imageUrl: 'https://placehold.co/400x250.png',
      category: 'Main Course',
      ingredients: [
        { id: '9', name: 'Arborio Rice', quantity: 300, uom: 'g', category: 'Grains, Rice & Pasta' },
        { id: '10', name: 'Mushrooms', quantity: 250, uom: 'g', category: 'Produce' },
        { id: '11', name: 'Parmesan Cheese', quantity: 100, uom: 'g', category: 'Dairy & Cheese' },
      ],
    },
    {
      id: '4',
      name: 'Decadent Chocolate Lava Cake',
      description: 'A rich chocolate cake with a gooey, molten center, served warm with a dusting of powdered sugar.',
      imageUrl: 'https://placehold.co/400x250.png',
      category: 'Dessert',
      ingredients: [
        { id: '12', name: 'Dark Chocolate', quantity: 200, uom: 'g', category: 'Baking' },
        { id: '13', name: 'Butter', quantity: 100, uom: 'g', category: 'Dairy & Cheese' },
        { id: '14', name: 'Eggs', quantity: 4, uom: 'pcs', category: 'Dairy & Cheese' },
        { id: '15', name: 'Flour', quantity: 50, uom: 'g', category: 'Baking' },
      ],
    },
]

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

export const allPersonnel: Personnel[] = [
    { id: '1', name: 'Alex Ryder', role: 'Developer', forceNumber: 'FN001' },
    { id: '2', name: 'Brenda Smith', role: 'Main Admin', forceNumber: 'FN002' },
    { id: '3', name: 'Charles Xavier', role: 'Principal', forceNumber: 'FN003' },
    { id: '4', name: 'Diana Prince', role: 'Facilitator', forceNumber: 'FN101' },
    { id: '5', name: 'Ethan Hunt', role: 'Facilitator', forceNumber: 'FN102' },
    { id: '6', name: 'Fiona Glenanne', role: 'Facilitator', forceNumber: 'FN103' },
    { id: '7', name: 'George Kirk', role: 'Facilitator', forceNumber: 'FN104' },
    { id: '8', name: 'Helen Troy', role: 'Facilitator', forceNumber: 'FN105' },
    { id: '9', name: 'Ian Malcolm', role: 'Program Manager', forceNumber: 'FN201' },
    { id: '10', name: 'Jane Foster', role: 'Program Manager', forceNumber: 'FN202' },
    { id: '11', name: 'Kyle Reese', role: 'Program Manager', forceNumber: 'FN203' },
    { id: '12', name: 'Lara Croft', role: 'Program Manager', forceNumber: 'FN204' },
    { id: '13', name: 'Maximus Decimus', role: 'Program Manager', forceNumber: 'FN205' },
    { id: '14', name: 'Neo Anderson', role: 'Program Manager', forceNumber: 'FN206' },
];

export const allUOMs: UnitOfMeasure[] = [
    { id: '1', name: 'Kilogram', abbreviation: 'kg' },
    { id: '2', name: 'Gram', abbreviation: 'g' },
    { id: '3', name: 'Liter', abbreviation: 'lt' },
    { id: '4', name: 'Milliliter', abbreviation: 'ml' },
    { id: '5', name: 'Each', abbreviation: 'each' },
    { id: '6', name: 'Pieces', abbreviation: 'pcs' },
];

export const allRecipeCategories: RecipeCategory[] = [
    { id: '1', name: 'Appetizer' },
    { id: '2', name: 'Main Course' },
    { id: '3', name: 'Dessert' },
    { id: '4', name: 'Salad' },
    { id: '5', name: 'Soup' },
];

export const allIngredientCategories: IngredientCategory[] = [
    { id: '1', name: 'Produce' },
    { id: '2', name: 'Meat & Poultry' },
    { id: '3', name: 'Seafood' },
    { id: '4', name: 'Dairy & Cheese' },
    { id: '5', name: 'Bakery & Breads' },
    { id: '6', name: 'Grains, Rice & Pasta' },
    { id: '7', name: 'Canned & Jarred Goods' },
    { id: '8', name: 'Spices & Seasonings' },
    { id: '9', name: 'Oils, Vinegars & Condiments' },
    { id: '10', name: 'Baking' },
    { id: '11', name: 'Sweeteners' },
    { id: '12', name: 'Nuts & Seeds' },
    { id: '13', name: 'Beverages' },
    { id: '14', name: 'Frozen Foods' },
];

export const allCourses: Course[] = [
    { id: '1', name: 'Culinary Arts Basics' },
    { id: '2', name: 'Advanced Pastry' },
    { id: '3', name: 'International Cuisine' },
    { id: '4', name: 'Farm to Table' },
    { id: '5', name: 'Molecular Gastronomy' },
    { id: '6', name: 'Sourdough Baking' },
];
