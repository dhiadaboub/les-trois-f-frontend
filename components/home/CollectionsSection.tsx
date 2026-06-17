'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

export default function CollectionsSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Fodha Collection */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden bg-cream-100 group cursor-pointer"
          >
            <Link href="/boutique?collection=fodha">
              <div className="flex items-center min-h-[240px]">
                <div className="flex-1 p-10">
                  <span className="font-script text-5xl text-blush block mb-2">Fodha</span>
                  <p className="text-xs tracking-[0.2em] uppercase text-mink font-body font-medium mb-1">Pour la douceur</p>
                  <p className="text-xs tracking-[0.2em] uppercase text-mink font-body font-medium mb-4">et l'élégance</p>
                  <span className="text-gold-500">♥</span>
                </div>
                <div className="w-48 h-48 relative flex-shrink-0 mr-6">
                  <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-white shadow-luxury mx-auto">
                    <Image
                      src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=300"
                      alt="Collection Fodha"
                      width={160}
                      height={160}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gold-50/0 group-hover:bg-gold-50/20 transition-colors duration-300" />
            </Link>
          </motion.div>

          {/* Dhahab Collection */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden bg-champagne group cursor-pointer"
          >
            <Link href="/boutique?collection=dhahab">
              <div className="flex items-center min-h-[240px]">
                <div className="flex-1 p-10">
                  <span className="font-script text-5xl text-gold-600 block mb-2">Dhahab</span>
                  <p className="text-xs tracking-[0.2em] uppercase text-mink font-body font-medium mb-1">Pour la luxe</p>
                  <p className="text-xs tracking-[0.2em] uppercase text-mink font-body font-medium mb-4">et l'éclat</p>
                  <span className="text-gold-500">♥</span>
                </div>
                <div className="w-48 h-48 relative flex-shrink-0 mr-6">
                  <Image
                    src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300"
                    alt="Collection Dhahab"
                    width={200}
                    height={200}
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className="absolute inset-0 bg-gold-100/0 group-hover:bg-gold-100/20 transition-colors duration-300" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
