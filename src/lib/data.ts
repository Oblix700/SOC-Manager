import type { Recipe, StockItem } from './types';

export const recentRecipes: Recipe[] = [
  {
    id: '1',
    name: 'Classic Tomato Bruschetta',
    description: 'A timeless Italian appetizer featuring fresh tomatoes, garlic, basil, and a hint of balsamic glaze on toasted bread.',
    imageUrl: 'https://placehold.co/400x250.png',
    category: 'Appetizer',
    ingredients: [
      { id: '1', name: 'Tomatoes', quantity: 500, uom: 'g' },
      { id: '2', name: 'Baguette', quantity: 1, uom: 'pcs' },
      { id: '3', name: 'Garlic', quantity: 2, uom: 'pcs' },
      { id: '4', name: 'Basil', quantity: 20, uom: 'g' },
    ],
  },
  {
    id: '2',
    name: 'Lemon Herb Roasted Chicken',
    description: 'Juicy and tender roasted chicken infused with the bright flavors of lemon, rosemary, and thyme.',
    imageUrl: 'https://placehold.co/400x250.png',
    category: 'Main Course',
    ingredients: [
      { id: '5', name: 'Whole Chicken', quantity: 1, uom: 'pcs' },
      { id: '6', name: 'Lemon', quantity: 2, uom: 'pcs' },
      { id: '7', name: 'Rosemary', quantity: 10, uom: 'g' },
      { id: '8', name: 'Olive Oil', quantity: 50, uom: 'ml' },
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
        { id: '9', name: 'Arborio Rice', quantity: 300, uom: 'g' },
        { id: '10', name: 'Mushrooms', quantity: 250, uom: 'g' },
        { id: '11', name: 'Parmesan Cheese', quantity: 100, uom: 'g' },
      ],
    },
    {
      id: '4',
      name: 'Decadent Chocolate Lava Cake',
      description: 'A rich chocolate cake with a gooey, molten center, served warm with a dusting of powdered sugar.',
      imageUrl: 'https://placehold.co/400x250.png',
      category: 'Dessert',
      ingredients: [
        { id: '12', name: 'Dark Chocolate', quantity: 200, uom: 'g' },
        { id: '13', name: 'Butter', quantity: 100, uom: 'g' },
        { id: '14', name: 'Eggs', quantity: 4, uom: 'pcs' },
        { id: '15', name: 'Flour', quantity: 50, uom: 'g' },
      ],
    },
]

export const lowStockItems: StockItem[] = [
  { id: '1', name: 'Flour', uom: 'kg', stock: 5, reorderLevel: 10, supplier: 'Bulk Foods Inc.' },
  { id: '2', name: 'Sugar', uom: 'kg', stock: 8, reorderLevel: 10, supplier: 'Sweet Supply Co.' },
  { id: '3', name: 'Olive Oil', uom: 'l', stock: 2, reorderLevel: 5, supplier: 'Italian Imports' },
  { id: '4', name: 'Balsamic Vinegar', uom: 'l', stock: 1, reorderLevel: 2, supplier: 'Italian Imports' },
  { id: '5', name: 'Tomatoes', uom: 'kg', stock: 3, reorderLevel: 5, supplier: 'Fresh Farms' },
];

export const allStockItems: StockItem[] = [
    ...lowStockItems,
    { id: '6', name: 'Chicken Breast', uom: 'kg', stock: 15, reorderLevel: 10, supplier: 'Poultry Palace' },
    { id: '7', name: 'Pasta', uom: 'kg', stock: 25, reorderLevel: 10, supplier: 'Bulk Foods Inc.' },
    { id: '8', name: 'Garlic', uom: 'kg', stock: 4, reorderLevel: 2, supplier: 'Fresh Farms' },
    { id: '9', name: 'Onions', uom: 'kg', stock: 7, reorderLevel: 5, supplier: 'Fresh Farms' },
]
