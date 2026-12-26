import { beddingProducts } from "./bedding-products";

export type ShowcaseProduct = {
  image: string;
  name: string;
  description: string;
  price: string;
  rating: number;
  reviews: number;
  href?: string;
};

// Helper for additional products

function accessory(
  file: string,
  name: string,
  description: string,
  price: string,
): ShowcaseProduct {
  return {
    image: `/images/products/${file}.jpg`,
    name: `AURA ${name}`,
    description,
    price,
    rating: 0,
    reviews: 0,
  };
}

const accessoryProducts: ShowcaseProduct[] = [
  /* =====================================
     BED RUNNER
  ===================================== */

  accessory("bed-1", "Sand Bed Runner", "Bed runner, warm sand tone", "995,-"),

  accessory(
    "bed-2",
    "Taupe Bed Runner",
    "Bed runner, textured taupe",
    "1.095,-",
  ),

  accessory(
    "bed-3",
    "Graphite Bed Runner",
    "Bed runner, charcoal grey",
    "1.095,-",
  ),

  accessory("bed-4", "Fjord Bed Runner", "Bed runner, soft blue-grey", "995,-"),

  /* =====================================
     DUVET COVER
  ===================================== */

  accessory(
    "duvet-1",
    "Mocha Duvet Cover",
    "Duvet cover, warm mocha tone",
    "1.495,-",
  ),

  accessory(
    "duvet-2",
    "Nordic Blue Duvet Cover",
    "Duvet cover, muted blue",
    "1.495,-",
  ),

  accessory(
    "duvet-3",
    "Ivory Duvet Cover",
    "Duvet cover, soft ivory",
    "1.595,-",
  ),

  accessory(
    "duvet-4",
    "Oat Duvet Cover",
    "Duvet cover, natural beige",
    "1.495,-",
  ),

  /* =====================================
     PILLOWS
  ===================================== */

  accessory(
    "pillow-1",
    "Herbarium Pillowcase",
    "Pillowcase, botanical border",
    "495,-",
  ),

  accessory(
    "pillow-2",
    "Atlas Pillowcase",
    "Pillowcase, delicate geometric pattern",
    "495,-",
  ),

  accessory(
    "pillow-3",
    "Terracotta Border Pillowcase",
    "Pillowcase, terracotta border",
    "449,-",
  ),

  accessory(
    "pillow-4",
    "Classic Piped Pillowcase",
    "Pillowcase, white with dark piping",
    "399,-",
  ),

  /* =====================================
     BED SKIRT
  ===================================== */

  accessory(
    "skirt-1",
    "Natural Gathered Bed Skirt",
    "Bed skirt, soft gathered finish",
    "1.095,-",
  ),

  accessory(
    "skirt-2",
    "Ivory Pleated Bed Skirt",
    "Bed skirt, warm ivory pleats",
    "1.195,-",
  ),

  accessory(
    "skirt-3",
    "Sand Pleated Bed Skirt",
    "Bed skirt, classic sand pleats",
    "1.195,-",
  ),

  accessory(
    "skirt-4",
    "Stone Tailored Bed Skirt",
    "Bed skirt, stone-grey finish",
    "1.095,-",
  ),
];

/* =====================================
   ALL COLLECTION PRODUCTS
===================================== */

export const showcaseProducts: ShowcaseProduct[] = [
  ...beddingProducts.map((product) => ({
    ...product,
    href: "/collections/bedding",
  })),

  ...accessoryProducts,
];

/* =====================================
   FIND PRODUCT BY IMAGE
===================================== */

export function getShowcaseProduct(image: string) {
  return showcaseProducts.find((product) => product.image === image);
}
