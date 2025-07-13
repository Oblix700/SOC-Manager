export type UOM = 'kg' | 'g' | 'l' | 'ml' | 'pcs' | 'each' | 'lt';

export interface Ingredient {
  id: string;
  name: string;
  uom: UOM;
  category?: string;
}

export interface RecipeIngredient extends Ingredient {
  quantity: number;
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  category: string;
  ingredients: RecipeIngredient[];
}

export interface StockItem extends Ingredient {
  stock: number;
  reorderLevel: number;
  supplier: string;
}

export interface DemandRequest {
    id: string;
    date: string;
    kitchen: string;
    status: 'Pending' | 'Issued' | 'Partial';
    items: {
        ingredientId: string;
        requestedQty: number;
        issuedQty: number;
    }[];
}

export type PersonnelRole = 'Developer' | 'Main Admin' | 'Principal' | 'Facilitator' | 'Program Manager';

export interface Personnel {
    id: string;
    name: string;
    role: PersonnelRole;
    forceNumber: string;
}

export interface UnitOfMeasure {
    id: string;
    name: string;
    abbreviation: UOM;
}

export interface RecipeCategory {
    id: string;
    name: string;
}

export interface IngredientCategory {
    id: string;
    name: string;
}

export interface Course {
    id: string;
    name: string;
}
