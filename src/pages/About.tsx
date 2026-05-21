import { Gem, Instagram, PackageCheck, Truck } from 'lucide-react';
import { media } from '../data/assets';

export default function About() {
  return (
    <div>
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={media.setLinked}
            alt="Rimas Jewelry"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/70" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <p className="text-gold-400 text-xs font-semibold tracking-[0.3em] uppercase mb-4">Rimas Jewelry</p>
          <h1 className="font-serif text-4xl lg:text-5xl font-bold text-white mb-6">A propos</h1>
          <p className="text-gray-300 text-lg leading-relaxed">
            Une boutique dediee aux bijoux, accessoires et parfums, presentee avec les visuels officiels fournis pour le site.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gold-500 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Presentation</p>
            <h2 className="font-serif text-3xl font-bold text-charcoal mb-6">Une vitrine claire pour la marque</h2>
            <div className="space-y-4 text-warm-gray leading-relaxed">
              <p>
                Le site met en avant les photos et la video Rimas Jewelry sans contenu fictif. Les fiches articles sont structurees pour recevoir les prix, matieres, tailles et disponibilites definitifs.
              </p>
              <p>
                Les visiteurs peuvent parcourir les categories, consulter les articles, enregistrer leurs favoris et contacter la boutique pour les details manquants.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src={media.squareSet}
              alt="Parure Rimas Jewelry"
              loading="lazy"
              className="rounded-2xl shadow-xl w-full aspect-[4/5] object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-gold-500 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Structure</p>
            <h2 className="font-serif text-3xl font-bold text-charcoal">Pret pour personnalisation</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Gem, title: 'Catalogue', desc: 'Articles organises par categories.' },
              { icon: PackageCheck, title: 'Fiches produit', desc: 'Champs prets pour prix, matieres et tailles.' },
              { icon: Truck, title: 'Livraison', desc: 'Information de livraison a confirmer.' },
              { icon: Instagram, title: 'Contact', desc: 'Lien officiel vers @rimasjew.' },
            ].map((val) => (
              <div key={val.title} className="bg-cream rounded-2xl p-7 border border-gold-50 hover:border-gold-200 transition-colors">
                <val.icon size={28} className="text-gold-500 mb-4" />
                <h3 className="font-serif text-lg font-bold text-charcoal mb-3">{val.title}</h3>
                <p className="text-sm text-warm-gray leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
