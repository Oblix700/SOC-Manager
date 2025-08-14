
import type { Recipe, StockItem, Personnel, UnitOfMeasure, IngredientCategory, Course, RecipeCategory, PersonnelRole, Rank, IngredientAdmin, ScheduledRecipe, Enrollment, ExamResult } from './types';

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
    { id: 'C13', name: 'FRESH FRUIT IN SEASON' },
];

export const allIngredients: IngredientAdmin[] = [
    { id: 'I1', name: 'Eggs Large Fresh', categoryId: 'C1' },
    { id: 'I2', name: 'Bacon Sliced Shoulder', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I3', name: 'Beef Ground Mince', categoryId: 'C2', packSizes: [{ size: 1, uom: 'kg' }] },
    { id: 'I233', name: 'Peaches Fresh', categoryId: 'C13', packSizes: [{ size: 1, uom: 'kg' }] },
];

const findRecipeCategory = (name: string) => allRecipeCategories.find(c => c.name === name)!;

export const allRecipes: Recipe[] = [
    {
        id: 'R1', name: 'Cold Cucumber Soup', description: 'A refreshing cold soup.', category: findRecipeCategory('Soups'), courseIds: ['C2'],
        ingredients: [
            { id: 'I1', type: 'ingredient', quantity: 1, uom: 'each' },
        ]
    },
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
  { date: '2024-08-26', recipeIds: ['R1'] },
];


// --- CORE DATA FOR COURSE MANAGEMENT ---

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
    { id: 'P1', forceNumber: 'FN001', rank: 'Mr', initials: 'A', surname: 'Ryder', role: 'Developer' },
    { id: 'P2', forceNumber: 'FN002', rank: 'Mrs', initials: 'B', surname: 'Smith', role: 'Main Admin' },
    { id: 'P3', forceNumber: 'FN003', rank: 'Prof', initials: 'C', surname: 'Xavier', role: 'Principal' },
    { id: 'P4', forceNumber: 'FN101', rank: 'Ms', initials: 'D', surname: 'Prince', role: 'Facilitator' },
    { id: 'P5', forceNumber: 'FN102', rank: 'Mr', initials: 'E', surname: 'Hunt', role: 'Facilitator' },
    { id: 'P6', forceNumber: 'FN103', rank: 'Ms', initials: 'F', surname: 'Glenanne', role: 'Facilitator' },
    { id: 'P7', forceNumber: 'FN104', rank: 'Mr', initials: 'G', surname: 'Kirk', role: 'Facilitator' },
    { id: 'P8', forceNumber: 'FN105', rank: 'Ms', initials: 'H', surname: 'Troy', role: 'Facilitator' },
    { id: 'P9', forceNumber: 'FN201', rank: 'Dr', initials: 'I', surname: 'Malcolm', role: 'Program Manager' },
    { id: 'P10', forceNumber: 'FN202', rank: 'Dr', initials: 'J', surname: 'Foster', role: 'Program Manager' },
    { id: 'P11', forceNumber: 'FN201', rank: 'Mr', initials: 'K', surname: 'Reese', role: 'Program Manager' },
    { id: 'P12', forceNumber: 'FN202', rank: 'Ms', initials: 'L', surname: 'Croft', role: 'Program Manager' },
    { id: 'P13', forceNumber: 'FN203', rank: 'Mr', initials: 'M D', surname: 'Maximus', role: 'Program Manager' },
    { id: 'P14', forceNumber: 'FN204', rank: 'Mr', initials: 'N', surname: 'Anderson', role: 'Program Manager' },
    // Students
    { id: 'S1', forceNumber: 'SN1001', rank: 'Student', initials: 'P', surname: 'Parker', role: 'Student', enrollmentIds: ['E1'] },
    { id: 'S2', forceNumber: 'SN1002', rank: 'Student', initials: 'B', surname: 'Banner', role: 'Student', enrollmentIds: ['E2'] },
    { id: 'S3', forceNumber: 'SN1003', rank: 'Student', initials: 'S', surname: 'Stark', role: 'Student', enrollmentIds: ['E3'] },
];

export const allCourses: Course[] = [
    { id: 'C1', name: 'Basic Culinary Arts', programManagerId: 'P9', facilitatorIds: ['P4', 'P5'], enrollmentIds: ['E1', 'E2'] },
    { id: 'C2', name: 'Advanced Pastry', programManagerId: 'P10', facilitatorIds: ['P6', 'P7'], enrollmentIds: ['E3'] },
    { id: 'C3', name: 'International Cuisine', programManagerId: 'P11', facilitatorIds: ['P8', 'P4'] },
    { id: 'C4', name: 'Farm to Table', programManagerId: 'P12', facilitatorIds: ['P5', 'P6'] },
    { id: 'C5', name: 'Molecular Gastronomy', programManagerId: 'P13', facilitatorIds: ['P7', 'P8'] },
    { id: 'C6', name: 'Sourdough Baking', programManagerId: 'P14', facilitatorIds: ['P4', 'P6'] },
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
];
