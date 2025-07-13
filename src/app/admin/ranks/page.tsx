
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
import { allRanks } from '@/lib/data';
import type { Rank } from '@/lib/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';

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

  const form = useForm<RankFormValues>({
    resolver: zodResolver(rankSchema),
    defaultValues: rank || {
      name: '',
    },
  });

  const onSubmit = (data: RankFormValues) => {
    const id = rank?.id || `new-${Date.now()}`;
    onSave({ ...data, id });
    setIsOpen(false);
    form.reset();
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


export default function RanksPage() {
  const [rankList, setRankList] = React.useState<Rank[]>([]);
  const [isLoaded, setIsLoaded] = React.useState(false);

  React.useEffect(() => {
    try {
      const storedRanks = localStorage.getItem('ranks');
      if (storedRanks) {
        setRankList(JSON.parse(storedRanks));
      } else {
        setRankList(allRanks);
      }
    } catch (error) {
      console.error("Failed to parse ranks from localStorage", error);
      setRankList(allRanks);
    }
    setIsLoaded(true);
  }, []);

  React.useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('ranks', JSON.stringify(rankList));
    }
  }, [rankList, isLoaded]);


  const handleSave = (rank: Rank) => {
    setRankList(prevList => {
      const isEditing = prevList.some(r => r.id === rank.id);
      if (isEditing) {
        return prevList.map(r => r.id === rank.id ? rank : r);
      }
      return [...prevList, rank];
    });
  }

  const handleDelete = (id: string) => {
    if(window.confirm('Are you sure you want to delete this rank?')) {
      setRankList(prevList => prevList.filter(r => r.id !== id));
    }
  }

  if (!isLoaded) {
    return <MainLayout><div>Loading...</div></MainLayout>;
  }

  return (
    <MainLayout>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Rank Management</CardTitle>
            <CardDescription>
              Add, edit, or delete ranks used for personnel.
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
                <TableHead>Rank Name</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rankList.map((rank) => (
                <TableRow key={rank.id}>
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
    </MainLayout>
  );
}
