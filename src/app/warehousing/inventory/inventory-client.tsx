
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { updateIngredient } from '@/lib/firebase/ingredients';
import type { IngredientAdmin, UnitOfMeasure, PackSize } from '@/lib/types';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Search, Save, AlertTriangle } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { getIngredientCategories } from '@/lib/firebase/ingredient-categories';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

// We extend IngredientAdmin to include properties that might not be on every document in the DB
interface InventoryIngredient extends IngredientAdmin {
    stock: number;
    reorderLevel: number;
    uom: string;
}

export function InventoryClient({ initialIngredients, initialUoms }: { initialIngredients: IngredientAdmin[], initialUoms: UnitOfMeasure[] }) {
    const { toast } = useToast();
    const [ingredients, setIngredients] = React.useState<InventoryIngredient[]>(
        initialIngredients.map(ing => ({
            ...ing,
            stock: ing.stock || 0,
            reorderLevel: ing.reorderLevel || 0,
            uom: ing.uom || 'each',
        }))
    );
    const [searchTerm, setSearchTerm] = React.useState('');
    const [dirtyRows, setDirtyRows] = React.useState<Set<string>>(new Set());

    const handleInputChange = (id: string, field: 'stock' | 'reorderLevel' | 'uom', value: string | number) => {
        setIngredients(prev =>
            prev.map(ing =>
                ing.id === id ? { ...ing, [field]: value } : ing
            )
        );
        setDirtyRows(prev => new Set(prev).add(id));
    };

    const handleSave = async (ingredientId: string) => {
        const ingredientToSave = ingredients.find(ing => ing.id === ingredientId);
        if (!ingredientToSave) return;

        try {
            const { id, name, categoryId, packSizes, ...stockData } = ingredientToSave;
            await updateIngredient(id, stockData);
            setDirtyRows(prev => {
                const newSet = new Set(prev);
                newSet.delete(ingredientId);
                return newSet;
            });
            toast({
                title: "Success",
                description: `Stock updated for ${ingredientToSave.name}.`
            });
        } catch (error) {
            console.error("Failed to save stock data:", error);
            toast({
                variant: "destructive",
                title: "Error",
                description: "Failed to update stock information."
            });
        }
    };
    
    const filteredIngredients = React.useMemo(() => {
        return ingredients
          .filter(ingredient => 
            ingredient.name.toLowerCase().includes(searchTerm.toLowerCase())
          ).sort((a,b) => a.name.localeCompare(b.name));
      }, [ingredients, searchTerm]);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Inventory & Stock Management</CardTitle>
                <CardDescription>
                    View and manage stock levels for all master ingredients.
                </CardDescription>
                 <div className="mt-4 flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search by ingredient name..."
                            className="pl-8 sm:w-full"
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="border rounded-lg">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Ingredient</TableHead>
                                <TableHead className="w-[150px]">Stock on Hand</TableHead>
                                <TableHead className="w-[150px]">Reorder Level</TableHead>
                                <TableHead className="w-[150px]">Unit</TableHead>
                                <TableHead className="w-[100px] text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                             {filteredIngredients.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center h-24">No ingredients found.</TableCell>
                                </TableRow>
                             ) : (
                                filteredIngredients.map(ingredient => {
                                    const isLowStock = ingredient.stock <= ingredient.reorderLevel && ingredient.reorderLevel > 0;
                                    return (
                                        <TableRow key={ingredient.id} className={cn(isLowStock && "bg-destructive/10 hover:bg-destructive/20")}>
                                            <TableCell className="font-medium">
                                                <div className="flex items-center gap-2">
                                                    {isLowStock && <AlertTriangle className="h-4 w-4 text-destructive" />}
                                                    {ingredient.name}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Input
                                                    type="number"
                                                    value={ingredient.stock}
                                                    onChange={e => handleInputChange(ingredient.id, 'stock', Number(e.target.value))}
                                                    className="w-full"
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <Input
                                                    type="number"
                                                    value={ingredient.reorderLevel}
                                                    onChange={e => handleInputChange(ingredient.id, 'reorderLevel', Number(e.target.value))}
                                                    className="w-full"
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <Select value={ingredient.uom} onValueChange={(value) => handleInputChange(ingredient.id, 'uom', value)}>
                                                    <SelectTrigger>
                                                        <SelectValue />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {initialUoms.map(uom => (
                                                            <SelectItem key={uom.id} value={uom.abbreviation}>{uom.abbreviation}</SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button
                                                    size="sm"
                                                    onClick={() => handleSave(ingredient.id)}
                                                    disabled={!dirtyRows.has(ingredient.id)}
                                                >
                                                    <Save className="mr-2 h-4 w-4" />
                                                    Save
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    )
                                })
                            )}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    );
}
