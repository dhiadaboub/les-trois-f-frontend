'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { ordersAPI } from '@/services/api';
import { formatPrice, calculateCartTotals } from '@/utils';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const { shippingCost, total, isFreeShipping } = calculateCartTotals(subtotal);

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    country: 'Tunisia',
    paymentMethod: 'cash_on_delivery' as const,
    notes: '',
  });

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.street || !form.city) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }

    setIsLoading(true);
    try {
      const { data } = await ordersAPI.create({
        items: items.map(item => ({ product: item.product._id, quantity: item.quantity })),
        shippingAddress: { name: form.name, email: form.email, phone: form.phone, street: form.street, city: form.city, country: form.country },
        paymentMethod: form.paymentMethod,
        notes: form.notes,
      });

      if (data.success) {
        setOrderNumber(data.data.orderNumber);
        setSuccess(true);
        await clearCart();
      }
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Erreur lors de la commande');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAuthenticated) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="font-display text-2xl text-mink/60 mb-6">Veuillez vous connecter</p>
        <Link href="/login" className="btn-gold">Se connecter</Link>
      </div>
    </div>
  );

  if (success) return (
    <div className="min-h-screen bg-cream-50 flex items-center justify-center px-6">
      <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center max-w-md">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} className="text-green-500" />
        </div>
        <h2 className="font-display text-4xl text-[#2C1810] mb-4">Commande confirmée!</h2>
        <p className="text-mink/60 mb-2">Merci pour votre commande</p>
        <p className="text-gold-700 font-medium mb-8">Numéro: {orderNumber}</p>
        <div className="flex gap-4 justify-center">
          <Link href="/orders" className="btn-gold">Mes commandes</Link>
          <Link href="/boutique" className="btn-outline-gold">Continuer</Link>
        </div>
      </motion.div>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream-50">
      <div className="bg-white border-b border-cream-200 py-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="section-title">Finaliser la commande</h1>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-12">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Shipping form */}
            <div className="lg:col-span-3 space-y-6">
              <div className="bg-white border border-cream-200 p-6">
                <h2 className="font-display text-2xl text-[#2C1810] mb-6">Informations de livraison</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { field: 'name', label: 'Nom complet*', type: 'text' },
                    { field: 'email', label: 'Email*', type: 'email' },
                    { field: 'phone', label: 'Téléphone*', type: 'tel' },
                    { field: 'city', label: 'Ville*', type: 'text' },
                  ].map(({ field, label, type }) => (
                    <div key={field}>
                      <label className="block text-xs tracking-widest uppercase text-mink mb-2">{label}</label>
                      <input type={type} value={form[field as keyof typeof form] as string} onChange={update(field)} className="luxury-input" />
                    </div>
                  ))}
                  <div className="sm:col-span-2">
                    <label className="block text-xs tracking-widest uppercase text-mink mb-2">Adresse*</label>
                    <input type="text" value={form.street} onChange={update('street')} className="luxury-input" placeholder="Numéro et nom de rue" />
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white border border-cream-200 p-6">
                <h2 className="font-display text-2xl text-[#2C1810] mb-6">Mode de paiement</h2>
                <div className="space-y-3">
                  {[
                    { value: 'cash_on_delivery', label: 'Paiement à la livraison', desc: 'Payez en espèces à la réception' },
                    { value: 'bank_transfer', label: 'Virement bancaire', desc: 'Nous vous enverrons les détails' },
                  ].map(opt => (
                    <label key={opt.value} className={`flex items-start gap-4 p-4 border cursor-pointer transition-colors ${form.paymentMethod === opt.value ? 'border-gold-300 bg-gold-50' : 'border-cream-200 hover:border-gold-200'}`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={opt.value}
                        checked={form.paymentMethod === opt.value}
                        onChange={update('paymentMethod')}
                        className="mt-1 accent-gold-500"
                      />
                      <div>
                        <p className="text-sm font-medium text-[#2C1810]">{opt.label}</p>
                        <p className="text-xs text-mink/60">{opt.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div className="bg-white border border-cream-200 p-6">
                <label className="block text-xs tracking-widest uppercase text-mink mb-2">Notes de commande</label>
                <textarea value={form.notes} onChange={update('notes')} rows={3} className="luxury-input resize-none" placeholder="Instructions spéciales..." />
              </div>
            </div>

            {/* Order summary */}
            <div className="lg:col-span-2">
              <div className="bg-white border border-cream-200 p-6 sticky top-24">
                <h2 className="font-display text-2xl text-[#2C1810] mb-6">Votre commande</h2>
                <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
                  {items.map(item => (
                    <div key={item._id} className="flex justify-between text-sm">
                      <span className="text-mink">{item.product.name} × {item.quantity}</span>
                      <span className="font-medium text-[#2C1810]">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="gold-divider mb-4" />
                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex justify-between text-mink">
                    <span>Sous-total</span><span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-mink">
                    <span>Livraison</span>
                    <span>{isFreeShipping ? <span className="text-green-600">Gratuite</span> : formatPrice(shippingCost)}</span>
                  </div>
                  <div className="gold-divider" />
                  <div className="flex justify-between font-display text-xl text-[#2C1810]">
                    <span>Total</span><span>{formatPrice(total)}</span>
                  </div>
                </div>
                <button type="submit" disabled={isLoading || items.length === 0} className="btn-gold w-full disabled:opacity-60">
                  {isLoading ? 'Traitement...' : 'Confirmer la commande'}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
