
"use client";

import * as React from 'react';
import { MainLayout } from '@/components/main-layout';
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { getIngredients, updateIngredient } from '@/lib/firebase/ingredients';
import { getUoms } from '@/lib/firebase/uoms';
import type { IngredientAdmin, PackSize, UnitOfMeasure } from '@/lib/types';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PlusCircle, Settings, Trash2, Loader2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useToast } from "@/hooks/use-toast";

const packSizeSchema = z.object({
  size: z.coerce.number().min(0.01, "Size must be greater than 0"),
  uom: z.string().min(1, "UOM is required"),
  remarks: z.string().optional(),
});

const packagingSchema = z.object({
  ingredientId: z.string(),
  packSizes: z.array(packSizeSchema),
});

type PackagingFormValues = z.infer<typeof packagingSchema>;

function PackagingDialog({
  ingredient,
  onSave,
  children,
  uomList
}: {
  ingredient: IngredientAdmin;
  onSave: (ingredientId: string, packSizes: PackSize[]) => void;
  children: React.ReactNode;
  uomList: UnitOfMeasure[];
}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const { toast } = useToast();

  const form = useForm<PackagingFormValues>({
    resolver: zodResolver(packagingSchema),
    defaultValues: {
      ingredientId: ingredient.id,
      packSizes: ingredient.packSizes || [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "packSizes",
  });

  const onSubmit = async (data: PackagingFormValues) => {
    try {
      await updateIngredient(data.ingredientId, { packSizes: data.packSizes });
      onSave(data.ingredientId, data.packSizes);
      toast({ title: "Success", description: `Packaging for "${ingredient.name}" updated.` });
      setIsOpen(false);
    } catch (error) {
      console.error("Failed to save packaging:", error);
      toast({ variant: "destructive", title: "Error", description: "Failed to save packaging." });
    }
  };
  
  React.useEffect(() => {
    if (isOpen) {
      form.reset({
        ingredientId: ingredient.id,
        packSizes: ingredient.packSizes || [],
      });
    }
  }, [isOpen, ingredient, form]);


  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Manage Packaging for {ingredient.name}</DialogTitle>
          <DialogDescription>
            Add, edit, or remove packaging sizes for this ingredient.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
            <div className="space-y-4">
                {fields.map((field, index) => (
                    <div key={field.id} className="grid grid-cols-12 gap-2 items-end">
                        <FormField control={form.control} name={`packSizes.${index}.size`} render={({ field }) => (
                            <FormItem className="col-span-3"><FormLabel>Size</FormLabel><FormControl><Input type="number" step="0.01" {...field} /></FormControl><FormMessage /></FormItem>
                        )}/>
                        <FormField control={form.control} name={`packSizes.${index}.uom`} render={({ field }) => (
                            <FormItem className="col-span-3"><FormLabel>UOM</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                                    <SelectContent>{uomList.map(u => <SelectItem key={u.id} value={u.abbreviation as string}>{u.name} ({u.abbreviation})</SelectItem>)}</SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}/>
                        <FormField control={form.control} name={`packSizes.${index}.remarks`} render={({ field }) => (
                            <FormItem className="col-span-5"><FormLabel>Remarks</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                        )}/>
                        <Button type="button" variant="ghost" size="icon" className="col-span-1" onClick={() => remove(index)}><Trash2 className="h-4 w-4"/></Button>
                    </div>
                ))}
            </div>
            <Button type="button" variant="outline" size="sm" className="mt-2 w-fit" onClick={() => append({ size: 1, uom: 'each', remarks: '' })}>
                <PlusCircle className="mr-2 h-4 w-4"/> Add Size
            </Button>
            <DialogFooter className="mt-4">
              <DialogClose asChild><Button type="button" variant="outline">Cancel</Button></DialogClose>
              <Button type="submit">Save Changes</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}


export default function PackagingPage() {
  const [ingredientList, setIngredientList] = React.useState<IngredientAdmin[]>([]);
  const [uomList, setUomList] = React.useState<UnitOfMeasure[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const { toast } = useToast();

  React.useEffect(() => {
    const fetchInitialData = async () => {
        try {
            const [ingredientsData, uomsData] = await Promise.all([getIngredients(), getUoms()]);
            setIngredientList(ingredientsData);
            setUomList(uomsData);
        } catch (error) {
            console.error("Failed to fetch initial data:", error);
            toast({ variant: "destructive", title: "Error", description: "Failed to load initial data." });
        } finally {
            setIsLoading(false);
        }
    };
    fetchInitialData();
  }, [toast]);

  const handleSave = (ingredientId: string, packSizes: PackSize[]) => {
    setIngredientList(prevList => {
      return prevList.map(ingredient => 
        ingredient.id === ingredientId 
          ? { ...ingredient, packSizes: packSizes } 
          : ingredient
      );
    });
  };
  
  if (isLoading) {
    return <MainLayout>
        <div className="flex items-center justify-center h-full">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>
    </MainLayout>;
  }

  return (
    <MainLayout>
      <Card>
        <CardHeader>
          <CardTitle>Packaging Size Management</CardTitle>
          <CardDescription>
            Define the available packaging sizes for each master ingredient.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ingredient Name</TableHead>
                <TableHead>Available Packaging Sizes</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ingredientList.map((ingredient) => (
                <TableRow key={ingredient.id}>
                  <TableCell className="font-medium">{ingredient.name}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-2">
                        {ingredient.packSizes && ingredient.packSizes.length > 0 ? (
                            ingredient.packSizes.map((ps, i) => (
                                <Badge key={i} variant="secondary">
                                    {ps.size} {ps.uom} {ps.remarks && `(${ps.remarks})`}
                                </Badge>
                            ))
                        ) : (
                            <span className="text-muted-foreground text-sm">No sizes defined</span>
                        )}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <PackagingDialog ingredient={ingredient} onSave={handleSave} uomList={uomList}>
                       <Button>
                        <Settings className="mr-2 h-4 w-4" />
                        Manage
                      </Button>
                    </PackagingDialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </MainLayout>
  );
}
