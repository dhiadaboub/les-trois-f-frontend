'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useWishlist } from '@/context/WishlistContext';
import { useAuth } from '@/context/AuthContext';
import ProductCard from '@/components/product/ProductCard';

export default function WishlistPage() {
  const { wishlist, isLoading } = useWishlist();
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="font-display text-2xl text-mink/60 mb-6">Veuillez vous connecter</p>
        <Link href="/login" className="btn-gold">Se connecter</Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream-50">
      <div className="bg-white border-b border-cream-200 py-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="section-subtitle">Mes Coups de Cœur</span>
          <h1 className="section-title">Favoris</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1,2,3,4].map(i => <div key={i} className="shimmer aspect-square" />)}
          </div>
        ) : wishlist.length === 0 ? (
          <div className="text-center py-20">
            <Heart size={64} className="text-cream-300 mx-auto mb-6" />
            <p className="font-display text-3xl text-mink/40 mb-4">Aucun favori</p>
            <p className="text-sm text-mink/50 mb-8">Ajoutez des bijoux à votre liste de favoris</p>
            <Link href="/boutique" className="btn-gold">Découvrir la boutique</Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {wishlist.map((product, i) => (
              <ProductCard key={product._id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
