import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';

export const metadata: Metadata = {
  title: {
    default: 'Les Trois F — Bijoux de Luxe en Tunisie',
    template: '%s | Les Trois F',
  },
  description: 'Les petits détails qui font toute la différence. Bijoux en argent et plaqué or de haute qualité, résistants à l\'eau. Livraison rapide partout en Tunisie.',
  keywords: ['bijoux', 'argent', 'or', 'bagues', 'bracelets', 'colliers', 'Tunisie', 'luxe'],
  openGraph: {
    type: 'website',
    locale: 'fr_TN',
    url: 'https://lestroisf.tn',
    siteName: 'Les Trois F',
    title: 'Les Trois F — Bijoux de Luxe en Tunisie',
    description: 'Les petits détails qui font toute la différence.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Jost:wght@300;400;500;600;700&family=Great+Vibes&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="bg-cream-50 font-body antialiased">
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              {children}
              <Toaster
                position="top-right"
                toastOptions={{
                  duration: 3000,
                  style: {
                    fontFamily: 'Jost, sans-serif',
                    fontSize: '0.875rem',
                    borderRadius: '0',
                    border: '1px solid rgba(226, 187, 92, 0.3)',
                    background: '#FDFAF5',
                    color: '#2C1810',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                  },
                  success: {
                    iconTheme: { primary: '#B8860B', secondary: '#FAF5EC' },
                  },
                  error: {
                    iconTheme: { primary: '#DC2626', secondary: '#FEF2F2' },
                  },
                }}
              />
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
