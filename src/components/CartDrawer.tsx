import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

export default function CartDrawer() {
  const { items, removeFromCart, updateQuantity, total, isCartOpen, setIsCartOpen } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[100]">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl flex flex-col animate-slide-in">
        <div className="flex items-center justify-between p-5 border-b border-gold-100">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-gold-500" />
            <h2 className="font-serif text-xl font-bold">Mon panier</h2>
            <span className="text-xs bg-gold-100 text-gold-700 px-2 py-0.5 rounded-full font-medium">
              {items.length} article{items.length !== 1 ? 's' : ''}
            </span>
          </div>
          <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-gold-50 rounded-full transition-colors" aria-label="Fermer">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag size={48} className="mx-auto text-gold-200 mb-4" />
              <p className="font-serif text-lg text-charcoal mb-2">Votre panier est vide</p>
              <p className="text-sm text-warm-gray mb-6">Decouvrez le catalogue Rimas Jewelry.</p>
              <Link
                to="/boutique"
                onClick={() => setIsCartOpen(false)}
                className="inline-block bg-gold-500 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-gold-600 transition-colors"
              >
                Voir la boutique
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-4 bg-cream rounded-xl p-3">
                  <Link to={`/produit/${item.product.id}`} onClick={() => setIsCartOpen(false)}>
                    <img src={item.product.images[0]} alt={item.product.name} className="w-20 h-20 object-cover rounded-lg" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <Link to={`/produit/${item.product.id}`} onClick={() => setIsCartOpen(false)}>
                      <h4 className="text-sm font-semibold truncate">{item.product.name}</h4>
                    </Link>
                    <p className="text-xs text-warm-gray mt-0.5">{item.product.metal}</p>
                    {item.selectedSize && <p className="text-xs text-warm-gray">Taille: {item.selectedSize}</p>}
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-1.5 bg-white rounded-lg border border-gold-100">
                        <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="p-1.5 hover:text-gold-500" aria-label="Diminuer">
                          <Minus size={12} />
                        </button>
                        <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="p-1.5 hover:text-gold-500" aria-label="Augmenter">
                          <Plus size={12} />
                        </button>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold">{(item.product.price * item.quantity).toFixed(2)}€</span>
                        <button onClick={() => removeFromCart(item.product.id)} className="text-red-400 hover:text-red-600 transition-colors" aria-label="Supprimer">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-gold-100 p-5 space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-warm-gray">Sous-total</span>
                <span>{total.toFixed(2)}€</span>
              </div>
              <div className="flex justify-between">
                <span className="text-warm-gray">Livraison</span>
                <span>A confirmer</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2 border-t border-gold-100">
                <span>Total</span>
                <span className="text-gold-600">{total.toFixed(2)}€</span>
              </div>
            </div>

            <Link
              to="/commande"
              onClick={() => setIsCartOpen(false)}
              className="block w-full bg-gold-500 text-white text-center py-3.5 rounded-xl font-semibold hover:bg-gold-600 transition-colors text-sm uppercase tracking-wider"
            >
              Passer commande
            </Link>
            <button
              onClick={() => setIsCartOpen(false)}
              className="block w-full text-center text-sm text-warm-gray hover:text-gold-500 transition-colors"
            >
              Continuer mes achats
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
