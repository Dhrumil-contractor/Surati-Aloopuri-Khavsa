import type { MenuCategory } from "../types/menu";

const flavours = [
  "Peri Peri",
  "Garlic",
  "Tandoori",
  "Jalapeno",
  "Mexican",
  "Chipotle",
];

const createItems = (prefix: string, names: string[], prices: number[]) =>
  names.map((name, index) => ({
    id: `${prefix}-${index + 1}`,
    name,
    price: prices[index],
  }));

export const menuCategories: MenuCategory[] = [
  {
    id: "regular-aloopuri",
    name: "Regular Aloopuri",
    image: "/images/categories/regular-aloopuri.png",
    items: [
      { id: "regular-1", name: "Plain", price: 50 },
      { id: "regular-2", name: "Cheese", price: 100 },
      { id: "regular-3", name: "Peri Peri", price: 70 },
      { id: "regular-4", name: "Garlic", price: 70 },
      { id: "regular-5", name: "Tandoori", price: 70 },
      { id: "regular-6", name: "Jalapeno", price: 80 },
      { id: "regular-7", name: "Mexican", price: 80 },
      { id: "regular-8", name: "Chipotle", price: 70 },
    ],
  },
  {
    id: "schezwan",
    name: "Schezwan",
    image: "/images/categories/schezwan.png",
    items: createItems(
      "schezwan",
      ["Schezwan", ...flavours],
      [60, 80, 80, 80, 90, 90, 90]
    ),
  },
  {
    id: "cheese",
    name: "Cheese",
    image: "/images/categories/cheese.png",
    items: createItems(
      "cheese",
      ["Schezwan", ...flavours],
      [110, 120, 120, 120, 130, 130, 130]
    ),
  },
  {
    id: "cheese-schezwan",
    name: "Cheese Schezwan",
    image: "/images/categories/cheese-schezwan.png",
    items: createItems(
      "cheese-schezwan",
      flavours,
      [130, 130, 130, 140, 140, 140]
    ),
  },
  {
    id: "onion-fry",
    name: "Onion Fry",
    image: "/images/categories/onion-fry.png",
    items: createItems("onion-fry", flavours, [150, 150, 150, 150, 150, 150]),
  },
  {
    id: "crunchy-puri",
    name: "Crunchy Puri",
    image: "/images/categories/crunchy-puri.png",
    items: createItems(
      "crunchy-puri",
      flavours,
      [160, 160, 160, 160, 160, 160]
    ),
  },
  {
    id: "khavsa",
    name: "Khavsa",
    image: "/images/categories/khavsa.png",
    items: [
      { id: "khavsa-1", name: "Regular Khavsa", price: 60 },
      { id: "khavsa-2", name: "Cheese Khavsa", price: 80 },
    ],
  },
  {
    id: "extras",
    name: "Extras",
    items: [
      { id: "extras-1", name: "Extra Papdi", price: 10 },
      { id: "extras-2", name: "Extra Parcel", price: 5 },
    ],
  },
];
