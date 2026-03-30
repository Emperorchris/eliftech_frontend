'use client';

import { createContext, useContext, useReducer, useEffect, ReactNode, useCallback, useMemo } from 'react';
import { CartItem, Product } from '@/lib/types';

interface CartCoupon {
  code: string;
  discountPercent: number;
}

interface CartState {
  items: CartItem[];
  shopId: string | null;
  shopName: string | null;
  coupon: CartCoupon | null;
}

type CartAction =
  | { type: 'SET_CART'; payload: CartState }
  | { type: 'ADD_ITEM'; payload: { product: Product; shopName?: string } }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'APPLY_COUPON'; payload: CartCoupon }
  | { type: 'REMOVE_COUPON' };

interface CartContextValue {
  items: CartItem[];
  shopId: string | null;
  shopName: string | null;
  coupon: CartCoupon | null;
  addToCart: (product: Product, shopName?: string) => boolean;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string, discountPercent: number) => void;
  removeCoupon: () => void;
  totalPrice: number;
  discountedPrice: number;
  totalItems: number;
  needsShopConfirmation: (product: Product) => boolean;
  forceAddToCart: (product: Product, shopName?: string) => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

const CART_STORAGE_KEY = 'eliftech_cart';

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'SET_CART':
      return action.payload;

    case 'ADD_ITEM': {
      const { product, shopName } = action.payload;
      const existingIndex = state.items.findIndex(
        (item) => item.product.id === product.id
      );

      if (existingIndex >= 0) {
        const newItems = [...state.items];
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: newItems[existingIndex].quantity + 1,
        };
        return { ...state, items: newItems };
      }

      return {
        ...state,
        items: [...state.items, { product, quantity: 1 }],
        shopId: product.shopId,
        shopName: shopName || state.shopName,
      };
    }

    case 'REMOVE_ITEM': {
      const newItems = state.items.filter(
        (item) => item.product.id !== action.payload
      );
      if (newItems.length === 0) {
        return { items: [], shopId: null, shopName: null, coupon: null };
      }
      return { ...state, items: newItems };
    }

    case 'UPDATE_QUANTITY': {
      const { productId, quantity } = action.payload;
      if (quantity <= 0) {
        const newItems = state.items.filter(
          (item) => item.product.id !== productId
        );
        if (newItems.length === 0) {
          return { items: [], shopId: null, shopName: null, coupon: null };
        }
        return { ...state, items: newItems };
      }
      const newItems = state.items.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      );
      return { ...state, items: newItems };
    }

    case 'CLEAR_CART':
      return { items: [], shopId: null, shopName: null, coupon: null };

    case 'APPLY_COUPON':
      return { ...state, coupon: action.payload };

    case 'REMOVE_COUPON':
      return { ...state, coupon: null };

    default:
      return state;
  }
}

const initialState: CartState = {
  items: [],
  shopId: null,
  shopName: null,
  coupon: null,
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as CartState;
        dispatch({ type: 'SET_CART', payload: parsed });
      }
    } catch {
      // ignore parse errors
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const needsShopConfirmation = useCallback(
    (product: Product): boolean => {
      return state.shopId !== null && state.shopId !== product.shopId && state.items.length > 0;
    },
    [state.shopId, state.items.length]
  );

  const forceAddToCart = useCallback(
    (product: Product, shopName?: string) => {
      dispatch({ type: 'CLEAR_CART' });
      dispatch({ type: 'ADD_ITEM', payload: { product, shopName } });
    },
    []
  );

  const addToCart = useCallback(
    (product: Product, shopName?: string): boolean => {
      if (needsShopConfirmation(product)) {
        return false;
      }
      dispatch({ type: 'ADD_ITEM', payload: { product, shopName } });
      return true;
    },
    [needsShopConfirmation]
  );

  const removeFromCart = useCallback((productId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: productId });
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const applyCoupon = useCallback((code: string, discountPercent: number) => {
    dispatch({ type: 'APPLY_COUPON', payload: { code, discountPercent } });
  }, []);

  const removeCoupon = useCallback(() => {
    dispatch({ type: 'REMOVE_COUPON' });
  }, []);

  const totalPrice = useMemo(
    () => state.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [state.items]
  );

  const discountedPrice = useMemo(
    () =>
      state.coupon
        ? totalPrice * (1 - state.coupon.discountPercent / 100)
        : totalPrice,
    [totalPrice, state.coupon]
  );

  const totalItems = useMemo(
    () => state.items.reduce((sum, item) => sum + item.quantity, 0),
    [state.items]
  );

  const value = useMemo(
    (): CartContextValue => ({
      items: state.items,
      shopId: state.shopId,
      shopName: state.shopName,
      coupon: state.coupon,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      applyCoupon,
      removeCoupon,
      totalPrice,
      discountedPrice,
      totalItems,
      needsShopConfirmation,
      forceAddToCart,
    }),
    [
      state.items,
      state.shopId,
      state.shopName,
      state.coupon,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      applyCoupon,
      removeCoupon,
      totalPrice,
      discountedPrice,
      totalItems,
      needsShopConfirmation,
      forceAddToCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
