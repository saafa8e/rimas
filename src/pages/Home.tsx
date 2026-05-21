import { Link } from 'react-router-dom';
import { ArrowRight, Gem, MessageCircle, Shield, Truck } from 'lucide-react';
import { products, collections } from '../data/products';
import { media } from '../data/assets';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const featuredProducts = products.slice(0, 4);
  const latestProducts = products.slice(4, 8);

  const categories = [
    { name: 'Bagues', slug: 'bagues', image: media.ringHand, count: products.filter(p => p.category === 'bagues').length },
    { name: 'Colliers', slug: 'colliers', image: media.setLinked, count: products.filter(p => p.category === 'colliers').length },
    { name: 'Bracelets', slug: 'bracelets', image: media.squareSet, count: products.filter(p => p.category === 'bracelets').length },
    { name: "Boucles d'oreilles", slug: 'boucles-oreilles', image: media.starSet, count: products.filter(p => p.category === 'boucles-oreilles').length },
    { name: 'Parfums', slug: 'parfums', image: media.yaraWhite, count: products.filter(p => p.category === 'parfums').length },
  ];

  return (
    <div>
      <section className="relative min-h-[88vh] flex items-center overflow-hidden bg-charcoal">
        <div className="absolute inset-0">
          <video
            src={media.heroVideo}
            className="w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={media.squareSet}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/55 to-charcoal/15" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="max-w-xl">
            <p className="text-gold-300 text-sm font-medium tracking-[0.3em] uppercase mb-4">
              Rimas Jewelry
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Bijoux et parfums
              <span className="text-gold-400 block">selectionnes avec soin</span>
            </h1>
            <p className="text-gray-200 text-lg mb-8 leading-relaxed">
              Une vitrine propre et elegante pour presenter les pieces Rimas Jewelry avec vos propres photos, details et disponibilites.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/boutique"
                className="inline-flex items-center gap-2 bg-gold-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-gold-600 transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/30 text-sm uppercase tracking-wider"
              >
                Voir la boutique <ArrowRight size={18} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-colors text-sm uppercase tracking-wider"
              >
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-6 border-b border-gold-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Truck, title: 'Livraison au Maroc', desc: 'Details a confirmer' },
              { icon: MessageCircle, title: 'Contact direct', desc: '@rimasjew' },
              { icon: Shield, title: 'Infos produits', desc: 'Pretes a personnaliser' },
              { icon: Gem, title: 'Selection Rimas', desc: 'Bijoux et parfums' },
            ].map((item) => (
              <div key={item.title} className="flex items-center gap-3 justify-center">
                <item.icon size={24} className="text-gold-500 flex-shrink-0" />
                <div>
                  <p className="text-xs font-semibold text-charcoal">{item.title}</p>
                  <p className="text-[11px] text-warm-gray">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-gold-500 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Categories</p>
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal">Explorer la selection</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/boutique?category=${cat.slug}`}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden"
            >
              <img src={cat.image} alt={cat.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-5">
                <h3 className="font-serif text-xl font-bold text-white">{cat.name}</h3>
                <p className="text-gold-300 text-sm mt-1">{cat.count} article{cat.count !== 1 ? 's' : ''}</p>
                <span className="inline-flex items-center gap-1 text-white text-xs mt-3 group-hover:gap-2 transition-all">
                  Decouvrir <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-gold-500 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Catalogue</p>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal">Selection en avant</h2>
            </div>
            <Link to="/boutique" className="hidden sm:flex items-center gap-2 text-sm font-medium text-gold-500 hover:text-gold-600 transition-colors">
              Voir tout <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={media.mustardWedding}
            alt="Rimas Jewelry"
            loading="lazy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/70" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-gold-400 text-xs font-bold tracking-[0.3em] uppercase mb-4">Rimas Jewelry</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Une presentation claire pour vos pieces
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            Les visuels sont en place; les descriptions, prix et disponibilites peuvent etre ajustes produit par produit.
          </p>
          <Link
            to="/boutique"
            className="inline-flex items-center gap-2 bg-gold-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-gold-600 transition-colors text-sm uppercase tracking-wider"
          >
            Parcourir le catalogue <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-gold-500 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Nouveautes</p>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal">Articles recents</h2>
            </div>
            <Link to="/boutique?collection=nouveautes" className="hidden sm:flex items-center gap-2 text-sm font-medium text-gold-500 hover:text-gold-600 transition-colors">
              Voir tout <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {latestProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-gold-500 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Collections</p>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal">Acces rapide</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {collections.map(col => (
              <Link
                key={col.id}
                to={`/boutique?collection=${col.id}`}
                className="group bg-cream hover:bg-gold-50 rounded-2xl p-8 text-center transition-all duration-300 border border-gold-100 hover:border-gold-300 hover:shadow-lg"
              >
                <h3 className="font-serif text-lg font-semibold text-charcoal group-hover:text-gold-600 transition-colors">{col.name}</h3>
                <span className="inline-flex items-center gap-1 text-gold-500 text-sm mt-3 group-hover:gap-2 transition-all">
                  Explorer <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gold-50 border-y border-gold-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-gold-500 text-xs font-semibold tracking-[0.3em] uppercase mb-3">@rimasjew</p>
          <h2 className="font-serif text-3xl font-bold text-charcoal mb-4">Retrouvez Rimas Jewelry sur Instagram</h2>
          <p className="text-warm-gray text-sm mb-6">Suivez le compte officiel pour consulter les publications et les nouveautes.</p>
          <a
            href="https://www.instagram.com/rimasjew/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-charcoal text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-gold-600 transition-colors"
          >
            Ouvrir Instagram
          </a>
        </div>
      </section>
    </div>
  );
}
