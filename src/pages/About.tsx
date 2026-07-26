import { Heart, Gem, Shield, Leaf, Award, Users } from 'lucide-react';

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=1600&h=600&fit=crop"
            alt="Rimas Jewelry"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/70" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <p className="text-gold-400 text-xs font-semibold tracking-[0.3em] uppercase mb-4">Notre Histoire</p>
          <h1 className="font-serif text-4xl lg:text-5xl font-bold text-white mb-6">À Propos de Rimas Jewelry</h1>
          <p className="text-gray-300 text-lg leading-relaxed">
            Née d'une passion pour la beauté et l'artisanat, Rimas Jewelry crée des bijoux qui racontent des histoires et illuminent chaque moment.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 lg:py-24 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gold-500 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Notre histoire</p>
            <h2 className="font-serif text-3xl font-bold text-charcoal mb-6">Une passion devenue marque</h2>
            <div className="space-y-4 text-warm-gray leading-relaxed">
              <p>
                Rimas Jewelry est née de la conviction que chaque femme et chaque homme mérite de porter des bijoux
                qui reflètent leur personnalité, sans compromis sur la qualité.
              </p>
              <p>
                Depuis notre boutique, nous avons développé un univers unique mêlant élégance contemporaine et
                savoir-faire artisanal. Chaque pièce est soigneusement sélectionnée et conçue pour vous accompagner
                dans tous les moments de votre vie.
              </p>
              <p>
                Aujourd'hui, nous avons le plaisir de rendre nos collections accessibles en ligne, afin de partager
                notre passion avec une clientèle plus large, tout en conservant cette proximité qui nous est chère.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&h=700&fit=crop"
              alt="Notre histoire"
              className="rounded-2xl shadow-xl w-full"
            />
            <div className="absolute -bottom-4 -left-4 bg-gold-500 text-white p-6 rounded-xl shadow-xl">
              <p className="font-serif text-3xl font-bold">10+</p>
              <p className="text-sm">années d'expertise</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-gold-500 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Nos valeurs</p>
            <h2 className="font-serif text-3xl font-bold text-charcoal">Ce qui nous anime</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Gem, title: 'Qualité Premium', desc: "Nous sélectionnons les meilleurs matériaux : acier inoxydable 316L, argent sterling 925, plaqué or 18 carats. Chaque bijou est contrôlé avant expédition." },
              { icon: Shield, title: 'Hypoallergénique', desc: "Tous nos bijoux sont sans nickel et hypoallergéniques, adaptés aux peaux les plus sensibles. Votre confort est notre priorité." },
              { icon: Heart, title: 'Fait avec Amour', desc: "Chaque collection est pensée avec soin et passion. Nous mettons du cœur dans chaque détail, du design au packaging." },
              { icon: Leaf, title: 'Responsable', desc: "Nous nous engageons pour une production respectueuse. Nos emballages sont recyclables et nos matériaux sont sourcés de manière éthique." },
              { icon: Award, title: 'Garantie Qualité', desc: "Tous nos bijoux bénéficient d'une garantie de 6 mois. En cas de défaut, nous procédons à un échange ou un remboursement." },
              { icon: Users, title: 'Service Client', desc: "Notre équipe est à votre écoute pour vous accompagner. Nous répondons à vos questions sous 24h, 7 jours sur 7." },
            ].map((val, i) => (
              <div key={i} className="bg-cream rounded-2xl p-8 border border-gold-50 hover:border-gold-200 transition-colors">
                <val.icon size={32} className="text-gold-500 mb-4" />
                <h3 className="font-serif text-lg font-bold text-charcoal mb-3">{val.title}</h3>
                <p className="text-sm text-warm-gray leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="py-16 lg:py-24 bg-gold-500">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { number: '10K+', label: 'Clients satisfaits' },
              { number: '500+', label: 'Bijoux créés' },
              { number: '4.8/5', label: 'Note moyenne' },
              { number: '98%', label: 'Taux de satisfaction' },
            ].map((stat, i) => (
              <div key={i}>
                <p className="font-serif text-3xl lg:text-4xl font-bold text-white">{stat.number}</p>
                <p className="text-gold-100 text-sm mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
