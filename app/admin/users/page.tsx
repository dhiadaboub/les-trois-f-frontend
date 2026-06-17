'use client';
import { useState, useEffect } from 'react';
import { adminAPI } from '@/services/api';
import { User } from '@/types';
import { formatDate } from '@/utils';
import toast from 'react-hot-toast';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await adminAPI.getUsers({ search: search || undefined });
        setUsers(data.data);
      } catch { toast.error('Erreur'); }
      finally { setLoading(false); }
    };
    fetch();
  }, [search]);

  const toggleActive = async (id: string, isActive: boolean) => {
    try {
      await adminAPI.updateUser(id, { isActive: !isActive });
      setUsers(prev => prev.map(u => u._id===id ? {...u, isActive:!isActive} : u));
      toast.success('Utilisateur mis à jour');
    } catch { toast.error('Erreur'); }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl">Utilisateurs</h1>
        <input placeholder="Rechercher..." className="luxury-input w-56 text-sm"
          value={search} onChange={e=>setSearch(e.target.value)} />
      </div>
      <div className="bg-white border border-cream-200 overflow-hidden">
        {loading ? <div className="shimmer h-64" /> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-cream-100 border-b border-cream-200">
                <tr>{['Nom','Email','Rôle','Statut','Inscription','Actions'].map(h=>(
                  <th key={h} className="px-5 py-3 text-left text-xs tracking-wider uppercase text-mink">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-cream-100">
                {users.map(user => (
                  <tr key={user._id} className="hover:bg-cream-50">
                    <td className="px-5 py-3 font-medium">{user.name}</td>
                    <td className="px-5 py-3 text-mink/70">{user.email}</td>
                    <td className="px-5 py-3">
                      <span className={`px-2.5 py-1 text-xs tracking-wider uppercase ${user.role==='admin' ? 'bg-gold-50 text-gold-700' : 'bg-cream-100 text-mink'}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <span className={`px-2.5 py-1 text-xs ${(user as User & {isActive:boolean}).isActive ? 'text-green-600 bg-green-50' : 'text-red-500 bg-red-50'}`}>
                        {(user as User & {isActive:boolean}).isActive ? 'Actif' : 'Inactif'}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-mink/70">{formatDate(user.createdAt)}</td>
                    <td className="px-5 py-3">
                      {user.role !== 'admin' && (
                        <button onClick={()=>toggleActive(user._id, (user as User & {isActive:boolean}).isActive)}
                          className={`text-xs hover:underline ${(user as User & {isActive:boolean}).isActive ? 'text-red-500' : 'text-green-600'}`}>
                          {(user as User & {isActive:boolean}).isActive ? 'Désactiver' : 'Activer'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {users.length===0 && <div className="text-center py-16 text-mink/40">Aucun utilisateur</div>}
          </div>
        )}
      </div>
    </div>
  );
}
