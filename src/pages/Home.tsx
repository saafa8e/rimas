import { Link } from 'react-router-dom';
import { useRef, useState } from 'react';
import { ArrowRight, Shield, Truck, RotateCcw, Gem, Star, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { useProducts } from '../contexts/ProductContext';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const { products, collections } = useProducts();
  const bestsellers = products.filter(p => p.badge === 'bestseller' || p.collection.includes('bestseller')).slice(0, 4);
  const newArrivals = products.filter(p => p.badge === 'new' || p.collection.includes('nouveautes')).slice(0, 4);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) { videoRef.current.pause(); } else { videoRef.current.play(); }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const categories = [
    { name: 'Bagues', slug: 'bagues', image: '/images/BJK.jpeg', count: products.filter(p => p.category === 'bagues').length },
    { name: 'Colliers', slug: 'colliers', image: '/images/BJK.jpeg', count: products.filter(p => p.category === 'colliers').length },
    { name: 'Bracelets', slug: 'bracelets', image: '/images/FGHJ.jpeg', count: products.filter(p => p.category === 'bracelets').length },
    { name: "Boucles d'Oreilles", slug: 'boucles-oreilles', image: '/images/JH.jpeg', count: products.filter(p => p.category === 'boucles-oreilles').length },
    { name: 'Parfums', slug: 'parfums', image: '/images/BN.jpeg', count: products.filter(p => p.category === 'parfums').length },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="/images/rimas-showcase.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/50 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="max-w-xl">
            <p className="text-gold-300 text-sm font-medium tracking-[0.3em] uppercase mb-4 animate-fade-in">
              Nouvelle Collection 2024
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              L'élégance qui
              <span className="text-gold-400 block">vous ressemble</span>
            </h1>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Découvrez des bijoux uniques, conçus avec passion et savoir-faire.
              Chaque pièce raconte une histoire, la vôtre.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/boutique"
                className="inline-flex items-center gap-2 bg-gold-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-gold-600 transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/30 text-sm uppercase tracking-wider"
              >
                Découvrir la collection <ArrowRight size={18} />
              </Link>
              <Link
                to="/boutique?collection=bestseller"
                className="inline-flex items-center gap-2 border-2 border-white/30 text-white px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-colors text-sm uppercase tracking-wider"
              >
                Best-sellers
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-white py-6 border-b border-gold-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Truck, title: 'Livraison Offerte', desc: 'Dès 100 DH d\'achat' },
              { icon: RotateCcw, title: 'Retours Gratuits', desc: 'Sous 14 jours' },
              { icon: Shield, title: 'Paiement Sécurisé', desc: 'Visa, Mastercard, PayPal' },
              { icon: Gem, title: 'Qualité Garantie', desc: 'Bijoux hypoallergéniques' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 justify-center">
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

      {/* ✨ Video Showcase Section */}
      <section className="py-16 lg:py-24 bg-charcoal overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-gold-400 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Découvrez Rimas</p>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-white mb-4">Notre univers en vidéo</h2>
            <p className="text-gray-400 text-sm max-w-lg mx-auto">Plongez dans l'art de la bijouterie Rimas. Chaque création est une œuvre d'art, conçue pour sublimer votre élégance.</p>
          </div>
          <div className="relative max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl shadow-gold-500/10 border border-gold-700/30">
            {/* Decorative gold corners */}
            <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-gold-500/40 rounded-tl-3xl z-10 pointer-events-none" />
            <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-gold-500/40 rounded-tr-3xl z-10 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-gold-500/40 rounded-bl-3xl z-10 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-gold-500/40 rounded-br-3xl z-10 pointer-events-none" />

            <video
              ref={videoRef}
              src="/images/rimas-showcase.mp4"
              className="w-full aspect-video object-cover"
              autoPlay
              muted
              loop
              playsInline
            />
            {/* Video controls overlay */}
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6 flex items-end justify-between">
              <div>
                <p className="text-gold-400 text-xs font-semibold tracking-wider uppercase">Rimas Jewelry</p>
                <p className="text-white text-sm font-medium mt-1">L'art de la bijouterie marocaine</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={togglePlay}
                  className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-gold-500/80 transition-all duration-300 border border-white/20"
                >
                  {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                </button>
                <button
                  onClick={toggleMute}
                  className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-gold-500/80 transition-all duration-300 border border-white/20"
                >
                  {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-gold-500 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Nos catégories</p>
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal">Trouvez votre bijou idéal</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to={`/boutique?category=${cat.slug}`}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden"
            >
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-5">
                <h3 className="font-serif text-xl font-bold text-white">{cat.name}</h3>
                <p className="text-gold-300 text-sm mt-1">{cat.count} produits</p>
                <span className="inline-flex items-center gap-1 text-white text-xs mt-3 group-hover:gap-2 transition-all">
                  Découvrir <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Best-sellers */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-gold-500 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Les plus populaires</p>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal">Nos Best-sellers</h2>
            </div>
            <Link to="/boutique?collection=bestseller" className="hidden sm:flex items-center gap-2 text-sm font-medium text-gold-500 hover:text-gold-600 transition-colors">
              Voir tout <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {bestsellers.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-8 sm:hidden">
            <Link to="/boutique?collection=bestseller" className="inline-flex items-center gap-2 text-sm font-medium text-gold-500">
              Voir tous les best-sellers <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/J.jpeg"
            alt="Promotion"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal/70" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-gold-400 text-xs font-bold tracking-[0.3em] uppercase mb-4">Offre Spéciale</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            -15% sur votre première commande
          </h2>
          <p className="text-gray-300 text-lg mb-8">
            Utilisez le code <span className="text-gold-400 font-bold bg-white/10 px-3 py-1 rounded-lg">BIENVENUE</span> lors de votre achat.
          </p>
          <Link
            to="/boutique"
            className="inline-flex items-center gap-2 bg-gold-500 text-white px-8 py-4 rounded-full font-semibold hover:bg-gold-600 transition-colors text-sm uppercase tracking-wider"
          >
            Profiter de l'offre <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-gold-500 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Fraîchement arrivés</p>
              <h2 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal">Nouveautés</h2>
            </div>
            <Link to="/boutique?collection=nouveautes" className="hidden sm:flex items-center gap-2 text-sm font-medium text-gold-500 hover:text-gold-600 transition-colors">
              Voir tout <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {newArrivals.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Collections */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-gold-500 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Explorez</p>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal">Nos Collections</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {collections.map(col => (
              <Link
                key={col.id}
                to={`/boutique?collection=${col.id}`}
                className="group bg-cream hover:bg-gold-50 rounded-2xl p-8 text-center transition-all duration-300 border border-gold-100 hover:border-gold-300 hover:shadow-lg"
              >
                <span className="text-4xl block mb-4">{col.icon}</span>
                <h3 className="font-serif text-lg font-semibold text-charcoal group-hover:text-gold-600 transition-colors">{col.name}</h3>
                <span className="inline-flex items-center gap-1 text-gold-500 text-sm mt-3 group-hover:gap-2 transition-all">
                  Explorer <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-gold-500 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Avis clients</p>
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal">Ce que disent nos clientes</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Sarah M.', text: "Des bijoux magnifiques ! La qualité est au rendez-vous et la livraison a été très rapide. Je recommande vivement Rimas Jewelry.", rating: 5 },
              { name: 'Amina K.', text: "J'ai commandé la bague Éternité Dorée pour mon anniversaire, elle est encore plus belle en vrai. Le packaging est très soigné.", rating: 5 },
              { name: 'Léa B.', text: "Excellent rapport qualité-prix. Les bijoux sont hypoallergéniques comme indiqué, parfait pour ma peau sensible. Merci Rimas !", rating: 5 },
            ].map((review, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 lg:p-8 border border-gold-100 shadow-sm">
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, j) => (
                    <Star key={j} size={16} className="text-gold-400 fill-gold-400" />
                  ))}
                </div>
                <p className="text-warm-gray text-sm leading-relaxed mb-4 italic">"{review.text}"</p>
                <p className="font-semibold text-sm text-charcoal">{review.name}</p>
                <p className="text-xs text-gold-500">Cliente vérifiée ✓</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-16 bg-gold-50 border-y border-gold-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-gold-500 text-xs font-semibold tracking-[0.3em] uppercase mb-3">@rimasjew</p>
          <h2 className="font-serif text-3xl font-bold text-charcoal mb-4">Suivez-nous sur Instagram</h2>
          <p className="text-warm-gray text-sm mb-6">Partagez vos looks avec #RimasJewelry et rejoignez notre communauté</p>
          <a
            href="https://www.instagram.com/rimasjew/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white px-6 py-3 rounded-full text-sm font-semibold hover:shadow-lg transition-shadow"
          >
            Suivre @rimasjew
          </a>
        </div>
      </section>
    </div>
  );
}
