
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
import { allCourses, allRecipes } from '@/lib/data';
import type { Course, Recipe } from '@/lib/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

const requirementSchema = z.object({
  courseId: z.string().min(1, 'Please select a course.'),
  studentCount: z.coerce.number().int().min(1, 'Number of students must be at least 1.'),
});

type RequirementFormValues = z.infer<typeof requirementSchema>;

type Stage = 'details' | 'recipes' | 'requirements';

export default function DetermineRequirementPage() {
    const [stage, setStage] = React.useState<Stage>('details');
    const [courses, setCourses] = React.useState<Course[]>(allCourses);
    const [recipes, setRecipes] = React.useState<Recipe[]>(allRecipes);

    const [selectedCourse, setSelectedCourse] = React.useState<Course | null>(null);
    const [studentCount, setStudentCount] = React.useState<number>(0);
    const [selectedRecipeIds, setSelectedRecipeIds] = React.useState<string[]>([]);

    const requirementForm = useForm<RequirementFormValues>({
        resolver: zodResolver(requirementSchema),
        defaultValues: { courseId: '', studentCount: 1 },
    });

    const handleRequirementSubmit = (values: RequirementFormValues) => {
        const course = courses.find(c => c.id === values.courseId);
        if (course) {
            setSelectedCourse(course);
            setStudentCount(values.studentCount);
            setStage('recipes');
        }
    };
    
    const courseRecipes = React.useMemo(() => {
        if (!selectedCourse) return [];
        return recipes.filter(r => r.courseIds.includes(selectedCourse.id));
    }, [selectedCourse, recipes]);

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
    
    const handleGenerateRequirement = () => {
        // This will eventually compute the consolidated ingredients
        console.log("Generating requirements for:", {
            courseId: selectedCourse?.id,
            studentCount,
            recipeIds: selectedRecipeIds
        });
        // For now, we'll just move to the next stage placeholder
        setStage('requirements');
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
                                    Choose recipes from {selectedCourse?.name} for {studentCount} students.
                                </CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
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
                             {courseRecipes.map(recipe => (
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
                        </ScrollArea>
                    </CardContent>
                    <CardFooter>
                         <Button onClick={handleGenerateRequirement} disabled={selectedRecipeIds.length === 0}>
                            Generate Requirement <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </CardFooter>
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
                                   Here are the consolidated ingredients. You can adjust packaging before generating the final shopping list.
                                </CardDescription>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p>Ingredient calculation and packaging selection grid will be built here.</p>
                    </CardContent>
                    <CardFooter>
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
