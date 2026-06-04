import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import type { CartItem } from '../types';

// ---------- Types ----------
type CartAction =
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QTY'; payload: { key: string; qty: number } }
  | { type: 'REHYDRATE'; payload: CartItem[] };

interface CartContextValue {
  cart: CartItem[];
  dispatch: React.Dispatch<CartAction>;
  totalItems: number;
  totalPrice: number;
}

// ---------- Helpers ----------
function itemKey(item: CartItem) {
  return `${item.productId}-${item.color}-${item.size}`;
}

// ---------- Reducer ----------
function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'ADD_ITEM': {
      const key = itemKey(action.payload);
      const existing = state.find(i => itemKey(i) === key);
      if (existing) {
        return state.map(i =>
          itemKey(i) === key
            ? { ...i, quantity: i.quantity + action.payload.quantity }
            : i
        );
      }
      return [...state, action.payload];
    }
    case 'REMOVE_ITEM':
      return state.filter(i => itemKey(i) !== action.payload);
    case 'UPDATE_QTY':
      return state.map(i =>
        itemKey(i) === action.payload.key
          ? { ...i, quantity: action.payload.qty }
          : i
      );
    case 'REHYDRATE':
      return action.payload;
    default:
      return state;
  }
}

// ---------- Context ----------
const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, dispatch] = useReducer(cartReducer, []);

  // Rehydrate from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('outdoor_cart');
      if (saved) {
        const parsed = JSON.parse(saved) as CartItem[];
        dispatch({ type: 'REHYDRATE', payload: parsed });
      }
    } catch {
      // corrupt data — ignore
    }
  }, []);

  // Persist on every change
  useEffect(() => {
    localStorage.setItem('outdoor_cart', JSON.stringify(cart));
  }, [cart]);

  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, dispatch, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
