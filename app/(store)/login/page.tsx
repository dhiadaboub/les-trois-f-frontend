'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { isValidEmail } from '@/utils';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const validate = () => {
    const e: Record<string, string> = {};
    if (!email) e.email = 'Email requis';
    else if (!isValidEmail(email)) e.email = 'Email invalide';
    if (!password) e.password = 'Mot de passe requis';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    const success = await login(email, password);
    if (success) router.push('/');
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-cream-50 flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#2C1810] flex-col items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full border border-gold-300" />
          <div className="absolute bottom-1/4 right-1/4 w-40 h-40 rounded-full border border-gold-300" />
        </div>
        <div className="relative z-10 text-center">
          <span className="font-display text-7xl text-gold-300 font-light block mb-2">3f</span>
          <span className="text-xs tracking-[0.4em] text-cream-400 uppercase">Les Trois F</span>
          <div className="gold-divider w-24 mx-auto my-8" />
          <p className="font-script text-3xl text-cream-300">Les petits détails qui</p>
          <p className="font-script text-3xl text-gold-300">font toute la différence</p>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-10">
            <span className="font-display text-5xl text-gold-600">3f</span>
            <p className="text-xs tracking-[0.35em] text-mink mt-1 uppercase">Les Trois F</p>
          </div>

          <h2 className="font-display text-4xl text-[#2C1810] mb-2">Connexion</h2>
          <p className="text-sm text-mink/60 mb-8">Bienvenue, entrez vos identifiants</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs tracking-widest uppercase text-mink mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="luxury-input"
                placeholder="votre@email.com"
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-xs tracking-widest uppercase text-mink mb-2">Mot de passe</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="luxury-input pr-12"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-mink/40 hover:text-mink transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn-gold w-full disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-mink/60">
              Pas encore de compte?{' '}
              <Link href="/register" className="text-gold-600 hover:text-gold-800 transition-colors font-medium">
                Créer un compte
              </Link>
            </p>
          </div>

          <div className="mt-6 p-4 bg-cream-100 border border-cream-200 text-xs text-mink/60">
            <p className="font-medium mb-1">Compte de démonstration:</p>
            <p>Admin: admin@lestroisf.tn / Admin@2025!</p>
            <p>User: sophie@test.com / Password123!</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
