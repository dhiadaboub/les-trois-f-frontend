'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Cart, CartItem } from '@/types';
import { cartAPI } from '@/services/api';
import { useAuth } from './AuthContext';
import toast from 'react-hot-toast';

interface CartContextType {
  cart: Cart | null;
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  isLoading: boolean;
  addToCart: (productId: string, quantity?: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  fetchCart: () => Promise<void>;
  isInCart: (productId: string) => boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<Cart | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart(null);
      return;
    }
    try {
      setIsLoading(true);
      const { data } = await cartAPI.get();
      if (data.success) setCart(data.data);
    } catch {
      // Silent fail
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = useCallback(async (productId: string, quantity: number = 1) => {
    if (!isAuthenticated) {
      toast.error('Veuillez vous connecter pour ajouter au panier');
      return;
    }
    try {
      const { data } = await cartAPI.add(productId, quantity);
      if (data.success) {
        setCart(data.data);
        toast.success('Ajouté au panier! 🛍️');
      }
    } catch (error: unknown) {
      const message = (error as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Erreur lors de l\'ajout';
      toast.error(message);
    }
  }, [isAuthenticated]);

  const removeFromCart = useCallback(async (productId: string) => {
    try {
      const { data } = await cartAPI.remove(productId);
      if (data.success) {
        setCart(data.data);
        toast.success('Article supprimé');
      }
    } catch {
      toast.error('Erreur lors de la suppression');
    }
  }, []);

  const updateQuantity = useCallback(async (productId: string, quantity: number) => {
    try {
      const { data } = await cartAPI.update(productId, quantity);
      if (data.success) setCart(data.data);
    } catch {
      toast.error('Erreur lors de la mise à jour');
    }
  }, []);

  const clearCart = useCallback(async () => {
    try {
      await cartAPI.clear();
      setCart(prev => prev ? { ...prev, items: [] } : null);
    } catch {
      // Silent fail
    }
  }, []);

  const isInCart = useCallback((productId: string): boolean => {
    return cart?.items.some(item => item.product._id === productId) ?? false;
  }, [cart]);

  const items = cart?.items ?? [];
  const itemCount = items.reduce((count, item) => count + item.quantity, 0);
  const subtotal = items.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{
      cart,
      items,
      itemCount,
      subtotal,
      isLoading,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      fetchCart,
      isInCart,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};
