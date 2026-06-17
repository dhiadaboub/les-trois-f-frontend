'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, Search, X } from 'lucide-react';
import { productsAPI, categoriesAPI } from '@/services/api';
import { Product, Category } from '@/types';
import { formatPrice, getMaterialLabel } from '@/utils';
import toast from 'react-hot-toast';

const emptyForm = {
  name: '', description: '', shortDescription: '', price: '', originalPrice: '',
  category: '', material: 'silver', collection: 'new-arrivals', stock: '',
  isFeatured: false, isNew: false, onSale: false,
  images: [{ url: '', alt: '', isPrimary: true }],
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const fetchProducts = async () => {
    const { data } = await productsAPI.getAll({ limit: 50 });
    setProducts(data.data);
  };

  useEffect(() => {
    Promise.all([
      productsAPI.getAll({ limit: 50 }),
      categoriesAPI.getAll()
    ]).then(([pRes, cRes]) => {
      setProducts(pRes.data.data);
      setCategories(cRes.data.data);
    }).finally(() => setIsLoading(false));
  }, []);

  const openCreate = () => {
    setEditProduct(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (product: Product) => {
    setEditProduct(product);
    setForm({
      name: product.name,
      description: product.description,
      shortDescription: product.shortDescription || '',
      price: String(product.price),
      originalPrice: String(product.originalPrice || ''),
      category: typeof product.category === 'object' ? product.category._id : product.category,
      material: product.material,
      collection: product.collection,
      stock: String(product.stock),
      isFeatured: product.isFeatured,
      isNew: product.isNew,
      onSale: product.onSale,
      images: product.images.length > 0 ? product.images : [{ url: '', alt: '', isPrimary: true }],
    });
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!form.name || !form.price || !form.category || !form.stock) {
      toast.error('Veuillez remplir tous les champs requis');
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        originalPrice: form.originalPrice ? Number(form.originalPrice) : undefined,
        stock: Number(form.stock),
        images: form.images.filter(img => img.url),
      };

      if (editProduct) {
        await productsAPI.update(editProduct._id, payload);
        toast.success('Produit mis à jour');
      } else {
        await productsAPI.create(payload);
        toast.success('Produit créé');
      }
      setModalOpen(false);
      await fetchProducts();
    } catch (error: any) {
      toast.error(error?.response?.data?.message || 'Erreur');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Supprimer ce produit?')) return;
    try {
      await productsAPI.delete(id);
      toast.success('Produit supprimé');
      setProducts(prev => prev.filter(p => p._id !== id));
    } catch {
      toast.error('Erreur lors de la suppression');
    }
  };

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-4xl text-[#2C1810]">Produits</h1>
          <p className="text-sm text-mink/60 mt-1">{products.length} produits au total</p>
        </div>
        <button onClick={openCreate} className="btn-gold flex items-center gap-2">
          <Plus size={16} /> Nouveau produit
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-sm">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-mink/40" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher un produit..."
          className="luxury-input pl-9 text-sm py-2.5"
        />
      </div>

      {/* Table */}
      {isLoading ? (
        <div className="space-y-3">{[1,2,3,4,5].map(i => <div key={i} className="shimmer h-16 w-full" />)}</div>
      ) : (
        <div className="bg-white border border-cream-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-cream-50 border-b border-cream-200">
                  {['Produit', 'Catégorie', 'Prix', 'Stock', 'Statut', 'Actions'].map(h => (
                    <th key={h} className="text-left py-3 px-4 text-xs tracking-wider uppercase text-mink/50 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-100">
                {filtered.map(product => (
                  <tr key={product._id} className="hover:bg-cream-50 transition-colors">
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-[#2C1810]">{product.name}</p>
                        <p className="text-xs text-mink/50">{getMaterialLabel(product.material)}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-mink/70 text-xs">
                      {typeof product.category === 'object' ? product.category.nameFr || product.category.name : '—'}
                    </td>
                    <td className="py-3 px-4 font-medium">{formatPrice(product.price)}</td>
                    <td className="py-3 px-4">
                      <span className={product.stock <= 5 ? 'text-red-500 font-medium' : product.stock <= 15 ? 'text-amber-600' : 'text-green-600'}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-1 flex-wrap">
                        {product.isFeatured && <span className="badge-gold text-[10px] px-2 py-0.5">Vedette</span>}
                        {product.isNew && <span className="badge-new text-[10px] px-2 py-0.5">Nouveau</span>}
                        {product.onSale && <span className="bg-red-100 text-red-600 text-[10px] px-2 py-0.5">Solde</span>}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button onClick={() => openEdit(product)} className="p-1.5 text-mink/60 hover:text-gold-600 transition-colors">
                          <Pencil size={15} />
                        </button>
                        <button onClick={() => handleDelete(product._id)} className="p-1.5 text-mink/60 hover:text-red-500 transition-colors">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Product Modal */}
      <AnimatePresence>
        {modalOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="overlay-dark" onClick={() => setModalOpen(false)} />
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-2xl bg-white z-50 overflow-y-auto shadow-luxury-lg"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="font-display text-3xl text-[#2C1810]">
                    {editProduct ? 'Modifier le produit' : 'Nouveau produit'}
                  </h2>
                  <button onClick={() => setModalOpen(false)} className="p-2 text-mink/40 hover:text-mink">
                    <X size={22} />
                  </button>
                </div>

                <div className="space-y-5">
                  {/* Name */}
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-mink mb-2">Nom*</label>
                    <input type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="luxury-input" />
                  </div>

                  {/* Short description */}
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-mink mb-2">Description courte</label>
                    <input type="text" value={form.shortDescription} onChange={e => setForm(f => ({ ...f, shortDescription: e.target.value }))} className="luxury-input" />
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-xs tracking-widests uppercase text-mink mb-2">Description complète*</label>
                    <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={4} className="luxury-input resize-none" />
                  </div>

                  {/* Price & Stock */}
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs tracking-widest uppercase text-mink mb-2">Prix* (DT)</label>
                      <input type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} className="luxury-input" />
                    </div>
                    <div>
                      <label className="block text-xs tracking-widest uppercase text-mink mb-2">Prix original</label>
                      <input type="number" value={form.originalPrice} onChange={e => setForm(f => ({ ...f, originalPrice: e.target.value }))} className="luxury-input" />
                    </div>
                    <div>
                      <label className="block text-xs tracking-widest uppercase text-mink mb-2">Stock*</label>
                      <input type="number" value={form.stock} onChange={e => setForm(f => ({ ...f, stock: e.target.value }))} className="luxury-input" />
                    </div>
                  </div>

                  {/* Category & Material */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs tracking-widest uppercase text-mink mb-2">Catégorie*</label>
                      <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} className="luxury-input">
                        <option value="">Choisir...</option>
                        {categories.map(cat => <option key={cat._id} value={cat._id}>{cat.nameFr || cat.name}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs tracking-widest uppercase text-mink mb-2">Matière</label>
                      <select value={form.material} onChange={e => setForm(f => ({ ...f, material: e.target.value }))} className="luxury-input">
                        {['silver', 'gold', 'gold-plated', 'rose-gold', 'stainless-steel'].map(m => (
                          <option key={m} value={m}>{getMaterialLabel(m)}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Collection */}
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-mink mb-2">Collection</label>
                    <select value={form.collection} onChange={e => setForm(f => ({ ...f, collection: e.target.value }))} className="luxury-input">
                      {[
                        { value: 'fodha', label: 'Fodha' },
                        { value: 'dhahab', label: 'Dhahab' },
                        { value: 'new-arrivals', label: 'Nouveautés' },
                        { value: 'bestsellers', label: 'Meilleures ventes' },
                        { value: 'exclusive', label: 'Exclusivités' },
                      ].map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                    </select>
                  </div>

                  {/* Image URL */}
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-mink mb-2">URL Image principale</label>
                    <input
                      type="url"
                      value={form.images[0]?.url || ''}
                      onChange={e => setForm(f => ({ ...f, images: [{ url: e.target.value, alt: f.name, isPrimary: true }, ...f.images.slice(1)] }))}
                      className="luxury-input"
                      placeholder="https://..."
                    />
                  </div>

                  {/* Flags */}
                  <div className="flex gap-6 pt-2">
                    {[
                      { field: 'isFeatured', label: 'En vedette' },
                      { field: 'isNew', label: 'Nouveau' },
                      { field: 'onSale', label: 'En solde' },
                    ].map(({ field, label }) => (
                      <label key={field} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={form[field as keyof typeof form] as boolean}
                          onChange={e => setForm(f => ({ ...f, [field]: e.target.checked }))}
                          className="accent-gold-500"
                        />
                        <span className="text-sm text-mink">{label}</span>
                      </label>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-4 pt-4 border-t border-cream-200">
                    <button onClick={handleSave} disabled={saving} className="btn-gold flex-1 disabled:opacity-60">
                      {saving ? 'Enregistrement...' : editProduct ? 'Mettre à jour' : 'Créer le produit'}
                    </button>
                    <button onClick={() => setModalOpen(false)} className="btn-outline-gold px-6">
                      Annuler
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
