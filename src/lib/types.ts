

export type UOM = 'kg' | 'g' | 'l' | 'ml' | 'pcs' | 'each' | 'lt' | 'cube' | 'bag' | 'jar' | 'leaves' | 'punnet' | 'stalk' | 'clove' | 'tsp' | 'pinch' | 'tbsp' | 'cup';

export interface RecipeIngredient {
  id: string; // Refers to either an IngredientAdmin id or a Recipe id
  type: 'ingredient' | 'recipe';
  quantity: number;
  uom: UOM | (string & {});
}

export interface TextIngredient {
    text: string;
}

export interface Recipe {
  id: string;
  recipeNumber: number;
  name: string;
  description: string;
  category: RecipeCategory;
  ingredients: RecipeIngredient[] | TextIngredient[];
  courseIds: string[];
  method?: string[];
  notes?: string[];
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
    order: number;
}

export interface Personnel {
    id: string;
    forceNumber: string;
    rank: string;
    initials: string;
    surname: string;
    email: string;
    password?: string;
    role: PersonnelRole;
    // When role is 'Student', this will contain their enrollments
    enrollmentIds?: string[]; 
}

export interface ExamResult {
    examName: string;
    score: number;
}

export interface Enrollment {
    id: string;
    studentId: string; // links to Personnel id
    courseId: string; // links to Course id
    studentCourseNumber: string; // a unique number for student in this course
    results: ExamResult[];
}

export interface CourseType {
    id: string;
    name: string;
    description: string;
}

export interface Course {
    id: string;
    name: string;
    courseTypeId: string;
    programManagerId: string;
    facilitatorIds: string[];
    // A course will have a list of enrollment IDs
    enrollmentIds?: string[];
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

export interface ScheduledRecipe {
  date: string; // "yyyy-MM-dd"
  recipeIds: string[];
}

    