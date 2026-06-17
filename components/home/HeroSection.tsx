'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const JewelShape = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 60 60" className={className} fill="none">
    <polygon points="30,5 55,20 55,40 30,55 5,40 5,20" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.6"/>
    <polygon points="30,12 48,22 48,38 30,48 12,38 12,22" stroke="currentColor" strokeWidth="0.5" fill="currentColor" fillOpacity="0.05"/>
    <circle cx="30" cy="30" r="4" fill="currentColor" opacity="0.4"/>
  </svg>
);

const DiamondShape = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 40 40" className={className} fill="none">
    <polygon points="20,2 38,15 38,25 20,38 2,25 2,15" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.08"/>
    <polygon points="20,8 32,17 32,23 20,32 8,23 8,17" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.5"/>
  </svg>
);

const RingShape = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 50 50" className={className} fill="none">
    <circle cx="25" cy="25" r="20" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.5"/>
    <circle cx="25" cy="25" r="13" stroke="currentColor" strokeWidth="0.5" fill="none" opacity="0.3"/>
    <circle cx="25" cy="5" r="3" fill="currentColor" opacity="0.6"/>
  </svg>
);

const StarShape = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 30 30" className={className} fill="none">
    <path d="M15 2 L17 11 L26 11 L19 17 L22 26 L15 21 L8 26 L11 17 L4 11 L13 11 Z" stroke="currentColor" strokeWidth="0.8" fill="currentColor" fillOpacity="0.15" opacity="0.7"/>
  </svg>
);

