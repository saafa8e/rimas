import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, CreditCard, Check, ShoppingBag, Lock, HandCoins, MapPin, Phone, Clock, MessageCircle } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

type Step = 1 | 2 | 3 | 4;

export default function Checkout() {
  const { items, total, discount, clearCart } = useCart();
  const { user, isLoggedIn } = useAuth();
  const [step, setStep] = useState<Step>(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  // Form fields
  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName, setLastName] = useState(user?.lastName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card'>('cash');
  const [acceptTerms, setAcceptTerms] = useState(false);

  const discountAmount = (total * discount) / 100;
  const finalTotal = total - discountAmount;

  const steps = [
    { num: 1, label: 'Coordonnées' },
    { num: 2, label: 'Remise' },
    { num: 3, label: 'Paiement' },
    { num: 4, label: 'Confirmation' },
  ];

  const handlePlaceOrder = () => {
    const num = 'RJ-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    setOrderNumber(num);

    // Save order to localStorage for admin
    const orders = JSON.parse(localStorage.getItem('rimas_orders') || '[]');
    const newOrder = {
      id: num,
      date: new Date().toISOString(),
      customer: {
        firstName,
        lastName,
        email,
        phone,
      },
      items: items.map(item => ({
        id: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        image: item.product.images[0],
      })),
      total: finalTotal,
      discount,
      discountAmount,
      notes,
      paymentMethod,
      deliveryMethod: 'Remise en main propre',
      status: 'en-attente',
    };
    orders.push(newOrder);
    localStorage.setItem('rimas_orders', JSON.stringify(orders));

    setOrderPlaced(true);
    clearCart();
  };

  const isStep1Valid = firstName.trim() && lastName.trim() && email.trim() && phone.trim();

  // Must be logged in to order
  if (!isLoggedIn && !orderPlaced) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="bg-white rounded-2xl border border-gold-100 p-8 lg:p-10 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-gold-50 flex items-center justify-center mx-auto mb-6">
            <Lock size={28} className="text-gold-500" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-charcoal mb-3">Connexion requise</h1>
          <p className="text-warm-gray text-sm mb-6 leading-relaxed">
            Pour passer une commande chez Rimas Jewelry, vous devez être connecté(e) à votre compte.
            Cela nous permet de sécuriser vos informations et de suivre vos commandes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/compte"
              className="inline-flex items-center justify-center gap-2 bg-gold-500 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-gold-600 transition-colors text-sm uppercase tracking-wider"
            >
              Se connecter / S'inscrire
            </Link>
            <Link
              to="/boutique"
              className="inline-flex items-center justify-center gap-2 border border-gold-200 text-charcoal px-8 py-3.5 rounded-xl font-medium hover:bg-gold-50 transition-colors text-sm"
            >
              Continuer mes achats
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <ShoppingBag size={64} className="mx-auto text-gold-200 mb-6" />
        <h1 className="font-serif text-2xl font-bold mb-4">Votre panier est vide</h1>
        <p className="text-warm-gray text-sm mb-6">Ajoutez des bijoux à votre panier avant de passer commande.</p>
        <Link to="/boutique" className="bg-gold-500 text-white px-8 py-3 rounded-full text-sm font-semibold hover:bg-gold-600 transition-colors">
          Voir la boutique
        </Link>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
          <Check size={40} className="text-emerald-600" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-charcoal mb-4">Commande confirmée ! 🎉</h1>
        <p className="text-warm-gray mb-2">Merci pour votre commande chez Rimas Jewelry.</p>
        <p className="text-sm text-warm-gray mb-8">
          Vous serez contacté(e) par téléphone ou sur Instagram pour organiser la remise en main propre de votre commande.
        </p>
        <div className="bg-gold-50 rounded-xl p-6 mb-6 text-left max-w-sm mx-auto">
          <p className="text-sm font-medium text-charcoal mb-2">Numéro de commande</p>
          <p className="text-lg font-bold text-gold-600">{orderNumber}</p>
        </div>
        <div className="bg-blue-50 rounded-xl p-6 mb-8 text-left max-w-sm mx-auto">
          <p className="text-sm font-medium text-charcoal mb-2 flex items-center gap-2">
            <HandCoins size={18} className="text-blue-500" /> Remise en main propre
          </p>
          <p className="text-xs text-warm-gray">
            Nous vous contacterons pour convenir du lieu et de l'heure de remise.
            Le paiement se fera {paymentMethod === 'cash' ? 'en espèces à la remise' : 'par virement/carte avant la remise'}.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/boutique" className="inline-flex items-center justify-center gap-2 bg-gold-500 text-white px-8 py-3 rounded-full text-sm font-semibold hover:bg-gold-600 transition-colors">
            Continuer mes achats
          </Link>
          <a
            href="https://www.instagram.com/rimasjew/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border-2 border-gold-300 text-charcoal px-8 py-3 rounded-full text-sm font-semibold hover:bg-gold-50 transition-colors"
          >
            <MessageCircle size={16} /> Nous contacter sur Instagram
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
      {/* Breadcrumb */}
      <div className="text-xs text-warm-gray mb-8 flex items-center gap-1">
        <Link to="/" className="hover:text-gold-500">Accueil</Link>
        <ChevronRight size={12} />
        <span className="text-charcoal font-medium">Commande</span>
      </div>

      <h1 className="font-serif text-3xl font-bold text-charcoal mb-8">Finaliser ma commande</h1>

      {/* Steps */}
      <div className="flex items-center gap-2 mb-10 overflow-x-auto pb-2">
        {steps.map((s, i) => (
          <div key={s.num} className="flex items-center">
            <button
              onClick={() => s.num < step && setStep(s.num as Step)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${step === s.num
                ? 'bg-gold-500 text-white'
                : step > s.num
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-gray-100 text-warm-gray'
                }`}
            >
              {step > s.num ? <Check size={14} /> : <span>{s.num}</span>}
              {s.label}
            </button>
            {i < steps.length - 1 && <ChevronRight size={16} className="text-gray-300 mx-1 flex-shrink-0" />}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2">
          {/* Step 1: Contact */}
          {step === 1 && (
            <div className="bg-white rounded-2xl border border-gold-100 p-6 lg:p-8">
              <h2 className="font-serif text-xl font-bold mb-6">Vos coordonnées</h2>

              {!isLoggedIn && (
                <div className="mb-6 p-4 bg-gold-50 rounded-xl border border-gold-200">
                  <p className="text-sm text-charcoal">
                    Vous avez un compte ? <Link to="/compte" className="text-gold-600 font-semibold hover:text-gold-700">Connectez-vous</Link> pour remplir automatiquement vos informations.
                  </p>
                </div>
              )}

              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Prénom *</label>
                    <input
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full border border-gold-200 rounded-xl px-4 py-3 text-sm bg-cream focus:outline-none focus:border-gold-400"
                      placeholder="Votre prénom"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Nom *</label>
                    <input
                      type="text"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full border border-gold-200 rounded-xl px-4 py-3 text-sm bg-cream focus:outline-none focus:border-gold-400"
                      placeholder="Votre nom"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">E-mail *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-gold-200 rounded-xl px-4 py-3 text-sm bg-cream focus:outline-none focus:border-gold-400"
                    placeholder="votre@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Téléphone * <span className="text-warm-gray font-normal">(pour vous contacter pour la remise)</span></label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full border border-gold-200 rounded-xl px-4 py-3 text-sm bg-cream focus:outline-none focus:border-gold-400"
                    placeholder="+212 6 XX XX XX XX"
                  />
                </div>
              </div>
              <button
                onClick={() => isStep1Valid && setStep(2)}
                disabled={!isStep1Valid}
                className="mt-6 w-full bg-gold-500 text-white py-3.5 rounded-xl font-semibold hover:bg-gold-600 transition-colors text-sm uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continuer
              </button>
            </div>
          )}

          {/* Step 2: Remise en main propre */}
          {step === 2 && (
            <div className="bg-white rounded-2xl border border-gold-100 p-6 lg:p-8">
              <h2 className="font-serif text-xl font-bold mb-6">Mode de remise</h2>

              {/* Remise en main propre - seule option */}
              <div className="border-2 border-gold-500 bg-gold-50 rounded-xl p-5 mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold-500 flex items-center justify-center flex-shrink-0">
                    <HandCoins size={24} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-charcoal mb-1">Remise en main propre</h3>
                    <p className="text-sm text-warm-gray mb-3">
                      Votre commande vous sera remise directement en main propre. Nous vous contacterons pour convenir du lieu et de l'heure.
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-charcoal">
                        <Phone size={14} className="text-gold-500" />
                        Vous serez contacté(e) par téléphone au {phone || 'numéro indiqué'}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-charcoal">
                        <MapPin size={14} className="text-gold-500" />
                        Lieu de remise à convenir ensemble
                      </div>
                      <div className="flex items-center gap-2 text-xs text-charcoal">
                        <Clock size={14} className="text-gold-500" />
                        Dans un délai de 1 à 3 jours après la commande
                      </div>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">Gratuit</span>
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-4 mb-6 flex items-start gap-3">
                <MessageCircle size={20} className="text-blue-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-charcoal mb-1">Vous pouvez aussi nous contacter sur Instagram</p>
                  <a
                    href="https://www.instagram.com/rimasjew/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    @rimasjew →
                  </a>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Note / Préférence de lieu (optionnel)</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  className="w-full border border-gold-200 rounded-xl px-4 py-3 text-sm bg-cream focus:outline-none focus:border-gold-400 resize-none"
                  placeholder="Ex: Je préfère un rendez-vous au centre-ville, le week-end..."
                />
              </div>

              <div className="flex gap-3 mt-6">
                <button onClick={() => setStep(1)} className="flex-1 border border-gold-200 py-3.5 rounded-xl font-medium hover:bg-gold-50 transition-colors text-sm">
                  Retour
                </button>
                <button onClick={() => setStep(3)} className="flex-1 bg-gold-500 text-white py-3.5 rounded-xl font-semibold hover:bg-gold-600 transition-colors text-sm uppercase tracking-wider">
                  Continuer
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 3 && (
            <div className="bg-white rounded-2xl border border-gold-100 p-6 lg:p-8">
              <h2 className="font-serif text-xl font-bold mb-6">Mode de paiement</h2>
              <div className="space-y-4 mb-6">
                <label
                  className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-colors ${paymentMethod === 'cash' ? 'border-gold-500 bg-gold-50' : 'border-gold-100 hover:border-gold-300'
                    }`}
                  onClick={() => setPaymentMethod('cash')}
                >
                  <input type="radio" name="payment" checked={paymentMethod === 'cash'} onChange={() => setPaymentMethod('cash')} className="accent-gold-500" />
                  <HandCoins size={24} className="text-gold-500" />
                  <div className="flex-1">
                    <p className="font-medium text-sm">Paiement à la remise</p>
                    <p className="text-xs text-warm-gray">Payez en espèces lors de la remise en main propre</p>
                  </div>
                </label>
                <label
                  className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-colors ${paymentMethod === 'card' ? 'border-gold-500 bg-gold-50' : 'border-gold-100 hover:border-gold-300'
                    }`}
                  onClick={() => setPaymentMethod('card')}
                >
                  <input type="radio" name="payment" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="accent-gold-500" />
                  <CreditCard size={24} className="text-gold-500" />
                  <div className="flex-1">
                    <p className="font-medium text-sm">Virement / Transfert</p>
                    <p className="text-xs text-warm-gray">Payez par virement bancaire ou transfert avant la remise</p>
                  </div>
                </label>
              </div>

              {paymentMethod === 'card' && (
                <div className="bg-blue-50 rounded-xl p-4 mb-6">
                  <p className="text-sm text-charcoal">
                    <strong>Instructions :</strong> Après validation de votre commande, nous vous enverrons les coordonnées pour le virement.
                    La remise sera effectuée après réception du paiement.
                  </p>
                </div>
              )}

              {paymentMethod === 'cash' && (
                <div className="bg-emerald-50 rounded-xl p-4 mb-6">
                  <p className="text-sm text-charcoal">
                    <strong>Paiement en espèces :</strong> Vous paierez directement lors de la remise en main propre.
                    Merci de prévoir le montant exact si possible.
                  </p>
                </div>
              )}

              <div className="flex items-center gap-2 mt-4 text-xs text-warm-gray">
                <Lock size={14} className="text-emerald-500" />
                Vos informations personnelles sont protégées et sécurisées
              </div>

              <div className="flex gap-3 mt-6">
                <button onClick={() => setStep(2)} className="flex-1 border border-gold-200 py-3.5 rounded-xl font-medium hover:bg-gold-50 transition-colors text-sm">
                  Retour
                </button>
                <button onClick={() => setStep(4)} className="flex-1 bg-gold-500 text-white py-3.5 rounded-xl font-semibold hover:bg-gold-600 transition-colors text-sm uppercase tracking-wider">
                  Vérifier la commande
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Review & Confirm */}
          {step === 4 && (
            <div className="bg-white rounded-2xl border border-gold-100 p-6 lg:p-8">
              <h2 className="font-serif text-xl font-bold mb-6">Récapitulatif de commande</h2>

              {/* Client info summary */}
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-cream rounded-xl p-4">
                  <p className="text-xs font-semibold text-gold-500 uppercase tracking-wider mb-2">Coordonnées</p>
                  <p className="text-sm font-medium text-charcoal">{firstName} {lastName}</p>
                  <p className="text-xs text-warm-gray mt-1">{email}</p>
                  <p className="text-xs text-warm-gray">{phone}</p>
                </div>
                <div className="bg-cream rounded-xl p-4">
                  <p className="text-xs font-semibold text-gold-500 uppercase tracking-wider mb-2">Remise & Paiement</p>
                  <p className="text-sm text-charcoal flex items-center gap-1">
                    <HandCoins size={14} className="text-gold-500" /> Remise en main propre
                  </p>
                  <p className="text-xs text-warm-gray mt-1">
                    {paymentMethod === 'cash' ? '💵 Paiement en espèces à la remise' : '💳 Virement / Transfert avant la remise'}
                  </p>
                  {notes && <p className="text-xs text-warm-gray mt-1">📝 {notes}</p>}
                </div>
              </div>

              {/* Items */}
              <div className="space-y-3 mb-6">
                <p className="text-sm font-semibold text-charcoal">Articles ({items.length})</p>
                {items.map(item => (
                  <div key={item.product.id} className="flex gap-4 bg-cream rounded-xl p-3">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-16 h-16 object-cover rounded-lg" />
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold">{item.product.name}</h4>
                      <p className="text-xs text-warm-gray">{item.product.metal} × {item.quantity}</p>
                    </div>
                    <p className="text-sm font-bold">{(item.product.price * item.quantity).toFixed(2)} DH</p>
                  </div>
                ))}
              </div>

              {/* Terms */}
              <div className="flex items-start gap-2 mb-6">
                <input
                  type="checkbox"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  className="mt-1 accent-gold-500"
                />
                <p className="text-xs text-warm-gray">
                  J'accepte les <a href="#" className="text-gold-500 underline">conditions générales de vente</a> et la <a href="#" className="text-gold-500 underline">politique de confidentialité</a>.
                  Je comprends que la livraison se fait exclusivement par remise en main propre.
                </p>
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep(3)} className="flex-1 border border-gold-200 py-3.5 rounded-xl font-medium hover:bg-gold-50 transition-colors text-sm">
                  Retour
                </button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={!acceptTerms}
                  className="flex-1 bg-gold-500 text-white py-3.5 rounded-xl font-semibold hover:bg-gold-600 transition-colors text-sm uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Check size={16} /> Confirmer la commande — {finalTotal.toFixed(2)} DH
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:sticky lg:top-28">
          <div className="bg-white rounded-2xl border border-gold-100 p-6">
            <h3 className="font-serif text-lg font-bold mb-4">Résumé</h3>
            <div className="space-y-3 text-sm">
              {items.map(item => (
                <div key={item.product.id} className="flex justify-between">
                  <span className="text-warm-gray truncate pr-2">{item.product.name} × {item.quantity}</span>
                  <span className="font-medium flex-shrink-0">{(item.product.price * item.quantity).toFixed(2)} DH</span>
                </div>
              ))}
              <div className="border-t border-gold-100 pt-3 flex justify-between">
                <span className="text-warm-gray">Sous-total</span>
                <span>{total.toFixed(2)} DH</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Réduction (-{discount}%)</span>
                  <span>-{discountAmount.toFixed(2)} DH</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-warm-gray">Remise en main propre</span>
                <span className="text-emerald-600 font-medium">Gratuit</span>
              </div>
              <div className="border-t border-gold-100 pt-3 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-gold-600">{finalTotal.toFixed(2)} DH</span>
              </div>
            </div>

            {/* Trust badges */}
            <div className="mt-6 pt-4 border-t border-gold-100 space-y-2">
              <div className="flex items-center gap-2 text-xs text-warm-gray">
                <HandCoins size={14} className="text-gold-500" />
                Remise en main propre
              </div>
              <div className="flex items-center gap-2 text-xs text-warm-gray">
                <Lock size={14} className="text-emerald-500" />
                Paiement sécurisé
              </div>
              <div className="flex items-center gap-2 text-xs text-warm-gray">
                <Check size={14} className="text-blue-500" />
                Bijoux vérifiés avant la remise
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
