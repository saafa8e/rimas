import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useWishlist } from '../contexts/WishlistContext';
import ProductCard from '../components/ProductCard';

export default function Wishlist() {
  const { items } = useWishlist();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <div className="text-center mb-12">
        <p className="text-gold-500 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Mes coups de cœur</p>
        <h1 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-2">Ma Liste de Favoris</h1>
        <p className="text-warm-gray text-sm">{items.length} bijou{items.length !== 1 ? 'x' : ''} sauvegardé{items.length !== 1 ? 's' : ''}</p>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-16">
          <Heart size={64} className="mx-auto text-gold-200 mb-6" />
          <h2 className="font-serif text-xl font-bold text-charcoal mb-2">Aucun favori pour le moment</h2>
          <p className="text-sm text-warm-gray mb-8 max-w-sm mx-auto">
            Parcourez notre boutique et cliquez sur le cœur pour sauvegarder vos bijoux préférés.
          </p>
          <Link
            to="/boutique"
            className="inline-flex items-center gap-2 bg-gold-500 text-white px-8 py-3 rounded-full text-sm font-semibold hover:bg-gold-600 transition-colors"
          >
            Découvrir la boutique
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {items.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
