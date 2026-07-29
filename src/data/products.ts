export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: 'bagues' | 'colliers' | 'bracelets' | 'boucles-oreilles' | 'parfums';
  collection: string[];
  metal: string;
  color: string;
  style: string;
  sizes?: string[];
  selectedSize?: string;
  images: string[];
  description: string;
  materials: string;
  dimensions: string;
  care: string;
  inStock: boolean;
  rating: number;
  reviews: number;
  badge?: 'new' | 'bestseller' | 'limited' | 'promo';
}

export const products: Product[] = [
  {
    id: 1,
    name: "Création Rimas 1",
    price: 59,
    category: "bagues",
    collection: ["nouveautes"],
    metal: "Plaqué or",
    color: "Or",
    style: "Classique",
    images: ["/images/3.jpeg"],
    description: "Une magnifique création exclusive de Rimas Jewelry. Un design épuré, parfait pour vous mettre en valeur.",
    materials: "Matériaux de haute qualité, sélection délicate.",
    dimensions: "Standard",
    care: "Évitez le contact avec l'eau, les parfums et les produits chimiques.",
    inStock: true,
    rating: 4.8,
    reviews: 10
  },
  {
    id: 2,
    name: "Création Rimas 2",
    price: 69,
    category: "colliers",
    collection: ["nouveautes"],
    metal: "Plaqué or",
    color: "Or",
    style: "Classique",
    images: ["/images/4.jpeg"],
    description: "Une magnifique création exclusive de Rimas Jewelry. Un design épuré, parfait pour vous mettre en valeur.",
    materials: "Matériaux de haute qualité, sélection délicate.",
    dimensions: "Standard",
    care: "Évitez le contact avec l'eau, les parfums et les produits chimiques.",
    inStock: true,
    rating: 4.8,
    reviews: 15
  },
  {
    id: 3,
    name: "Création Rimas 3",
    price: 79,
    category: "bracelets",
    collection: ["nouveautes"],
    metal: "Plaqué or",
    color: "Or",
    style: "Classique",
    images: ["/images/6.jpeg"],
    description: "Une magnifique création exclusive de Rimas Jewelry. Un design épuré, parfait pour vous mettre en valeur.",
    materials: "Matériaux de haute qualité, sélection délicate.",
    dimensions: "Standard",
    care: "Évitez le contact avec l'eau, les parfums et les produits chimiques.",
    inStock: true,
    rating: 4.8,
    reviews: 20
  },
  {
    id: 4,
    name: "Création Rimas 4",
    price: 89,
    category: "boucles-oreilles",
    collection: ["nouveautes"],
    metal: "Plaqué or",
    color: "Or",
    style: "Classique",
    images: ["/images/BJK.jpeg"],
    description: "Une magnifique création exclusive de Rimas Jewelry. Un design épuré, parfait pour vous mettre en valeur.",
    materials: "Matériaux de haute qualité, sélection délicate.",
    dimensions: "Standard",
    care: "Évitez le contact avec l'eau, les parfums et les produits chimiques.",
    inStock: true,
    rating: 4.8,
    reviews: 25
  },
  {
    id: 5,
    name: "Création Rimas 5",
    price: 99,
    category: "bagues",
    collection: ["nouveautes"],
    metal: "Plaqué or",
    color: "Or",
    style: "Classique",
    images: ["/images/BN.jpeg"],
    description: "Une magnifique création exclusive de Rimas Jewelry. Un design épuré, parfait pour vous mettre en valeur.",
    materials: "Matériaux de haute qualité, sélection délicate.",
    dimensions: "Standard",
    care: "Évitez le contact avec l'eau, les parfums et les produits chimiques.",
    inStock: true,
    rating: 4.8,
    reviews: 30
  },
  {
    id: 6,
    name: "Création Rimas 6",
    price: 109,
    category: "colliers",
    collection: ["nouveautes"],
    metal: "Plaqué or",
    color: "Or",
    style: "Classique",
    images: ["/images/FGHJ.jpeg"],
    description: "Une magnifique création exclusive de Rimas Jewelry. Un design épuré, parfait pour vous mettre en valeur.",
    materials: "Matériaux de haute qualité, sélection délicate.",
    dimensions: "Standard",
    care: "Évitez le contact avec l'eau, les parfums et les produits chimiques.",
    inStock: true,
    rating: 4.8,
    reviews: 35
  },
  {
    id: 7,
    name: "Création Rimas 7",
    price: 119,
    category: "bracelets",
    collection: ["nouveautes"],
    metal: "Plaqué or",
    color: "Or",
    style: "Classique",
    images: ["/images/GHJ.jpeg"],
    description: "Une magnifique création exclusive de Rimas Jewelry. Un design épuré, parfait pour vous mettre en valeur.",
    materials: "Matériaux de haute qualité, sélection délicate.",
    dimensions: "Standard",
    care: "Évitez le contact avec l'eau, les parfums et les produits chimiques.",
    inStock: true,
    rating: 4.8,
    reviews: 40
  },
  {
    id: 8,
    name: "Création Rimas 8",
    price: 129,
    category: "boucles-oreilles",
    collection: ["nouveautes"],
    metal: "Plaqué or",
    color: "Or",
    style: "Classique",
    images: ["/images/J.jpeg"],
    description: "Une magnifique création exclusive de Rimas Jewelry. Un design épuré, parfait pour vous mettre en valeur.",
    materials: "Matériaux de haute qualité, sélection délicate.",
    dimensions: "Standard",
    care: "Évitez le contact avec l'eau, les parfums et les produits chimiques.",
    inStock: true,
    rating: 4.8,
    reviews: 45
  },
  {
    id: 9,
    name: "Création Rimas 9",
    price: 139,
    category: "bagues",
    collection: ["nouveautes"],
    metal: "Plaqué or",
    color: "Or",
    style: "Classique",
    images: ["/images/JH.jpeg"],
    description: "Une magnifique création exclusive de Rimas Jewelry. Un design épuré, parfait pour vous mettre en valeur.",
    materials: "Matériaux de haute qualité, sélection délicate.",
    dimensions: "Standard",
    care: "Évitez le contact avec l'eau, les parfums et les produits chimiques.",
    inStock: true,
    rating: 4.8,
    reviews: 50
  },
  {
    id: 10,
    name: "Création Rimas 10",
    price: 149,
    category: "colliers",
    collection: ["nouveautes"],
    metal: "Plaqué or",
    color: "Or",
    style: "Classique",
    images: ["/images/WhatsApp Image 2026-05-13 at 2.53.58 PM.jpeg"],
    description: "Une magnifique création exclusive de Rimas Jewelry. Un design épuré, parfait pour vous mettre en valeur.",
    materials: "Matériaux de haute qualité, sélection délicate.",
    dimensions: "Standard",
    care: "Évitez le contact avec l'eau, les parfums et les produits chimiques.",
    inStock: true,
    rating: 4.8,
    reviews: 55
  },
  {
    id: 11,
    name: "Création Rimas 11",
    price: 159,
    category: "bracelets",
    collection: ["nouveautes"],
    metal: "Plaqué or",
    color: "Or",
    style: "Classique",
    images: ["/images/WhatsApp Image 2026-05-13 at 2.54.15 PM.jpeg"],
    description: "Une magnifique création exclusive de Rimas Jewelry. Un design épuré, parfait pour vous mettre en valeur.",
    materials: "Matériaux de haute qualité, sélection délicate.",
    dimensions: "Standard",
    care: "Évitez le contact avec l'eau, les parfums et les produits chimiques.",
    inStock: true,
    rating: 4.8,
    reviews: 60
  },
  {
    id: 12,
    name: "Création Rimas 12",
    price: 169,
    category: "boucles-oreilles",
    collection: ["nouveautes"],
    metal: "Plaqué or",
    color: "Or",
    style: "Classique",
    images: ["/images/WhatsApp Image 2026-05-13 at 2.54.16 PM.jpeg"],
    description: "Une magnifique création exclusive de Rimas Jewelry. Un design épuré, parfait pour vous mettre en valeur.",
    materials: "Matériaux de haute qualité, sélection délicate.",
    dimensions: "Standard",
    care: "Évitez le contact avec l'eau, les parfums et les produits chimiques.",
    inStock: true,
    rating: 4.8,
    reviews: 65
  },
  {
    id: 13,
    name: "Eau de Parfum Rimas Élégance",
    price: 250,
    originalPrice: 300,
    category: "parfums",
    collection: ["nouveautes", "bestseller"],
    metal: "-",
    color: "Or",
    style: "Classique",
    images: ["/images/BN.jpeg"],
    description: "Un parfum envoûtant qui incarne l'élégance et le raffinement. Notes de tête florales, cœur boisé et fond ambré pour une signature olfactive unique.",
    materials: "Eau de parfum concentrée, flacon en verre plaqué or.",
    dimensions: "100ml",
    care: "Conserver à l'abri de la lumière et de la chaleur.",
    inStock: true,
    rating: 4.9,
    reviews: 42,
    badge: "bestseller"
  },
  {
    id: 14,
    name: "Rimas Nuit Dorée",
    price: 280,
    category: "parfums",
    collection: ["nouveautes"],
    metal: "-",
    color: "Or",
    style: "Classique",
    images: ["/images/4.jpeg"],
    description: "Un parfum mystérieux et captivant pour les soirées d'exception. Des notes orientales riches et sensuelles qui laissent une empreinte inoubliable.",
    materials: "Eau de parfum premium, flacon artisanal.",
    dimensions: "100ml",
    care: "Conserver à l'abri de la lumière et de la chaleur.",
    inStock: true,
    rating: 4.7,
    reviews: 28,
    badge: "new"
  },
  {
    id: 15,
    name: "Rimas Rose Mystique",
    price: 220,
    category: "parfums",
    collection: ["nouveautes", "cadeaux"],
    metal: "-",
    color: "Or Rose",
    style: "Classique",
    images: ["/images/6.jpeg"],
    description: "Une fragrance délicate et féminine aux notes de rose de Damas, jasmin et musc blanc. Le cadeau parfait pour sublimer sa féminité.",
    materials: "Eau de parfum naturelle, flacon en cristal.",
    dimensions: "50ml",
    care: "Conserver à l'abri de la lumière et de la chaleur.",
    inStock: true,
    rating: 4.8,
    reviews: 35
  },
];

export const categoryNames: Record<string, string> = {
  'bagues': 'Bagues',
  'colliers': 'Colliers',
  'bracelets': 'Bracelets',
  'boucles-oreilles': "Boucles d'Oreilles",
  'parfums': 'Parfums'
};

export const collections = [
  { id: 'nouveautes', name: 'Nouveautés', icon: '✨' },
  { id: 'bestseller', name: 'Best-sellers', icon: '🏆' },
  { id: 'mariage', name: 'Mariage & Fiançailles', icon: '💍' },
  { id: 'cadeaux', name: 'Idées Cadeaux', icon: '🎁' },
];
