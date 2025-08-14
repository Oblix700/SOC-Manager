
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
import { allPersonnel, allRanks, roles } from '@/lib/data';
import type { Personnel, Rank } from '@/lib/types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const personnelSchema = z.object({
  id: z.string().optional(),
  forceNumber: z.string().min(1, 'Force Number is required.'),
  rank: z.string().min(1, 'Rank is required.'),
  initials: z.string().min(1, 'Initials are required.'),
  surname: z.string().min(1, 'Surname is required.'),
  email: z.string().email('Invalid email address.'),
  password: z.string().optional(),
  role: z.string().min(1, 'Role is required.'),
});

type PersonnelFormValues = z.infer<typeof personnelSchema>;

function PersonnelDialog({
  person,
  onSave,
  children,
  ranks,
}: {
  person?: Personnel;
  onSave: (data: Personnel) => void;
  children: React.ReactNode;
  ranks: Rank[];
}) {
  const [isOpen, setIsOpen] = React.useState(false);

  const form = useForm<PersonnelFormValues>({
    resolver: zodResolver(personnelSchema),
    defaultValues: person || {
      forceNumber: '',
      rank: '',
      initials: '',
      surname: '',
      email: '',
      password: '',
      role: '',
    },
  });

  const onSubmit = (data: PersonnelFormValues) => {
    const id = person?.id || `new-${Date.now()}`;
    // Don't save an empty password string
    const finalData = { ...data, id };
    if (!finalData.password) {
        delete finalData.password;
    }
    onSave(finalData as Personnel);
    setIsOpen(false);
    form.reset();
  };
  
  React.useEffect(() => {
    if (isOpen) {
      form.reset(person || {
        forceNumber: '',
        rank: '',
        initials: '',
        surname: '',
        email: '',
        password: '',
        role: '',
      });
    }
  }, [isOpen, person, form]);


  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{person ? 'Edit' : 'Add'} Personnel</DialogTitle>
          <DialogDescription>
            {person ? 'Update the details of the personnel.' : 'Add a new member to the personnel list.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
             <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="forceNumber" render={({ field }) => (
                    <FormItem><FormLabel>Force / Student Number</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <FormField control={form.control} name="rank" render={({ field }) => (
                    <FormItem><FormLabel>Rank</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select a rank" /></SelectTrigger></FormControl>
                        <SelectContent>{ranks.map((rank) => (<SelectItem key={rank.id} value={rank.name}>{rank.name}</SelectItem>))}</SelectContent>
                    </Select><FormMessage />
                    </FormItem>
                )}/>
            </div>
             <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="initials" render={({ field }) => (
                    <FormItem><FormLabel>Initials</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
                <FormField control={form.control} name="surname" render={({ field }) => (
                    <FormItem><FormLabel>Surname</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                )}/>
            </div>
            <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="password" render={({ field }) => (
                <FormItem><FormLabel>Password</FormLabel><FormControl><Input type="password" {...field} placeholder={person ? 'Leave blank to keep unchanged' : ''} /></FormControl><FormMessage /></FormItem>
            )}/>
            <FormField control={form.control} name="role" render={({ field }) => (
                <FormItem><FormLabel>Role</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue placeholder="Select a role" /></SelectTrigger></FormControl>
                    <SelectContent>{roles.map((role) => (<SelectItem key={role} value={role}>{role}</SelectItem>))}</SelectContent>
                  </Select><FormMessage />
                </FormItem>
            )}/>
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


export default function PersonnelPage() {
  const [personnelList, setPersonnelList] = React.useState<Personnel[]>([]);
  const [rankList, setRankList] = React.useState<Rank[]>([]);
  const [isLoaded, setIsLoaded] = React.useState(false);

  React.useEffect(() => {
    try {
      const storedPersonnel = localStorage.getItem('personnel');
      if (storedPersonnel) {
        setPersonnelList(JSON.parse(storedPersonnel));
      } else {
        setPersonnelList(allPersonnel);
      }
      const storedRanks = localStorage.getItem('ranks');
      if (storedRanks) {
        setRankList(JSON.parse(storedRanks));
      } else {
        setRankList(allRanks);
      }
    } catch (error) {
      console.error("Failed to parse data from localStorage", error);
      setPersonnelList(allPersonnel);
      setRankList(allRanks);
    }
    setIsLoaded(true);
  }, []);

  React.useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('personnel', JSON.stringify(personnelList));
    }
  }, [personnelList, isLoaded]);

  const handleSave = (person: Personnel) => {
    setPersonnelList(prevList => {
      const isEditing = prevList.some(p => p.id === person.id);
      if (isEditing) {
        return prevList.map(p => {
            if (p.id === person.id) {
                const { password, ...rest } = person;
                // If a new password was provided, update it. Otherwise, keep the old one.
                return password ? person : { ...p, ...rest };
            }
            return p;
        });
      }
      return [...prevList, person];
    });
  }

  const handleDelete = (id: string) => {
    if(window.confirm('Are you sure you want to delete this person?')) {
      setPersonnelList(prevList => prevList.filter(p => p.id !== id));
    }
  }
  
  const groupedPersonnel = React.useMemo(() => {
    return personnelList.reduce((acc, person) => {
      const role = person.role;
      if (!acc[role]) {
        acc[role] = [];
      }
      acc[role].push(person);
      return acc;
    }, {} as Record<string, Personnel[]>);
  }, [personnelList]);


  if (!isLoaded) {
    return <MainLayout><div>Loading...</div></MainLayout>;
  }

  return (
    <MainLayout>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Personnel & Student Management</CardTitle>
            <CardDescription>
              Manage all users in the system, including staff and students.
            </CardDescription>
          </div>
          <PersonnelDialog onSave={handleSave} ranks={rankList}>
            <Button>
              <PlusCircle className="mr-2" />
              Add User
            </Button>
          </PersonnelDialog>
        </CardHeader>
        <CardContent className="space-y-6">
          {Object.entries(groupedPersonnel).sort(([roleA], [roleB]) => roleA.localeCompare(roleB)).map(([role, people]) => (
            <div key={role}>
              <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">{role} <Badge variant="outline">{people.length}</Badge></h3>
              <div className="border rounded-lg">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Force/Student No.</TableHead>
                      <TableHead>Full Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {people.sort((a,b) => a.surname.localeCompare(b.surname)).map((person) => (
                      <TableRow key={person.id}>
                        <TableCell>{person.forceNumber}</TableCell>
                        <TableCell className="font-medium">{`${person.rank} ${person.initials} ${person.surname}`}</TableCell>
                        <TableCell>{person.email}</TableCell>
                        <TableCell className="text-right">
                          <PersonnelDialog person={person} onSave={handleSave} ranks={rankList}>
                            <Button variant="ghost" size="icon">
                              <Edit className="h-4 w-4" />
                            </Button>
                          </PersonnelDialog>
                          <Button variant="ghost" size="icon" onClick={() => handleDelete(person.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </MainLayout>
  );
}
