import { useState } from 'react';
import { Instagram, Save, Store, Truck } from 'lucide-react';

export default function AdminSettings() {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Parametres</h1>
          <p className="text-sm text-gray-500 mt-1">Informations principales a personnaliser avant publication.</p>
        </div>
        {saved && (
          <div className="flex items-center gap-2 text-sm text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl">
            <Save size={14} /> Parametres sauvegardes
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <section className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="w-11 h-11 rounded-xl bg-gold-50 flex items-center justify-center mb-4">
            <Store size={22} className="text-gold-500" />
          </div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Boutique</h2>
          <div className="space-y-4">
            <Field label="Nom de la boutique" defaultValue="Rimas Jewelry" />
            <Field label="Telephone" defaultValue="0619196267" />
            <Field label="Pays de livraison" defaultValue="Maroc" />
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="w-11 h-11 rounded-xl bg-gold-50 flex items-center justify-center mb-4">
            <Truck size={22} className="text-gold-500" />
          </div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Livraison</h2>
          <div className="space-y-4">
            <Field label="Condition principale" defaultValue="A confirmer" />
            <Field label="Delai annonce" defaultValue="A confirmer" />
            <Field label="Tarif" defaultValue="A confirmer" />
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="w-11 h-11 rounded-xl bg-gold-50 flex items-center justify-center mb-4">
            <Instagram size={22} className="text-gold-500" />
          </div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Reseaux</h2>
          <div className="space-y-4">
            <Field label="Instagram" defaultValue="https://www.instagram.com/rimasjew/" />
            <Field label="Autre lien" defaultValue="" />
          </div>
        </section>
      </div>

      <div className="mt-8">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-2.5 bg-gold-500 text-white rounded-xl text-sm font-medium hover:bg-gold-600 transition-colors"
        >
          <Save size={16} /> Sauvegarder les modifications
        </button>
      </div>
    </div>
  );
}

function Field({ label, defaultValue }: { label: string; defaultValue: string }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input defaultValue={defaultValue} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400" />
    </div>
  );
}
