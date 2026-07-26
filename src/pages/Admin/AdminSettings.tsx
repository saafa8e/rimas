import { useState } from 'react';
import { Save, Store, Truck, CreditCard, Mail, Shield, Globe, Instagram } from 'lucide-react';

export default function AdminSettings() {
  const [activeSection, setActiveSection] = useState('store');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const sections = [
    { id: 'store', label: 'Boutique', icon: Store },
    { id: 'shipping', label: 'Livraison', icon: Truck },
    { id: 'payment', label: 'Paiement', icon: CreditCard },
    { id: 'email', label: 'E-mails', icon: Mail },
    { id: 'legal', label: 'Juridique', icon: Shield },
    { id: 'seo', label: 'SEO & Réseaux', icon: Globe },
  ];

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Paramètres</h1>
          <p className="text-sm text-gray-500 mt-1">Configuration générale de votre boutique</p>
        </div>
        {saved && (
          <div className="flex items-center gap-2 text-sm text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl">
            <Save size={14} /> Paramètres sauvegardés !
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-gray-200 p-2 space-y-1">
            {sections.map(sec => (
              <button
                key={sec.id}
                onClick={() => setActiveSection(sec.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  activeSection === sec.id ? 'bg-gold-50 text-gold-700' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <sec.icon size={16} /> {sec.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-2xl border border-gray-200 p-6">
            {activeSection === 'store' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">Informations de la boutique</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nom de la boutique</label>
                    <input defaultValue="Rimas Jewelry" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">E-mail de contact</label>
                    <input defaultValue="contact@rimasjewelry.com" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                    <input defaultValue="+212 6 XX XX XX XX" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Devise</label>
                    <select defaultValue="MAD" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400">
                      <option value="MAD">MAD (Dirham marocain)</option>
                      <option value="EUR">EUR (Euro)</option>
                      <option value="USD">USD (Dollar)</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea rows={3} defaultValue="Bijoux élégants et raffinés pour sublimer chaque moment." className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400 resize-none" />
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'shipping' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">Paramètres de livraison</h2>
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Livraison standard</p>
                        <p className="text-xs text-gray-500">3-5 jours ouvrés</p>
                      </div>
                      <input type="checkbox" defaultChecked className="accent-gold-500 w-4 h-4" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs text-gray-500">Tarif (MAD)</label>
                        <input defaultValue="30" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm mt-1" />
                      </div>
                      <div>
                        <label className="text-xs text-gray-500">Gratuit à partir de (MAD)</label>
                        <input defaultValue="500" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm mt-1" />
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Livraison express</p>
                        <p className="text-xs text-gray-500">1-2 jours ouvrés</p>
                      </div>
                      <input type="checkbox" defaultChecked className="accent-gold-500 w-4 h-4" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs text-gray-500">Tarif (MAD)</label>
                        <input defaultValue="60" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm mt-1" />
                      </div>
                      <div>
                        <label className="text-xs text-gray-500">Gratuit à partir de (MAD)</label>
                        <input defaultValue="1000" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm mt-1" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'payment' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">Modes de paiement</h2>
                <div className="space-y-4">
                  {[
                    { name: 'Carte bancaire', desc: 'Visa, Mastercard', enabled: true },
                    { name: 'PayPal', desc: 'Paiement via PayPal', enabled: true },
                    { name: 'Virement bancaire', desc: 'Paiement par virement', enabled: false },
                    { name: 'Paiement à la livraison', desc: 'Cash on delivery', enabled: false },
                  ].map((method, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{method.name}</p>
                        <p className="text-xs text-gray-500">{method.desc}</p>
                      </div>
                      <input type="checkbox" defaultChecked={method.enabled} className="accent-gold-500 w-4 h-4" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === 'email' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">Notifications e-mail</h2>
                <div className="space-y-3">
                  {[
                    { label: 'Confirmation de commande', desc: 'Envoyé au client après achat', enabled: true },
                    { label: 'Commande expédiée', desc: 'Avec numéro de suivi', enabled: true },
                    { label: 'Commande livrée', desc: 'Confirmation de livraison', enabled: true },
                    { label: 'Nouvelle inscription', desc: 'Notification à l\'admin', enabled: true },
                    { label: 'Newsletter', desc: 'E-mails marketing', enabled: false },
                  ].map((notif, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{notif.label}</p>
                        <p className="text-xs text-gray-500">{notif.desc}</p>
                      </div>
                      <input type="checkbox" defaultChecked={notif.enabled} className="accent-gold-500 w-4 h-4" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSection === 'legal' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">Informations juridiques</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Mentions légales</label>
                    <textarea rows={4} defaultValue="Rimas Jewelry..." className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400 resize-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Conditions Générales de Vente</label>
                    <textarea rows={4} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400 resize-none" placeholder="Rédigez vos CGV..." />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Politique de confidentialité</label>
                    <textarea rows={4} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400 resize-none" placeholder="Rédigez votre politique RGPD..." />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Délai de rétractation (jours)</label>
                    <input type="number" defaultValue={14} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400" />
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'seo' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">SEO & Réseaux sociaux</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Titre du site (SEO)</label>
                    <input defaultValue="Rimas Jewelry - Bijoux Élégants et Raffinés" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Meta description</label>
                    <textarea rows={2} defaultValue="Découvrez les bijoux Rimas Jewelry : bagues, colliers, bracelets et boucles d'oreilles élégants et raffinés." className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400 resize-none" />
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-purple-50 via-pink-50 to-orange-50 rounded-xl border border-pink-100">
                    <Instagram size={20} className="text-pink-600" />
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-gray-700">Instagram</label>
                      <input defaultValue="https://www.instagram.com/rimasjew/" className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm mt-1 focus:outline-none focus:border-gold-400" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Facebook</label>
                    <input placeholder="https://facebook.com/rimasjewelry" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400" />
                  </div>
                </div>
              </div>
            )}

            {/* Save Button */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-6 py-2.5 bg-gold-500 text-white rounded-xl text-sm font-medium hover:bg-gold-600 transition-colors"
              >
                <Save size={16} /> Sauvegarder les modifications
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
