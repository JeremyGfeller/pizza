import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Cart, CartLine, PizzaBuilder, Promotion } from "./types"

interface StoreState {
  // Cart state
  cart: Cart
  addToCart: (item: CartLine) => void
  removeFromCart: (id: string) => void
  updateCartItem: (id: string, updates: Partial<CartLine>) => void
  clearCart: () => void

  // Pizza builder state
  builder: PizzaBuilder
  updateBuilder: (updates: Partial<PizzaBuilder>) => void
  resetBuilder: () => void

  // Promotions
  promotions: Promotion[]
  setPromotions: (promotions: Promotion[]) => void

  // UI state
  cartOpen: boolean
  setCartOpen: (open: boolean) => void
}

const initialBuilder: PizzaBuilder = {
  size: "M",
  dough: "traditional",
  sauce: "tomato",
  cheese: "mozzarella",
  toppings: [],
  price: 0,
}

const initialCart: Cart = {
  lines: [],
  subtotal: 0,
  discounts: 0,
  total: 0,
  appliedPromos: [],
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // Cart
      cart: initialCart,
      addToCart: (item) =>
        set((state) => {
          const existingItem = state.cart.lines.find((line) => line.id === item.id)
          if (existingItem) {
            return {
              cart: {
                ...state.cart,
                lines: state.cart.lines.map((line) =>
                  line.id === item.id ? { ...line, qty: line.qty + item.qty } : line,
                ),
              },
            }
          }
          return {
            cart: {
              ...state.cart,
              lines: [...state.cart.lines, item],
            },
          }
        }),
      removeFromCart: (id) =>
        set((state) => ({
          cart: {
            ...state.cart,
            lines: state.cart.lines.filter((line) => line.id !== id),
          },
        })),
      updateCartItem: (id, updates) =>
        set((state) => ({
          cart: {
            ...state.cart,
            lines: state.cart.lines.map((line) => (line.id === id ? { ...line, ...updates } : line)),
          },
        })),
      clearCart: () => set({ cart: initialCart }),

      // Builder
      builder: initialBuilder,
      updateBuilder: (updates) =>
        set((state) => ({
          builder: { ...state.builder, ...updates },
        })),
      resetBuilder: () => set({ builder: initialBuilder }),

      // Promotions
      promotions: [],
      setPromotions: (promotions) => set({ promotions }),

      // UI
      cartOpen: false,
      setCartOpen: (open) => set({ cartOpen: open }),
    }),
    {
      name: "cucina-moderna-store",
      partialize: (state) => ({
        cart: state.cart,
        builder: state.builder,
      }),
    },
  ),
)
