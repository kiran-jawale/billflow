import { create } from "zustand"
import { persist } from "zustand/middleware"

const useInvoiceStore = create(
  persist(
    (set) => ({
      customer: null,

      items: [],

      setCustomer: (customer) =>
        set({ customer }),

      addItem: (item) =>
        set((state) => ({
          items: [...state.items, item]
        })),

      removeItem: (itemId) =>
        set((state) => ({
          items: state.items.filter(
            (item) => item.item_id !== itemId
          )
        })),

      updateItem: (itemId, updatedData) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.item_id === itemId
              ? { ...item, ...updatedData }
              : item
          )
        })),

      clearInvoice: () =>
        set({
          customer: null,
          items: []
        })
    }),
    {
      name: "invoice-storage"
    }
  )
)

export default useInvoiceStore