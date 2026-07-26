import { useState } from 'react';
import { Send } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <div className="bg-gold-500 py-12 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <h3 className="font-serif text-2xl lg:text-3xl font-bold text-white mb-2">
          Rejoignez l'univers Rimas
        </h3>
        <p className="text-gold-100 text-sm mb-6">
          Inscrivez-vous à notre newsletter pour recevoir nos nouveautés, offres exclusives et conseils bijoux.
        </p>
        {subscribed ? (
          <div className="bg-white/20 backdrop-blur rounded-xl p-4 text-white">
            <p className="font-medium">✨ Merci pour votre inscription !</p>
            <p className="text-sm mt-1 text-gold-100">Vous recevrez bientôt nos dernières nouvelles.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Votre adresse e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-5 py-3 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-white bg-white/90 text-charcoal placeholder-warm-gray"
            />
            <button
              type="submit"
              className="bg-charcoal text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-black transition-colors flex items-center justify-center gap-2"
            >
              <Send size={16} /> S'inscrire
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
