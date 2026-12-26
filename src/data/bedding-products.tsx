export type BeddingProduct = {
  id: number;
  name: string;
  description: string;
  price: string;
  rating: number;
  reviews: number;
  image: string;
};

export const beddingProducts: BeddingProduct[] = [
  {
    id: 1,
    name: "AURA Serenity",
    description: "Duvet cover set, 100% cotton satin",
    price: "2.695,-",
    rating: 4,
    reviews: 437,
    image: "/images/products/set-1.jpg",
  },
  {
    id: 2,
    name: "AURA Classic White",
    description: "Duvet cover set, 100% premium cotton",
    price: "1.995,-",
    rating: 4,
    reviews: 51,
    image: "/images/products/set-3.jpg",
  },
  {
    id: 3,
    name: "AURA Nordlys",
    description: "Duvet cover set, cotton percale",
    price: "2.495,-",
    rating: 4,
    reviews: 602,
    image: "/images/products/set-2.jpg",
  },
  {
    id: 4,
    name: "AURA Autumn",
    description: "Duvet cover set, 100% cotton satin",
    price: "2.295,-",
    rating: 4,
    reviews: 204,
    image: "/images/products/set-4.jpg",
  },
  {
    id: 5,
    name: "AURA Linen",
    description: "Duvet cover set, linen blend",
    price: "3.495,-",
    rating: 4,
    reviews: 178,
    image: "/images/products/bedding-set.jpg",
  },
];
