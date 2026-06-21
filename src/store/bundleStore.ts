import { create } from "zustand";
import { BundleState, HistoryState, Product } from "./../data/mockData";
import { BUDGET_LIMIT } from "../data/mockData";

interface BundleStore extends HistoryState {
  // actions
  selectProduct: (product: Product) => void;
  undo: () => void;
  redo: () => void;
}

const initialState: BundleState = {
  CPU: null,
  Motherboard: null,
  RAM: null,
  GPU: null,
};

export const useBundleStore = create<BundleStore>((set) => ({
  past: [],
  present: { ...initialState },
  future: [],

  selectProduct: (product: Product) => {
    set((state) => {
      const isAlreadySelected = state.present[product.category]?.id === product.id;
      const newPresent = {
        ...state.present,
        [product.category]: isAlreadySelected ? null : product,
      };
      return {
        past: [...state.past, state.present],
        present: newPresent,
        future: [],
      };
    });
  },

  undo: () => {
    set((state) => {
      if (state.past.length === 0) return state;
      const previous = state.past[state.past.length - 1];
      return {
        past: state.past.slice(0, -1),
        present: previous,
        future: [state.present, ...state.future],
      };
    });
  },

  redo: () => {
    set((state) => {
      if (state.future.length === 0) return state;
      const next = state.future[0];
      return {
        past: [...state.past, state.present],
        present: next,
        future: state.future.slice(1),
      };
    });
  },
}));


export function getTotalPrice(present: BundleState): number {
  return Object.values(present).reduce((sum, p) => sum + (p ? p.price : 0), 0);
}

export function getSelectedProducts(present: BundleState): Product[] {
  return Object.values(present).filter(Boolean) as Product[];
}

export function getIncompatibleIds(present: BundleState): Set<string> {
  const ids = new Set<string>();
  Object.values(present).forEach((p) => {
    if (p) p.incompatibleWith.forEach((id) => ids.add(id));
  });
  return ids;
}

export function canAfford(present: BundleState, product: Product): boolean {
  const total = getTotalPrice(present);
  const currentPrice = present[product.category]?.price ?? 0;
  return total - currentPrice + product.price <= BUDGET_LIMIT;
}

export function isProductDisabled(present: BundleState, product: Product): boolean {
  const incompatible = getIncompatibleIds(present);
  if (incompatible.has(product.id)) return true;
  if (present[product.category]?.id === product.id) return false;
  if (!canAfford(present, product)) return true;
  return false;
}

export function getDisabledReason(present: BundleState, product: Product): string | null {
  const incompatible = getIncompatibleIds(present);
  if (incompatible.has(product.id)) return "Incompatible with a selected component";
  if (present[product.category]?.id !== product.id && !canAfford(present, product))
    return "Exceeds $1,000 budget limit";
  return null;
}
