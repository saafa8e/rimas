import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';

const categoryLinks = [
  { href: '/boutique?category=bagues', label: 'Bagues' },
  { href: '/boutique?category=colliers', label: 'Colliers' },
  { href: '/boutique?category=bracelets', label: 'Bracelets' },
  { href: '/boutique?category=boucles-oreilles', label: "Boucles d'oreilles" },
  { href: '/boutique?category=parfums', label: 'Parfums' },
];

const collectionLinks = [
  { href: '/boutique?collection=nouveautes', label: 'Nouveautes' },
  { href: '/boutique?collection=mariage', label: 'Mariage & alliances' },
];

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
      <div className="bg-charcoal text-white text-center py-2 text-xs sm:text-sm tracking-wider">
        Rimas Jewelry - bijoux et parfums
      </div>

      <nav className="bg-white/95 backdrop-blur-md sticky top-0 z-50 border-b border-gold-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 -ml-2" aria-label="Menu">
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <Link to="/" className="flex-shrink-0" onClick={() => setMobileOpen(false)}>
              <h1 className="font-serif text-2xl lg:text-3xl font-bold tracking-tight text-charcoal">
                R<span className="text-gold-500">imas</span>
              </h1>
              <p className="text-[9px] lg:text-[10px] tracking-[0.3em] uppercase text-warm-gray -mt-1">Jewelry</p>
            </Link>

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
                        <p className="text-xs font-semibold text-gold-500 uppercase tracking-wider mb-3">Categories</p>
                        <div className="space-y-2">
                          {categoryLinks.map(link => (
                            <Link key={link.href} to={link.href} className="block text-sm hover:text-gold-500 transition-colors py-1">
                              {link.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gold-500 uppercase tracking-wider mb-3">Collections</p>
                        <div className="space-y-2">
                          {collectionLinks.map(link => (
                            <Link key={link.href} to={link.href} className="block text-sm hover:text-gold-500 transition-colors py-1">
                              {link.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <Link to="/a-propos" className="text-sm font-medium hover:text-gold-500 transition-colors tracking-wide uppercase">
                A propos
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

            <div className="flex items-center gap-2 sm:gap-3">
              <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 hover:text-gold-500 transition-colors" aria-label="Rechercher">
                <Search size={20} />
              </button>
              <Link to="/favoris" className="p-2 hover:text-gold-500 transition-colors relative" aria-label="Favoris">
                <Heart size={20} />
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-gold-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {wishlistItems.length}
                  </span>
                )}
              </Link>
              <Link to="/compte" className="p-2 hover:text-gold-500 transition-colors hidden sm:block relative" aria-label="Compte">
                {isLoggedIn && user ? (
                  <div className="w-7 h-7 rounded-full bg-gold-500 text-white flex items-center justify-center text-xs font-bold">
                    {user.firstName.charAt(0)}
                  </div>
                ) : (
                  <User size={20} />
                )}
              </Link>
              <button onClick={() => setIsCartOpen(true)} className="p-2 hover:text-gold-500 transition-colors relative" aria-label="Panier">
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

        {searchOpen && (
          <div className="border-t border-gold-100 bg-white py-4 px-4">
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex gap-3">
              <input
                type="text"
                placeholder="Rechercher un article..."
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
                    <p className="text-xs font-semibold text-gold-500 uppercase tracking-wider mb-1">Categories</p>
                    {categoryLinks.map(link => (
                      <Link key={link.href} to={link.href} onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm">{link.label}</Link>
                    ))}
                    <p className="text-xs font-semibold text-gold-500 uppercase tracking-wider mb-1 mt-3">Collections</p>
                    {collectionLinks.map(link => (
                      <Link key={link.href} to={link.href} onClick={() => setMobileOpen(false)} className="block py-1.5 text-sm">{link.label}</Link>
                    ))}
                  </div>
                )}
              </div>
              <Link to="/a-propos" onClick={() => setMobileOpen(false)} className="block py-3 text-sm font-medium border-b border-gold-50">A propos</Link>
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
