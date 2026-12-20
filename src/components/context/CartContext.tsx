"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { products } from "@/data/products";
import type { CartItem, Product } from "@/types/product";

const STORAGE_KEY = "matelor-cart-v1";
const CART_EVENT = "matelor-cart-change";

type StoredEntry = { id: string; quantity: number };

type CartContextValue = {
  items: CartItem[];
  isOpen: boolean;
  totalItems: number;
  subtotal: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product) => void;
  updateQuantity: (productId: string, delta: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const EMPTY_RAW = "[]";

function subscribeToCart(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CART_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CART_EVENT, callback);
  };
}

function getClientSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_RAW;
  } catch {
    return EMPTY_RAW;
  }
}

function getServerSnapshot(): string {
  return EMPTY_RAW;
}

function parseStoredCart(raw: string): CartItem[] {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    const byId = new Map(products.map((p) => [p.id, p]));
    return parsed.reduce<CartItem[]>((acc, entry) => {
      if (
        entry &&
        typeof entry === "object" &&
        "id" in entry &&
        "quantity" in entry &&
        typeof entry.id === "string" &&
        typeof entry.quantity === "number" &&
        Number.isFinite(entry.quantity) &&
        entry.quantity > 0
      ) {
        const product = byId.get(entry.id);
        if (product) {
          acc.push({ product, quantity: Math.min(Math.floor(entry.quantity), 99) });
        }
      }
      return acc;
    }, []);
  } catch {
    return [];
  }
}

function writeStoredCart(entries: StoredEntry[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota or privacy mode errors.
  }
  window.dispatchEvent(new Event(CART_EVENT));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const rawCart = useSyncExternalStore(
    subscribeToCart,
    getClientSnapshot,
    getServerSnapshot,
  );
  const items = useMemo(() => parseStoredCart(rawCart), [rawCart]);
  const [isOpen, setIsOpen] = useState(false);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((product: Product) => {
    const current = parseStoredCart(getClientSnapshot());
    const existing = current.find((item) => item.product.id === product.id);
    const next = existing
      ? current.map((item) =>
          item.product.id === product.id
            ? { id: item.product.id, quantity: Math.min(item.quantity + 1, 99) }
            : { id: item.product.id, quantity: item.quantity },
        )
      : [
          ...current.map((item) => ({ id: item.product.id, quantity: item.quantity })),
          { id: product.id, quantity: 1 },
        ];
    writeStoredCart(next);
  }, []);

  const updateQuantity = useCallback((productId: string, delta: number) => {
    const current = parseStoredCart(getClientSnapshot());
    const next = current
      .map((item) => ({
        id: item.product.id,
        quantity:
          item.product.id === productId
            ? Math.min(item.quantity + delta, 99)
            : item.quantity,
      }))
      .filter((item) => item.quantity > 0);
    writeStoredCart(next);
  }, []);

  const removeItem = useCallback((productId: string) => {
    const current = parseStoredCart(getClientSnapshot());
    const next = current
      .filter((item) => item.product.id !== productId)
      .map((item) => ({ id: item.product.id, quantity: item.quantity }));
    writeStoredCart(next);
  }, []);

  const clearCart = useCallback(() => {
    writeStoredCart([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.product.priceValue * item.quantity, 0),
    [items],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      isOpen,
      totalItems,
      subtotal,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [
      items,
      isOpen,
      totalItems,
      subtotal,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
