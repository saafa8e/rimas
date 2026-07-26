import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, Instagram } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <div className="text-center mb-12">
        <p className="text-gold-500 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Parlons ensemble</p>
        <h1 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-4">Contactez-nous</h1>
        <p className="text-warm-gray max-w-lg mx-auto">
          Une question, une suggestion ou besoin d'aide ? Notre équipe est à votre écoute et vous répondra dans les plus brefs délais.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Contact Info */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-gold-100 p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center flex-shrink-0">
                <Mail size={18} className="text-gold-600" />
              </div>
              <div>
                <h3 className="font-semibold text-charcoal text-sm">E-mail</h3>
                <p className="text-sm text-warm-gray mt-1">contact@rimasjewelry.com</p>
                <p className="text-xs text-gold-500 mt-1">Réponse sous 24h</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gold-100 p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center flex-shrink-0">
                <Phone size={18} className="text-gold-600" />
              </div>
              <div>
                <h3 className="font-semibold text-charcoal text-sm">Téléphone</h3>
                <p className="text-sm text-warm-gray mt-1">+212 6 XX XX XX XX</p>
                <p className="text-xs text-gold-500 mt-1">Du lundi au samedi</p>
              </div>
            </div>
          </div>

          <a
            href="https://www.instagram.com/rimasjew/"
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-white rounded-2xl border border-gold-100 p-6 hover:border-gold-300 transition-colors"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center flex-shrink-0">
                <Instagram size={18} className="text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-charcoal text-sm">Instagram</h3>
                <p className="text-sm text-warm-gray mt-1">@rimasjew</p>
                <p className="text-xs text-gold-500 mt-1">Suivez-nous pour les nouveautés</p>
              </div>
            </div>
          </a>

          <div className="bg-white rounded-2xl border border-gold-100 p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center flex-shrink-0">
                <MapPin size={18} className="text-gold-600" />
              </div>
              <div>
                <h3 className="font-semibold text-charcoal text-sm">Boutique</h3>
                <p className="text-sm text-warm-gray mt-1">Rimas Jewelry</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gold-100 p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center flex-shrink-0">
                <Clock size={18} className="text-gold-600" />
              </div>
              <div>
                <h3 className="font-semibold text-charcoal text-sm">Horaires d'ouverture</h3>
                <p className="text-sm text-warm-gray mt-1">
                  Lundi - Samedi : 10h - 19h<br />
                  Dimanche : Fermé
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-gold-100 p-6 lg:p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="text-5xl mb-4">✉️</div>
                <h3 className="font-serif text-2xl font-bold text-charcoal mb-2">Message envoyé !</h3>
                <p className="text-warm-gray text-sm mb-6">
                  Merci pour votre message. Notre équipe vous répondra dans les plus brefs délais.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', subject: '', message: '' }); }}
                  className="text-gold-500 hover:text-gold-600 text-sm font-medium underline"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">Nom complet *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full border border-gold-200 rounded-xl px-4 py-3 text-sm bg-cream focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-100"
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-2">E-mail *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full border border-gold-200 rounded-xl px-4 py-3 text-sm bg-cream focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-100"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Sujet *</label>
                  <select
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full border border-gold-200 rounded-xl px-4 py-3 text-sm bg-cream focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-100"
                  >
                    <option value="">Sélectionnez un sujet</option>
                    <option>Question sur un produit</option>
                    <option>Suivi de commande</option>
                    <option>Retour / Échange</option>
                    <option>Demande de partenariat</option>
                    <option>Autre</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Message *</label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full border border-gold-200 rounded-xl px-4 py-3 text-sm bg-cream focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-100 resize-none"
                    placeholder="Décrivez votre demande en détail..."
                  />
                </div>

                <div className="flex items-start gap-2">
                  <input type="checkbox" required className="mt-1 accent-gold-500" />
                  <p className="text-xs text-warm-gray">
                    En soumettant ce formulaire, j'accepte que mes données soient traitées conformément à la <a href="#" className="text-gold-500 underline">politique de confidentialité</a>.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto bg-gold-500 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-gold-600 transition-colors flex items-center justify-center gap-2 text-sm uppercase tracking-wider"
                >
                  <Send size={16} /> Envoyer le message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
