
"use client";

import * as React from 'react';
import { MainLayout } from '@/components/main-layout';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    CardFooter,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { getIngredientCategories } from '@/lib/firebase/ingredient-categories';
import type { Course, Recipe, RecipeIngredient, IngredientAdmin, UOM, PackSize, IngredientCategory } from '@/lib/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ArrowLeft, ArrowRight, Package, RefreshCw, Loader2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { getIngredients } from '@/lib/firebase/ingredients';
import { getCourses } from '@/lib/firebase/courses';
import { getRecipes } from '@/lib/firebase/recipes';

const requirementSchema = z.object({
  courseId: z.string().min(1, 'Please select a course.'),
  courseNumber: z.string().min(1, 'Please enter a unique course number.'),
  studentCount: z.coerce.number().int().min(1, 'Number of students must be at least 1.'),
});

type RequirementFormValues = z.infer<typeof requirementSchema>;

type Stage = 'details' | 'recipes' | 'requirements';

interface RequirementLine {
  ingredientId: string;
  ingredientName: string;
  categoryId: string;
  categoryName: string;
  totalRequired: number;
  uom: UOM | (string & {});
  selectedPack: PackSize;
  qtyToBuy: number;
}

export default function DetermineRequirementPage() {
    const { toast } = useToast();
    const [stage, setStage] = React.useState<Stage>('details');
    const [courses, setCourses] = React.useState<Course[]>([]);
    const [recipes, setRecipes] = React.useState<Recipe[]>([]);
    const [ingredients, setIngredients] = React.useState<IngredientAdmin[]>([]);
    const [ingredientCategories, setIngredientCategories] = React.useState<IngredientCategory[]>([]);
    const [isLoading, setIsLoading] = React.useState(true);

    const [selectedCourse, setSelectedCourse] = React.useState<Course | null>(null);
    const [courseNumber, setCourseNumber] = React.useState<string>('');
    const [studentCount, setStudentCount] = React.useState<number>(0);
    const [selectedRecipeIds, setSelectedRecipeIds] = React.useState<string[]>([]);
    
    const [requirementLines, setRequirementLines] = React.useState<RequirementLine[]>([]);
    const [isDirty, setIsDirty] = React.useState(false);

    const requirementForm = useForm<RequirementFormValues>({
        resolver: zodResolver(requirementSchema),
        defaultValues: { courseId: '', courseNumber: '', studentCount: 1 },
    });

    React.useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const [categoriesData, ingredientsData, coursesData, recipesData] = await Promise.all([
                  getIngredientCategories(),
                  getIngredients(),
                  getCourses(),
                  getRecipes(),
                ]);
                setIngredientCategories(categoriesData);
                setIngredients(ingredientsData);
                setCourses(coursesData);
                setRecipes(recipesData);
            } catch (error) {
                console.error('Failed to fetch initial data:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchInitialData();
    }, []);

    const handleRequirementSubmit = (values: RequirementFormValues) => {
        const course = courses.find(c => c.id === values.courseId);
        if (course) {
            setSelectedCourse(course);
            setStudentCount(values.studentCount);
            setCourseNumber(values.courseNumber);
            setStage('recipes');
        }
    };
    
    const courseRecipes = React.useMemo(() => {
        if (!selectedCourse) return [];
        return recipes.filter(recipe => recipe.courseIds?.includes(selectedCourse.id));
    }, [selectedCourse, recipes]);
    
    const groupedCourseRecipes = React.useMemo(() => {
        const grouped = courseRecipes.reduce((acc, recipe) => {
            const categoryName = recipe.category.name;
            if (!acc[categoryName]) {
                acc[categoryName] = [];
            }
            acc[categoryName].push(recipe);
            return acc;
        }, {} as Record<string, Recipe[]>);

        return Object.entries(grouped).sort(([a], [b]) => a.localeCompare(b));
    }, [courseRecipes]);

    const handleSelectAllRecipes = (checked: boolean) => {
        if (checked) {
            setSelectedRecipeIds(courseRecipes.map(r => r.id));
        } else {
            setSelectedRecipeIds([]);
        }
    };

    const handleRecipeSelectionChange = (recipeId: string, checked: boolean) => {
        setSelectedRecipeIds(prev =>
            checked ? [...prev, recipeId] : prev.filter(id => id !== recipeId)
        );
    };
    
    const aggregateIngredients = (selectedRecipeIds: string[], studentCount: number): Map<string, { total: number; uom: UOM | (string & {}) }> => {
        const ingredientTotals = new Map<string, { total: number; uom: UOM | (string & {}) }>();

        function processRecipe(recipe: Recipe, multiplier: number) {
            recipe.ingredients.forEach(ing => {
                if (ing.type === 'recipe') {
                    const subRecipe = recipes.find(r => r.id === ing.id);
                    if (subRecipe) {
                        processRecipe(subRecipe, multiplier * ing.quantity);
                    }
                } else {
                    const existing = ingredientTotals.get(ing.id);
                    if (existing) {
                        // This simple aggregation assumes UOMs are the same. A real implementation would need a conversion system.
                        existing.total += ing.quantity * multiplier;
                    } else {
                        ingredientTotals.set(ing.id, { total: ing.quantity * multiplier, uom: ing.uom });
                    }
                }
            });
        }
        
        const selectedRecipes = recipes.filter(r => selectedRecipeIds.includes(r.id));
        selectedRecipes.forEach(recipe => processRecipe(recipe, studentCount));

        return ingredientTotals;
    };
    
    const determineBestPackaging = (ingredient: IngredientAdmin, requiredQty: number): { recommendedPack: PackSize, qtyToBuy: number } => {
        const defaultPack: PackSize = { size: 1, uom: 'each' };
        if (!ingredient.packSizes || ingredient.packSizes.length === 0) {
            return { recommendedPack: defaultPack, qtyToBuy: Math.ceil(requiredQty) };
        }

        const suitablePacks = ingredient.packSizes.filter(p => p.size >= requiredQty);
        let bestPack: PackSize;

        if (suitablePacks.length > 0) {
            bestPack = suitablePacks.sort((a, b) => a.size - b.size)[0];
        } else {
            bestPack = [...ingredient.packSizes].sort((a, b) => b.size - a.size)[0];
        }
        
        const qtyToBuy = Math.ceil(requiredQty / bestPack.size);
        
        return { recommendedPack: bestPack, qtyToBuy };
    }

    const calculateRequirements = () => {
        const aggregated = aggregateIngredients(selectedRecipeIds, studentCount);
        const finalLines: RequirementLine[] = [];

        aggregated.forEach((value, key) => {
            const ingredient = ingredients.find(i => i.id === key);
            if (ingredient) {
                const category = ingredientCategories.find(c => c.id === ingredient.categoryId);
                const { recommendedPack, qtyToBuy } = determineBestPackaging(ingredient, value.total);
                finalLines.push({
                    ingredientId: ingredient.id,
                    ingredientName: ingredient.name,
                    categoryId: ingredient.categoryId,
                    categoryName: category?.name || 'Uncategorized',
                    totalRequired: value.total,
                    uom: value.uom,
                    selectedPack: recommendedPack,
                    qtyToBuy,
                });
            }
        });
        
        finalLines.sort((a, b) => a.categoryName.localeCompare(b.categoryName) || a.ingredientName.localeCompare(b.ingredientName));
        setRequirementLines(finalLines);
    }
    
    const handleGenerateRequirement = () => {
        calculateRequirements();
        setIsDirty(false);
        setStage('requirements');
    }

    const handlePackagingChange = (ingredientId: string, newPackSize: string) => {
        setRequirementLines(prevLines => {
            return prevLines.map(line => {
                if (line.ingredientId === ingredientId) {
                    const ingredient = ingredients.find(i => i.id === ingredientId);
                    const newPack = ingredient?.packSizes?.find(p => `${p.size}-${p.uom}` === newPackSize);
                    if (newPack) {
                        return { ...line, selectedPack: newPack };
                    }
                }
                return line;
            });
        });
        setIsDirty(true);
    };

    const handleRecalculate = () => {
        setRequirementLines(prevLines => {
            return prevLines.map(line => {
                const newQtyToBuy = Math.ceil(line.totalRequired / line.selectedPack.size);
                return { ...line, qtyToBuy: newQtyToBuy };
            });
        });
        setIsDirty(false);
        toast({
            title: "Quantities Recalculated",
            description: "The 'QTY to Buy' has been updated based on your packaging selections.",
        });
    }

    const handleSave = () => {
        if (isDirty) {
            toast({
                variant: "destructive",
                title: "Unsaved Changes",
                description: "Please recalculate quantities before saving.",
            });
            return;
        }
        // In a real app, you would save this to Firestore.
        console.log("Saving Requirement:", {
            course: selectedCourse,
            courseNumber,
            studentCount,
            lines: requirementLines
        });
        toast({
            title: "Requirement Saved",
            description: `The requirement for ${selectedCourse?.name} (${courseNumber}) has been saved.`,
        });
    }

    const groupedRequirementLines = React.useMemo(() => {
        return requirementLines.reduce((acc, line) => {
            const { categoryName } = line;
            if (!acc[categoryName]) {
                acc[categoryName] = [];
            }
            acc[categoryName].push(line);
            return acc;
        }, {} as Record<string, RequirementLine[]>);
    }, [requirementLines]);

    if (isLoading) {
        return <MainLayout>
             <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        </MainLayout>;
    }

    if (stage === 'recipes') {
        return (
            <MainLayout>
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                             <Button variant="outline" size="icon" onClick={() => setStage('details')}>
                                <ArrowLeft className="h-4 w-4" />
                            </Button>
                            <div>
                                <CardTitle>Step 2: Select Recipes</CardTitle>
                                <CardDescription>
                                    Choose recipes from {selectedCourse?.name} ({courseNumber}) for {studentCount} students.
                                </CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {courseRecipes.length > 0 ? (
                            <>
                                <div className="flex items-center space-x-2 border-b pb-4 mb-4">
                                    <Checkbox
                                        id="select-all"
                                        onCheckedChange={(checked) => handleSelectAllRecipes(!!checked)}
                                        checked={selectedRecipeIds.length === courseRecipes.length && courseRecipes.length > 0}
                                    />
                                    <label htmlFor="select-all" className="text-sm font-medium">
                                        Select All / Deselect All
                                    </label>
                                </div>
                                <ScrollArea className="h-72">
                                     {groupedCourseRecipes.map(([categoryName, recipes]) => (
                                        <div key={categoryName} className="mb-4">
                                            <h3 className="font-semibold text-md mb-2 sticky top-0 bg-background py-1">{categoryName}</h3>
                                            <div className="pl-4 border-l">
                                                {recipes.map(recipe => (
                                                    <div key={recipe.id} className="flex items-center space-x-2 mb-2 p-2 rounded-md hover:bg-accent">
                                                        <Checkbox
                                                            id={recipe.id}
                                                            checked={selectedRecipeIds.includes(recipe.id)}
                                                            onCheckedChange={(checked) => handleRecipeSelectionChange(recipe.id, !!checked)}
                                                        />
                                                        <label htmlFor={recipe.id} className="text-sm font-medium">
                                                            {recipe.name}
                                                        </label>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                     ))}
                                </ScrollArea>
                            </>
                        ) : (
                             <div className="text-center text-muted-foreground py-12">
                                <p>There are no recipes assigned to this course.</p>
                                <Button variant="link" onClick={() => setStage('details')}>Go Back</Button>
                            </div>
                        )}
                    </CardContent>
                    {courseRecipes.length > 0 && (
                        <CardFooter>
                             <Button onClick={handleGenerateRequirement} disabled={selectedRecipeIds.length === 0}>
                                Generate Requirement <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </CardFooter>
                    )}
                </Card>
            </MainLayout>
        )
    }

    if (stage === 'requirements') {
         return (
            <MainLayout>
                 <Card>
                    <CardHeader>
                        <div className="flex items-center gap-4">
                             <Button variant="outline" size="icon" onClick={() => setStage('recipes')}>
                                <ArrowLeft className="h-4 w-4" />
                            </Button>
                            <div>
                                <CardTitle>Step 3: Generated Requirement</CardTitle>
                                <CardDescription>
                                   Course: <span className="font-semibold">{selectedCourse?.name}</span> | 
                                   Course Number: <span className="font-semibold">{courseNumber}</span>
                                </CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Ingredient</TableHead>
                                    <TableHead>Total Requirement</TableHead>
                                    <TableHead className="w-[250px]">Packaging</TableHead>
                                    <TableHead className="text-right">QTY to Buy</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {Object.entries(groupedRequirementLines).map(([categoryName, lines]) => (
                                   <React.Fragment key={categoryName}>
                                        <TableRow className="bg-muted/50 hover:bg-muted/50">
                                            <TableCell colSpan={4} className="font-semibold">
                                                {categoryName}
                                            </TableCell>
                                        </TableRow>
                                        {lines.map(line => {
                                            const ingredient = ingredients.find(i => i.id === line.ingredientId);
                                            return (
                                                <TableRow key={line.ingredientId}>
                                                    <TableCell className="font-medium">{line.ingredientName}</TableCell>
                                                    <TableCell>{line.totalRequired.toFixed(2)} {line.uom}</TableCell>
                                                    <TableCell>
                                                        <Select
                                                            value={`${line.selectedPack.size}-${line.selectedPack.uom}`}
                                                            onValueChange={(value) => handlePackagingChange(line.ingredientId, value)}
                                                        >
                                                            <SelectTrigger>
                                                                <SelectValue placeholder="Select packaging..." />
                                                            </SelectTrigger>
                                                            <SelectContent>
                                                                {ingredient?.packSizes?.map((pack, index) => (
                                                                    <SelectItem key={index} value={`${pack.size}-${pack.uom}`}>
                                                                        {pack.size} {pack.uom} {pack.remarks && `(${pack.remarks})`}
                                                                    </SelectItem>
                                                                ))}
                                                            </SelectContent>
                                                        </Select>
                                                    </TableCell>
                                                    <TableCell className="text-right font-bold text-lg">{line.qtyToBuy}</TableCell>
                                                </TableRow>
                                            );
                                        })}
                                   </React.Fragment>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                    <CardFooter className="justify-end gap-2">
                        {isDirty && (
                            <Button variant="secondary" onClick={handleRecalculate}>
                                <RefreshCw className="mr-2 h-4 w-4" />
                                Recalculate
                            </Button>
                        )}
                         <Button variant="outline" onClick={handleSave}>
                            Save Requirement
                        </Button>
                         <Button>
                            Generate Shopping List
                        </Button>
                    </CardFooter>
                </Card>
            </MainLayout>
        )
    }

    return (
        <MainLayout>
            <Card className="max-w-xl mx-auto">
                <CardHeader>
                    <CardTitle>Step 1: Determine Requirement</CardTitle>
                    <CardDescription>
                        Select a course and enter the number of students to begin.
                    </CardDescription>
                </CardHeader>
                <Form {...requirementForm}>
                    <form onSubmit={requirementForm.handleSubmit(handleRequirementSubmit)}>
                        <CardContent className="space-y-4">
                            <FormField
                                control={requirementForm.control}
                                name="courseId"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Course</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select a course..." />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {courses.map(course => (
                                                    <SelectItem key={course.id} value={course.id}>{course.name}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={requirementForm.control}
                                name="courseNumber"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Course Number</FormLabel>
                                        <FormControl>
                                            <Input placeholder="e.g., CC-2024-01" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={requirementForm.control}
                                name="studentCount"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Number of Students</FormLabel>
                                        <FormControl>
                                            <Input type="number" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </CardContent>
                        <CardFooter>
                            <Button type="submit" className="ml-auto">
                                Next: Select Recipes <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </CardFooter>
                    </form>
                </Form>
            </Card>
        </MainLayout>
    );
}
