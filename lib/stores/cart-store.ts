import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"
import { type CartItem, addToCart as apiAddToCart } from "../api"

export interface CartState {
  items: CartItem[]
  isOpen: boolean
  totalItems: number
  totalPrice: number
}

export interface CartActions {
  addItem: (productId: string, price: number, quantity?: number) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  openCart: () => void
  closeCart: () => void
  toggleCart: () => void
}

export type CartStore = CartState & CartActions

const calculateTotals = (items: CartItem[]) => {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  return { totalItems, totalPrice }
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      // Initial state
      items: [],
      isOpen: false,
      totalItems: 0,
      totalPrice: 0,

      // Actions
      addItem: (productId: string, price: number, quantity = 1) => {
        set((state) => {
          const existingItem = state.items.find((item) => item.productId === productId)
          let newItems: CartItem[]

          if (existingItem) {
            // Update existing item quantity
            newItems = state.items.map((item) =>
              item.productId === productId ? { ...item, quantity: item.quantity + quantity } : item,
            )
          } else {
            // Add new item
            newItems = [...state.items, { productId, price, quantity }]
          }

          const { totalItems, totalPrice } = calculateTotals(newItems)

          // Sync with API (fire and forget)
          apiAddToCart({ productId, price, quantity }).catch(console.error)

          return {
            ...state,
            items: newItems,
            totalItems,
            totalPrice,
          }
        })
      },

      removeItem: (productId: string) => {
        set((state) => {
          const newItems = state.items.filter((item) => item.productId !== productId)
          const { totalItems, totalPrice } = calculateTotals(newItems)

          return {
            ...state,
            items: newItems,
            totalItems,
            totalPrice,
          }
        })
      },

      updateQuantity: (productId: string, quantity: number) => {
        set((state) => {
          if (quantity <= 0) {
            // Remove item if quantity is 0 or negative
            const newItems = state.items.filter((item) => item.productId !== productId)
            const { totalItems, totalPrice } = calculateTotals(newItems)

            return {
              ...state,
              items: newItems,
              totalItems,
              totalPrice,
            }
          }

          const newItems = state.items.map((item) => (item.productId === productId ? { ...item, quantity } : item))

          const { totalItems, totalPrice } = calculateTotals(newItems)

          return {
            ...state,
            items: newItems,
            totalItems,
            totalPrice,
          }
        })
      },

      clearCart: () => {
        set({
          items: [],
          totalItems: 0,
          totalPrice: 0,
          isOpen: false,
        })
      },

      openCart: () => set((state) => ({ ...state, isOpen: true })),
      closeCart: () => set((state) => ({ ...state, isOpen: false })),
      toggleCart: () => set((state) => ({ ...state, isOpen: !state.isOpen })),
    }),
    {
      name: "orbit25-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
        totalItems: state.totalItems,
        totalPrice: state.totalPrice,
      }),
    },
  ),
)
