import { media } from './assets';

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

const customize = 'Details a personnaliser dans le tableau de bord avant publication.';
const requestDetails = 'Informations produit a completer: prix, matieres, dimensions et disponibilite.';

export const products: Product[] = [
  {
    id: 1,
    name: 'Parure Rimas - Modele 01',
    price: 0,
    category: 'colliers',
    collection: ['nouveautes'],
    metal: 'A personnaliser',
    color: 'Dore',
    style: 'Parure',
    images: [media.setLinked, media.linkedSetAlt],
    description: customize,
    materials: requestDetails,
    dimensions: requestDetails,
    care: 'Conseils d entretien a personnaliser selon les matieres confirmees.',
    inStock: true,
    rating: 0,
    reviews: 0,
    badge: 'new',
  },
  {
    id: 2,
    name: 'Collier Rimas - Modele 02',
    price: 0,
    category: 'colliers',
    collection: ['nouveautes'],
    metal: 'A personnaliser',
    color: 'Dore',
    style: 'Collier',
    images: [media.leafNecklace],
    description: customize,
    materials: requestDetails,
    dimensions: requestDetails,
    care: 'Conseils d entretien a personnaliser selon les matieres confirmees.',
    inStock: true,
    rating: 0,
    reviews: 0,
  },
  {
    id: 3,
    name: 'Parure Rimas - Modele 03',
    price: 0,
    category: 'bracelets',
    collection: ['nouveautes'],
    metal: 'A personnaliser',
    color: 'Dore',
    style: 'Parure',
    images: [media.squareSet, media.squareSetAlt],
    description: customize,
    materials: requestDetails,
    dimensions: requestDetails,
    care: 'Conseils d entretien a personnaliser selon les matieres confirmees.',
    inStock: true,
    rating: 0,
    reviews: 0,
  },
  {
    id: 4,
    name: 'Bague Rimas - Modele 04',
    price: 0,
    category: 'bagues',
    collection: ['mariage', 'nouveautes'],
    metal: 'A personnaliser',
    color: 'Dore',
    style: 'Bague',
    sizes: ['A confirmer'],
    images: [media.ringHand],
    description: customize,
    materials: requestDetails,
    dimensions: requestDetails,
    care: 'Conseils d entretien a personnaliser selon les matieres confirmees.',
    inStock: true,
    rating: 0,
    reviews: 0,
  },
  {
    id: 5,
    name: 'Alliance Rimas - Modele 05',
    price: 0,
    category: 'bagues',
    collection: ['mariage'],
    metal: 'A personnaliser',
    color: 'Dore',
    style: 'Alliance',
    sizes: ['A confirmer'],
    images: [media.weddingCollage, media.mustardWedding],
    description: customize,
    materials: requestDetails,
    dimensions: requestDetails,
    care: 'Conseils d entretien a personnaliser selon les matieres confirmees.',
    inStock: true,
    rating: 0,
    reviews: 0,
  },
  {
    id: 6,
    name: 'Parure Rimas - Modele 06',
    price: 0,
    category: 'boucles-oreilles',
    collection: ['nouveautes'],
    metal: 'A personnaliser',
    color: 'Dore',
    style: 'Parure',
    images: [media.starSet],
    description: customize,
    materials: requestDetails,
    dimensions: requestDetails,
    care: 'Conseils d entretien a personnaliser selon les matieres confirmees.',
    inStock: true,
    rating: 0,
    reviews: 0,
  },
  {
    id: 7,
    name: 'Parure Rimas - Modele 07',
    price: 0,
    category: 'boucles-oreilles',
    collection: ['nouveautes'],
    metal: 'A personnaliser',
    color: 'Dore',
    style: 'Parure',
    images: [media.baguetteSet],
    description: customize,
    materials: requestDetails,
    dimensions: requestDetails,
    care: 'Conseils d entretien a personnaliser selon les matieres confirmees.',
    inStock: true,
    rating: 0,
    reviews: 0,
  },
  {
    id: 8,
    name: 'Parfum Rimas - Modele 08',
    price: 0,
    category: 'parfums',
    collection: ['nouveautes'],
    metal: 'Parfum',
    color: 'Blanc',
    style: 'Parfum',
    images: [media.yaraWhite],
    description: customize,
    materials: requestDetails,
    dimensions: requestDetails,
    care: 'Conservation et conseils d utilisation a personnaliser.',
    inStock: true,
    rating: 0,
    reviews: 0,
  },
  {
    id: 9,
    name: 'Parfum Rimas - Modele 09',
    price: 0,
    category: 'parfums',
    collection: ['nouveautes'],
    metal: 'Parfum',
    color: 'Orange',
    style: 'Parfum',
    images: [media.yaraOrange],
    description: customize,
    materials: requestDetails,
    dimensions: requestDetails,
    care: 'Conservation et conseils d utilisation a personnaliser.',
    inStock: true,
    rating: 0,
    reviews: 0,
  },
  {
    id: 10,
    name: 'Parfum Rimas - Modele 10',
    price: 0,
    category: 'parfums',
    collection: ['nouveautes'],
    metal: 'Parfum',
    color: 'Rose',
    style: 'Parfum',
    images: [media.yaraPink],
    description: customize,
    materials: requestDetails,
    dimensions: requestDetails,
    care: 'Conservation et conseils d utilisation a personnaliser.',
    inStock: true,
    rating: 0,
    reviews: 0,
  },
];

export const categoryNames: Record<Product['category'], string> = {
  bagues: 'Bagues',
  colliers: 'Colliers',
  bracelets: 'Bracelets',
  'boucles-oreilles': "Boucles d'oreilles",
  parfums: 'Parfums',
};

export const collections = [
  { id: 'nouveautes', name: 'Nouveautes' },
  { id: 'mariage', name: 'Mariage & alliances' },
];
