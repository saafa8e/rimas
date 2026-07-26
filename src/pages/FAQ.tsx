import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSection {
  title: string;
  emoji: string;
  items: FAQItem[];
}

const faqData: FAQSection[] = [
  {
    title: 'Commande & Remise',
    emoji: '🤝',
    items: [
      {
        question: 'Comment fonctionne la remise en main propre ?',
        answer: 'Après avoir passé votre commande sur le site, nous vous contactons par téléphone ou sur Instagram (@rimasjew) pour convenir du lieu et de l\'heure de remise. Vous recevez votre bijou directement en main propre !'
      },
      {
        question: 'Quel est le délai pour recevoir ma commande ?',
        answer: 'La remise en main propre est généralement organisée dans un délai de 1 à 3 jours après la commande, selon votre disponibilité.'
      },
      {
        question: 'Puis-je choisir le lieu de remise ?',
        answer: 'Bien sûr ! Lors de la commande, vous pouvez indiquer vos préférences de lieu dans la section notes. Nous conviendrons ensemble d\'un lieu qui vous arrange.'
      },
      {
        question: 'Comment suivre ma commande ?',
        answer: 'Vous pouvez suivre l\'état de votre commande depuis votre espace client (Mon compte > Mes commandes). Vous serez également contacté(e) par téléphone ou Instagram pour organiser la remise.'
      }
    ]
  },
  {
    title: 'Retours & Échanges',
    emoji: '↩️',
    items: [
      {
        question: 'Puis-je retourner un article ?',
        answer: 'Oui, vous disposez de 14 jours à compter de la remise pour retourner un article. Le bijou doit être dans son état d\'origine, non porté, avec son emballage.'
      },
      {
        question: 'Comment effectuer un retour ?',
        answer: 'Contactez-nous sur Instagram @rimasjew ou par téléphone pour organiser le retour en main propre. Le remboursement sera effectué après vérification du bijou.'
      },
      {
        question: 'Puis-je échanger un article ?',
        answer: 'Bien sûr ! Si vous souhaitez changer de taille ou de modèle, contactez-nous. Les échanges sont organisés également en main propre.'
      }
    ]
  },
  {
    title: 'Paiement',
    emoji: '💳',
    items: [
      {
        question: 'Quels modes de paiement acceptez-vous ?',
        answer: 'Nous acceptons le paiement en espèces lors de la remise en main propre, ainsi que le virement bancaire ou transfert avant la remise.'
      },
      {
        question: 'Quand dois-je payer ?',
        answer: 'Si vous choisissez le paiement en espèces, vous payez au moment de la remise en main propre. Si vous choisissez le virement, vous payez avant la remise et nous vous envoyons les coordonnées bancaires.'
      },
      {
        question: 'Avez-vous des codes promo ?',
        answer: 'Oui ! Inscrivez-vous à notre newsletter pour recevoir un code de bienvenue de -15% (BIENVENUE). Suivez-nous sur Instagram @rimasjew pour des offres exclusives.'
      }
    ]
  },
  {
    title: 'Garantie & Qualité',
    emoji: '🛡️',
    items: [
      {
        question: 'Vos bijoux sont-ils garantis ?',
        answer: 'Oui, tous nos bijoux bénéficient d\'une garantie de 6 mois contre les défauts de fabrication. Cette garantie couvre les problèmes de fermoir, de soudure et de plaquage.'
      },
      {
        question: 'Vos bijoux sont-ils hypoallergéniques ?',
        answer: 'Oui, tous nos bijoux sont hypoallergéniques et sans nickel. Nous utilisons de l\'acier inoxydable 316L, de l\'argent sterling 925 et du plaqué or 18 carats de qualité supérieure.'
      },
      {
        question: 'Le plaquage va-t-il ternir ?',
        answer: 'Nos plaquages sont réalisés avec des techniques professionnelles pour une durabilité maximale. En suivant nos conseils d\'entretien, vos bijoux conserveront leur éclat pendant des années.'
      }
    ]
  },
  {
    title: 'Entretien des bijoux',
    emoji: '✨',
    items: [
      {
        question: 'Comment entretenir mes bijoux plaqués or ?',
        answer: 'Retirez vos bijoux avant la douche, le sport et le coucher. Évitez le contact avec les parfums et crèmes. Nettoyez avec un chiffon doux et rangez dans un écrin ou une pochette.'
      },
      {
        question: 'Puis-je porter mes bijoux sous la douche ?',
        answer: 'Nous recommandons de retirer les bijoux plaqués or et en argent avant la douche. Les bijoux en acier inoxydable sont plus résistants à l\'eau mais il est préférable de les sécher après.'
      },
      {
        question: 'Comment nettoyer mes bijoux en argent ?',
        answer: 'Utilisez un chiffon spécial argenterie ou un mélange d\'eau tiède et de savon doux. Séchez soigneusement. Pour les bijoux avec pierres, évitez les produits chimiques.'
      }
    ]
  }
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
        <p className="text-gold-500 text-xs font-semibold tracking-[0.3em] uppercase mb-3">Aide</p>
        <h1 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal mb-4">Questions Fréquentes</h1>
        <p className="text-warm-gray max-w-lg mx-auto">
          Retrouvez les réponses à toutes vos questions. Si vous ne trouvez pas ce que vous cherchez, n'hésitez pas à nous contacter.
        </p>
      </div>

      <div className="space-y-8">
        {faqData.map((section, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gold-100 overflow-hidden">
            <div className="bg-gold-50 px-6 py-4">
              <h2 className="font-serif text-lg font-bold text-charcoal flex items-center gap-2">
                <span>{section.emoji}</span> {section.title}
              </h2>
            </div>
            <div className="px-6">
              {section.items.map((item, j) => (
                <AccordionItem key={j} item={item} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Contact CTA */}
      <div className="mt-12 text-center bg-gold-50 rounded-2xl p-8 border border-gold-100">
        <p className="font-serif text-xl font-bold text-charcoal mb-2">Vous n'avez pas trouvé votre réponse ?</p>
        <p className="text-sm text-warm-gray mb-4">Contactez-nous sur Instagram ou par le formulaire de contact.</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="#/contact"
            className="inline-flex items-center gap-2 bg-gold-500 text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-gold-600 transition-colors"
          >
            Nous contacter
          </a>
          <a
            href="https://www.instagram.com/rimasjew/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border-2 border-gold-300 text-charcoal px-6 py-3 rounded-full text-sm font-semibold hover:bg-gold-50 transition-colors"
          >
            📸 @rimasjew
          </a>
        </div>
      </div>
    </div>
  );
}
