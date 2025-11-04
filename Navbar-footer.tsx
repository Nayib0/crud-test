'use client';

import { usePathname } from 'next/navigation';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';

export default function NavbarFooter({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const hideLayout = pathname === '/login';

  return (
    <div className="flex flex-col min-h-screen">
      {!hideLayout && <Navbar />}
      
      <main className="flex-grow container mx-auto px-4 py-6">
        {children}
      </main>
      
      {!hideLayout && <Footer />}
    </div>
  );
}
