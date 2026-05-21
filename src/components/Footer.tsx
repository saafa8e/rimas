import { Link } from 'react-router-dom';
import { Instagram, MapPin, Phone } from 'lucide-react';
import Newsletter from './Newsletter';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <Newsletter />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h2 className="font-serif text-2xl font-bold mb-2">
              R<span className="text-gold-400">imas</span>
            </h2>
            <p className="text-[10px] tracking-[0.3em] uppercase text-gold-300 mb-4">Jewelry</p>
            <p className="text-sm text-gray-400 leading-relaxed">
              Boutique de bijoux et parfums, avec un catalogue pret a completer avec vos details produits.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://www.instagram.com/rimasjew/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold-500 transition-colors"
                title="@rimasjew"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-gold-400">Boutique</h3>
            <ul className="space-y-2.5">
              <li><Link to="/boutique?category=bagues" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">Bagues</Link></li>
              <li><Link to="/boutique?category=colliers" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">Colliers</Link></li>
              <li><Link to="/boutique?category=bracelets" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">Bracelets</Link></li>
              <li><Link to="/boutique?category=boucles-oreilles" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">Boucles d'oreilles</Link></li>
              <li><Link to="/boutique?category=parfums" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">Parfums</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-gold-400">Informations</h3>
            <ul className="space-y-2.5">
              <li><Link to="/a-propos" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">A propos</Link></li>
              <li><Link to="/guide-tailles" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">Guide des tailles</Link></li>
              <li><Link to="/faq" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-gold-400">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a href="tel:+212619196267" className="flex items-start gap-3 text-sm text-gray-400 hover:text-gold-400 transition-colors">
                  <Phone size={16} className="mt-0.5 flex-shrink-0 text-gold-400" />
                  0619196267
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/rimasjew/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm text-gray-400 hover:text-gold-400 transition-colors"
                >
                  <Instagram size={16} className="mt-0.5 flex-shrink-0 text-gold-400" />
                  @rimasjew
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin size={16} className="mt-0.5 flex-shrink-0 text-gold-400" />
                Maroc
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Rimas Jewelry. Tous droits reserves. <Link to="/admin/login" className="text-gray-600 hover:text-gold-400 transition-colors">Admin</Link>
          </p>
          <div className="flex gap-6 text-xs text-gray-500">
            <span>Instagram: @rimasjew</span>
            <span>Livraison au Maroc</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
