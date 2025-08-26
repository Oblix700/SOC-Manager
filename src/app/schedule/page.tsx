
"use client";

import * as React from 'react';
import { format, addMonths, subMonths, getYear, getMonth, setYear, setMonth, startOfMonth, endOfMonth } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Checkbox } from "@/components/ui/checkbox";
import type { Recipe, ScheduledRecipe } from '@/lib/types';
import { useToast } from "@/hooks/use-toast";
import { Badge } from '@/components/ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { getRecipes } from '@/lib/services/recipe-service';
import { getScheduledRecipesForMonth, saveScheduledRecipesForDate } from '@/lib/services/schedule-service';

const years = Array.from({ length: 10 }, (_, i) => getYear(new Date()) - 5 + i);
const months = Array.from({ length: 12 }, (_, i) => ({ value: i, label: format(new Date(2000, i), 'MMMM') }));

function ScheduleDialog({ isOpen, onOpenChange, date, recipes, scheduledRecipeIds, onSave }: {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    date: Date | undefined;
    recipes: Recipe[];
    scheduledRecipeIds: string[];
    onSave: (recipeIds: string[]) => void;
}) {
    const [selectedRecipes, setSelectedRecipes] = React.useState<string[]>(scheduledRecipeIds);

    React.useEffect(() => {
        if (isOpen) {
            setSelectedRecipes(scheduledRecipeIds);
        }
    }, [scheduledRecipeIds, isOpen]);

    const handleSave = () => {
        onSave(selectedRecipes);
    }
    
    if (!date) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Schedule Recipes for {format(date, 'PPP')}</DialogTitle>
                    <DialogDescription>Select the recipes to be prepared on this day.</DialogDescription>
                </DialogHeader>
                <div className="max-h-[60vh] overflow-y-auto space-y-2 p-1">
                    {recipes.map(recipe => (
                        <div key={recipe.id} className="flex items-center space-x-2 p-2 rounded-md hover:bg-accent">
                            <Checkbox 
                                id={`recipe-${recipe.id}`}
                                checked={selectedRecipes.includes(recipe.id)}
                                onCheckedChange={(checked) => {
                                    setSelectedRecipes(prev => checked ? [...prev, recipe.id] : prev.filter(id => id !== recipe.id));
                                }}
                            />
                            <label htmlFor={`recipe-${recipe.id}`} className="flex-1 text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                {recipe.name}
                            </label>
                        </div>
                    ))}
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button type="button" onClick={handleSave}>Save Schedule</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

export default function SchedulePage() {
  const { toast } = useToast();
  const [currentDate, setCurrentDate] = React.useState(new Date());
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(undefined);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);
  const [isLoadingSchedule, setIsLoadingSchedule] = React.useState(true);

  const [recipes, setRecipes] = React.useState<Recipe[]>([]);
  const [scheduledRecipes, setScheduledRecipes] = React.useState<ScheduledRecipe[]>([]);

  React.useEffect(() => {
    const fetchInitialData = async () => {
        setIsLoading(true);
        try {
            const { recipes: recipesData } = await getRecipes({ disablePagination: true });
            setRecipes(recipesData);
        } catch (error) {
            console.error("Failed to fetch recipes:", error);
            toast({ variant: "destructive", title: "Error", description: "Failed to load recipes." });
        } finally {
            setIsLoading(false);
        }
    };
    fetchInitialData();
  }, [toast]);
  
  React.useEffect(() => {
    const fetchScheduleData = async () => {
        setIsLoadingSchedule(true);
        try {
            const year = getYear(currentDate);
            const month = getMonth(currentDate);
            const scheduleData = await getScheduledRecipesForMonth(year, month);
            setScheduledRecipes(scheduleData);
        } catch (error) {
            console.error("Failed to fetch schedule:", error);
            toast({ variant: "destructive", title: "Error", description: "Failed to load schedule data." });
        } finally {
            setIsLoadingSchedule(false);
        }
    };
    if (!isLoading) {
        fetchScheduleData();
    }
  }, [currentDate, isLoading, toast]);


  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      setSelectedDate(date);
      setIsDialogOpen(true);
    }
  };

  const handleSaveSchedule = async (recipeIds: string[]) => {
    if (!selectedDate) return;

    try {
        await saveScheduledRecipesForDate(selectedDate, recipeIds);
        // Refresh schedule for the current month
        const year = getYear(currentDate);
        const month = getMonth(currentDate);
        const scheduleData = await getScheduledRecipesForMonth(year, month);
        setScheduledRecipes(scheduleData);

        toast({
            title: "Schedule Updated",
            description: `Recipes for ${format(selectedDate, 'PPP')} have been saved.`,
        });
    } catch (error) {
         toast({
            variant: "destructive",
            title: "Save Failed",
            description: "Could not save the schedule.",
        });
    } finally {
        setIsDialogOpen(false);
    }
  };
  
  const recipesForSelectedDate = React.useMemo(() => {
    if (!selectedDate) return [];
    const dateKey = format(selectedDate, 'yyyy-MM-dd');
    return scheduledRecipes.find(s => s.date === dateKey)?.recipeIds || [];
  }, [selectedDate, scheduledRecipes]);


  const DayContent = React.memo(({ date }: { date: Date }) => {
    const dateKey = format(date, 'yyyy-MM-dd');
    const daySchedule = scheduledRecipes.find(s => s.date === dateKey);
    const dayRecipes = daySchedule ? recipes.filter(r => daySchedule.recipeIds.includes(r.id)) : [];

    return (
        <Popover>
            <PopoverTrigger asChild disabled={dayRecipes.length === 0}>
                <div className="h-full w-full flex flex-col">
                    <span className="self-start">{format(date, 'd')}</span>
                    <div className="flex-grow w-full mt-1 overflow-hidden">
                        {dayRecipes.slice(0, 3).map(r => (
                            <Badge key={r.id} variant="secondary" className="w-full text-left block truncate mb-1">
                                {r.name}
                            </Badge>
                        ))}
                        {dayRecipes.length > 3 && (
                            <Badge variant="outline" className="w-full text-left block truncate mt-1">
                                +{dayRecipes.length - 3} more
                            </Badge>
                        )}
                    </div>
                </div>
            </PopoverTrigger>
            {dayRecipes.length > 0 && (
                 <PopoverContent className="w-64 p-2 z-10" onOpenAutoFocus={(e) => e.preventDefault()}>
                    <div className="space-y-1">
                        <p className="font-semibold text-sm mb-2">Recipes for {format(date, 'MMM d')}:</p>
                        {dayRecipes.map(r => (
                            <Badge key={r.id} variant="secondary" className="w-full text-left block truncate mb-1">
                            {r.name}
                            </Badge>
                        ))}
                    </div>
                </PopoverContent>
            )}
        </Popover>
    );
  });
  DayContent.displayName = 'DayContent';

  if (isLoading) {
    return <div className="flex items-center justify-center h-full">
          <Loader2 className="h-8 w-8 animate-spin" />
      </div>;
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle>Recipe Schedule</CardTitle>
              <CardDescription>Plan which recipes will be made on which days.</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" onClick={() => setCurrentDate(subMonths(currentDate, 1))}>
                <ChevronLeft />
              </Button>
              <Select value={String(getMonth(currentDate))} onValueChange={(m) => setCurrentDate(setMonth(currentDate, parseInt(m)))}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue placeholder="Month" />
                </SelectTrigger>
                <SelectContent>
                  {months.map(m => <SelectItem key={m.value} value={String(m.value)}>{m.label}</SelectItem>)}
                </SelectContent>
              </Select>
              <Select value={String(getYear(currentDate))} onValueChange={(y) => setCurrentDate(setYear(currentDate, parseInt(y)))}>
                <SelectTrigger className="w-[100px]">
                  <SelectValue placeholder="Year" />
                </SelectTrigger>
                <SelectContent>
                  {years.map(y => <SelectItem key={y} value={String(y)}>{y}</SelectItem>)}
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon" onClick={() => setCurrentDate(addMonths(currentDate, 1))}>
                <ChevronRight />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
            {isLoadingSchedule ? (
                 <div className="flex items-center justify-center h-[300px]">
                    <Loader2 className="h-8 w-8 animate-spin" />
                </div>
            ) : (
                <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={handleDateSelect}
                    month={currentDate}
                    onMonthChange={setCurrentDate}
                    className="p-0"
                    classNames={{
                        months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
                        month: "space-y-4 w-full",
                        table: "w-full border-collapse space-y-1",
                        head_row: "flex",
                        head_cell:"text-muted-foreground rounded-md w-full font-normal text-[0.8rem]",
                        row: "flex w-full mt-2",
                        cell: "h-24 w-full text-center text-sm p-0 relative [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
                        day: "h-full w-full p-1.5 font-normal aria-selected:opacity-100 flex flex-col items-start justify-start hover:bg-accent rounded-md cursor-pointer",
                        day_selected:"bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                        day_today: "bg-accent text-accent-foreground",
                        day_outside:"text-muted-foreground opacity-50",
                        day_disabled:"text-muted-foreground opacity-50",
                        day_range_middle:"aria-selected:bg-accent aria-selected:text-accent-foreground",
                        day_hidden: "invisible",
                    }}
                    components={{ DayContent }}
                />
            )}
        </CardContent>
      </Card>
      
      <ScheduleDialog 
        isOpen={isDialogOpen} 
        onOpenChange={setIsDialogOpen} 
        date={selectedDate} 
        recipes={recipes}
        scheduledRecipeIds={recipesForSelectedDate}
        onSave={handleSaveSchedule}
        />
    </>
  );
}
