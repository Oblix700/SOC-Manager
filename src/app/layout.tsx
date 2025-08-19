
"use client"
import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BookOpen,
  ChefHat,
  LayoutDashboard,
  Settings,
  Users,
  Ruler,
  School,
  ChevronDown,
  Bookmark,
  Carrot,
  Package,
  GraduationCap,
  Replace,
  Calendar,
  ClipboardPen,
  ShoppingCart,
  Archive,
  BookType,
} from 'lucide-react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  useSidebar,
} from '@/components/ui/sidebar';
import { Header } from '@/components/header';
import { cn } from '@/lib/utils';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '@/components/ui/collapsible';
import { FirebaseStatus } from '@/components/firebase-status';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";


const mainMenuItems = [
  { href: '/', icon: LayoutDashboard, label: 'Dashboard' },
];

const recipeAdminMenuItems = [
    { href: '/recipes', icon: BookOpen, label: 'Recipes' },
    { href: '/admin/recipe-categories', icon: Bookmark, label: 'Recipe Categories' },
    { href: '/admin/ingredient-categories', icon: ClipboardPen, label: 'Ingredient Categories' },
    { href: '/admin/ingredients', icon: Carrot, label: 'Ingredient Master' },
    { href: '/admin/packaging', icon: Package, label: 'Packaging Sizes' },
    { href: '/admin/uom', icon: Ruler, label: 'Units of Measure' },
    { href: '/admin/quick-ingredient-change', icon: Replace, label: 'Quick Ingredient Change' },
];

const purchasingMenuItems = [
    { href: '/purchasing/requirements', label: 'Determine Requirement' },
    { href: '/purchasing/requirements-list', label: 'Saved Requirements' },
    { href: '/purchasing/shopping-list', label: 'Generate Shopping list' },
    { href: '/purchasing/orders', label: 'Place Orders' },
]

const warehousingMenuItems = [
    { href: '/warehousing/receiving', label: 'Receiving' },
    { href: '/warehousing/issuing', label: 'Issuing' },
    { href: '/warehousing/stock-taking', label: 'Stock Taking' },
    { href: '/warehousing/inventory', label: 'Stock System' },
]

const courseManagementMenuItems = [
    { href: '/schedule', icon: Calendar, label: 'Course Planner' },
    { href: '/admin/courses', icon: School, label: 'Courses' },
    { href: '/admin/personnel', icon: Users, label: 'Students & Personnel' },
];

const adminMenuItems = [
    { href: '/admin/ranks', icon: GraduationCap, label: 'Ranks' },
    { href: '/admin/course-types', icon: BookType, label: 'Course Types' },
]

function MainLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { state } = useSidebar();

  const isRecipeAdminActive = recipeAdminMenuItems.some(item => pathname.startsWith(item.href));
  const isPurchasingActive = purchasingMenuItems.some(item => pathname.startsWith(item.href));
  const isWarehousingActive = warehousingMenuItems.some(item => pathname.startsWith(item.href));
  const isCourseManagementActive = courseManagementMenuItems.some(item => pathname.startsWith(item.href));
  const isAdminActive = adminMenuItems.some(item => pathname.startsWith(item.href));

  const [isRecipeAdminOpen, setIsRecipeAdminOpen] = React.useState(isRecipeAdminActive);
  const [isPurchasingOpen, setIsPurchasingOpen] = React.useState(isPurchasingActive);
  const [isWarehousingOpen, setIsWarehousingOpen] = React.useState(isWarehousingActive);
  const [isCourseManagementOpen, setIsCourseManagementOpen] = React.useState(isCourseManagementActive);
  const [isAdminOpen, setIsAdminOpen] = React.useState(isAdminActive);

  React.useEffect(() => {
    if (state === 'collapsed') {
      setIsRecipeAdminOpen(true);
      setIsPurchasingOpen(true);
      setIsWarehousingOpen(true);
      setIsCourseManagementOpen(true);
      setIsAdminOpen(true);
    }
  }, [state]);

  return (
    <>
      <Sidebar>
        <SidebarHeader className="p-4">
            <div className="flex items-center gap-2">
                <ChefHat className="w-8 h-8 text-primary" />
                <h1 className="font-headline text-2xl font-bold">Cookery</h1>
            </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {mainMenuItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={item.label}
                  >
                    <div>
                      <item.icon />
                      <span>{item.label}</span>
                    </div>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
             <Collapsible open={isRecipeAdminOpen} onOpenChange={setIsRecipeAdminOpen}>
                <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                        <SidebarMenuButton tooltip="Recipe Admin" className="w-full">
                            <BookOpen />
                            <span>Recipe Admin</span>
                             <ChevronDown
                                className={cn(
                                'ml-auto size-4 transition-transform',
                                isRecipeAdminOpen && 'rotate-180'
                                )}
                            />
                        </SidebarMenuButton>
                    </CollapsibleTrigger>
                </SidebarMenuItem>
                <CollapsibleContent asChild>
                    <SidebarMenuSub>
                        {recipeAdminMenuItems.map((item) => (
                             <SidebarMenuSubItem key={item.href}>
                                <Link href={item.href}>
                                    <SidebarMenuSubButton isActive={pathname.startsWith(item.href)} asChild>
                                        <span>{item.label}</span>
                                    </SidebarMenuSubButton>
                                </Link>
                             </SidebarMenuSubItem>
                        ))}
                    </SidebarMenuSub>
                </CollapsibleContent>
             </Collapsible>
              <Collapsible open={isPurchasingOpen} onOpenChange={setIsPurchasingOpen}>
                <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                        <SidebarMenuButton tooltip="Purchasing" className="w-full">
                            <ShoppingCart />
                            <span>Purchasing</span>
                             <ChevronDown
                                className={cn(
                                'ml-auto size-4 transition-transform',
                                isPurchasingOpen && 'rotate-180'
                                )}
                            />
                        </SidebarMenuButton>
                    </CollapsibleTrigger>
                </SidebarMenuItem>
                <CollapsibleContent asChild>
                    <SidebarMenuSub>
                        {purchasingMenuItems.map((item) => (
                             <SidebarMenuSubItem key={item.href}>
                                <Link href={item.href}>
                                    <SidebarMenuSubButton isActive={pathname.startsWith(item.href)} asChild>
                                        <span>{item.label}</span>
                                    </SidebarMenuSubButton>
                                </Link>
                             </SidebarMenuSubItem>
                        ))}
                    </SidebarMenuSub>
                </CollapsibleContent>
             </Collapsible>
             <Collapsible open={isWarehousingOpen} onOpenChange={setIsWarehousingOpen}>
                <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                        <SidebarMenuButton tooltip="Warehousing" className="w-full">
                            <Archive />
                            <span>Warehousing</span>
                             <ChevronDown
                                className={cn(
                                'ml-auto size-4 transition-transform',
                                isWarehousingOpen && 'rotate-180'
                                )}
                            />
                        </SidebarMenuButton>
                    </CollapsibleTrigger>
                </SidebarMenuItem>
                <CollapsibleContent asChild>
                    <SidebarMenuSub>
                        {warehousingMenuItems.map((item) => (
                             <SidebarMenuSubItem key={item.href}>
                                <Link href={item.href}>
                                    <SidebarMenuSubButton isActive={pathname.startsWith(item.href)} asChild>
                                        <span>{item.label}</span>
                                    </SidebarMenuSubButton>
                                </Link>
                             </SidebarMenuSubItem>
                        ))}
                    </SidebarMenuSub>
                </CollapsibleContent>
             </Collapsible>
             <Collapsible open={isCourseManagementOpen} onOpenChange={setIsCourseManagementOpen}>
                <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                        <SidebarMenuButton tooltip="Course Management" className="w-full">
                            <GraduationCap />
                            <span>Course Mgt.</span>
                             <ChevronDown
                                className={cn(
                                'ml-auto size-4 transition-transform',
                                isCourseManagementOpen && 'rotate-180'
                                )}
                            />
                        </SidebarMenuButton>
                    </CollapsibleTrigger>
                </SidebarMenuItem>
                <CollapsibleContent asChild>
                    <SidebarMenuSub>
                        {courseManagementMenuItems.map((item) => (
                             <SidebarMenuSubItem key={item.href}>
                                <Link href={item.href}>
                                    <SidebarMenuSubButton isActive={pathname.startsWith(item.href)} asChild>
                                        <span>{item.label}</span>
                                    </SidebarMenuSubButton>
                                </Link>
                             </SidebarMenuSubItem>
                        ))}
                    </SidebarMenuSub>
                </CollapsibleContent>
             </Collapsible>
            <Collapsible open={isAdminOpen} onOpenChange={setIsAdminOpen}>
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton tooltip="Admin" className="w-full">
                    <Settings />
                    <span>Admin</span>
                    <ChevronDown
                      className={cn(
                        'ml-auto size-4 transition-transform',
                        isAdminOpen && 'rotate-180'
                      )}
                    />
                  </SidebarMenuButton>
                </CollapsibleTrigger>
              </SidebarMenuItem>
              <CollapsibleContent asChild>
                <SidebarMenuSub>
                  {adminMenuItems.map((item) => (
                    <SidebarMenuSubItem key={item.href}>
                      <Link href={item.href}>
                        <SidebarMenuSubButton isActive={pathname.startsWith(item.href)} asChild>
                          <span>{item.label}</span>
                        </SidebarMenuSubButton>
                      </Link>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </Collapsible>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <FirebaseStatus />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <div className="flex flex-col">
            <Header />
            <main className="flex-1 p-4 sm:p-6">{children}</main>
        </div>
      </SidebarInset>
    </>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <SidebarProvider>
          <MainLayoutContent>{children}</MainLayoutContent>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
