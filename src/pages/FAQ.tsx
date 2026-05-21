import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: 'Les prix sont-ils definitifs ?',
    answer: 'Les prix sont laisses a renseigner afin que la boutique puisse publier uniquement les informations confirmees.',
  },
  {
    question: 'Comment demander les details d un article ?',
    answer: 'Ouvrez la fiche produit puis utilisez le bouton de contact, ou contactez directement Rimas Jewelry sur Instagram @rimasjew.',
  },
  {
    question: 'Quelles informations produit peuvent etre personnalisees ?',
    answer: 'Chaque fiche peut recevoir le prix, les matieres, les tailles, les dimensions, les conseils d entretien et la disponibilite.',
  },
  {
    question: 'La livraison est-elle disponible ?',
    answer: 'La livraison au Maroc est indiquee comme information a confirmer. Ajoutez vos conditions exactes avant publication finale.',
  },
];

function AccordionItem({ item }: { item: FAQItem }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gold-100 last:border-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-4 text-left group"
      >
        <span className="text-sm font-medium text-charcoal group-hover:text-gold-600 transition-colors pr-4">{item.question}</span>
        <ChevronDown size={18} className={`flex-shrink-0 text-gold-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="pb-4 text-sm text-warm-gray leading-relaxed animate-fade-in">
          {item.answer}
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <div className="text-center mb-12">
        <p className="text-gold-500 text-xs font-semibold tracking-[0.3em] uppercase mb-3">FAQ</p>
        <h1 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-4">Questions frequentes</h1>
        <p className="text-warm-gray max-w-lg mx-auto">
          Une base propre pour les informations client, sans promesses non confirmees.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gold-100 p-6 lg:p-8">
        {faqData.map((item) => (
          <AccordionItem key={item.question} item={item} />
        ))}
      </div>
    </div>
  );
}
