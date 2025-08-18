
import type { PersonnelRole, Recipe, RecipeCategory } from './types';

// This file is now primarily for defining static types or constants.
// All dynamic application data should be fetched from Firebase services.

export const roles: PersonnelRole[] = ['Developer', 'Main Admin', 'Principal', 'Facilitator', 'Program Manager', 'Student'];

export const allRecipeCategories: RecipeCategory[] = [
  { id: 'cat-1', name: 'Main Course' },
  { id: 'cat-2', name: 'Dessert' },
  { id: 'cat-3', name: 'Appetizer' },
  { id: 'cat-4', name: 'Salad' },
  { id: 'cat-5', name: 'Soup' },
];

export const allRecipes: Recipe[] = [
    {
        id: 'recipe-1',
        name: 'Classic Beef Stew',
        description: 'A hearty and warming beef stew with root vegetables, perfect for a cold day. Slow-cooked to bring out the rich flavors.',
        category: allRecipeCategories[0],
        ingredients: [
            { id: 'ing-beef', type: 'ingredient', quantity: 1, uom: 'kg' },
            { id: 'ing-carrot', type: 'ingredient', quantity: 2, uom: 'pcs' },
            { id: 'ing-potato', type: 'ingredient', quantity: 3, uom: 'pcs' },
            { id: 'ing-onion', type: 'ingredient', quantity: 1, uom: 'pcs' },
            { id: 'ing-beef-stock', type: 'ingredient', quantity: 500, uom: 'ml' },
        ],
        courseIds: ['course-1']
    },
    {
        id: 'recipe-2',
        name: 'Chocolate Lava Cake',
        description: 'Indulgent and decadent chocolate cakes with a molten, gooey center. A dessert that is sure to impress.',
        category: allRecipeCategories[1],
        ingredients: [
            { id: 'ing-chocolate', type: 'ingredient', quantity: 200, uom: 'g' },
            { id: 'ing-butter', type: 'ingredient', quantity: 100, uom: 'g' },
            { id: 'ing-egg', type: 'ingredient', quantity: 2, uom: 'pcs' },
            { id: 'ing-sugar', type: 'ingredient', quantity: 50, uom: 'g' },
            { id: 'ing-flour', type: 'ingredient', quantity: 30, uom: 'g' },
        ],
        courseIds: ['course-1', 'course-2']
    },
    {
        id: 'recipe-3',
        name: 'Garlic Bread',
        description: 'Crispy, buttery, and loaded with garlic. The perfect side for any pasta dish or soup.',
        category: allRecipeCategories[2],
        ingredients: [
            { id: 'ing-baguette', type: 'ingredient', quantity: 1, uom: 'pcs' },
            { id: 'ing-butter', type: 'ingredient', quantity: 100, uom: 'g' },
            { id: 'ing-garlic', type: 'ingredient', quantity: 3, uom: 'pcs' },
            { id: 'ing-parsley', type: 'ingredient', quantity: 10, uom: 'g' },
        ],
        courseIds: ['course-2']
    }
];
