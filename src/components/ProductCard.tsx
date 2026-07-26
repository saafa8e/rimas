import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star, Eye } from 'lucide-react';
import { Product } from '../data/products';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';

interface ProductCardProps {
  product: Product;
}

const badgeStyles: Record<string, string> = {
  new: 'bg-emerald-500 text-white',
  bestseller: 'bg-gold-500 text-white',
  limited: 'bg-rose-500 text-white',
  promo: 'bg-red-500 text-white',
};

const badgeLabels: Record<string, string> = {
  new: 'Nouveau',
  bestseller: 'Best-seller',
  limited: 'Édition limitée',
  promo: 'Promo',
};

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gold-50">
      <div className="relative aspect-square overflow-hidden">
        <Link to={`/produit/${product.id}`}>
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt={product.name}
              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            />
          )}
        </Link>

        {/* Badge */}
        {product.badge && (
          <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${badgeStyles[product.badge]}`}>
            {badgeLabels[product.badge]}
          </span>
        )}

        {/* Out of stock */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white text-charcoal px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider">
              Rupture de stock
            </span>
          </div>
        )}

        {/* Quick actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
          <button
            onClick={() => toggleWishlist(product)}
            className={`w-9 h-9 rounded-full flex items-center justify-center shadow-lg transition-colors ${
              inWishlist ? 'bg-rose-500 text-white' : 'bg-white text-charcoal hover:bg-rose-50 hover:text-rose-500'
            }`}
          >
            <Heart size={16} fill={inWishlist ? 'currentColor' : 'none'} />
          </button>
          <Link
            to={`/produit/${product.id}`}
            className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-lg hover:bg-gold-50 text-charcoal transition-colors"
          >
            <Eye size={16} />
          </Link>
        </div>

        {/* Add to cart button */}
        {product.inStock && (
          <div className="absolute bottom-0 inset-x-0 p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            <button
              onClick={() => addToCart(product)}
              className="w-full bg-charcoal/90 backdrop-blur text-white py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider hover:bg-gold-500 transition-colors flex items-center justify-center gap-2"
            >
              <ShoppingBag size={14} /> Ajouter au panier
            </button>
          </div>
        )}
      </div>

      <div className="p-4">
        <Link to={`/produit/${product.id}`}>
          <p className="text-[11px] text-gold-500 uppercase tracking-wider font-medium mb-1">{product.metal}</p>
          <h3 className="font-serif text-base font-semibold text-charcoal group-hover:text-gold-600 transition-colors leading-tight">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-1 mt-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={12} className={i < Math.floor(product.rating) ? 'text-gold-400 fill-gold-400' : 'text-gray-200'} />
            ))}
          </div>
          <span className="text-[11px] text-warm-gray">({product.reviews})</span>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-lg font-bold text-charcoal">{product.price}€</span>
          {product.originalPrice && (
            <span className="text-sm text-warm-gray line-through">{product.originalPrice}€</span>
          )}
          {product.originalPrice && (
            <span className="text-[10px] font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded-full">
              -{Math.round((1 - product.price / product.originalPrice) * 100)}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
