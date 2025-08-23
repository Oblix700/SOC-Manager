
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
import { addRank, updateRank, deleteRank, batchUpdateRankOrder } from '@/lib/firebase/ranks';
import type { Rank } from '@/lib/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PlusCircle, Edit, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

const rankSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Rank name is required.'),
});

type RankFormValues = z.infer<typeof rankSchema>;

function RankDialog({
  rank,
  onSave,
  children,
}: {
  rank?: Rank;
  onSave: (data: Rank) => void;
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const { toast } = useToast();

  const form = useForm<RankFormValues>({
    resolver: zodResolver(rankSchema),
    defaultValues: rank || {
      name: '',
    },
  });

  const onSubmit = async (data: RankFormValues) => {
    try {
        if (rank?.id) {
            await updateRank(rank.id, data);
            onSave({ ...data, id: rank.id, order: rank.order });
             toast({ title: "Success", description: "Rank updated successfully." });
        } else {
            const newRank = await addRank(data);
            onSave(newRank);
            toast({ title: "Success", description: "Rank added successfully." });
        }
        setIsOpen(false);
        form.reset();
    } catch (error) {
        console.error("Failed to save rank:", error);
        toast({ variant: "destructive", title: "Error", description: "Failed to save rank." });
    }
  };
  
  React.useEffect(() => {
    if (isOpen) {
      form.reset(rank || { name: '' });
    }
  }, [isOpen, rank, form]);


  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{rank ? 'Edit' : 'Add'} Rank</DialogTitle>
          <DialogDescription>
            {rank ? 'Update the details of the rank.' : 'Add a new rank.'}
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
                    <Input {...field} placeholder="e.g. Mr" />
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


export function RanksClient({ initialRanks }: { initialRanks: Rank[] }) {
  const [rankList, setRankList] = React.useState<Rank[]>(initialRanks);
  const { toast } = useToast();

  const handleSave = (savedRank: Rank) => {
    setRankList(currentList => {
        const isEditing = currentList.some(r => r.id === savedRank.id);
        let newList;
        if (isEditing) {
            newList = currentList.map(r => (r.id === savedRank.id ? savedRank : r));
        } else {
            newList = [...currentList, savedRank];
        }
        newList.sort((a,b) => a.order - b.order);
        return newList;
    });
  }
  
  const reorderRanks = async (list: Rank[]) => {
      const ranksToUpdate = list.map((rank, index) => ({ id: rank.id, order: index }));
      try {
          await batchUpdateRankOrder(ranksToUpdate);
          toast({ title: "Success", description: "Rank order saved." });
      } catch (error) {
          console.error("Failed to reorder ranks:", error);
          toast({ variant: "destructive", title: "Error", description: "Failed to save new rank order." });
          // Optionally revert optimistic UI update
          setRankList(initialRanks);
      }
  }

  const handleDelete = async (id: string) => {
    if(window.confirm('Are you sure you want to delete this rank?')) {
        try {
            await deleteRank(id);
            const updatedList = rankList.filter(r => r.id !== id);
            setRankList(updatedList);
            await reorderRanks(updatedList); // Re-order after deletion
            toast({ title: "Success", description: "Rank deleted successfully." });
        } catch (error) {
            console.error("Failed to delete rank:", error);
            toast({ variant: "destructive", title: "Error", description: "Failed to delete rank." });
        }
    }
  }
  
  const handleMove = (index: number, direction: 'up' | 'down') => {
      const newRankList = [...rankList];
      const targetIndex = direction === 'up' ? index - 1 : index + 1;

      if (targetIndex < 0 || targetIndex >= newRankList.length) {
          return;
      }
      
      // Swap items
      [newRankList[index], newRankList[targetIndex]] = [newRankList[targetIndex], newRankList[index]];

      // Update local state for immediate UI feedback (optimistic update)
      setRankList(newRankList);

      // Persist the new order to the database
      reorderRanks(newRankList);
  };


  return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Rank Management</CardTitle>
            <CardDescription>
              Add, edit, or delete ranks used for personnel. Use the arrows to change the order.
            </CardDescription>
          </div>
          <RankDialog onSave={handleSave}>
            <Button>
              <PlusCircle className="mr-2" />
              Add Rank
            </Button>
          </RankDialog>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[120px]">Order</TableHead>
                <TableHead>Rank Name</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rankList.map((rank, index) => (
                <TableRow key={rank.id}>
                   <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleMove(index, 'up')}
                            disabled={index === 0}
                        >
                            <ArrowUp className="h-4 w-4" />
                        </Button>
                         <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleMove(index, 'down')}
                            disabled={index === rankList.length - 1}
                        >
                            <ArrowDown className="h-4 w-4" />
                        </Button>
                      </div>
                  </TableCell>
                  <TableCell className="font-medium">{rank.name}</TableCell>
                  <TableCell className="text-right">
                    <RankDialog rank={rank} onSave={handleSave}>
                       <Button variant="ghost" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </RankDialog>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(rank.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
  );
}
