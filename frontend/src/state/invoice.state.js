import { create } from "zustand";
import { persist } from "zustand/middleware";

const useInvoiceStore = create(
  persist(
    (set) => ({
      beingCreated: {
        customer: null,
        items: [],
      },

      beingEdited: null,

      setBeingCreated: (data) =>
        set({
          beingCreated: data,
        }),

      setBeingEdited: (data) =>
        set({
          beingEdited: data,
        }),

      clearBeingCreated: () =>
        set({
          beingCreated: {
            customer: null,
            items: [],
          },
        }),

      clearBeingEdited: () =>
        set({
          beingEdited: null,
        }),
    }),

    {
      name: "invoice-storage",
    }
  )
);

export default useInvoiceStore;
