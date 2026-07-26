import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, MapPin } from 'lucide-react';
import Newsletter from './Newsletter';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <Newsletter />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h2 className="font-serif text-2xl font-bold mb-2">
              R<span className="text-gold-400">imas</span>
            </h2>
            <p className="text-[10px] tracking-[0.3em] uppercase text-gold-300 mb-4">Jewelry</p>
            <p className="text-sm text-gray-400 leading-relaxed">
              Des bijoux élégants et raffinés, conçus avec passion pour sublimer chaque moment de votre vie.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://www.instagram.com/rimasjew/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-gradient-to-br hover:from-purple-500 hover:via-pink-500 hover:to-orange-400 transition-all"
                title="@rimasjew"
              >
                <Instagram size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold-500 transition-colors">
                <Facebook size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-gold-400">Boutique</h3>
            <ul className="space-y-2.5">
              <li><Link to="/boutique?category=bagues" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">Bagues</Link></li>
              <li><Link to="/boutique?category=colliers" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">Colliers</Link></li>
              <li><Link to="/boutique?category=bracelets" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">Bracelets</Link></li>
              <li><Link to="/boutique?category=boucles-oreilles" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">Boucles d'Oreilles</Link></li>
              <li><Link to="/boutique?collection=nouveautes" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">Nouveautés</Link></li>
              <li><Link to="/boutique?collection=bestseller" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">Best-sellers</Link></li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-gold-400">Informations</h3>
            <ul className="space-y-2.5">
              <li><Link to="/a-propos" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">À propos</Link></li>
              <li><Link to="/guide-tailles" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">Guide des tailles</Link></li>
              <li><Link to="/faq" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">Contact</Link></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">Mentions légales</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">CGV</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-gold-400 transition-colors">Politique de cookies</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-gold-400">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <Mail size={16} className="mt-0.5 flex-shrink-0 text-gold-400" />
                contact@rimasjewelry.com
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
                Rimas Jewelry
              </li>
            </ul>
            <div className="mt-6 p-4 bg-white/5 rounded-lg">
              <p className="text-xs text-gray-400">
                <strong className="text-gold-400">Paiement sécurisé</strong><br />
                Visa · Mastercard · PayPal
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">© 2024 Rimas Jewelry. Tous droits réservés. · <Link to="/admin/login" className="text-gray-600 hover:text-gold-400 transition-colors">Admin</Link></p>
          <div className="flex gap-6 text-xs text-gray-500">
            <span>🔒 Paiement Sécurisé</span>
            <span>🤝 Remise en main propre</span>
            <span>↩️ Retours 14 jours</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
