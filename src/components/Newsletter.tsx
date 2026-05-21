import { Instagram } from 'lucide-react';

export default function Newsletter() {
  return (
    <div className="bg-gold-500 py-12 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <h3 className="font-serif text-2xl lg:text-3xl font-bold text-white mb-2">
          Rimas Jewelry
        </h3>
        <p className="text-gold-100 text-sm mb-6">
          Consultez les publications officielles et contactez la boutique via Instagram.
        </p>
        <a
          href="https://www.instagram.com/rimasjew/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-charcoal text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-black transition-colors"
        >
          <Instagram size={16} /> Ouvrir @rimasjew
        </a>
      </div>
    </div>
  );
}
