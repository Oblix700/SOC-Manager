
import * as React from 'react';
import { SidebarProvider } from '@/components/ui/sidebar';
import { MainLayoutContent } from '@/components/main-layout-content';
import { FirebaseStatus } from '@/components/firebase-status';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from '@/contexts/auth-context';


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
        <AuthProvider>
            <SidebarProvider>
                <MainLayoutContent>{children}</MainLayoutContent>
            </SidebarProvider>
        </AuthProvider>
        <Toaster />
      </body>
    </html>
  );
}
