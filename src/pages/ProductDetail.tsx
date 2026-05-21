import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight, Heart, MessageCircle, Share2, Shield, ShoppingBag, Truck } from 'lucide-react';
import { categoryNames, products } from '../data/products';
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
  const [activeTab, setActiveTab] = useState<'description' | 'materials' | 'care'>('description');

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="font-serif text-2xl font-bold mb-4">Produit non trouve</h1>
        <Link to="/boutique" className="text-gold-500 hover:text-gold-600 font-medium">
          Retour a la boutique
        </Link>
      </div>
    );
  }

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const inWishlist = isInWishlist(product.id);
  const canBuy = product.inStock && product.price > 0;

  const handleAddToCart = () => {
    if (!canBuy) return;
    if (product.sizes && !selectedSize) {
      alert('Veuillez selectionner une taille');
      return;
    }
    addToCart(product, selectedSize);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="text-xs text-warm-gray mb-8 flex items-center gap-1">
        <Link to="/" className="hover:text-gold-500">Accueil</Link>
        <ChevronRight size={12} />
        <Link to="/boutique" className="hover:text-gold-500">Boutique</Link>
        <ChevronRight size={12} />
        <Link to={`/boutique?category=${product.category}`} className="hover:text-gold-500">
          {categoryNames[product.category]}
        </Link>
        <ChevronRight size={12} />
        <span className="text-charcoal font-medium">{product.name}</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
        <div>
          <div className="aspect-square rounded-2xl overflow-hidden bg-white mb-4">
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                    selectedImage === i ? 'border-gold-500 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                  aria-label={`Image ${i + 1}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          {product.badge && (
            <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-4 bg-gold-100 text-gold-700">
              {product.badge === 'new' ? 'Nouveau' : product.badge}
            </span>
          )}

          <p className="text-gold-500 text-xs uppercase tracking-wider font-medium mb-2">{product.metal}</p>
          <h1 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-4">{product.name}</h1>

          <div className="mb-6">
            {product.price > 0 ? (
              <span className="text-3xl font-bold text-charcoal">{product.price}€</span>
            ) : (
              <span className="text-2xl font-bold text-charcoal">Prix sur demande</span>
            )}
          </div>

          <p className="text-warm-gray text-sm leading-relaxed mb-6">{product.description}</p>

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
                    className={`min-w-12 h-12 px-4 rounded-xl border-2 text-sm font-medium transition-all ${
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

          <div className="mb-6">
            {product.inStock ? (
              <p className="text-emerald-600 text-sm font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" /> Disponible a personnaliser
              </p>
            ) : (
              <p className="text-red-500 text-sm font-medium flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500" /> Indisponible
              </p>
            )}
          </div>

          <div className="flex gap-3 mb-8">
            {canBuy ? (
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-gold-500 text-white py-4 rounded-xl font-semibold hover:bg-gold-600 transition-colors flex items-center justify-center gap-2 text-sm uppercase tracking-wider"
              >
                <ShoppingBag size={18} />
                Ajouter au panier
              </button>
            ) : (
              <Link
                to="/contact"
                className="flex-1 bg-gold-500 text-white py-4 rounded-xl font-semibold hover:bg-gold-600 transition-colors flex items-center justify-center gap-2 text-sm uppercase tracking-wider"
              >
                <MessageCircle size={18} />
                Demander les details
              </Link>
            )}
            <button
              onClick={() => toggleWishlist(product)}
              className={`w-14 rounded-xl border-2 flex items-center justify-center transition-all ${
                inWishlist ? 'border-rose-500 bg-rose-50 text-rose-500' : 'border-gold-200 hover:border-gold-400 text-warm-gray'
              }`}
              aria-label="Ajouter aux favoris"
            >
              <Heart size={20} fill={inWishlist ? 'currentColor' : 'none'} />
            </button>
            <button className="w-14 rounded-xl border-2 border-gold-200 hover:border-gold-400 flex items-center justify-center text-warm-gray transition-colors" aria-label="Partager">
              <Share2 size={20} />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 p-4 bg-gold-50 rounded-xl mb-8">
            <div className="text-center">
              <Truck size={20} className="mx-auto text-gold-500 mb-1" />
              <p className="text-[10px] font-medium text-charcoal">Livraison</p>
              <p className="text-[10px] text-warm-gray">A confirmer</p>
            </div>
            <div className="text-center">
              <MessageCircle size={20} className="mx-auto text-gold-500 mb-1" />
              <p className="text-[10px] font-medium text-charcoal">Contact</p>
              <p className="text-[10px] text-warm-gray">@rimasjew</p>
            </div>
            <div className="text-center">
              <Shield size={20} className="mx-auto text-gold-500 mb-1" />
              <p className="text-[10px] font-medium text-charcoal">Details</p>
              <p className="text-[10px] text-warm-gray">A completer</p>
            </div>
          </div>

          <div className="border-t border-gold-100 pt-6">
            <div className="flex gap-6 border-b border-gold-100 mb-4">
              {[
                { key: 'description' as const, label: 'Description' },
                { key: 'materials' as const, label: 'Matieres' },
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

      {related.length > 0 && (
        <section className="mt-16 lg:mt-24">
          <h2 className="font-serif text-2xl lg:text-3xl font-bold text-charcoal mb-8">Dans la meme categorie</h2>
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
