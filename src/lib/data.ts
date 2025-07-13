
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
    { id: '1', name: 'Egg', categoryId: '1', packSizes: [{ size: 30, uom: 'each', remarks: 'Tray 30-pack' }, { size: 18, uom: 'each', remarks: '18-pack carton' }] },
    { id: '2', name: 'Sausage', categoryId: '2', packSizes: [{ size: 1, uom: 'kg', remarks: '1kg B2B bag' }, { size: 200, uom: 'g', remarks: '200g retail' }] },
    { id: '3', name: 'Chicken Breast', categoryId: '3', packSizes: [{ size: 1, uom: 'kg', remarks: '1kg tray fresh' }, { size: 5, uom: 'kg', remarks: '5kg chilled bag' }] },
    { id: '4', name: 'Beef Mince', categoryId: '4', packSizes: [{ size: 400, uom: 'g', remarks: '400g retail packs' }, { size: 1, uom: 'kg', remarks: '1kg family pack' }, { size: 5, uom: 'kg', remarks: '5kg bulk' }] },
    { id: '5', name: 'White Bread', categoryId: '5', packSizes: [{ size: 700, uom: 'g', remarks: 'Loaf' }] },
    { id: '6', name: 'Butter', categoryId: '9', packSizes: [{ size: 250, uom: 'g', remarks: '250g block' }, { size: 500, uom: 'g', remarks: '500g block' }, { size: 5, uom: 'kg', remarks: '5kg bulk brick' }] },
    { id: '7', name: 'White Sugar', categoryId: '10', packSizes: [{ size: 1, uom: 'kg', remarks: '1kg retail' }, { size: 10, uom: 'kg', remarks: '10kg bulk bag' }] },
    { id: '8', name: 'Oats', categoryId: '11', packSizes: [{ size: 1, uom: 'kg', remarks: '1kg bag' }, { size: 5, uom: 'kg', remarks: '5kg bulk' }] },
    { id: '9', name: 'Corn Flakes', categoryId: '12' },
    { id: '10', name: 'Potato', categoryId: '13', packSizes: [{ size: 2.5, uom: 'kg', remarks: '2.5kg bag' }, { size: 10, uom: 'kg', remarks: '10kg bulk' }] },
    { id: '11', name: 'Carrots', categoryId: '14', packSizes: [{ size: 1, uom: 'kg', remarks: '1kg bag' }, { size: 5, uom: 'kg', remarks: '5kg bulk' }] },
    { id: '12', name: 'Apples', categoryId: '15', packSizes: [{ size: 1, uom: 'each' }, { size: 1, uom: 'kg', remarks: '1kg bags' }] },
    { id: '13', name: 'Strawberry Jam', categoryId: '16' },
    { id: '14', name: 'Coffee', categoryId: '17' },
    { id: '15', name: 'Salt', categoryId: '21', packSizes: [{ size: 500, uom: 'g', remarks: '500g fine table salt' }, { size: 1, uom: 'kg', remarks: '1kg coarse' }, { size: 25, uom: 'kg', remarks: '25kg bulk industrial' }] },
    { id: '16', name: 'Tomatoes', categoryId: '14', packSizes: [{ size: 410, uom: 'g', remarks: '410g tin crushed' }, { size: 1, uom: 'kg', remarks: '1kg passata' }] },
    { id: '17', name: 'Baguette', categoryId: '5', packSizes: [{ size: 250, uom: 'g' }] },
    { id: '18', name: 'Garlic', categoryId: '14' },
    { id: '19', name: 'Basil', categoryId: '21' },
    { id: '20', name: 'Whole Chicken', categoryId: '4' },
    { id: '21', name: 'Lemon', categoryId: '15', packSizes: [{ size: 1, uom: 'each' }, { size: 500, uom: 'ml', remarks: '500ml juice' }] },
    { id: '22', name: 'Rosemary', categoryId: '21' },
    { id: '23', name: 'Olive Oil', categoryId: '9', packSizes: [{ size: 750, uom: 'ml' }, { size: 5, uom: 'lt' }, { size: 25, uom: 'lt', remarks: '25L B2B tins' }] },
    { id: '24', name: 'Arborio Rice', categoryId: '13' },
    { id: '25', name: 'Mushrooms', categoryId: '14', packSizes: [{ size: 250, uom: 'g', remarks: '250g punnet' }, { size: 1, uom: 'kg', remarks: '1kg box' }] },
    { id: '26', name: 'Parmesan Cheese', categoryId: '8', packSizes: [{ size: 200, uom: 'g', remarks: '200g block' }, { size: 1, uom: 'kg', remarks: '1kg block' }, { size: 2, uom: 'kg', remarks: '2kg block (jobber)' }] },
    { id: '27', name: 'Dark Chocolate', categoryId: '20', packSizes: [{ size: 100, uom: 'g', remarks: '100g bar' }, { size: 200, uom: 'g', remarks: '200g block' }, { size: 5, uom: 'kg', remarks: '5kg couverture (B2B)' }] },
    { id: '28', name: 'Flour', categoryId: '20', packSizes: [{ size: 1, uom: 'kg', remarks: '1kg bag' }, { size: 10, uom: 'kg', remarks: '10kg bulk sack' }] },
    { id: '29', name: 'Fresh Thyme', categoryId: '21' },
    { id: '30', name: 'Black Pepper', categoryId: '21' },
    { id: '31', name: 'Onion', categoryId: '14' },
    { id: '32', name: 'Lasagne Sheets', categoryId: '13' },
    { id: '33', name: 'Milk', categoryId: '7' },
    { id: '34', name: 'Nutmeg', categoryId: '21' },
    { id: '35', name: 'Beef Stock', categoryId: '10' },
    { id: '36', name: 'Gruyère Cheese', categoryId: '8' },
    { id: '37', name: 'Cream', categoryId: '7' },
    { id: '38', name: 'Vanilla Pod', categoryId: '21' },
    { id: '39', name: 'Caster Sugar', categoryId: '10' },

];

