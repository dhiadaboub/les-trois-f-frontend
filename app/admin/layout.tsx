'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Package, ShoppingCart, Users, LogOut, Home } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/utils';

const navItems = [
  { href: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/products', icon: Package, label: 'Produits' },
  { href: '/admin/orders', icon: ShoppingCart, label: 'Commandes' },
  { href: '/admin/users', icon: Users, label: 'Utilisateurs' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isAdmin, isLoading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && (!isAuthenticated || !isAdmin)) {
      router.push('/login');
    }
  }, [isAuthenticated, isAdmin, isLoading, router]);

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center bg-cream-50">
      <div className="shimmer w-16 h-16 rounded-full" />
    </div>
  );

  if (!isAdmin) return null;

  return (
    <div className="min-h-screen bg-[#F5F0E8] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#2C1810] flex flex-col flex-shrink-0">
        <div className="p-6 border-b border-white/10">
          <span className="font-display text-3xl text-gold-300">3f</span>
          <p className="text-xs tracking-[0.3em] text-cream-500 uppercase mt-0.5">Admin</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(({ href, icon: Icon, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-4 py-3 text-sm transition-colors',
                pathname === href
                  ? 'bg-gold-gradient text-white font-medium'
                  : 'text-cream-400 hover:bg-white/10 hover:text-cream-200'
              )}
            >
              <Icon size={18} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-1">
          <Link href="/" className="flex items-center gap-3 px-4 py-3 text-sm text-cream-400 hover:text-cream-200 transition-colors">
            <Home size={18} /> Voir le site
          </Link>
          <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:bg-red-900/20 transition-colors">
            <LogOut size={18} /> Déconnexion
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
