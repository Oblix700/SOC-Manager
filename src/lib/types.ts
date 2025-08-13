



export type UOM = 'kg' | 'g' | 'l' | 'ml' | 'pcs' | 'each' | 'lt' | 'cube' | 'bag' | 'jar' | 'leaves' | 'punnet' | 'stalk';

export interface RecipeIngredient {
  id: string; // Refers to either an IngredientAdmin id or a Recipe id
  type: 'ingredient' | 'recipe';
  quantity: number;
  uom: UOM | (string & {});
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  category: RecipeCategory;
  ingredients: RecipeIngredient[];
  courseIds: string[];
}

export interface StockItem {
  id: string;
  name: string;
  uom: UOM | (string & {});
  stock: number;
  reorderLevel: number;
  supplier: string;
  category: string;
}

export interface DemandRequest {
    id:string;
    date: string;
    kitchen: string;
    status: 'Pending' | 'Issued' | 'Partial';
    items: {
        ingredientId: string;
        requestedQty: number;
        issuedQty: number;
    }[];
}

export type PersonnelRole = 'Developer' | 'Main Admin' | 'Principal' | 'Facilitator' | 'Program Manager' | 'Student';

export interface Rank {
    id: string;
    name: string;
}


export interface Personnel {
    id: string;
    forceNumber: string;
    rank: string;
    initials: string;
    surname: string;
    role: PersonnelRole;
}

export interface UnitOfMeasure {
    id: string;
    name: string;
    abbreviation: UOM | (string & {});
}

export interface RecipeCategory {
    id: string;
    name: string;
}

export interface IngredientCategory {
    id: string;
    name: string;
}

export interface PackSize {
    size: number;
    uom: UOM | (string & {});
    remarks?: string;
}

export interface IngredientAdmin {
    id: string;
    name: string;
    categoryId: string;
    packSizes?: PackSize[];
}

export interface Course {
    id: string;
    name: string;
    programManagerId: string;
    facilitatorIds: string[];
}

export interface ScheduledRecipe {
  date: string; // "yyyy-MM-dd"
  recipeIds: string[];
}
