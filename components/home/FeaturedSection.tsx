'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Award, Droplets, Gift, Truck } from 'lucide-react';
import ProductCard from '@/components/product/ProductCard';
import { ProductGridSkeleton } from '@/components/shared/Skeleton';
import { useFeaturedProducts } from '@/hooks';

const features = [
  { icon: Award, label: 'Qualité', sub: 'Premium' },
  { icon: Droplets, label: 'Résistant', sub: 'à l\'eau' },
  { icon: Gift, label: 'Idéal pour', sub: 'Offrir' },
  { icon: Truck, label: 'Livraison', sub: 'Rapide' },
];

export function FeaturesStrip() {
  return (
    <section className="py-10 bg-cream-50 border-y border-cream-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, label, sub }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 flex items-center justify-center text-gold-500">
                <Icon size={24} />
              </div>
              <div>
                <p className="text-xs tracking-[0.15em] uppercase font-body font-semibold text-[#2C1810]">{label}</p>
                <p className="text-xs tracking-[0.15em] uppercase font-body font-semibold text-[#2C1810]">{sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturedProductsSection() {
  const { products, isLoading } = useFeaturedProducts();

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <span className="section-subtitle">Nos coups de cœur</span>
            <h2 className="section-title">Pièces Incontournables</h2>
          </div>
          <Link href="/boutique" className="text-sm tracking-wider text-gold-600 hover:text-gold-800 transition-colors underline-offset-4 hover:underline">
            Voir tout
          </Link>
        </motion.div>

        {isLoading ? (
          <ProductGridSkeleton count={4} />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.slice(0, 8).map((product, i) => (
              <ProductCard key={product._id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
