export interface Product {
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
  {
    id: 1,
    name: "Bague Éternité Dorée",
    price: 89,
    originalPrice: 119,
    category: "bagues",
    collection: ["bestseller", "nouveautes"],
    metal: "Plaqué or 18k",
    color: "Or",
    style: "Classique",
    sizes: ["48", "50", "52", "54", "56"],
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&h=600&fit=crop"
    ],
    description: "Une bague élégante et intemporelle, parfaite pour sublimer votre quotidien. Son design fin et raffiné s'adapte à toutes les occasions.",
    materials: "Plaqué or 18 carats sur acier inoxydable 316L. Hypoallergénique, sans nickel.",
    dimensions: "Largeur de l'anneau : 2mm. Disponible en tailles 48 à 56.",
    care: "Évitez le contact avec l'eau, les parfums et les produits chimiques. Rangez dans un écrin à l'abri de l'humidité.",
    inStock: true,
    rating: 4.8,
    reviews: 124,
    badge: "bestseller"
  },
  {
    id: 2,
    name: "Collier Céleste",
    price: 129,
    category: "colliers",
    collection: ["nouveautes", "mariage"],
    metal: "Argent sterling 925",
    color: "Argent",
    style: "Minimaliste",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1515562141589-67f0d569b6c2?w=600&h=600&fit=crop"
    ],
    description: "Un collier délicat orné d'un pendentif étoile, symbole de lumière et d'espoir. Parfait pour un look minimaliste et chic.",
    materials: "Argent sterling 925, rhodié pour une brillance durable. Pierre de zircone cubique.",
    dimensions: "Longueur de la chaîne : 42cm + 5cm d'extension. Pendentif : 10mm.",
    care: "Nettoyez avec un chiffon doux. Retirez avant la douche ou le sport.",
    inStock: true,
    rating: 4.9,
    reviews: 89,
    badge: "new"
  },
  {
    id: 3,
    name: "Bracelet Riviera",
    price: 79,
    category: "bracelets",
    collection: ["bestseller", "cadeaux"],
    metal: "Acier inoxydable",
    color: "Or Rose",
    style: "Bohème",
    images: [
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop"
    ],
    description: "Un bracelet chaîne fin en or rose, agrémenté de petits cristaux. L'accessoire idéal pour un poignet délicat.",
    materials: "Acier inoxydable 316L avec revêtement or rose. Résistant à l'eau. Hypoallergénique.",
    dimensions: "Longueur : 17cm + 3cm d'extension. Largeur : 3mm.",
    care: "Résistant à l'eau mais évitez l'eau chlorée. Essuyez après chaque utilisation.",
    inStock: true,
    rating: 4.7,
    reviews: 156,
    badge: "bestseller"
  },
  {
    id: 4,
    name: "Boucles d'Oreilles Perle Royale",
    price: 69,
    category: "boucles-oreilles",
    collection: ["mariage", "cadeaux"],
    metal: "Plaqué or 18k",
    color: "Or",
    style: "Classique",
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600&h=600&fit=crop"
    ],
    description: "Des boucles d'oreilles pendantes ornées de perles d'eau douce, pour une allure raffinée et féminine.",
    materials: "Plaqué or 18k sur laiton. Perles d'eau douce naturelles. Tiges en acier chirurgical.",
    dimensions: "Longueur totale : 35mm. Perle : 8mm de diamètre.",
    care: "Les perles sont fragiles : évitez les chocs et le contact avec les cosmétiques.",
    inStock: true,
    rating: 4.6,
    reviews: 73,
    badge: "new"
  },
  {
    id: 5,
    name: "Bague Solitaire Lumière",
    price: 149,
    category: "bagues",
    collection: ["mariage", "nouveautes"],
    metal: "Argent sterling 925",
    color: "Argent",
    style: "Classique",
    sizes: ["48", "50", "52", "54", "56", "58"],
    images: [
      "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&h=600&fit=crop"
    ],
    description: "Une bague solitaire étincelante, sertie d'une pierre de zircone taille brillant. L'élégance à l'état pur pour les moments précieux.",
    materials: "Argent sterling 925, rhodié. Pierre centrale en zircone cubique AAA.",
    dimensions: "Largeur de l'anneau : 1.8mm. Pierre : 6mm de diamètre.",
    care: "Retirez avant le lavage des mains. Rangez séparément pour éviter les rayures.",
    inStock: true,
    rating: 4.9,
    reviews: 201,
    badge: "bestseller"
  },
  {
    id: 6,
    name: "Collier Goutte d'Or",
    price: 159,
    originalPrice: 199,
    category: "colliers",
    collection: ["bestseller", "cadeaux"],
    metal: "Plaqué or 18k",
    color: "Or",
    style: "Minimaliste",
    images: [
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=600&h=600&fit=crop"
    ],
    description: "Un collier avec un pendentif en forme de goutte, symbole de pureté et d'élégance. Un bijou qui ne vous quittera plus.",
    materials: "Plaqué or 18 carats sur acier inoxydable 316L. Finition polie miroir.",
    dimensions: "Chaîne : 45cm + 5cm d'extension. Pendentif : 15mm x 10mm.",
    care: "Évitez le contact prolongé avec l'eau. Rangez dans sa pochette fournie.",
    inStock: true,
    rating: 4.8,
    reviews: 167,
    badge: "promo"
  },
  {
    id: 7,
    name: "Bracelet Infinity",
    price: 59,
    category: "bracelets",
    collection: ["cadeaux", "nouveautes"],
    metal: "Argent sterling 925",
    color: "Argent",
    style: "Minimaliste",
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&h=600&fit=crop"
    ],
    description: "Un bracelet orné du symbole de l'infini, idéal pour symboliser un amour éternel ou une amitié sans fin.",
    materials: "Argent sterling 925. Chaîne fine maille forçat.",
    dimensions: "Longueur : 16cm + 4cm d'extension. Motif infini : 20mm x 8mm.",
    care: "Nettoyez régulièrement avec un chiffon en microfibre. Évitez l'eau de mer.",
    inStock: true,
    rating: 4.5,
    reviews: 98
  },
  {
    id: 8,
    name: "Boucles Créoles Bohème",
    price: 49,
    category: "boucles-oreilles",
    collection: ["nouveautes"],
    metal: "Acier inoxydable",
    color: "Or",
    style: "Bohème",
    images: [
      "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=600&fit=crop"
    ],
    description: "Des créoles texturées d'inspiration bohème, parfaites pour un look décontracté et tendance.",
    materials: "Acier inoxydable 316L avec placage PVD doré. Hypoallergénique.",
    dimensions: "Diamètre : 30mm. Épaisseur : 3mm. Fermeture à clip.",
    care: "Résistant au ternissement. Nettoyez avec un chiffon humide.",
    inStock: true,
    rating: 4.4,
    reviews: 65,
    badge: "new"
  },
  {
    id: 9,
    name: "Bague Torsadée",
    price: 69,
    category: "bagues",
    collection: ["nouveautes"],
    metal: "Acier inoxydable",
    color: "Or",
    style: "Bohème",
    sizes: ["50", "52", "54", "56"],
    images: [
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop"
    ],
    description: "Une bague au design torsadé original, qui apporte une touche d'audace à votre style quotidien.",
    materials: "Acier inoxydable 316L avec finition dorée. Anti-allergique, résistant à l'eau.",
    dimensions: "Largeur : 4mm au point le plus large. Poids : 3g.",
    care: "Peut être portée sous la douche. Évitez les produits chimiques agressifs.",
    inStock: true,
    rating: 4.6,
    reviews: 45
  },
  {
    id: 10,
    name: "Collier Choker Velours",
    price: 39,
    category: "colliers",
    collection: ["nouveautes"],
    metal: "Plaqué or 18k",
    color: "Or",
    style: "Bohème",
    images: [
      "https://images.unsplash.com/photo-1515562141589-67f0d569b6c2?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop"
    ],
    description: "Un ras-du-cou tendance avec un petit pendentif doré, pour un look moderne et affirmé.",
    materials: "Chaîne en plaqué or 18k. Fermoir mousqueton.",
    dimensions: "Longueur : 35cm + 5cm d'extension. Type : choker/ras du cou.",
    care: "Évitez de dormir avec. Rangez à plat pour préserver la forme.",
    inStock: false,
    rating: 4.3,
    reviews: 34,
    badge: "limited"
  },
  {
    id: 11,
    name: "Bracelet Jonc Doré",
    price: 99,
    category: "bracelets",
    collection: ["bestseller"],
    metal: "Plaqué or 18k",
    color: "Or",
    style: "Classique",
    images: [
      "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop"
    ],
    description: "Un jonc ouvert au design épuré, l'accessoire incontournable qui se porte seul ou en accumulation.",
    materials: "Plaqué or 18k sur laiton de haute qualité. Finition polie.",
    dimensions: "Diamètre intérieur : 58mm. Largeur : 4mm. Ouverture : 25mm.",
    care: "Manipulez avec soin pour ne pas déformer. Polissez avec un chiffon doux.",
    inStock: true,
    rating: 4.7,
    reviews: 112,
    badge: "bestseller"
  },
  {
    id: 12,
    name: "Boucles Puces Diamant",
    price: 45,
    category: "boucles-oreilles",
    collection: ["cadeaux", "bestseller"],
    metal: "Argent sterling 925",
    color: "Argent",
    style: "Minimaliste",
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=600&h=600&fit=crop"
    ],
    description: "Des puces d'oreilles serties d'une zircone brillante, discrètes et étincelantes pour un quotidien lumineux.",
    materials: "Argent sterling 925 rhodié. Zircone cubique taille brillant. Poussettes en silicone.",
    dimensions: "Pierre : 5mm de diamètre. Poids par paire : 1.5g.",
    care: "Retirez avant la douche. Nettoyez avec un chiffon argenterie.",
    inStock: true,
    rating: 4.8,
    reviews: 189
  }
];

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
  { id: 'cadeaux', name: 'Idées Cadeaux', icon: '' },
];
