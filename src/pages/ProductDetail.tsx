import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star, Share2, Truck, Shield, RotateCcw, ChevronRight, Minus, Plus } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'materials' | 'care'>('description');

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-6xl mb-4">🔍</p>
        <h1 className="font-serif text-2xl font-bold mb-4">Produit non trouvé</h1>
        <Link to="/boutique" className="text-gold-500 hover:text-gold-600 font-medium">
          Retour à la boutique
        </Link>
      </div>
    );
  }

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (product.sizes && !selectedSize) {
      alert('Veuillez sélectionner une taille');
      return;
    }
    for (let i = 0; i < quantity; i++) {
      addToCart(product, selectedSize);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <div className="text-xs text-warm-gray mb-8 flex items-center gap-1">
        <Link to="/" className="hover:text-gold-500">Accueil</Link>
        <ChevronRight size={12} />
        <Link to="/boutique" className="hover:text-gold-500">Boutique</Link>
        <ChevronRight size={12} />
        <Link to={`/boutique?category=${product.category}`} className="hover:text-gold-500">
          {product.category === 'bagues' ? 'Bagues' : product.category === 'colliers' ? 'Colliers' : product.category === 'bracelets' ? 'Bracelets' : "Boucles d'Oreilles"}
        </Link>
        <ChevronRight size={12} />
        <span className="text-charcoal font-medium">{product.name}</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Images */}
        <div>
          <div className="aspect-square rounded-2xl overflow-hidden bg-white mb-4">
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="flex gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                  selectedImage === i ? 'border-gold-500 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          {product.badge && (
            <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-4 ${
              product.badge === 'new' ? 'bg-emerald-100 text-emerald-700' :
              product.badge === 'bestseller' ? 'bg-gold-100 text-gold-700' :
              product.badge === 'limited' ? 'bg-rose-100 text-rose-700' :
              'bg-red-100 text-red-700'
            }`}>
              {product.badge === 'new' ? 'Nouveau' : product.badge === 'bestseller' ? 'Best-seller' : product.badge === 'limited' ? 'Édition limitée' : 'Promo'}
            </span>
          )}

          <p className="text-gold-500 text-xs uppercase tracking-wider font-medium mb-2">{product.metal}</p>
          <h1 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-4">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className={i < Math.floor(product.rating) ? 'text-gold-400 fill-gold-400' : 'text-gray-200'} />
              ))}
            </div>
            <span className="text-sm font-medium">{product.rating}</span>
            <span className="text-sm text-warm-gray">({product.reviews} avis)</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-3xl font-bold text-charcoal">{product.price}€</span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-warm-gray line-through">{product.originalPrice}€</span>
                <span className="text-sm font-bold text-red-500 bg-red-50 px-2 py-1 rounded-full">
                  -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                </span>
              </>
            )}
          </div>

          <p className="text-warm-gray text-sm leading-relaxed mb-6">{product.description}</p>

          {/* Size selector */}
          {product.sizes && (
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-semibold text-charcoal">Taille</label>
                <Link to="/guide-tailles" className="text-xs text-gold-500 hover:text-gold-600 underline">
                  Guide des tailles
                </Link>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-xl border-2 text-sm font-medium transition-all ${
                      selectedSize === size
                        ? 'border-gold-500 bg-gold-50 text-gold-700'
                        : 'border-gold-100 hover:border-gold-300 text-charcoal'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="mb-6">
            <label className="text-sm font-semibold text-charcoal block mb-3">Quantité</label>
            <div className="inline-flex items-center border border-gold-200 rounded-xl overflow-hidden">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-gold-50 transition-colors">
                <Minus size={16} />
              </button>
              <span className="px-6 text-sm font-medium">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-gold-50 transition-colors">
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* Stock */}
          <div className="mb-6">
            {product.inStock ? (
              <p className="text-emerald-600 text-sm font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" /> En stock
              </p>
            ) : (
              <p className="text-red-500 text-sm font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500" /> Rupture de stock
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 mb-8">
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="flex-1 bg-gold-500 text-white py-4 rounded-xl font-semibold hover:bg-gold-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm uppercase tracking-wider"
            >
              <ShoppingBag size={18} />
              {product.inStock ? 'Ajouter au panier' : 'Indisponible'}
            </button>
            <button
              onClick={() => toggleWishlist(product)}
              className={`w-14 rounded-xl border-2 flex items-center justify-center transition-all ${
                inWishlist ? 'border-rose-500 bg-rose-50 text-rose-500' : 'border-gold-200 hover:border-gold-400 text-warm-gray'
              }`}
            >
              <Heart size={20} fill={inWishlist ? 'currentColor' : 'none'} />
            </button>
            <button className="w-14 rounded-xl border-2 border-gold-200 hover:border-gold-400 flex items-center justify-center text-warm-gray transition-colors">
              <Share2 size={20} />
            </button>
          </div>

          {/* Trust */}
          <div className="grid grid-cols-3 gap-3 p-4 bg-gold-50 rounded-xl mb-8">
            <div className="text-center">
              <Truck size={20} className="mx-auto text-gold-500 mb-1" />
              <p className="text-[10px] font-medium text-charcoal">Livraison offerte</p>
              <p className="text-[10px] text-warm-gray">dès 100€</p>
            </div>
            <div className="text-center">
              <RotateCcw size={20} className="mx-auto text-gold-500 mb-1" />
              <p className="text-[10px] font-medium text-charcoal">Retours gratuits</p>
              <p className="text-[10px] text-warm-gray">sous 14 jours</p>
            </div>
            <div className="text-center">
              <Shield size={20} className="mx-auto text-gold-500 mb-1" />
              <p className="text-[10px] font-medium text-charcoal">Paiement sécurisé</p>
              <p className="text-[10px] text-warm-gray">SSL crypté</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-t border-gold-100 pt-6">
            <div className="flex gap-6 border-b border-gold-100 mb-4">
              {[
                { key: 'description' as const, label: 'Description' },
                { key: 'materials' as const, label: 'Matériaux' },
                { key: 'care' as const, label: 'Entretien' },
              ].map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`pb-3 text-sm font-medium transition-colors border-b-2 ${
                    activeTab === tab.key
                      ? 'border-gold-500 text-gold-600'
                      : 'border-transparent text-warm-gray hover:text-charcoal'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="text-sm text-warm-gray leading-relaxed">
              {activeTab === 'description' && (
                <>
                  <p>{product.description}</p>
                  <p className="mt-3"><strong className="text-charcoal">Dimensions :</strong> {product.dimensions}</p>
                </>
              )}
              {activeTab === 'materials' && <p>{product.materials}</p>}
              {activeTab === 'care' && <p>{product.care}</p>}
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16 lg:mt-24">
          <h2 className="font-serif text-2xl lg:text-3xl font-bold text-charcoal mb-8">Vous aimerez aussi…</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {related.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
