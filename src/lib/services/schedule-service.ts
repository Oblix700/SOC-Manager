
'use server';

import {
  collection,
  doc,
  getDocs,
  setDoc,
  query,
  where,
  Timestamp,
  deleteDoc
} from 'firebase/firestore';
import { db } from '../firebase/firebase';
import type { ScheduledRecipe } from '../types';
import { startOfMonth, endOfMonth, format } from 'date-fns';

const scheduleCollection = collection(db, 'scheduled-recipes');

/**
 * Saves the list of recipes for a specific date.
 * If the list is empty, it deletes the document for that date.
 * @param date - The date to save the schedule for.
 * @param recipeIds - An array of recipe IDs to be scheduled.
 */
export async function saveScheduledRecipesForDate(date: Date, recipeIds: string[]): Promise<void> {
  const dateKey = format(date, 'yyyy-MM-dd');
  const docRef = doc(db, 'scheduled-recipes', dateKey);

  if (recipeIds.length === 0) {
    // If no recipes are selected, delete the schedule for that day
    await deleteDoc(docRef);
  } else {
    const scheduleData = {
      date: dateKey,
      recipeIds,
      // You can add more metadata here, like who saved it
    };
    await setDoc(docRef, scheduleData);
  }
}

/**
 * Fetches all scheduled recipes for a given month and year.
 * @param year - The year of the schedule to fetch.
 * @param month - The month (0-indexed) of the schedule to fetch.
 * @returns A promise that resolves to an array of scheduled recipes.
 */
export async function getScheduledRecipesForMonth(year: number, month: number): Promise<ScheduledRecipe[]> {
  const startDate = startOfMonth(new Date(year, month));
  const endDate = endOfMonth(new Date(year, month));
  
  const startDateKey = format(startDate, 'yyyy-MM-dd');
  const endDateKey = format(endDate, 'yyyy-MM-dd');

  const q = query(
    scheduleCollection,
    where('date', '>=', startDateKey),
    where('date', '<=', endDateKey)
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => {
    const data = doc.data();
    return {
      date: data.date,
      recipeIds: data.recipeIds || [],
    } as ScheduledRecipe;
  });
}
