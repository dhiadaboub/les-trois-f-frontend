'use client';
 
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { productsAPI, categoriesAPI } from '@/services/api';
import { Product, Category } from '@/types';
import ProductCard from '@/components/product/ProductCard';
import { cn } from '@/utils';
 
const SORT_OPTIONS = [
  { label: 'Nouveautés', value: '-createdAt' },
  { label: 'Prix croissant', value: 'price' },
  { label: 'Prix décroissant', value: '-price' },
  { label: 'Meilleures ventes', value: '-sold' },
  { label: 'Mieux notés', value: '-ratings.average' },
];
 
const MATERIALS = [
  { label: 'Argent', value: 'silver' },
  { label: 'Or', value: 'gold' },
  { label: 'Plaqué Or', value: 'gold-plated' },
  { label: 'Or Rose', value: 'rose-gold' },
];
 
const COLLECTIONS = [
  { label: 'Fodha', value: 'fodha' },
  { label: 'Dhahab', value: 'dhahab' },
  { label: 'Nouveautés', value: 'new-arrivals' },
  { label: 'Meilleures Ventes', value: 'bestsellers' },
];
 
export default function BoutiquePage() {
  const searchParams = useSearchParams();
 
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);
 
  // Filters state
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [selectedMaterial, setSelectedMaterial] = useState('');
  const [selectedCollection, setSelectedCollection] = useState('');
  const [selectedSort, setSelectedSort] = useState('-createdAt');
  const [search, setSearch] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
 
  // Load categories first
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await categoriesAPI.getAll();
        setCategories(data.data);
      } catch {
        // silent
      }
    };
    fetchCategories();
  }, []);
 
  // Resolve category slug from URL to category ID
  useEffect(() => {
    if (categories.length === 0) return;
 
    const categorySlug = searchParams.get('category') || '';
    const searchQ = searchParams.get('search') || '';
 
    setSearch(searchQ);
    setPage(1);
 
    if (categorySlug) {
      // Find category by slug
      const found = categories.find(
        c => c.slug === categorySlug ||
          c.name.toLowerCase() === categorySlug.toLowerCase() ||
          c.nameFr?.toLowerCase().replace(/\s/g, '-') === categorySlug
      );
      setSelectedCategoryId(found ? found._id : '');
    } else {
      setSelectedCategoryId('');
    }
  }, [searchParams, categories]);
 
  // Fetch products whenever filters change
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params: Record<string, unknown> = {
          page,
          limit: 12,
          sort: selectedSort,
        };
 
        if (selectedCategoryId) params.category = selectedCategoryId;
        if (selectedMaterial) params.material = selectedMaterial;
        if (selectedCollection) params.collection = selectedCollection;
        if (search) params.search = search;
        if (minPrice) params.minPrice = Number(minPrice) * 1000;
        if (maxPrice) params.maxPrice = Number(maxPrice) * 1000;
 
        const { data } = await productsAPI.getAll(params);
        setProducts(data.data);
        setTotal(data.pagination.total);
        setPages(data.pagination.pages);
      } catch {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
 
    fetchProducts();
  }, [selectedCategoryId, selectedMaterial, selectedCollection, selectedSort, search, minPrice, maxPrice, page]);
 
  const resetFilters = () => {
    setSelectedCategoryId('');
    setSelectedMaterial('');
    setSelectedCollection('');
    setSelectedSort('-createdAt');
    setSearch('');
    setMinPrice('');
    setMaxPrice('');
    setPage(1);
  };
 
  const hasActiveFilters = selectedCategoryId || selectedMaterial || selectedCollection || minPrice || maxPrice;
 
  // Get active category name for display
  const activeCategoryName = selectedCategoryId
    ? categories.find(c => c._id === selectedCategoryId)?.nameFr || ''
    : '';
 
  return (
    <div className="min-h-screen bg-cream-50">
      {/* Page Header */}
      <div className="bg-white border-b border-cream-200 py-10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="section-subtitle">Notre Sélection</span>
          <h1 className="section-title">
            {activeCategoryName || 'Toute la Boutique'}
          </h1>
          <p className="text-mink/60 text-sm mt-2">{total} produit{total !== 1 ? 's' : ''}</p>
        </div>
      </div>
 
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6 gap-4">
          {/* Category pills */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            <button
              onClick={() => { setSelectedCategoryId(''); setPage(1); }}
              className={cn(
                'px-4 py-2 text-xs tracking-wider uppercase whitespace-nowrap transition-all border',
                !selectedCategoryId
                  ? 'bg-gold-500 text-white border-gold-500'
                  : 'bg-white text-mink border-cream-200 hover:border-gold-300'
              )}
            >
              Tout
            </button>
            {categories.map(cat => (
              <button
                key={cat._id}
                onClick={() => { setSelectedCategoryId(cat._id); setPage(1); }}
                className={cn(
                  'px-4 py-2 text-xs tracking-wider uppercase whitespace-nowrap transition-all border',
                  selectedCategoryId === cat._id
                    ? 'bg-gold-500 text-white border-gold-500'
                    : 'bg-white text-mink border-cream-200 hover:border-gold-300'
                )}
              >
                {cat.icon} {cat.nameFr || cat.name}
              </button>
            ))}
          </div>
 
          <div className="flex items-center gap-3 flex-shrink-0">
            {/* Sort */}
            <div className="relative">
              <select
                value={selectedSort}
                onChange={e => { setSelectedSort(e.target.value); setPage(1); }}
                className="luxury-input py-2 pr-8 text-xs tracking-wider uppercase appearance-none cursor-pointer min-w-[160px]"
              >
                {SORT_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-mink/50 pointer-events-none" />
            </div>
 
            {/* Filter toggle */}
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className={cn(
                'flex items-center gap-2 px-4 py-2 text-xs tracking-wider uppercase border transition-all',
                filtersOpen || hasActiveFilters
                  ? 'bg-gold-500 text-white border-gold-500'
                  : 'bg-white text-mink border-cream-200 hover:border-gold-300'
              )}
            >
              <SlidersHorizontal size={14} />
              Filtres {hasActiveFilters ? '●' : ''}
            </button>
          </div>
        </div>
 
        {/* Filter Panel */}
        {filtersOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white border border-cream-200 p-6 mb-6 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {/* Matière */}
            <div>
              <p className="text-xs tracking-widest uppercase text-mink mb-3 font-medium">Matière</p>
              <div className="space-y-2">
                {MATERIALS.map(m => (
                  <label key={m.value} className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="radio"
                      name="material"
                      checked={selectedMaterial === m.value}
                      onChange={() => { setSelectedMaterial(selectedMaterial === m.value ? '' : m.value); setPage(1); }}
                      className="accent-gold-500"
                    />
                    <span className="text-sm text-mink group-hover:text-gold-700 transition-colors">{m.label}</span>
                  </label>
                ))}
              </div>
            </div>
 
            {/* Collection */}
            <div>
              <p className="text-xs tracking-widest uppercase text-mink mb-3 font-medium">Collection</p>
              <div className="space-y-2">
                {COLLECTIONS.map(c => (
                  <label key={c.value} className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="radio"
                      name="collection"
                      checked={selectedCollection === c.value}
                      onChange={() => { setSelectedCollection(selectedCollection === c.value ? '' : c.value); setPage(1); }}
                      className="accent-gold-500"
                    />
                    <span className="text-sm text-mink group-hover:text-gold-700 transition-colors">{c.label}</span>
                  </label>
                ))}
              </div>
            </div>
 
            {/* Prix */}
            <div>
              <p className="text-xs tracking-widest uppercase text-mink mb-3 font-medium">Prix (DT)</p>
              <div className="flex gap-2 items-center">
                <input
                  type="number"
                  placeholder="Min"
                  value={minPrice}
                  onChange={e => { setMinPrice(e.target.value); setPage(1); }}
                  className="luxury-input py-2 text-sm w-20"
                />
                <span className="text-mink/40">—</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={maxPrice}
                  onChange={e => { setMaxPrice(e.target.value); setPage(1); }}
                  className="luxury-input py-2 text-sm w-20"
                />
              </div>
            </div>
 
            {/* Reset */}
            <div className="flex items-end">
              {hasActiveFilters && (
                <button
                  onClick={resetFilters}
                  className="flex items-center gap-2 text-xs text-red-400 hover:text-red-600 transition-colors tracking-wider uppercase"
                >
                  <X size={14} /> Réinitialiser
                </button>
              )}
            </div>
          </motion.div>
        )}
 
        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-white border border-cream-100">
                <div className="shimmer aspect-square" />
                <div className="p-4 space-y-2">
                  <div className="shimmer h-4 w-3/4" />
                  <div className="shimmer h-4 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-display text-4xl text-mink/20 mb-4">✦</p>
            <p className="font-display text-2xl text-mink/40 mb-2">Aucun produit trouvé</p>
            <p className="text-sm text-mink/40 mb-8">Essayez de modifier vos filtres</p>
            <button onClick={resetFilters} className="btn-gold">
              Voir tous les produits
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {products.map((product, i) => (
                <ProductCard key={product._id} product={product} index={i} />
              ))}
            </div>
 
            {/* Pagination */}
            {pages > 1 && (
              <div className="flex justify-center gap-2 mt-12">
                {Array.from({ length: pages }, (_, i) => i + 1).map(p => (
                  <button
                    key={p}
                    onClick={() => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className={cn(
                      'w-10 h-10 text-sm border transition-all',
                      p === page
                        ? 'bg-gold-500 text-white border-gold-500'
                        : 'bg-white text-mink border-cream-200 hover:border-gold-400'
                    )}
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}