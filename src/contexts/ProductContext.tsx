import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { products as defaultProducts, Product, categoryNames, collections } from '../data/products';

interface ProductContextType {
    products: Product[];
    categoryNames: Record<string, string>;
    collections: typeof collections;
    updateProducts: (newProducts: Product[]) => void;
    addProduct: (product: Product) => void;
    editProduct: (id: number, updates: Partial<Product>) => void;
    deleteProduct: (id: number) => void;
    toggleStock: (id: number) => void;
    refreshProducts: () => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

const STORAGE_KEY = 'rimas_admin_products';

function loadProducts(): Product[] {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
    } catch { /* ignore */ }
    return defaultProducts;
}

function saveProducts(products: Product[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

export function ProductProvider({ children }: { children: ReactNode }) {
    const [products, setProducts] = useState<Product[]>(loadProducts);

    // Listen for storage events from other tabs/admin panel
    useEffect(() => {
        const onStorage = (e: StorageEvent) => {
            if (e.key === STORAGE_KEY) {
                setProducts(loadProducts());
            }
        };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
    }, []);

    // Persist on every change
    useEffect(() => {
        saveProducts(products);
    }, [products]);

    // Also periodically check for localStorage changes (same-tab admin edits)
    useEffect(() => {
        const interval = setInterval(() => {
            const currentSaved = localStorage.getItem(STORAGE_KEY);
            if (currentSaved) {
                try {
                    const parsed = JSON.parse(currentSaved);
                    if (JSON.stringify(parsed) !== JSON.stringify(products)) {
                        setProducts(parsed);
                    }
                } catch { /* ignore */ }
            }
        }, 1000);
        return () => clearInterval(interval);
    }, [products]);

    const updateProducts = useCallback((newProducts: Product[]) => {
        setProducts(newProducts);
    }, []);

    const addProduct = useCallback((product: Product) => {
        setProducts(prev => {
            const updated = [...prev, product];
            return updated;
        });
    }, []);

    const editProduct = useCallback((id: number, updates: Partial<Product>) => {
        setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
    }, []);

    const deleteProduct = useCallback((id: number) => {
        setProducts(prev => prev.filter(p => p.id !== id));
    }, []);

    const toggleStock = useCallback((id: number) => {
        setProducts(prev => prev.map(p => p.id === id ? { ...p, inStock: !p.inStock } : p));
    }, []);

    const refreshProducts = useCallback(() => {
        setProducts(loadProducts());
    }, []);

    return (
        <ProductContext.Provider value={{
            products,
            categoryNames,
            collections,
            updateProducts,
            addProduct,
            editProduct,
            deleteProduct,
            toggleStock,
            refreshProducts,
        }}>
            {children}
        </ProductContext.Provider>
    );
}

export function useProducts() {
    const context = useContext(ProductContext);
    if (!context) throw new Error('useProducts must be used within ProductProvider');
    return context;
}
