// ============================================================
// Custom React Hooks
// ============================================================

import { useState, useEffect, useCallback, useRef } from 'react';
import { Product, ProductFilters, PaginatedResponse } from '@/types';
import { productsAPI, categoriesAPI } from '@/services/api';

// ── useProducts ──────────────────────────────────────────────
export const useProducts = (initialFilters?: ProductFilters) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<PaginatedResponse<Product>['pagination'] | null>(null);
  const [filters, setFilters] = useState<ProductFilters>(initialFilters || {});

  const fetchProducts = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const { data } = await productsAPI.getAll(filters);
      setProducts(data.data);
      setPagination(data.pagination);
    } catch {
      setError('Erreur lors du chargement des produits');
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const updateFilters = useCallback((newFilters: Partial<ProductFilters>) => {
    setFilters(prev => ({ ...prev, ...newFilters, page: 1 }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({ page: 1 });
  }, []);

  return {
    products,
    isLoading,
    error,
    pagination,
    filters,
    updateFilters,
    resetFilters,
    refetch: fetchProducts,
  };
};

// ── useFeaturedProducts ──────────────────────────────────────
export const useFeaturedProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await productsAPI.getFeatured();
        setProducts(data.data);
      } catch {
        // Silent fail
      } finally {
        setIsLoading(false);
      }
    };
    fetch();
  }, []);

  return { products, isLoading };
};

// ── useProduct ───────────────────────────────────────────────
export const useProduct = (id: string) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    const fetch = async () => {
      try {
        setIsLoading(true);
        const { data } = await productsAPI.getOne(id);
        setProduct(data.data);
      } catch {
        setError('Produit non trouvé');
      } finally {
        setIsLoading(false);
      }
    };
    fetch();
  }, [id]);

  return { product, isLoading, error };
};

// ── useCategories ────────────────────────────────────────────
export const useCategories = () => {
  const [categories, setCategories] = useState<unknown[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await categoriesAPI.getAll();
        setCategories(data.data);
      } catch {
        // Silent fail
      } finally {
        setIsLoading(false);
      }
    };
    fetch();
  }, []);

  return { categories, isLoading };
};

// ── useDebounce ──────────────────────────────────────────────
export const useDebounce = <T>(value: T, delay: number = 500): T => {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
};

// ── useLocalStorage ──────────────────────────────────────────
export const useLocalStorage = <T>(key: string, initialValue: T) => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch {
      // Silent fail
    }
  }, [key, storedValue]);

  return [storedValue, setValue] as const;
};

// ── useIntersectionObserver ──────────────────────────────────
export const useIntersectionObserver = (options?: IntersectionObserverInit) => {
  const ref = useRef<HTMLElement | null>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting);
    }, { threshold: 0.1, ...options });

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [options]);

  return { ref, isIntersecting };
};

// ── useScrollPosition ────────────────────────────────────────
export const useScrollPosition = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return scrollY;
};

// ── useWindowSize ────────────────────────────────────────────
export const useWindowSize = () => {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const update = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return { ...size, isMobile: size.width < 768, isTablet: size.width < 1024 };
};

// ── usePrevious ──────────────────────────────────────────────
export const usePrevious = <T>(value: T): T | undefined => {
  const ref = useRef<T>();
  useEffect(() => { ref.current = value; });
  return ref.current;
};
