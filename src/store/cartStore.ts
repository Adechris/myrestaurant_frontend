import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine, OrderType } from "@/types";

interface CustomerDetails {
  name: string;
  phone: string;
  address: string;
  table?: string;
  time?: string;
  notes?: string;
}

interface CartState {
  lines: CartLine[];
  orderType: OrderType;
  customer: CustomerDetails;
  lastBumpAt: number;
  addLine: (line: Omit<CartLine, "id">) => void;
  updateQty: (id: string, qty: number) => void;
  removeLine: (id: string) => void;
  clear: () => void;
  setOrderType: (t: OrderType) => void;
  setCustomer: (patch: Partial<CustomerDetails>) => void;
  subtotal: () => number;
  count: () => number;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      orderType: "delivery",
      customer: { name: "", phone: "", address: "" },
      lastBumpAt: 0,
      addLine: (line) => {
        // merge with same item+size+notes
        const existing = get().lines.find(
          (l) => l.itemId === line.itemId && l.size === line.size && (l.notes ?? "") === (line.notes ?? "")
        );
        if (existing) {
          set({
            lines: get().lines.map((l) =>
              l.id === existing.id ? { ...l, qty: l.qty + line.qty } : l
            ),
            lastBumpAt: Date.now(),
          });
        } else {
          set({
            lines: [...get().lines, { ...line, id: crypto.randomUUID() }],
            lastBumpAt: Date.now(),
          });
        }
      },
      updateQty: (id, qty) =>
        set({
          lines: get()
            .lines.map((l) => (l.id === id ? { ...l, qty: Math.max(1, qty) } : l)),
        }),
      removeLine: (id) => set({ lines: get().lines.filter((l) => l.id !== id) }),
      clear: () => set({ lines: [] }),
      setOrderType: (orderType) => set({ orderType }),
      setCustomer: (patch) => set({ customer: { ...get().customer, ...patch } }),
      subtotal: () => get().lines.reduce((s, l) => s + l.unitPrice * l.qty, 0),
      count: () => get().lines.reduce((s, l) => s + l.qty, 0),
    }),
    { name: "quickbite-cart" }
  )
);
