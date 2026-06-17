'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star, Minus, Plus, Share2, ChevronRight, Droplets, Award, Package } from 'lucide-react';
import { useProduct } from '@/hooks';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { formatPrice, getMaterialLabel, getCollectionLabel, cn } from '@/utils';
import { ProductDetailSkeleton } from '@/components/shared/Skeleton';
import ProductCard from '@/components/product/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { product, isLoading } = useProduct(id);
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'details' | 'reviews'>('description');

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12">
        <ProductDetailSkeleton />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p className="font-display text-3xl text-mink/40 mb-4">Produit non trouvé</p>
        <Link href="/boutique" className="btn-outline-gold">Retour à la boutique</Link>
      </div>
    );
  }

  const inWishlist = isInWishlist(product._id);
  const inCart = isInCart(product._id);
  const catName = typeof product.category === 'object' ? (product.category.nameFr || product.category.name) : '';

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-cream-200">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-2 text-xs text-mink/60">
          <Link href="/" className="hover:text-gold-600">Accueil</Link>
          <ChevronRight size={12} />
          <Link href="/boutique" className="hover:text-gold-600">Boutique</Link>
          <ChevronRight size={12} />
          <span className="text-[#2C1810]">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
          {/* Images */}
          <div>
            <div className="relative aspect-square bg-cream-100 overflow-hidden mb-4 img-zoom">
              {product.isNew && <span className="badge-new absolute top-4 left-4 z-10">Nouveau</span>}
              {product.onSale && product.discountPercent && (
                <span className="badge-gold absolute top-4 left-4 z-10">-{product.discountPercent}%</span>
              )}
              <Image
                src={product.images[selectedImage]?.url || 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700'}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={cn(
                      'relative w-20 h-20 overflow-hidden border-2 transition-all',
                      selectedImage === i ? 'border-gold-400' : 'border-transparent opacity-60 hover:opacity-100'
                    )}
                  >
                    <Image src={img.url} alt={img.alt} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {catName && (
              <p className="text-xs tracking-[0.25em] uppercase text-mink/60 mb-3">{catName}</p>
            )}

            <h1 className="font-display text-4xl text-[#2C1810] mb-4 leading-tight">{product.name}</h1>

            {/* Rating */}
            {product.ratings.count > 0 && (
              <div className="flex items-center gap-2 mb-4">
                <div className="flex">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} size={14} className={s <= Math.round(product.ratings.average) ? 'text-gold-400 fill-gold-400' : 'text-cream-300'} />
                  ))}
                </div>
                <span className="text-sm text-mink/60">{product.ratings.average} ({product.ratings.count} avis)</span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <span className="font-display text-3xl text-[#2C1810]">{formatPrice(product.price)}</span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-lg text-mink/40 line-through">{formatPrice(product.originalPrice)}</span>
              )}
            </div>

            <div className="gold-divider mb-6" />

            <p className="text-sm text-mink leading-relaxed mb-6">{product.shortDescription || product.description}</p>

            {/* Details chips */}
            <div className="flex flex-wrap gap-2 mb-8">
              <span className="px-3 py-1.5 bg-cream-100 text-xs tracking-wider text-mink border border-cream-200">
                {getMaterialLabel(product.material)}
              </span>
              <span className="px-3 py-1.5 bg-cream-100 text-xs tracking-wider text-mink border border-cream-200">
                {getCollectionLabel(product.collection)}
              </span>
              {product.stock > 0 ? (
                <span className="px-3 py-1.5 bg-green-50 text-xs tracking-wider text-green-700 border border-green-200">
                  En stock
                </span>
              ) : (
                <span className="px-3 py-1.5 bg-red-50 text-xs tracking-wider text-red-600 border border-red-200">
                  Épuisé
                </span>
              )}
            </div>

            {/* Quantity */}
            {product.stock > 0 && (
              <div className="flex items-center gap-4 mb-6">
                <span className="text-xs tracking-wider uppercase text-mink/60">Quantité</span>
                <div className="flex items-center">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="quantity-btn">
                    <Minus size={14} />
                  </button>
                  <span className="w-12 h-10 flex items-center justify-center border-y border-cream-300 text-sm font-medium">
                    {quantity}
                  </span>
                  <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))} className="quantity-btn">
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 mb-6">
              <button
                onClick={() => addToCart(product._id, quantity)}
                disabled={product.stock === 0}
                className={cn(
                  'flex-1 btn-gold flex items-center justify-center gap-2',
                  product.stock === 0 && 'opacity-50 cursor-not-allowed'
                )}
              >
                <ShoppingBag size={16} />
                {product.stock === 0 ? 'Épuisé' : inCart ? 'Dans le panier' : 'Ajouter au panier'}
              </button>
              <button
                onClick={() => toggleWishlist(product._id)}
                className={cn(
                  'w-14 flex items-center justify-center border transition-colors',
                  inWishlist ? 'border-red-300 text-red-400 bg-red-50' : 'border-mink/30 text-mink hover:border-gold-300 hover:text-gold-600'
                )}
              >
                <Heart size={18} fill={inWishlist ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 py-6 border-t border-cream-200">
              {[
                { icon: Droplets, text: 'Résistant à l\'eau' },
                { icon: Award, text: 'Qualité garantie' },
                { icon: Package, text: 'Livraison rapide' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex flex-col items-center gap-1.5 text-center">
                  <Icon size={18} className="text-gold-500" />
                  <span className="text-xs text-mink/60">{text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="mt-16">
          <div className="flex border-b border-cream-200 mb-8">
            {[
              { key: 'description', label: 'Description' },
              { key: 'details', label: 'Détails' },
              { key: 'reviews', label: `Avis (${product.ratings.count})` },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as typeof activeTab)}
                className={cn(
                  'px-6 py-4 text-xs tracking-widest uppercase transition-colors',
                  activeTab === tab.key
                    ? 'border-b-2 border-gold-500 text-gold-700 font-medium'
                    : 'text-mink/60 hover:text-mink'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'description' && (
            <div className="max-w-2xl">
              <p className="text-sm text-mink leading-relaxed">{product.description}</p>
              {product.features?.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {product.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-mink">
                      <span className="text-gold-500">◆</span> {f}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {activeTab === 'details' && (
            <div className="max-w-md space-y-3">
              {[
                { label: 'Matière', value: getMaterialLabel(product.material) },
                { label: 'Collection', value: getCollectionLabel(product.collection) },
                product.dimensions?.size && { label: 'Taille', value: product.dimensions.size },
                product.dimensions?.weight && { label: 'Poids', value: product.dimensions.weight },
                product.sku && { label: 'SKU', value: product.sku },
              ].filter(Boolean).map(detail => detail && (
                <div key={detail.label} className="flex justify-between py-3 border-b border-cream-200 text-sm">
                  <span className="text-mink/60 tracking-wide">{detail.label}</span>
                  <span className="text-[#2C1810] font-medium">{detail.value}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="max-w-2xl">
              {product.ratings.count === 0 ? (
                <p className="text-sm text-mink/50">Aucun avis pour le moment.</p>
              ) : (
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="font-display text-5xl text-[#2C1810]">{product.ratings.average}</p>
                    <div className="flex justify-center mt-2">
                      {[1,2,3,4,5].map(s => <Star key={s} size={14} className={s <= Math.round(product.ratings.average) ? 'text-gold-400 fill-gold-400' : 'text-cream-300'} />)}
                    </div>
                    <p className="text-xs text-mink/50 mt-1">{product.ratings.count} avis</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
