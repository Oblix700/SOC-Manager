export type UOM = 'kg' | 'g' | 'l' | 'ml' | 'pcs';

export interface Ingredient {
  id: string;
  name: string;
  uom: UOM;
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
