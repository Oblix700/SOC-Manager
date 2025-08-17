
import type { Recipe, StockItem, Personnel, UnitOfMeasure, IngredientCategory, Course, RecipeCategory, PersonnelRole, Rank, IngredientAdmin, ScheduledRecipe, Enrollment, ExamResult, CourseType } from './types';

// --- DATA FOR RECIPE-BASED FEATURES ---

// This is now just placeholder/demo data for features not yet migrated to Firebase.
export const allRecipes: Recipe[] = [];

export const recentRecipes: Recipe[] = [];

export const lowStockItems: StockItem[] = [];

export const allStockItems: StockItem[] = [];

export const allScheduledRecipes: ScheduledRecipe[] = [];


// --- CORE DATA FOR COURSE MANAGEMENT ---

export const roles: PersonnelRole[] = ['Developer', 'Main Admin', 'Principal', 'Facilitator', 'Program Manager', 'Student'];
