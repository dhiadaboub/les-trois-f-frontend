'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { isValidEmail } from '@/utils';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  const router = useRouter();

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(prev => ({ ...prev, [field]: e.target.value }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Nom requis';
    if (!form.email) e.email = 'Email requis';
    else if (!isValidEmail(form.email)) e.email = 'Email invalide';
    if (!form.password) e.password = 'Mot de passe requis';
    else if (form.password.length < 6) e.password = 'Minimum 6 caractères';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Les mots de passe ne correspondent pas';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    const success = await register(form.name, form.email, form.password);
    if (success) router.push('/');
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-cream-50 flex items-center justify-center px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-10">
          <Link href="/">
            <span className="font-display text-5xl text-gold-600">3f</span>
            <p className="text-xs tracking-[0.35em] text-mink mt-1 uppercase">Les Trois F</p>
          </Link>
        </div>

        <div className="bg-white border border-cream-200 p-8 shadow-card">
          <h2 className="font-display text-3xl text-[#2C1810] mb-2">Créer un compte</h2>
          <p className="text-sm text-mink/60 mb-8">Rejoignez la communauté Les Trois F</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {[
              { field: 'name', label: 'Nom complet', type: 'text', placeholder: 'Votre prénom et nom' },
              { field: 'email', label: 'Email', type: 'email', placeholder: 'votre@email.com' },
            ].map(({ field, label, type, placeholder }) => (
              <div key={field}>
                <label className="block text-xs tracking-widest uppercase text-mink mb-2">{label}</label>
                <input
                  type={type}
                  value={form[field as keyof typeof form]}
                  onChange={update(field)}
                  className="luxury-input"
                  placeholder={placeholder}
                />
                {errors[field] && <p className="text-red-500 text-xs mt-1">{errors[field]}</p>}
              </div>
            ))}

            <div>
              <label className="block text-xs tracking-widest uppercase text-mink mb-2">Mot de passe</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={update('password')}
                  className="luxury-input pr-12"
                  placeholder="Minimum 6 caractères"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-mink/40">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>

            <div>
              <label className="block text-xs tracking-widest uppercase text-mink mb-2">Confirmer le mot de passe</label>
              <input
                type="password"
                value={form.confirmPassword}
                onChange={update('confirmPassword')}
                className="luxury-input"
                placeholder="Répétez votre mot de passe"
              />
              {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
            </div>

            <button type="submit" disabled={isLoading} className="btn-gold w-full disabled:opacity-60">
              {isLoading ? 'Création...' : 'Créer mon compte'}
            </button>
          </form>

          <p className="text-center text-sm text-mink/60 mt-6">
            Déjà un compte?{' '}
            <Link href="/login" className="text-gold-600 hover:text-gold-800 font-medium">Se connecter</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
