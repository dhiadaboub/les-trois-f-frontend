'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useCategories } from '@/hooks';

const fallbackCategories = [
  { _id: '1', name: 'Bagues', nameFr: 'Bagues', icon: '💍', slug: 'bagues' },
  { _id: '2', name: 'Bracelets', nameFr: 'Bracelets', icon: '📿', slug: 'bracelets' },
  { _id: '3', name: 'Colliers', nameFr: 'Colliers', icon: '🔗', slug: 'colliers' },
  { _id: '4', name: "Boucles d'Oreilles", nameFr: "Boucles d'Oreilles", icon: '✨', slug: 'boucles-oreilles' },
  { _id: '5', name: '& Plus encore', nameFr: '& Plus encore', icon: '👑', slug: 'ensembles' },
];

export default function CategoriesSection() {
  const { categories, isLoading } = useCategories();
  const displayCats = (categories.length > 0 ? categories : fallbackCategories) as typeof fallbackCategories;

  return (
    <section className="py-16 bg-cream-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-6 flex-wrap"
        >
          {displayCats.map((cat, i) => (
            <motion.div
              key={cat._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                href={`/boutique?category=${cat.slug}`}
                className="group flex flex-col items-center gap-3 w-28"
              >
                <div className="w-20 h-20 rounded-full border-2 border-cream-300 group-hover:border-gold-300 bg-white flex items-center justify-center text-2xl transition-all duration-300 shadow-card group-hover:shadow-gold">
                  {cat.icon}
                </div>
                <span className="text-xs tracking-[0.15em] uppercase font-body font-medium text-mink group-hover:text-gold-700 transition-colors text-center">
                  {cat.nameFr || cat.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
