'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { formatPrice, calculateCartTotals } from '@/utils';

export default function CartPage() {
  const { items, itemCount, subtotal, updateQuantity, removeFromCart, isLoading } = useCart();
  const { isAuthenticated } = useAuth();
  const { shippingCost, total, isFreeShipping, remainingForFreeShipping } = calculateCartTotals(subtotal);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream-50 px-6">
        <ShoppingBag size={64} className="text-cream-300 mb-6" />
        <h2 className="font-display text-3xl text-[#2C1810] mb-4">Votre panier vous attend</h2>
        <p className="text-mink/60 mb-8 text-center">Connectez-vous pour voir votre panier</p>
        <Link href="/login" className="btn-gold">Se connecter</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream-50 px-6">
        <ShoppingBag size={64} className="text-cream-300 mb-6" />
        <h2 className="font-display text-3xl text-[#2C1810] mb-4">Votre panier est vide</h2>
        <p className="text-mink/60 mb-8">Découvrez nos bijoux et commencez votre sélection</p>
        <Link href="/boutique" className="btn-gold">Découvrir la boutique</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-50">
      <div className="bg-white border-b border-cream-200 py-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="section-title">Mon Panier</h1>
          <p className="text-sm text-mink/60 mt-2">{itemCount} article{itemCount > 1 ? 's' : ''}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Free shipping progress */}
        {!isFreeShipping && (
          <div className="bg-white border border-cream-200 p-4 mb-8">
            <p className="text-sm text-mink mb-2">
              Plus que <span className="font-medium text-gold-700">{formatPrice(remainingForFreeShipping)}</span> pour la livraison gratuite!
            </p>
            <div className="h-1.5 bg-cream-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gold-gradient transition-all duration-500"
                style={{ width: `${Math.min(100, (subtotal / 150000) * 100)}%` }}
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -30, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white border border-cream-200 p-4 flex gap-4"
                >
                  <Link href={`/products/${item.product._id}`} className="flex-shrink-0">
                    <div className="relative w-24 h-24 bg-cream-100 overflow-hidden">
                      <Image
                        src={item.product.images?.[0]?.url || 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=200'}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </Link>

                  <div className="flex-1 min-w-0">
                    <Link href={`/products/${item.product._id}`}>
                      <h3 className="font-display text-lg text-[#2C1810] hover:text-gold-700 transition-colors mb-1 leading-tight">
                        {item.product.name}
                      </h3>
                    </Link>
                    <p className="text-sm text-mink/60 mb-3">{formatPrice(item.price)}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <button
                          onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                          className="quantity-btn"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-10 h-10 flex items-center justify-center border-y border-cream-300 text-sm">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                          disabled={item.quantity >= item.product.stock}
                          className="quantity-btn disabled:opacity-40"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <div className="flex items-center gap-4">
                        <span className="font-body font-semibold text-[#2C1810]">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.product._id)}
                          className="text-mink/40 hover:text-red-400 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-cream-200 p-6 sticky top-24">
              <h2 className="font-display text-2xl text-[#2C1810] mb-6">Récapitulatif</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm text-mink">
                  <span>Sous-total</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm text-mink">
                  <span>Livraison</span>
                  <span>{isFreeShipping ? <span className="text-green-600">Gratuite</span> : formatPrice(shippingCost)}</span>
                </div>
                <div className="gold-divider" />
                <div className="flex justify-between font-medium text-[#2C1810]">
                  <span className="font-display text-lg">Total</span>
                  <span className="font-display text-xl">{formatPrice(total)}</span>
                </div>
              </div>

              <Link href="/checkout" className="btn-gold w-full flex items-center justify-center gap-2">
                Commander <ArrowRight size={16} />
              </Link>

              <Link href="/boutique" className="block text-center text-xs tracking-wider text-mink/60 hover:text-gold-600 mt-4 transition-colors">
                Continuer mes achats
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
