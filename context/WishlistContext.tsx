'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Product } from '@/types';
import { wishlistAPI } from '@/services/api';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

interface WishlistContextType {
  wishlist: Product[];
  isLoading: boolean;
  toggleWishlist: (productId: string) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
  fetchWishlist: () => Promise<void>;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [wishlistIds, setWishlistIds] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  const fetchWishlist = useCallback(async () => {
    if (!isAuthenticated) {
      setWishlist([]);
      setWishlistIds(new Set());
      return;
    }
    try {
      setIsLoading(true);
      const { data } = await wishlistAPI.get();
      if (data.success) {
        setWishlist(data.data);
        setWishlistIds(new Set(data.data.map((p: Product) => p._id)));
      }
    } catch {
      // Silent fail
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const toggleWishlist = useCallback(async (productId: string) => {
    if (!isAuthenticated) {
      toast.error('Veuillez vous connecter');
      return;
    }
    try {
      const { data } = await wishlistAPI.toggle(productId);
      if (data.success) {
        if (data.inWishlist) {
          setWishlistIds(prev => new Set([...prev, productId]));
          toast.success('Ajouté aux favoris ❤️');
        } else {
          setWishlistIds(prev => {
            const next = new Set(prev);
            next.delete(productId);
            return next;
          });
          setWishlist(prev => prev.filter(p => p._id !== productId));
          toast.success('Retiré des favoris');
        }
      }
    } catch {
      toast.error('Erreur');
    }
  }, [isAuthenticated]);

  const isInWishlist = useCallback((productId: string): boolean => {
    return wishlistIds.has(productId);
  }, [wishlistIds]);

  return (
    <WishlistContext.Provider value={{
      wishlist,
      isLoading,
      toggleWishlist,
      isInWishlist,
      fetchWishlist,
    }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = (): WishlistContextType => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within WishlistProvider');
  return context;
};
