import cpu1 from "../assets/images/cpu1.jpg";
import cpu2 from "../assets/images/cpu2.jpg";
import cpu3 from "../assets/images/cpu3.jpg";
import cpu4 from "../assets/images/cpu4.jpg";
import motherBoard1 from "../assets/images/motherBoard1.jpg";
import motherBoard2 from "../assets/images/motherBoard2.jpg";
import motherBoard3 from "../assets/images/motherBoard3.jpg";
import motherBoard4 from "../assets/images/motherBoard4.jpg";
import ram1 from "../assets/images/ram1.jpg";
import ram2 from "../assets/images/ram2.jpg";
import ram3 from "../assets/images/ram3.jpeg";
import ram4 from "../assets/images/ram4.jpg";
import gpu1 from "../assets/images/gpu1.jpg";
import gpu2 from "../assets/images/gpu2.jpg";
import gpu3 from "../assets/images/gpu3.jpg";
import gpu4 from "../assets/images/gpu4.jpg";











export interface Product {
  id: string;
  image: string;
  name: string;
  price: number;
  category: string;
  incompatibleWith: string[];
  badge?: string;
}

export type BundleState = {
  [category: string]: Product | null;
};

export interface HistoryState {
  past: BundleState[];
  present: BundleState;
  future: BundleState[];
}

export const BUDGET_LIMIT = 1000;
export const mockProducts: Product[] = [
  // CPUs
  {
    id: "cpu-1",
    image: cpu1,
    name: "Intel Core i9-13900K",
    price: 409,
    category: "CPU",
    incompatibleWith: ["mb-3"],
    badge: "High-End",
  },
  {
    id: "cpu-2",
    image: cpu2,
    name: "Intel Core i5-13600K",
    price: 239,
    category: "CPU",
    incompatibleWith: ["mb-3"],
    badge: "Best Value",
  },
  {
    id: "cpu-3",
    image: cpu3,
    name: "AMD Ryzen 9 7950X",
    price: 489,
    category: "CPU",
    incompatibleWith: ["mb-1", "mb-2"],
    badge: "Pro",
  },
  {
    id: "cpu-4",
    image: cpu4,
    name: "AMD Ryzen 5 7600X",
    price: 229,
    category: "CPU",
    incompatibleWith: ["mb-1", "mb-2"],
  },

  // Motherboards
  {
    id: "mb-1",
    image: motherBoard1,
    name: "ASUS ROG Strix Z790-E",
    price: 299,
    category: "Motherboard",
    incompatibleWith: ["cpu-3", "cpu-4"],
    badge: "Intel",
  },
  {
    id: "mb-2",
    name: "MSI PRO Z790-A",
    image: motherBoard2,
    price: 199,
    category: "Motherboard",
    incompatibleWith: ["cpu-3", "cpu-4"],
    badge: "Intel",
  },
  {
    id: "mb-3",
    name: "ASUS ROG Crosshair X670E",
    image: motherBoard3,
    price: 349,
    category: "Motherboard",
    incompatibleWith: ["cpu-1", "cpu-2"],
    badge: "AMD",
  },
  {
    id: "mb-4",
    image: motherBoard4,
    name: "Gigabyte X670 AORUS Elite",
    price: 229,
    category: "Motherboard",
    incompatibleWith: ["cpu-1", "cpu-2"],
    badge: "AMD",
  },

  // RAM
  {
    id: "ram-1",
    image: ram1,
    name: "Corsair Vengeance 32GB DDR5",
    price: 129,
    category: "RAM",
    incompatibleWith: [],
    badge: "DDR5",
  },
  {
    id: "ram-2",
    image: ram2,
    name: "G.Skill Trident Z5 64GB DDR5",
    price: 249,
    category: "RAM",
    incompatibleWith: [],
    badge: "DDR5",
  },
  {
    id: "ram-3",
    image: ram3,
    name: "Kingston Fury 16GB DDR4",
    price: 59,
    category: "RAM",
    incompatibleWith: [],
    badge: "DDR4",
  },
  {
    id: "ram-4",
    image: ram4,
    name: "Corsair Dominator 32GB DDR4",
    price: 99,
    category: "RAM",
    incompatibleWith: [],
  },

  // GPUs
  {
    id: "gpu-1",
    image: gpu1,
    name: "NVIDIA RTX 4090",
    price: 399,
    category: "GPU",
    incompatibleWith: [],
    badge: "Flagship",
  },
  {
    id: "gpu-2",
    image: gpu2,
    name: "NVIDIA RTX 4070 Ti",
    price: 249,
    category: "GPU",
    incompatibleWith: [],
    badge: "Performance",
  },
  {
    id: "gpu-3",
    image: gpu3,
    name: "AMD RX 7900 XTX",
    price: 299,
    category: "GPU",
    incompatibleWith: [],
    badge: "AMD",
  },
  {
    id: "gpu-4",
    image: gpu4,
    name: "AMD RX 7600",
    price: 149,
    category: "GPU",
    incompatibleWith: [],
    badge: "Budget",
  },
];



export const categories = ["CPU", "Motherboard", "RAM", "GPU"];


