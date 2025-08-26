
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
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import type { RequirementList, RequirementLine } from '@/lib/types';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { Eye } from 'lucide-react';
import { useRouter } from 'next/navigation';

function ViewRequirementDialog({ list, children }: { list: RequirementList, children: React.ReactNode }) {
    const router = useRouter();

    const groupedLines = React.useMemo(() => {
        return list.lines.reduce((acc, line) => {
            const { categoryName } = line;
            if (!acc[categoryName]) {
                acc[categoryName] = [];
            }
            acc[categoryName].push(line);
            return acc;
        }, {} as Record<string, RequirementLine[]>);
    }, [list.lines]);
    
    const handleGenerateShoppingList = () => {
        const listToPass = {
            source: `Requirement: ${list.courseName} (${list.courseNumber})`,
            items: list.lines.map(line => ({
                ...line,
                recommendedPack: line.selectedPack
            }))
        };
        const encodedList = encodeURIComponent(JSON.stringify(listToPass));
        router.push(`/purchasing/shopping-list?pre-generated=${encodedList}`);
    };

    return (
        <Dialog>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent className="sm:max-w-4xl max-h-[90vh]">
                <DialogHeader>
                    <DialogTitle>Requirement Details</DialogTitle>
                    <DialogDescription>
                        {list.courseName} ({list.courseNumber}) for {list.studentCount} students. Created on {format(new Date(list.createdAt), 'PPP')}.
                    </DialogDescription>
                </DialogHeader>
                <div className="overflow-y-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Ingredient</TableHead>
                                <TableHead>Total Requirement</TableHead>
                                <TableHead>Packaging</TableHead>
                                <TableHead className="text-right">QTY to Buy</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {Object.entries(groupedLines).map(([categoryName, lines]) => (
                                <React.Fragment key={categoryName}>
                                    <TableRow className="bg-muted/50 hover:bg-muted/50">
                                        <TableCell colSpan={4} className="font-semibold">{categoryName}</TableCell>
                                    </TableRow>
                                    {lines.map(line => (
                                        <TableRow key={line.ingredientId}>
                                            <TableCell className="font-medium">{line.ingredientName}</TableCell>
                                            <TableCell>{line.totalRequired.toFixed(2)} {line.uom}</TableCell>
                                            <TableCell>
                                                 <Badge variant="secondary">
                                                    {line.selectedPack.size} {line.selectedPack.uom}
                                                    {line.selectedPack.remarks && ` (${line.selectedPack.remarks})`}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-right font-bold">{line.qtyToBuy}</TableCell>
                                        </TableRow>
                                    ))}
                                </React.Fragment>
                            ))}
                        </TableBody>
                    </Table>
                </div>
                 <div className="flex justify-end pt-4">
                     <DialogClose asChild>
                        <Button onClick={handleGenerateShoppingList}>Generate Shopping List</Button>
                    </DialogClose>
                 </div>
            </DialogContent>
        </Dialog>
    )
}

export function RequirementsListClient({ initialLists }: { initialLists: RequirementList[] }) {
  const [lists, setLists] = React.useState<RequirementList[]>(initialLists);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Saved Requirements</CardTitle>
        <CardDescription>
          View and manage previously generated requirement lists.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Course</TableHead>
              <TableHead>Course Number</TableHead>
              <TableHead>Students</TableHead>
              <TableHead>Date Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {lists.length === 0 ? (
                <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center">
                        No saved requirement lists found.
                    </TableCell>
                </TableRow>
            ) : (
                lists.map((list) => (
                    <TableRow key={list.id}>
                    <TableCell className="font-medium">{list.courseName}</TableCell>
                    <TableCell>{list.courseNumber}</TableCell>
                    <TableCell>{list.studentCount}</TableCell>
                    <TableCell>{format(new Date(list.createdAt), 'dd MMM yyyy, HH:mm')}</TableCell>
                    <TableCell className="text-right">
                        <ViewRequirementDialog list={list}>
                            <Button variant="outline" size="sm">
                                <Eye className="mr-2 h-4 w-4" />
                                View
                            </Button>
                        </ViewRequirementDialog>
                    </TableCell>
                    </TableRow>
                ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