export const allRecipes: Recipe[] = [
  {
    id: '1',
    name: 'Classic Tomato Bruschetta',
    description: 'A timeless Italian appetizer featuring fresh tomatoes, garlic, basil, and a hint of balsamic glaze on toasted bread.',
    category: allRecipeCategories.find(c => c.id === '1')!,
    ingredients: [
      { id: '16', type: 'ingredient', quantity: 500, uom: 'g' },
      { id: '17', type: 'ingredient', quantity: 1, uom: 'pcs' },
      { id: '18', type: 'ingredient', quantity: 2, uom: 'pcs' },
      { id: '19', type: 'ingredient', quantity: 20, uom: 'g' },
    ],
    courseIds: ['1', '3'],
  },
  {
    id: '2',
    name: 'Lemon Herb Roasted Chicken',
    description: 'Juicy and tender roasted chicken infused with the bright flavors of lemon, rosemary, and thyme.',
    category: allRecipeCategories.find(c => c.id === '4')!,
    ingredients: [
      { id: '20', type: 'ingredient', quantity: 1, uom: 'pcs'},
      { id: '21', type: 'ingredient', quantity: 2, uom: 'pcs'},
      { id: '22', type: 'ingredient', quantity: 10, uom: 'g'},
      { id: '23', type: 'ingredient', quantity: 50, uom: 'ml'},
    ],
    courseIds: ['1'],
  },
  {
    id: '3',
    name: 'Creamy Mushroom Risotto',
    description: 'A rich and velvety risotto with sautéed mushrooms, Parmesan cheese, and a touch of white wine.',
    category: allRecipeCategories.find(c => c.id === '9')!,
    ingredients: [
      { id: '24', type: 'ingredient', quantity: 300, uom: 'g' },
      { id: '25', type: 'ingredient', quantity: 250, uom: 'g' },
      { id: '26', type: 'ingredient', quantity: 100, uom: 'g' },
    ],
    courseIds: ['3'],
  },
  {
    id: '4',
    name: 'Decadent Chocolate Lava Cake',
    description: 'A rich chocolate cake with a gooey, molten center, served warm with a dusting of powdered sugar.',
    category: allRecipeCategories.find(c => c.id === '13')!,
    ingredients: [
      { id: '27', type: 'ingredient', quantity: 200, uom: 'g' },
      { id: '6', type: 'ingredient', quantity: 100, uom: 'g' },
      { id: '1', type: 'ingredient', quantity: 4, uom: 'pcs' },
      { id: '28', type: 'ingredient', quantity: 50, uom: 'g' },
    ],
    courseIds: ['2', '5'],
  },
  {
    id: '5',
    name: 'Béchamel Sauce',
    description: 'A classic white sauce, fundamental to many dishes like lasagne and gratins.',
    category: allRecipeCategories.find(c => c.id === '10')!,
    ingredients: [
      { id: '33', type: 'ingredient', quantity: 500, uom: 'ml' },
      { id: '6', type: 'ingredient', quantity: 40, uom: 'g' },
      { id: '28', type: 'ingredient', quantity: 40, uom: 'g' },
      { id: '34', type: 'ingredient', quantity: 1, uom: 'pcs' },
    ],
    courseIds: ['2'],
  },
  {
    id: '6',
    name: 'Roast Chicken',
    description: 'A succulent whole roast chicken with lemon and garlic.',
    category: allRecipeCategories.find(c => c.id === '4')!,
    ingredients: [
        { id: '20', type: 'ingredient', quantity: 1.5, uom: 'kg' },
        { id: '21', type: 'ingredient', quantity: 2, uom: 'each' },
        { id: '18', type: 'ingredient', quantity: 1, uom: 'each' },
        { id: '23', type: 'ingredient', quantity: 50, uom: 'ml' },
        { id: '29', type: 'ingredient', quantity: 1, uom: 'each' },
        { id: '15', type: 'ingredient', quantity: 5, uom: 'g' },
        { id: '30', type: 'ingredient', quantity: 5, uom: 'g' },
    ],
    courseIds: ['2'],
  },
  {
    id: '7',
    name: 'Classic Beef Lasagne',
    description: 'Layered pasta with a rich beef ragu and creamy béchamel sauce.',
    category: allRecipeCategories.find(c => c.id === '4')!,
    ingredients: [
        { id: '4', type: 'ingredient', quantity: 500, uom: 'g' },
        { id: '31', type: 'ingredient', quantity: 1, uom: 'each' },
        { id: '18', type: 'ingredient', quantity: 2, uom: 'each' },
        { id: '16', type: 'ingredient', quantity: 800, uom: 'g' },
        { id: '32', type: 'ingredient', quantity: 250, uom: 'g' },
        { id: '26', type: 'ingredient', quantity: 50, uom: 'g' },
        { id: '5', type: 'recipe', quantity: 1, uom: 'each' },
    ],
    courseIds: ['2'],
  },
  {
    id: '8',
    name: 'French Onion Soup',
    description: 'A classic, hearty soup with caramelized onions, beef broth, and a melted Gruyère cheese toast.',
    category: allRecipeCategories.find(c => c.id === '2')!,
    ingredients: [
        { id: '31', type: 'ingredient', quantity: 1, uom: 'kg' },
        { id: '35', type: 'ingredient', quantity: 1, uom: 'lt' },
        { id: '6', type: 'ingredient', quantity: 50, uom: 'g' },
        { id: '28', type: 'ingredient', quantity: 1, uom: 'each' },
        { id: '17', type: 'ingredient', quantity: 4, uom: 'each' },
        { id: '36', type: 'ingredient', quantity: 100, uom: 'g' },
    ],
    courseIds: ['2'],
  },
  {
    id: '9',
    name: 'Crème Brûlée',
    description: 'A rich custard base topped with a layer of hardened caramelized sugar.',
    category: allRecipeCategories.find(c => c.id === '13')!,
    ingredients: [
        { id: '37', type: 'ingredient', quantity: 500, uom: 'ml' },
        { id: '38', type: 'ingredient', quantity: 1, uom: 'each' },
        { id: '1', type: 'ingredient', quantity: 5, uom: 'each' },
        { id: '39', type: 'ingredient', quantity: 50, uom: 'g' },
    ],
    courseIds: ['2'],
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
    { id: '2', name: 'Chef Course', programManagerId: '10', facilitatorIds: ['6', '7'] },
    { id: '3', name: 'International Cuisine', programManagerId: '11', facilitatorIds: ['8', '4'] },
    { id: '4', name: 'Farm to Table', programManagerId: '12', facilitatorIds: ['5', '6'] },
    { id: '5', name: 'Molecular Gastronomy', programManagerId: '13', facilitatorIds: ['7', '8'] },
    { id: '6', name: 'Sourdough Baking', programManagerId: '14', facilitatorIds: ['4', '6'] },
];

