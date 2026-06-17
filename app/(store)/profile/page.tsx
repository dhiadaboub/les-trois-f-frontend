'use client';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { authAPI } from '@/services/api';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { User, Lock, Package, Heart } from 'lucide-react';

export default function ProfilePage() {
  const { user, isAuthenticated, updateUser, logout } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<'profile'|'password'>('profile');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: user?.name||'', phone: user?.phone||'', street: user?.address?.street||'', city: user?.address?.city||'', country: user?.address?.country||'Tunisia' });
  const [pwForm, setPwForm] = useState({ currentPassword:'', newPassword:'', confirmPassword:'' });

  if (!isAuthenticated) { router.push('/login'); return null; }

  const handleProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await authAPI.updateProfile({ name: form.name, phone: form.phone, address: { street: form.street, city: form.city, country: form.country } });
      if (data.success) { updateUser(data.user); toast.success('Profil mis à jour!'); }
    } catch { toast.error('Erreur lors de la mise à jour'); }
    finally { setLoading(false); }
  };

  const handlePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pwForm.newPassword !== pwForm.confirmPassword) { toast.error('Les mots de passe ne correspondent pas'); return; }
    setLoading(true);
    try {
      await authAPI.changePassword({ currentPassword: pwForm.currentPassword, newPassword: pwForm.newPassword });
      toast.success('Mot de passe changé!');
      setPwForm({ currentPassword:'', newPassword:'', confirmPassword:'' });
    } catch { toast.error('Mot de passe actuel incorrect'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-cream-50 py-12">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="section-subtitle">Mon Espace</span>
          <h1 className="section-title">Mon Profil</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="bg-white border border-cream-200 p-6 space-y-2 h-fit">
            <div className="text-center pb-4 border-b border-cream-100">
              <div className="w-16 h-16 bg-gold-gradient rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-white font-display text-2xl">{user?.name?.[0]}</span>
              </div>
              <p className="font-display text-lg">{user?.name}</p>
              <p className="text-xs text-mink/60">{user?.email}</p>
            </div>
            {[
              { id:'profile', icon: User, label:'Informations' },
              { id:'password', icon: Lock, label:'Mot de passe' },
            ].map(item => (
              <button key={item.id} onClick={() => setTab(item.id as 'profile'|'password')}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm tracking-wider uppercase transition-colors ${tab===item.id ? 'bg-gold-50 text-gold-700 font-medium' : 'text-mink hover:bg-cream-50'}`}>
                <item.icon size={15}/> {item.label}
              </button>
            ))}
            <Link href="/orders" className="flex items-center gap-3 px-3 py-2.5 text-sm tracking-wider uppercase text-mink hover:bg-cream-50 transition-colors w-full">
              <Package size={15}/> Commandes
            </Link>
            <Link href="/wishlist" className="flex items-center gap-3 px-3 py-2.5 text-sm tracking-wider uppercase text-mink hover:bg-cream-50 transition-colors w-full">
              <Heart size={15}/> Favoris
            </Link>
            <button onClick={logout} className="w-full text-left px-3 py-2.5 text-sm tracking-wider uppercase text-red-400 hover:bg-red-50 transition-colors">
              Déconnexion
            </button>
          </div>
          {/* Content */}
          <div className="md:col-span-3 bg-white border border-cream-200 p-8">
            {tab === 'profile' && (
              <form onSubmit={handleProfile} className="space-y-5">
                <h2 className="font-display text-2xl mb-6">Mes Informations</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs tracking-wider uppercase text-mink mb-2">Nom complet</label>
                    <input className="luxury-input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-xs tracking-wider uppercase text-mink mb-2">Téléphone</label>
                    <input className="luxury-input" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-xs tracking-wider uppercase text-mink mb-2">Adresse</label>
                    <input className="luxury-input" value={form.street} onChange={e=>setForm({...form,street:e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-xs tracking-wider uppercase text-mink mb-2">Ville</label>
                    <input className="luxury-input" value={form.city} onChange={e=>setForm({...form,city:e.target.value})} />
                  </div>
                </div>
                <button type="submit" disabled={loading} className="btn-gold w-full sm:w-auto">
                  {loading ? 'Enregistrement...' : 'Enregistrer'}
                </button>
              </form>
            )}
            {tab === 'password' && (
              <form onSubmit={handlePassword} className="space-y-5">
                <h2 className="font-display text-2xl mb-6">Changer le mot de passe</h2>
                {['currentPassword','newPassword','confirmPassword'].map((field,i) => (
                  <div key={field}>
                    <label className="block text-xs tracking-wider uppercase text-mink mb-2">
                      {['Mot de passe actuel','Nouveau mot de passe','Confirmer le mot de passe'][i]}
                    </label>
                    <input type="password" className="luxury-input"
                      value={pwForm[field as keyof typeof pwForm]}
                      onChange={e=>setPwForm({...pwForm,[field]:e.target.value})} />
                  </div>
                ))}
                <button type="submit" disabled={loading} className="btn-gold">
                  {loading ? 'Mise à jour...' : 'Mettre à jour'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
