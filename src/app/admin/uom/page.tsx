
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
import { getUoms, addUom, updateUom, deleteUom } from '@/lib/firebase/uoms';
import type { UnitOfMeasure } from '@/lib/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

const uomSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Name is required.'),
  abbreviation: z.string().min(1, 'Abbreviation is required.'),
});

type UomFormValues = z.infer<typeof uomSchema>;

function UomDialog({
  uom,
  onSave,
  children,
}: {
  uom?: UnitOfMeasure;
  onSave: (data: UnitOfMeasure) => void;
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const { toast } = useToast();

  const form = useForm<UomFormValues>({
    resolver: zodResolver(uomSchema),
    defaultValues: uom || {
      name: '',
      abbreviation: '',
    },
  });

  const onSubmit = async (data: UomFormValues) => {
    try {
      const abbreviation = data.abbreviation as UnitOfMeasure['abbreviation'];
      const uomData = { ...data, abbreviation };
      
      if (uom?.id) {
        await updateUom(uom.id, uomData);
        onSave({ ...uomData, id: uom.id });
        toast({ title: "Success", description: "UOM updated successfully." });
      } else {
        const newUom = await addUom(uomData);
        onSave(newUom);
        toast({ title: "Success", description: "UOM added successfully." });
      }
      setIsOpen(false);
      form.reset();
    } catch (error) {
      console.error("Failed to save UOM:", error);
      toast({ variant: "destructive", title: "Error", description: "Failed to save UOM." });
    }
  };
  
  React.useEffect(() => {
    if (isOpen) {
      form.reset(uom || {
        name: '',
        abbreviation: '',
      });
    }
  }, [isOpen, uom, form]);


  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{uom ? 'Edit' : 'Add'} Unit of Measure</DialogTitle>
          <DialogDescription>
            {uom ? 'Update the details of the unit of measure.' : 'Add a new unit of measure.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="e.g. Kilogram" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="abbreviation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Abbreviation</FormLabel>
                   <FormControl>
                    <Input {...field} placeholder="e.g. kg" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Save</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}


export default function UomPage() {
  const [uomList, setUomList] = React.useState<UnitOfMeasure[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const { toast } = useToast();

  const fetchUoms = React.useCallback(async () => {
    try {
        setIsLoading(true);
        const uoms = await getUoms();
        setUomList(uoms);
    } catch (error) {
        console.error("Failed to fetch UOMs:", error);
        toast({ variant: "destructive", title: "Error", description: "Could not fetch UOMs." });
    } finally {
        setIsLoading(false);
    }
  }, [toast]);
  
  React.useEffect(() => {
    fetchUoms();
  }, [fetchUoms]);

  const handleSave = (savedUom: UnitOfMeasure) => {
    setUomList(prevList => {
      const isEditing = prevList.some(u => u.id === savedUom.id);
      if (isEditing) {
        return prevList.map(u => u.id === savedUom.id ? savedUom : u);
      } else {
        return [...prevList, savedUom].sort((a, b) => a.name.localeCompare(b.name));
      }
    });
  }

  const handleDelete = async (id: string) => {
    if(window.confirm('Are you sure you want to delete this unit of measure?')) {
        try {
            await deleteUom(id);
            setUomList(prevList => prevList.filter(u => u.id !== id));
            toast({ title: "Success", description: "UOM deleted successfully." });
        } catch(error) {
            console.error("Failed to delete UOM:", error);
            toast({ variant: "destructive", title: "Error", description: "Failed to delete UOM." });
        }
    }
  }

  if (isLoading) {
    return <MainLayout><div>Loading units of measure...</div></MainLayout>;
  }

  return (
    <MainLayout>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Unit of Measure Management</CardTitle>
            <CardDescription>
              Add, edit, or delete units of measure used in recipes and inventory.
            </CardDescription>
          </div>
          <UomDialog onSave={handleSave}>
            <Button>
              <PlusCircle className="mr-2" />
              Add UOM
            </Button>
          </UomDialog>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Abbreviation</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {uomList.map((uom) => (
                <TableRow key={uom.id}>
                  <TableCell className="font-medium">{uom.name}</TableCell>
                  <TableCell>{uom.abbreviation}</TableCell>
                  <TableCell className="text-right">
                    <UomDialog uom={uom} onSave={handleSave}>
                       <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </UomDialog>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(uom.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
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
