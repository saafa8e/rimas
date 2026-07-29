import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, User, Search, Menu, X, ChevronDown } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { itemCount, setIsCartOpen } = useCart();
  const { items: wishlistItems } = useWishlist();
  const { user, isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/boutique?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
      setMobileOpen(false);
    }
  };

  return (
    <>
      {/* Top bar */}
      <div className="bg-charcoal text-white text-center py-2 text-xs sm:text-sm tracking-wider">
        ✨ Remise en main propre — Code <strong>BIENVENUE</strong> : -15% sur votre 1ère commande ✨
      </div>

      <nav className="bg-white/95 backdrop-blur-md sticky top-0 z-50 border-b border-gold-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Mobile menu button */}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 -ml-2">
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Logo */}
            <Link to="/" className="flex-shrink-0" onClick={() => setMobileOpen(false)}>
              <h1 className="font-serif text-2xl lg:text-3xl font-bold tracking-tight text-charcoal">
                R<span className="text-gold-500">imas</span>
              </h1>
              <p className="text-[9px] lg:text-[10px] tracking-[0.3em] uppercase text-warm-gray -mt-1">Jewelry</p>
            </Link>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-8">
              <Link to="/" className="text-sm font-medium hover:text-gold-500 transition-colors tracking-wide uppercase">
                Accueil
              </Link>
              <div className="relative" onMouseEnter={() => setShopOpen(true)} onMouseLeave={() => setShopOpen(false)}>
                <Link to="/boutique" className="text-sm font-medium hover:text-gold-500 transition-colors tracking-wide uppercase flex items-center gap-1">
                  Boutique <ChevronDown size={14} className={`transition-transform ${shopOpen ? 'rotate-180' : ''}`} />
                </Link>
                {shopOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2">
                    <div className="bg-white rounded-xl shadow-2xl border border-gold-100 p-6 min-w-[500px] grid grid-cols-2 gap-6">
                      <div>
                        <p className="text-xs font-semibold text-gold-500 uppercase tracking-wider mb-3">Catégories</p>
                        <div className="space-y-2">
                          <Link to="/boutique?category=bagues" className="block text-sm hover:text-gold-500 transition-colors py-1">💍 Bagues</Link>
                          <Link to="/boutique?category=colliers" className="block text-sm hover:text-gold-500 transition-colors py-1">📿 Colliers</Link>
                          <Link to="/boutique?category=bracelets" className="block text-sm hover:text-gold-500 transition-colors py-1">⌚ Bracelets</Link>
                          <Link to="/boutique?category=boucles-oreilles" className="block text-sm hover:text-gold-500 transition-colors py-1">✨ Boucles d'Oreilles</Link>
                          <Link to="/boutique?category=parfums" className="block text-sm hover:text-gold-500 transition-colors py-1">🌸 Parfums</Link>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gold-500 uppercase tracking-wider mb-3">Collections</p>
                        <div className="space-y-2">
                          <Link to="/boutique?collection=nouveautes" className="block text-sm hover:text-gold-500 transition-colors py-1">🆕 Nouveautés</Link>
                          <Link to="/boutique?collection=bestseller" className="block text-sm hover:text-gold-500 transition-colors py-1">🏆 Best-sellers</Link>
                          <Link to="/boutique?collection=mariage" className="block text-sm hover:text-gold-500 transition-colors py-1">💒 Mariage & Fiançailles</Link>
                          <Link to="/boutique?collection=cadeaux" className="block text-sm hover:text-gold-500 transition-colors py-1">🎁 Idées Cadeaux</Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <Link to="/a-propos" className="text-sm font-medium hover:text-gold-500 transition-colors tracking-wide uppercase">
                À propos
              </Link>
              <Link to="/guide-tailles" className="text-sm font-medium hover:text-gold-500 transition-colors tracking-wide uppercase">
                Guide des tailles
              </Link>
              <Link to="/faq" className="text-sm font-medium hover:text-gold-500 transition-colors tracking-wide uppercase">
                FAQ
              </Link>
              <Link to="/contact" className="text-sm font-medium hover:text-gold-500 transition-colors tracking-wide uppercase">
                Contact
              </Link>
            </div>

            {/* Right icons */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 hover:text-gold-500 transition-colors">
                <Search size={20} />
              </button>
              <Link to="/favoris" className="p-2 hover:text-gold-500 transition-colors relative">
                <Heart size={20} />
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-gold-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {wishlistItems.length}
                  </span>
                )}
              </Link>
              <Link to="/compte" className="p-2 hover:text-gold-500 transition-colors hidden sm:block relative">
                {isLoggedIn && user ? (
                  <div className="w-7 h-7 rounded-full bg-gold-500 text-white flex items-center justify-center text-xs font-bold">
                    {user.firstName.charAt(0)}
                  </div>
                ) : (
                  <User size={20} />
                )}
              </Link>
              <button onClick={() => setIsCartOpen(true)} className="p-2 hover:text-gold-500 transition-colors relative">
                <ShoppingBag size={20} />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-gold-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="border-t border-gold-100 bg-white py-4 px-4">
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex gap-3">
              <input
                type="text"
                placeholder='Rechercher un bijou... (ex: "bague or", "bracelet perles")'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 border border-gold-200 rounded-full px-5 py-2.5 text-sm focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-100 bg-cream"
                autoFocus
              />
              <button type="submit" className="bg-gold-500 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-gold-600 transition-colors">
                Rechercher
              </button>
            </form>
          </div>
        )}

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-gold-100 absolute inset-x-0 top-full shadow-2xl max-h-[70vh] overflow-y-auto">
            <div className="px-4 py-4 space-y-1">
              <Link to="/" onClick={() => setMobileOpen(false)} className="block py-3 text-sm font-medium border-b border-gold-50">Accueil</Link>
              <div className="border-b border-gold-50">
                <button onClick={() => setShopOpen(!shopOpen)} className="w-full flex items-center justify-between py-3 text-sm font-medium">
                  Boutique <ChevronDown size={14} className={`transition-transform ${shopOpen ? 'rotate-180' : ''}`} />
                </button>
                {shopOpen && (
                  <div className="pl-4 pb-3 space-y-2">
                    <p className="text-xs font-semibold text-gold-500 uppercase tracking-wider mb-1">Catégories</p>
                    <Link to="/boutique?category=bagues" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm">Bagues</Link>
                    <Link to="/boutique?category=colliers" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm">Colliers</Link>
                    <Link to="/boutique?category=bracelets" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm">Bracelets</Link>
                    <Link to="/boutique?category=boucles-oreilles" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm">Boucles d'Oreilles</Link>
                    <Link to="/boutique?category=parfums" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm">Parfums</Link>
                    <p className="text-xs font-semibold text-gold-500 uppercase tracking-wider mb-1 mt-3">Collections</p>
                    <Link to="/boutique?collection=nouveautes" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm">Nouveautés</Link>
                    <Link to="/boutique?collection=bestseller" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm">Best-sellers</Link>
                    <Link to="/boutique?collection=mariage" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm">Mariage & Fiançailles</Link>
                    <Link to="/boutique?collection=cadeaux" onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm">Idées Cadeaux</Link>
                  </div>
                )}
              </div>
              <Link to="/a-propos" onClick={() => setMobileOpen(false)} className="block py-3 text-sm font-medium border-b border-gold-50">À propos</Link>
              <Link to="/guide-tailles" onClick={() => setMobileOpen(false)} className="block py-3 text-sm font-medium border-b border-gold-50">Guide des tailles</Link>
              <Link to="/faq" onClick={() => setMobileOpen(false)} className="block py-3 text-sm font-medium border-b border-gold-50">FAQ</Link>
              <Link to="/contact" onClick={() => setMobileOpen(false)} className="block py-3 text-sm font-medium border-b border-gold-50">Contact</Link>
              <Link to="/compte" onClick={() => setMobileOpen(false)} className="block py-3 text-sm font-medium">Mon compte</Link>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
