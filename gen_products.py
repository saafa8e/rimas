# -*- coding: utf-8 -*-
import json

images = [
    '/images/3.jpeg',
    '/images/4.jpeg',
    '/images/6.jpeg',
    '/images/BJK.jpeg',
    '/images/BN.jpeg',
    '/images/FGHJ.jpeg',
    '/images/GHJ.jpeg',
    '/images/J.jpeg',
    '/images/JH.jpeg',
    '/images/WhatsApp Image 2026-05-13 at 2.53.58 PM.jpeg',
    '/images/WhatsApp Image 2026-05-13 at 2.54.15 PM.jpeg',
    '/images/WhatsApp Image 2026-05-13 at 2.54.16 PM.jpeg'
]

categories = ["bagues", "colliers", "bracelets", "boucles-oreilles"]

out = '''export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: 'bagues' | 'colliers' | 'bracelets' | 'boucles-oreilles';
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
'''

for i, img in enumerate(images):
    prod = f'''  {{
    id: {i+1},
    name: "Création Rimas {i+1}",
    price: {(i*10 + 59)},
    category: "{categories[i % 4]}",
    collection: ["nouveautes"],
    metal: "Plaqué or",
    color: "Or",
    style: "Classique",
    images: ["{img}"],
    description: "Une magnifique création exclusive de Rimas Jewelry. Un design épuré, parfait pour vous mettre en valeur.",
    materials: "Matériaux de haute qualité, sélection délicate.",
    dimensions: "Standard",
    care: "Évitez le contact avec l'eau, les parfums et les produits chimiques.",
    inStock: true,
    rating: 4.8,
    reviews: {i*5 + 10}
  }},
'''
    out += prod

out += '''];

export const categoryNames: Record<string, string> = {
  'bagues': 'Bagues',
  'colliers': 'Colliers',
  'bracelets': 'Bracelets',
  'boucles-oreilles': "Boucles d'Oreilles"
};

export const collections = [
  { id: 'nouveautes', name: 'Nouveautés', icon: '✨' },
  { id: 'bestseller', name: 'Best-sellers', icon: '🏆' },
  { id: 'mariage', name: 'Mariage & Fiançailles', icon: '💍' },
  { id: 'cadeaux', name: 'Idées Cadeaux', icon: '🎁' },
];
'''

with open('src/data/products.ts', 'w', encoding='utf-8') as f:
    f.write(out)

print("done")
