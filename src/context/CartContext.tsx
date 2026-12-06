import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS, Product } from '../data/catalog';

export interface CartItem {
  productId: string;
  quantity: number;
}

interface CartToast {
  id: number;
  message: string;
  tone: 'success' | 'warning';
}

interface CartContextValue {
  items: CartItem[];
  detailedItems: Array<{ product: Product; quantity: number; lineTotal: number }>;
  totalCount: number;
  subtotalInr: number;
  toast: CartToast | null;
  dismissToast: () => void;
  addToCart: (product: Product, qty?: number) => boolean;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = 'medicare_pharmacy_cart_v1';

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as CartItem[];
      if (!Array.isArray(parsed)) return [];
      // Strictly ensure no prescription-only product can ever sit in cart storage
      return parsed.filter((entry) => {
        const prod = PRODUCTS.find((p) => p.id === entry.productId);
        return prod && !prod.requiresPrescription && entry.quantity > 0;
      });
    } catch {
      return [];
    }
  });

  const [toast, setToast] = useState<CartToast | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const dismissToast = useCallback(() => setToast(null), []);

  const addToCart = useCallback((product: Product, qty = 1): boolean => {
    // Hard compliance guard: Prescription-only items cannot be added unrestrictedly to cart
    if (product.requiresPrescription) {
      setToast({
        id: Date.now(),
        message: 'Prescription medicines require pharmacist verification before ordering.',
        tone: 'warning',
      });
      return false;
    }

    const safeQty = Math.max(1, Math.min(20, qty));
    setItems((prev) => {
      const existing = prev.find((i) => i.productId === product.id);
      if (existing) {
        return prev.map((i) =>
          i.productId === product.id
            ? { ...i, quantity: Math.min(20, i.quantity + safeQty) }
            : i
        );
      }
      return [...prev, { productId: product.id, quantity: safeQty }];
    });

    setToast({
      id: Date.now(),
      message: `Added ${product.name} to cart`,
      tone: 'success',
    });
    return true;
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.productId !== productId));
      return;
    }
    const clamped = Math.min(20, quantity);
    setItems((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity: clamped } : i))
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const detailedItems = useMemo(() => {
    return items
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.productId);
        if (!product || product.requiresPrescription) return null;
        return {
          product,
          quantity: entry.quantity,
          lineTotal: product.priceInr * entry.quantity,
        };
      })
      .filter((x): x is { product: Product; quantity: number; lineTotal: number } => x !== null);
  }, [items]);

  const totalCount = useMemo(
    () => detailedItems.reduce((sum, item) => sum + item.quantity, 0),
    [detailedItems]
  );

  const subtotalInr = useMemo(
    () => detailedItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [detailedItems]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        detailedItems,
        totalCount,
        subtotalInr,
        toast,
        dismissToast,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used inside CartProvider');
  }
  return ctx;
}
