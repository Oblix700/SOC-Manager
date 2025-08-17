
import type { Recipe, StockItem, Personnel, UnitOfMeasure, IngredientCategory, Course, RecipeCategory, PersonnelRole, Rank, IngredientAdmin, ScheduledRecipe, Enrollment, ExamResult, CourseType } from './types';

// This file is now primarily for defining static types or constants.
// All dynamic application data should be fetched from Firebase services.

export const roles: PersonnelRole[] = ['Developer', 'Main Admin', 'Principal', 'Facilitator', 'Program Manager', 'Student'];
