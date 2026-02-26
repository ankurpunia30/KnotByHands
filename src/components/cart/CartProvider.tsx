"use client";

import {
    createContext,
    useContext,
    useReducer,
    useEffect,
    type ReactNode,
} from "react";
import type { CartItem, Product, ProductVariant } from "@/types";

interface CartState {
    items: CartItem[];
}

type CartAction =
    | { type: "ADD_ITEM"; product: Product; variant?: ProductVariant }
    | { type: "REMOVE_ITEM"; productId: string; variantId?: string }
    | { type: "UPDATE_QUANTITY"; productId: string; quantity: number; variantId?: string }
    | { type: "CLEAR_CART" }
    | { type: "LOAD_CART"; items: CartItem[] };

interface CartContextValue extends CartState {
    addItem: (product: Product, variant?: ProductVariant) => void;
    removeItem: (productId: string, variantId?: string) => void;
    updateQuantity: (productId: string, quantity: number, variantId?: string) => void;
    clearCart: () => void;
    totalItems: number;
    totalPrice: number;
}

const CartContext = createContext<CartContextValue | null>(null);

function cartReducer(state: CartState, action: CartAction): CartState {
    switch (action.type) {
        case "LOAD_CART":
            return { items: action.items };
        case "ADD_ITEM": {
            const key = action.variant?.id ?? action.product.id;
            const existing = state.items.find(
                (i) => (i.variant?.id ?? i.product.id) === key
            );
            if (existing) {
                return {
                    items: state.items.map((i) =>
                        (i.variant?.id ?? i.product.id) === key
                            ? { ...i, quantity: i.quantity + 1 }
                            : i
                    ),
                };
            }
            return {
                items: [...state.items, { product: action.product, quantity: 1, variant: action.variant }],
            };
        }
        case "REMOVE_ITEM": {
            const key = action.variantId ?? action.productId;
            return {
                items: state.items.filter((i) => (i.variant?.id ?? i.product.id) !== key),
            };
        }
        case "UPDATE_QUANTITY": {
            const key = action.variantId ?? action.productId;
            if (action.quantity <= 0) {
                return { items: state.items.filter((i) => (i.variant?.id ?? i.product.id) !== key) };
            }
            return {
                items: state.items.map((i) =>
                    (i.variant?.id ?? i.product.id) === key ? { ...i, quantity: action.quantity } : i
                ),
            };
        }
        case "CLEAR_CART":
            return { items: [] };
        default:
            return state;
    }
}

const CART_STORAGE_KEY = "knotsByHand_cart";

export default function CartProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(cartReducer, { items: [] });

    useEffect(() => {
        try {
            const saved = localStorage.getItem(CART_STORAGE_KEY);
            if (saved) dispatch({ type: "LOAD_CART", items: JSON.parse(saved) });
        } catch { /* ignore parse errors */ }
    }, []);

    useEffect(() => {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
    }, [state.items]);

    const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0);
    const totalPrice = state.items.reduce((sum, i) => {
        const base = i.product.price + (i.variant?.price_modifier ?? 0);
        return sum + base * i.quantity;
    }, 0);

    return (
        <CartContext.Provider
            value={{
                ...state,
                addItem: (p, v) => dispatch({ type: "ADD_ITEM", product: p, variant: v }),
                removeItem: (id, vid) => dispatch({ type: "REMOVE_ITEM", productId: id, variantId: vid }),
                updateQuantity: (id, qty, vid) => dispatch({ type: "UPDATE_QUANTITY", productId: id, quantity: qty, variantId: vid }),
                clearCart: () => dispatch({ type: "CLEAR_CART" }),
                totalItems,
                totalPrice,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart(): CartContextValue {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error("useCart must be used within CartProvider");
    return ctx;
}
