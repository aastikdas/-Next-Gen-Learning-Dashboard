import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Sidebar } from '@/components/layout/Sidebar';
import { MobileNav } from '@/components/layout/MobileNav';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Next-Gen Learning Dashboard',
  description: 'Futuristic, high-performance learning platform',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans`}>
        <div className="flex h-screen overflow-hidden bg-background">
          {/* Desktop & Tablet Sidebar */}
          <div className="hidden md:block">
            <Sidebar />
          </div>

          {/* Main Content Area */}
          <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 pb-24 md:p-8 md:pb-8">
            <div className="mx-auto max-w-7xl">
              {children}
            </div>
          </main>

          {/* Mobile Bottom Navigation */}
          <div className="block md:hidden">
            <MobileNav />
          </div>
        </div>
      </body>
    </html>
  );
}