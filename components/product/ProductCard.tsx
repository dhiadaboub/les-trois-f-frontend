'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star, Eye } from 'lucide-react';
import { Product } from '@/types';
import { formatPrice, cn } from '@/utils';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const primaryImage = product.images?.[0]?.url || 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500';
  const secondaryImage = product.images?.[1]?.url;
  const inWishlist = isInWishlist(product._id);
  const inCart = isInCart(product._id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group luxury-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image container */}
      <div className="relative aspect-square overflow-hidden bg-cream-100">
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="badge-new">Nouveau</span>
          )}
          {product.onSale && product.discountPercent && product.discountPercent > 0 && (
            <span className="badge-gold">-{product.discountPercent}%</span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          onClick={(e) => { e.preventDefault(); toggleWishlist(product._id); }}
          className={cn(
            'absolute top-3 right-3 z-10 w-9 h-9 flex items-center justify-center bg-white/90 backdrop-blur-sm transition-all duration-300',
            'opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0',
            inWishlist ? 'text-red-400' : 'text-mink hover:text-red-400'
          )}
          aria-label="Ajouter aux favoris"
        >
          <Heart size={16} fill={inWishlist ? 'currentColor' : 'none'} />
        </button>

        {/* Product image */}
        <Link href={`/products/${product._id}`}>
          <div className="relative w-full h-full">
            {!imageLoaded && (
              <div className="absolute inset-0 shimmer" />
            )}
            <Image
              src={primaryImage}
              alt={product.name}
              fill
              className={cn(
                'object-cover transition-all duration-700',
                imageLoaded ? 'opacity-100' : 'opacity-0',
                isHovered && secondaryImage ? 'opacity-0' : 'opacity-100'
              )}
              onLoad={() => setImageLoaded(true)}
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            />
            {secondaryImage && (
              <Image
                src={secondaryImage}
                alt={product.name}
                fill
                className={cn(
                  'object-cover transition-all duration-700 absolute inset-0',
                  isHovered ? 'opacity-100' : 'opacity-0'
                )}
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            )}
          </div>
        </Link>

        {/* Quick action buttons */}
        <div className={cn(
          'absolute bottom-0 left-0 right-0 flex gap-0 transition-all duration-300',
          'opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0'
        )}>
          <Link
            href={`/products/${product._id}`}
            className="flex-1 flex items-center justify-center gap-2 bg-white/95 backdrop-blur-sm py-3 text-xs tracking-widest uppercase text-mink hover:bg-cream-100 hover:text-gold-700 transition-colors"
          >
            <Eye size={14} />
            Voir
          </Link>
          <button
            onClick={(e) => { e.preventDefault(); addToCart(product._id); }}
            disabled={product.stock === 0}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 py-3 text-xs tracking-widest uppercase transition-colors',
              inCart
                ? 'bg-gold-500 text-white'
                : 'bg-[#2C1810] text-cream-100 hover:bg-gold-600',
              product.stock === 0 && 'opacity-50 cursor-not-allowed'
            )}
          >
            <ShoppingBag size={14} />
            {product.stock === 0 ? 'Épuisé' : inCart ? 'Ajouté' : 'Ajouter'}
          </button>
        </div>
      </div>

      {/* Product info */}
      <div className="p-4">
        {/* Category */}
        {product.category && typeof product.category === 'object' && (
          <p className="text-[0.65rem] tracking-[0.2em] uppercase text-mink/60 mb-1">
            {product.category.nameFr || product.category.name}
          </p>
        )}

        {/* Name */}
        <Link href={`/products/${product._id}`}>
          <h3 className="font-display text-lg text-[#2C1810] hover:text-gold-700 transition-colors leading-tight mb-2">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        {product.ratings.count > 0 && (
          <div className="flex items-center gap-1.5 mb-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map(star => (
                <Star
                  key={star}
                  size={11}
                  className={star <= Math.round(product.ratings.average) ? 'text-gold-400 fill-gold-400' : 'text-cream-300'}
                />
              ))}
            </div>
            <span className="text-xs text-mink/50">({product.ratings.count})</span>
          </div>
        )}

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="font-body font-semibold text-base text-[#2C1810]">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-sm text-mink/40 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Stock indicator */}
        {product.stock <= 5 && product.stock > 0 && (
          <p className="text-xs text-amber-600 mt-1.5">
            Plus que {product.stock} en stock
          </p>
        )}
      </div>
    </motion.div>
  );
}