const StatItem = ({ value, label, delay }: { value: string; label: string; delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    className="text-center"
  >
    <p className="font-display text-2xl md:text-3xl text-gold-500 font-light">{value}</p>
    <p className="text-xs tracking-widest uppercase text-mink/60 mt-0.5">{label}</p>
  </motion.div>
);

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-[55vh] bg-cream-50 overflow-hidden flex flex-col">

      {/* Background pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,rgba(226,187,92,0.12),transparent)]" />
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(#8B7355 1px, transparent 1px), linear-gradient(90deg, #8B7355 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="diag" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <line x1="0" y1="80" x2="80" y2="0" stroke="#B8860B" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#diag)"/>
        </svg>
      </div>

      {/* Floating shapes */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 pointer-events-none">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute top-[8%] left-[5%] text-gold-300 w-10 h-10 opacity-40"><JewelShape /></motion.div>

        <motion.div animate={{ y: [-6, 6, -6] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[12%] left-[14%] text-gold-400 w-6 h-6 opacity-50"><DiamondShape /></motion.div>

        <motion.div animate={{ rotate: -360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-[5%] left-[22%] text-gold-200 w-7 h-7 opacity-30"><StarShape /></motion.div>

        <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute top-[6%] right-[8%] text-gold-400 w-14 h-14 opacity-35"><RingShape /></motion.div>

        <motion.div animate={{ rotate: 360 }} transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute top-[15%] right-[18%] text-gold-300 w-8 h-8 opacity-40"><JewelShape /></motion.div>

        <motion.div animate={{ y: [-5, 8, -5] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="absolute top-[8%] right-[28%] text-gold-500 w-5 h-5 opacity-60"><DiamondShape /></motion.div>

        <motion.div animate={{ x: [-5, 5, -5] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[45%] left-[3%] text-gold-300 w-10 h-10 opacity-30"><RingShape /></motion.div>

        <motion.div animate={{ x: [5, -5, 5] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-[40%] right-[4%] text-gold-300 w-9 h-9 opacity-35"><DiamondShape /></motion.div>

        <motion.div animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-[15%] right-[12%] text-gold-400 w-12 h-12 opacity-25"><JewelShape /></motion.div>

        <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          className="absolute bottom-[18%] left-[20%] text-gold-300 w-8 h-8 opacity-40"><RingShape /></motion.div>

        {[
          { top: '22%', left: '32%', delay: 0 },
          { top: '38%', left: '70%', delay: 1 },
          { top: '65%', left: '38%', delay: 2 },
          { top: '70%', left: '62%', delay: 0.5 },
          { top: '18%', left: '48%', delay: 1.5 },
        ].map((dot, i) => (
          <motion.div key={i}
            animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: dot.delay }}
            className="absolute w-4 h-4 text-gold-400"
            style={{ top: dot.top, left: dot.left }}
          ><StarShape /></motion.div>
        ))}

        {[
          { top: '10%', left: '40%' }, { top: '30%', left: '60%' },
          { top: '50%', left: '25%' }, { top: '60%', left: '75%' },
          { top: '80%', left: '45%' }, { top: '20%', left: '80%' },
        ].map((dot, i) => (
          <motion.div key={`dot-${i}`}
            animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4, ease: 'easeInOut' }}
            className="absolute w-1.5 h-1.5 rounded-full bg-gold-400"
            style={{ top: dot.top, left: dot.left }}
          />
        ))}
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-8 text-center">

        {/* Badge */}
        <motion.div initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-5">
          <div className="h-px w-10 bg-gold-gradient" />
          <span className="flex items-center gap-1.5 text-xs tracking-[0.3em] uppercase text-gold-600 font-medium">
            <Sparkles size={11} /> Nouvelle Collection 2025 <Sparkles size={11} />
          </span>
          <div className="h-px w-10 bg-gold-gradient" />
        </motion.div>

        {/* Logo mark */}
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }} className="mb-5">
          <div className="relative inline-block">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              className="w-20 h-20 rounded-full border border-gold-300/40 absolute -inset-2" />
            <motion.div animate={{ rotate: -360 }} transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="w-16 h-16 rounded-full border border-dashed border-gold-400/30 absolute inset-0" />
            <div className="w-16 h-16 rounded-full bg-white/80 backdrop-blur-sm border border-gold-200/60 shadow-gold flex flex-col items-center justify-center relative">
              <span className="font-display text-2xl text-gold-600 leading-none font-light">3f</span>
              <span className="text-[0.4rem] tracking-[0.25em] uppercase text-mink/60 mt-0.5">Les Trois F</span>
            </div>
          </div>
        </motion.div>

        {/* Heading */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }} className="mb-2">
          <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-light text-[#2C1810] tracking-wide leading-tight">
            Les Petits <span className="text-gold-gradient">Détails</span>
          </h1>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }} className="mb-5">
          <p className="font-script text-3xl md:text-4xl text-gold-500">
            qui font toute la différence
          </p>
        </motion.div>

        {/* Description */}
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-mink/60 text-sm max-w-sm mx-auto mb-6 leading-relaxed tracking-wide">
          Bijoux en argent et plaqué or — résistants à l'eau, conçus pour sublimer chaque moment.
        </motion.p>

        {/* CTAs */}
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }} className="flex flex-col sm:flex-row gap-3 mb-8">
          <Link href="/boutique" className="btn-gold flex items-center gap-2 group px-7 py-3">
            Découvrir la Collection
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="/boutique?collection=new-arrivals" className="btn-outline-gold px-7 py-3">
            Nouveautés
          </Link>
        </motion.div>

        {/* Divider */}
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }} className="w-24 mx-auto mb-6">
          <div className="gold-divider" />
          <div className="flex justify-center gap-2 mt-1.5">
            <span className="w-1 h-1 rounded-full bg-gold-400" />
            <span className="w-2 h-1 rounded-full bg-gold-500" />
            <span className="w-1 h-1 rounded-full bg-gold-400" />
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.7 }} className="grid grid-cols-3 gap-6 md:gap-12">
          <StatItem value="500+" label="Clientes Satisfaites" delay={0.8} />
          <StatItem value="100%" label="Résistant à l'eau" delay={0.9} />
          <StatItem value="2" label="Collections Exclusives" delay={1.0} />
        </motion.div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 w-full">
        <div className="gold-divider" />
        <div className="bg-white/60 backdrop-blur-sm py-3 px-6">
          <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-5 md:gap-10">
            {[
              { icon: '🏆', text: 'Qualité Premium' },
              { icon: '💧', text: "Résistant à l'eau" },
              { icon: '🎁', text: 'Idéal pour offrir' },
              { icon: '🚚', text: 'Livraison rapide' },
            ].map((item, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0 + i * 0.1 }}
                className="flex items-center gap-2 text-xs tracking-widest uppercase text-mink/60">
                <span>{item.icon}</span>
                <span>{item.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}