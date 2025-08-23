
"use client";

import * as React from 'react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

const checklistItems = {
    "Course and Student Management": [
        { id: "cs-1", label: "Course CRUD (Create, Read, Update, Delete)", checked: true },
        { id: "cs-2", label: "View Course Program (Table Format)", checked: false },
        { id: "cs-3", label: "Print Course Program to PDF", checked: false },
        { id: "cs-4", label: "View Courses on Calendar", checked: true },
        { id: "cs-5", label: "Enroll Students in Courses", checked: true },
        { id: "cs-6", label: "Track Completed Courses per Student", checked: false },
        { id: "cs-7", label: "Record Exam Results (up to 20 per course)", checked: true },
        { id: "cs-8", label: "Support various assessment types (Written, Practical, etc.)", checked: true },
        { id: "cs-9", label: "Support exam rewrites", checked: false },
        { id: "cs-10", label: "Calculate and store exam score, max score, and percentage", checked: true },
        { id: "cs-11", label: "Manage Personnel Records (CRUD)", checked: true },
    ],
    "Recipe and Stock Management": [
        { id: "rs-1", label: "Link Recipes to Courses", checked: true },
        { id: "rs-2", label: "Recipe includes Category and Ingredients", checked: true },
        { id: "rs-3", label: "Generate Shopping List from Selected Recipes", checked: true },
        { id: "rs-4", label: "Select/Deselect Recipes for Shopping List", checked: true },
        { id: "rs-5", label: "Calculate ingredient quantities based on recipes and packaging", checked: true },
        { id: "rs-6", label: "Allow flexible packaging size selection", checked: true },
        { id: "rs-7", label: "Recalculate quantities when packaging changes", checked: true },
        { id: "rs-8", label: "Track stock: Ordered", checked: false },
        { id: "rs-9", label: "Track stock: Received", checked: true },
        { id: "rs-10", label: "Track stock: Issued to Kitchen", checked: true },
        { id: "rs-11", label: "Track stock: Remaining Stock Levels", checked: true },
        { id: "rs-12", label: "Perform End-of-Course Stocktaking", checked: false },
        { id: "rs-13", label: "Maintain full stock movement history", checked: false },
    ],
    "Data Management, UI/UX, and Technical Requirements": [
        { id: "dm-1", label: "Store and retrieve student records, courses, and results", checked: true },
        { id: "dm-2", label: "Store and retrieve exam histories", checked: false },
        { id: "dm-3", label: "Store and retrieve stock movements", checked: false },
        { id: "dm-4", label: "Full CRUD for all data entities", checked: true },
        { id: "ui-1", label: "Responsive Design for Tablet and PC", checked: true },
        { id: "ui-2", label: "Tablet-Optimized: Large buttons, clean interface", checked: true },
        { id: "ui-3", label: "PC-Optimized: Full dashboards, advanced tools", checked: true },
        { id: "tr-1", label: "Role-based access control (Admin, Instructor, Student)", checked: true },
        { id: "tr-2", label: "Secure login system", checked: true },
    ],
};

type ChecklistCategory = keyof typeof checklistItems;

export default function ProjectChecklistPage() {
    
    // Use a map to store the checked state for persistence across renders
    const [checkedState, setCheckedState] = React.useState(() => {
        const initialState = new Map<string, boolean>();
        Object.values(checklistItems).flat().forEach(item => {
            initialState.set(item.id, item.checked);
        });
        return initialState;
    });

    const handleCheckedChange = (id: string, checked: boolean) => {
        setCheckedState(new Map(checkedState.set(id, checked)));
    };

    const calculateProgress = (category: ChecklistCategory) => {
        const items = checklistItems[category];
        const completedItems = items.filter(item => checkedState.get(item.id)).length;
        const totalItems = items.length;
        return totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Project Development Checklist</CardTitle>
                <CardDescription>
                    A comprehensive checklist to track the development progress against the App Objective Overview.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Accordion type="multiple" defaultValue={Object.keys(checklistItems)} className="w-full">
                    {Object.entries(checklistItems).map(([category, items]) => {
                        const progress = calculateProgress(category as ChecklistCategory);
                        return (
                            <AccordionItem value={category} key={category}>
                                <AccordionTrigger>
                                    <div className="flex justify-between w-full pr-4 items-center">
                                        <span className="font-headline text-lg">{category}</span>
                                        <div className="flex items-center gap-2">
                                            <progress value={progress} max="100" className="w-32 h-2 [&::-webkit-progress-bar]:rounded-lg [&::-webkit-progress-value]:rounded-lg [&::-webkit-progress-bar]:bg-slate-300 [&::-webkit-progress-value]:bg-primary [&::-moz-progress-bar]:bg-primary"></progress>
                                            <span className="text-sm font-bold text-muted-foreground">{progress}%</span>
                                        </div>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent>
                                    <div className="space-y-4 pl-4 pt-2">
                                        {items.map(item => (
                                            <div className="flex items-center space-x-3" key={item.id}>
                                                <Checkbox
                                                    id={item.id}
                                                    checked={checkedState.get(item.id)}
                                                    onCheckedChange={(checked) => handleCheckedChange(item.id, !!checked)}
                                                />
                                                <Label htmlFor={item.id} className={cn("text-base", checkedState.get(item.id) && "line-through text-muted-foreground")}>
                                                    {item.label}
                                                </Label>
                                            </div>
                                        ))}
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        );
                    })}
                </Accordion>
            </CardContent>
        </Card>
    );
}
