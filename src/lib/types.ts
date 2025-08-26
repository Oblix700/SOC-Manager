


export type UOM = 'kg' | 'g' | 'l' | 'ml' | 'pcs' | 'each' | 'lt' | 'cube' | 'bag' | 'jar' | 'leaves' | 'punnet' | 'stalk' | 'clove' | 'tsp' | 'pinch' | 'tbsp' | 'cup';

// Standardized ingredient reference
export interface RecipeIngredient {
  id: string; // Refers to either an IngredientAdmin id or a Recipe id
  type: 'ingredient' | 'recipe';
  quantity: number;
  uom: string; // Allow any string from the UOM collection, but enforce structure.
}

export interface TextIngredient {
    text: string;
}

export interface Recipe {
  id: string;
  recipeNumber: number;
  name: string;
  description: string;
  category: { id: string, name: string };
  ingredients: (RecipeIngredient | TextIngredient)[];
  courseIds: string[];
  method?: string[];
  notes?: string[];
}

export interface StockItem {
  id: string;
  name: string;
  uom: string;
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

export type PersonnelRole = 'Developer' | 'Main Admin' | 'Principal' | 'Facilitator' | 'Program Manager' | 'Student' | 'User';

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
    displayName?: string;
}

export type AssessmentType = 'Written' | 'Practical' | 'Summative' | 'Formative' | 'Portfolio of Evidence';

export interface Assessment {
    id: string;
    name: string;
    type: AssessmentType;
    maxScore: number;
    courseId: string;
}

export interface ExamResult {
    assessmentId: string;
    assessmentName: string;
    assessmentType: AssessmentType;
    score: number;
    maxScore: number;
    percentage: number;
    attempt: number;
    date: string; // ISO date string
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
    order: number;
}

export interface Course {
    id: string;
    name: string;
    courseTypeId: string;
    programManagerId: string;
    facilitatorIds: string[];
    enrollmentIds?: string[];
    assessmentIds?: string[];
}

export interface UnitOfMeasure {
    id: string;
    name: string;
    abbreviation: string;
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
    uom: string;
    remarks?: string;
}

export interface IngredientAdmin {
    id: string;
    name: string;
    categoryId: string;
    packSizes?: PackSize[];
    stock?: number;
    reorderLevel?: number;
    uom?: string;
}

export interface ScheduledRecipe {
  date: string; // "yyyy-MM-dd"
  recipeIds: string[];
}

export interface RequirementLine {
  ingredientId: string;
  ingredientName: string;
  categoryId: string;
  categoryName: string;
  totalRequired: number;
  uom: UOM | (string & {});
  selectedPack: PackSize;
  qtyToBuy: number;
}

export interface RequirementList {
    id: string;
    courseId: string;
    courseName: string;
    courseNumber: string;
    studentCount: number;
    createdAt: string; // ISO string date
    lines: RequirementLine[];
}