import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { media } from '../data/assets';

export default function Contact() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <div className="text-center mb-12">
        <p className="text-gold-500 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Contact</p>
        <h1 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-4">Contacter Rimas Jewelry</h1>
        <p className="text-warm-gray max-w-lg mx-auto">
          Les demandes de prix, disponibilite et livraison peuvent etre confirmees directement avec la boutique.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-stretch">
        <div className="space-y-6">
          <a
            href="https://www.instagram.com/rimasjew/"
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-white rounded-2xl border border-gold-100 p-6 hover:border-gold-300 transition-colors"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center flex-shrink-0">
                <Instagram size={18} className="text-gold-600" />
              </div>
              <div>
                <h3 className="font-semibold text-charcoal text-sm">Instagram</h3>
                <p className="text-sm text-warm-gray mt-1">@rimasjew</p>
                <p className="text-xs text-gold-500 mt-1">Ouvrir le compte officiel</p>
              </div>
            </div>
          </a>

          <a href="tel:+212619196267" className="block bg-white rounded-2xl border border-gold-100 p-6 hover:border-gold-300 transition-colors">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center flex-shrink-0">
                <Phone size={18} className="text-gold-600" />
              </div>
              <div>
                <h3 className="font-semibold text-charcoal text-sm">Telephone</h3>
                <p className="text-sm text-warm-gray mt-1">0619196267</p>
              </div>
            </div>
          </a>

          <div className="bg-white rounded-2xl border border-gold-100 p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center flex-shrink-0">
                <MapPin size={18} className="text-gold-600" />
              </div>
              <div>
                <h3 className="font-semibold text-charcoal text-sm">Livraison</h3>
                <p className="text-sm text-warm-gray mt-1">Maroc</p>
              </div>
            </div>
          </div>

          <div className="bg-gold-50 rounded-2xl border border-gold-100 p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                <MessageCircle size={18} className="text-gold-600" />
              </div>
              <div>
                <h3 className="font-semibold text-charcoal text-sm">Informations a confirmer</h3>
                <p className="text-sm text-warm-gray mt-1">
                  Prix, disponibilites, tailles et conditions de livraison sont volontairement laisses prets a personnaliser.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gold-100 overflow-hidden">
          <img
            src={media.weddingCollage}
            alt="Rimas Jewelry"
            loading="lazy"
            className="w-full h-full min-h-[420px] object-cover"
          />
        </div>
      </div>
    </div>
  );
}
