'use client';

import Link from 'next/link';
import { Instagram, Facebook, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#2C1810] text-cream-200 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex flex-col items-start mb-4">
              <span className="font-display text-4xl text-gold-300 font-light">3f</span>
              <span className="text-[0.55rem] tracking-[0.35em] text-cream-400 uppercase mt-0.5">Les Trois F</span>
            </Link>
            <p className="text-sm text-cream-400 leading-relaxed font-script text-xl">
              Les petits détails qui font toute la différence ♥
            </p>
            <div className="flex gap-4 mt-6">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-cream-400 hover:text-gold-300 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-cream-400 hover:text-gold-300 transition-colors">
                <Facebook size={18} />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="text-cream-400 hover:text-gold-300 transition-colors">
                <svg className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
              </a>
            </div>
          </div>

          {/* Liens utiles */}
          <div>
            <h4 className="text-xs tracking-[0.25em] uppercase text-gold-300 mb-5 font-body font-medium">Liens utiles</h4>
            <ul className="space-y-3">
              {[
                { label: 'À propos', href: '/about' },
                { label: 'FAQ', href: '/faq' },
                { label: 'Livraison & Retours', href: '/livraison' },
                { label: 'Contact', href: '/contact' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-cream-400 hover:text-gold-300 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h4 className="text-xs tracking-[0.25em] uppercase text-gold-300 mb-5 font-body font-medium">Collections</h4>
            <ul className="space-y-3">
              {[
                { label: 'Collection Fodha', href: '/boutique?collection=fodha' },
                { label: 'Collection Dhahab', href: '/boutique?collection=dhahab' },
                { label: 'Nouveautés', href: '/boutique?collection=new-arrivals' },
                { label: 'Meilleures Ventes', href: '/boutique?sort=-sold' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-cream-400 hover:text-gold-300 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xs tracking-[0.25em] uppercase text-gold-300 mb-5 font-body font-medium">Restez connectée</h4>
            <p className="text-sm text-cream-400 mb-4 leading-relaxed">
              Inscrivez-vous pour recevoir nos nouveautés et offres exclusives.
            </p>
            <form className="flex gap-0" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Votre e-mail"
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 text-cream-100 placeholder:text-cream-500 text-sm outline-none focus:border-gold-300 transition-colors font-body"
              />
              <button className="px-4 py-3 bg-gold-gradient text-white text-xs tracking-widest uppercase font-medium hover:opacity-90 transition-opacity whitespace-nowrap">
                S'inscrire
              </button>
            </form>
          </div>
        </div>

        <div className="gold-divider my-10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream-500">
          <p>© 2025 les trois f. Tous droits réservés.</p>
          <div className="flex gap-6">
            <Link href="/mentions-legales" className="hover:text-gold-300 transition-colors">Mentions légales</Link>
            <Link href="/politique-confidentialite" className="hover:text-gold-300 transition-colors">Politique de confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
