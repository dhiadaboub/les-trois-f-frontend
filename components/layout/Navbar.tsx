'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, User, Search, Menu, X, ChevronDown, Package } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { useScrollPosition } from '@/hooks';
import { cn } from '@/utils';

const categories = [
  { label: 'Bagues', href: '/boutique?category=bagues', icon: '💍' },
  { label: 'Bracelets', href: '/boutique?category=bracelets', icon: '📿' },
  { label: 'Colliers', href: '/boutique?category=colliers', icon: '🔗' },
  { label: 'Boucles d\'oreilles', href: '/boutique?category=boucles-oreilles', icon: '✨' },
  { label: 'Ensembles', href: '/boutique?category=ensembles', icon: '👑' },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCatDropdownOpen, setIsCatDropdownOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const scrollY = useScrollPosition();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { itemCount } = useCart();

  const isScrolled = scrollY > 50;

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setSearchOpen(false);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/boutique?search=${encodeURIComponent(searchQuery)}`;
      setSearchOpen(false);
    }
  };

  return (
    <>
      {/* Top announcement bar */}
      <div className="bg-[#8B7355] text-cream-100 text-xs py-2 px-4 text-center flex items-center justify-between">
        <span className="flex items-center gap-1.5">
          <Package size={12} />
          Livraison rapide partout en Tunisie
        </span>
        <span className="hidden sm:flex items-center gap-1.5">
          💧 Résistant à l'eau | Garantie qualité
        </span>
        <div className="flex items-center gap-3 text-cream-200">
          <a href="https://www.instagram.com/les_trois_f_accessoires/" target="_blank" rel="noreferrer" className="hover:text-gold-300 transition-colors">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Main Navbar */}
      <header
        className={cn(
          'sticky top-0 z-50 transition-all duration-400',
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-card border-b border-gold-100/50'
            : 'bg-cream-50/95 backdrop-blur-sm'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-20">

            {/* Left: Navigation links (desktop) */}
            <nav className="hidden lg:flex items-center gap-8">
              <Link
                href="/"
                className="text-sm font-body font-medium tracking-widest uppercase text-mink hover:text-gold-600 transition-colors"
              >
                Accueil
              </Link>
              <Link
                href="/boutique"
                className="text-sm font-body font-medium tracking-widest uppercase text-mink hover:text-gold-600 transition-colors"
              >
                Boutique
              </Link>

              {/* Categories Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setIsCatDropdownOpen(true)}
                onMouseLeave={() => setIsCatDropdownOpen(false)}
              >
                <button className="flex items-center gap-1 text-sm font-body font-medium tracking-widest uppercase text-mink hover:text-gold-600 transition-colors">
                  Catégories <ChevronDown size={14} className={cn('transition-transform', isCatDropdownOpen && 'rotate-180')} />
                </button>

                <AnimatePresence>
                  {isCatDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 w-56 bg-white border border-gold-100/40 shadow-luxury py-2"
                    >
                      {categories.map((cat) => (
                        <Link
                          key={cat.href}
                          href={cat.href}
                          className="flex items-center gap-3 px-5 py-3 text-sm text-mink hover:bg-cream-100 hover:text-gold-700 transition-colors"
                        >
                          <span>{cat.icon}</span>
                          <span className="font-medium tracking-wider uppercase text-xs">{cat.label}</span>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>

            {/* Center: Logo */}
  <Link href="/" className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center group">
              <div className="relative">
                <span className="font-display text-4xl font-light tracking-tight text-gold-600 group-hover:text-gold-700 transition-colors">
                  3f
                </span>
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-4">
                  <svg viewBox="0 0 20 20" className="text-gold-400 fill-current opacity-80">
                    <path d="M10 2l1.5 4.5H16l-3.5 2.5 1.5 4.5-4-3-4 3 1.5-4.5L4 6.5h4.5z"/>
                  </svg>
                </div>
              </div>
              <span className="text-[0.55rem] font-body font-medium tracking-[0.35em] text-mink uppercase mt-0.5">
                Les Trois F
              </span>
            </Link>

            {/* Right: Icons */}
            <div className="flex items-center gap-1">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2.5 text-mink hover:text-gold-600 transition-colors"
                aria-label="Rechercher"
              >
                <Search size={20} />
              </button>

              {/* Wishlist */}
              <Link
                href="/wishlist"
                className="p-2.5 text-mink hover:text-gold-600 transition-colors"
                aria-label="Favoris"
              >
                <Heart size={20} />
              </Link>

              {/* User Menu */}
              <div
                className="relative"
                onMouseEnter={() => setIsUserDropdownOpen(true)}
                onMouseLeave={() => setIsUserDropdownOpen(false)}
              >
                <button className="p-2.5 text-mink hover:text-gold-600 transition-colors" aria-label="Mon compte">
                  <User size={20} />
                </button>

                <AnimatePresence>
                  {isUserDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full right-0 mt-2 w-52 bg-white border border-gold-100/40 shadow-luxury py-2"
                    >
                      {isAuthenticated ? (
                        <>
                          <div className="px-5 py-3 border-b border-cream-200">
                            <p className="text-xs text-mink/60 tracking-wider uppercase">Bonjour,</p>
                            <p className="font-display text-base text-[#2C1810] font-medium">{user?.name}</p>
                          </div>
                          <Link href="/profile" className="block px-5 py-2.5 text-xs tracking-wider uppercase text-mink hover:bg-cream-100 hover:text-gold-700 transition-colors">
                            Mon Profil
                          </Link>
                          <Link href="/orders" className="block px-5 py-2.5 text-xs tracking-wider uppercase text-mink hover:bg-cream-100 hover:text-gold-700 transition-colors">
                            Mes Commandes
                          </Link>
                          <Link href="/wishlist" className="block px-5 py-2.5 text-xs tracking-wider uppercase text-mink hover:bg-cream-100 hover:text-gold-700 transition-colors">
                            Mes Favoris
                          </Link>
                          {isAdmin && (
                            <>
                              <div className="gold-divider mx-4 my-1" />
                              <Link href="/admin" className="block px-5 py-2.5 text-xs tracking-wider uppercase text-gold-700 hover:bg-gold-50 transition-colors font-medium">
                                Admin Dashboard
                              </Link>
                            </>
                          )}
                          <div className="gold-divider mx-4 my-1" />
                          <button
                            onClick={logout}
                            className="block w-full text-left px-5 py-2.5 text-xs tracking-wider uppercase text-red-500 hover:bg-red-50 transition-colors"
                          >
                            Se déconnecter
                          </button>
                        </>
                      ) : (
                        <>
                          <Link href="/login" className="block px-5 py-3 text-xs tracking-wider uppercase text-mink hover:bg-cream-100 hover:text-gold-700 transition-colors font-medium">
                            Se connecter
                          </Link>
                          <Link href="/register" className="block px-5 py-3 text-xs tracking-wider uppercase text-mink hover:bg-cream-100 hover:text-gold-700 transition-colors">
                            Créer un compte
                          </Link>
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Cart */}
              <Link
                href="/cart"
                className="relative p-2.5 text-mink hover:text-gold-600 transition-colors"
                aria-label="Panier"
              >
                <ShoppingBag size={20} />
                {itemCount > 0 && (
                  <motion.span
                    key={itemCount}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-gold-gradient text-white text-xs flex items-center justify-center rounded-full font-medium"
                  >
                    {itemCount > 9 ? '9+' : itemCount}
                  </motion.span>
                )}
              </Link>

              {/* Mobile menu toggle */}
              <button
                className="lg:hidden p-2.5 text-mink hover:text-gold-600 transition-colors ml-1"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Menu"
              >
                {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden border-t border-cream-200 bg-white"
            >
              <div className="px-6 py-4 space-y-1">
                {[
                  { label: 'Accueil', href: '/' },
                  { label: 'Boutique', href: '/boutique' },
                  ...categories.map(c => ({ label: c.label, href: c.href })),
                  { label: 'Panier', href: '/cart' },
                  { label: 'Favoris', href: '/wishlist' },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block py-3 text-sm tracking-widest uppercase text-mink hover:text-gold-600 border-b border-cream-100 last:border-0 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                {isAuthenticated ? (
                  <button
                    onClick={() => { logout(); setIsMobileMenuOpen(false); }}
                    className="block w-full text-left py-3 text-sm tracking-widest uppercase text-red-400"
                  >
                    Se déconnecter
                  </button>
                ) : (
                  <Link href="/login" className="block py-3 text-sm tracking-widest uppercase text-gold-600 font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                    Se connecter
                  </Link>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
            onClick={(e) => e.target === e.currentTarget && setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -30, opacity: 0 }}
              className="bg-white w-full max-w-2xl shadow-luxury-lg"
            >
              <form onSubmit={handleSearch} className="flex items-center">
                <Search size={20} className="ml-5 text-mink/60" />
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher un bijou..."
                  className="flex-1 px-4 py-5 text-base font-body text-[#2C1810] placeholder:text-mink/40 outline-none bg-transparent"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="p-5 text-mink hover:text-gold-600 transition-colors"
                >
                  <X size={20} />
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
