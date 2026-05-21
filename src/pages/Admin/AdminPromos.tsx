import { useState } from 'react';
import { Plus, Save, Trash2, X } from 'lucide-react';

interface PromoCode {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  active: boolean;
  description: string;
}

export default function AdminPromos() {
  const [promos, setPromos] = useState<PromoCode[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    code: '',
    type: 'percentage' as 'percentage' | 'fixed',
    value: '',
    description: '',
    active: true,
  });

  const openAdd = () => {
    setFormData({ code: '', type: 'percentage', value: '', description: '', active: true });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!formData.code || !formData.value) return;
    setPromos(prev => [...prev, {
      id: Date.now().toString(),
      code: formData.code.toUpperCase(),
      type: formData.type,
      value: parseFloat(formData.value),
      description: formData.description,
      active: formData.active,
    }]);
    setShowModal(false);
  };

  const deletePromo = (id: string) => {
    if (confirm('Supprimer ce code promo ?')) {
      setPromos(prev => prev.filter(p => p.id !== id));
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Codes promo</h1>
          <p className="text-sm text-gray-500 mt-1">{promos.length} code(s) configure(s)</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 bg-gold-500 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-gold-600 transition-colors">
          <Plus size={18} /> Nouveau code
        </button>
      </div>

      {promos.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
          <h2 className="font-serif text-xl font-bold text-gray-900 mb-2">Aucun code promo</h2>
          <p className="text-sm text-gray-500">Ajoutez uniquement les codes reels que vous souhaitez activer.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          {promos.map(promo => (
            <div key={promo.id} className="flex items-center justify-between gap-4 p-5 border-b border-gray-100 last:border-0">
              <div>
                <p className="font-mono font-bold text-gray-900">{promo.code}</p>
                <p className="text-sm text-gray-500">{promo.description || 'Sans description'}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold text-gold-600">
                  {promo.type === 'percentage' ? `${promo.value}%` : `${promo.value}€`}
                </span>
                <span className={`text-xs px-2 py-1 rounded-full ${promo.active ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
                  {promo.active ? 'Actif' : 'Inactif'}
                </span>
                <button onClick={() => deletePromo(promo.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors" aria-label="Supprimer">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="font-serif text-xl font-bold">Nouveau code promo</h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Code</label>
                <input value={formData.code} onChange={e => setFormData(p => ({ ...p, code: e.target.value.toUpperCase() }))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400 uppercase font-mono" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                  <select value={formData.type} onChange={e => setFormData(p => ({ ...p, type: e.target.value as 'percentage' | 'fixed' }))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400">
                    <option value="percentage">Pourcentage</option>
                    <option value="fixed">Montant fixe</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Valeur</label>
                  <input type="number" value={formData.value} onChange={e => setFormData(p => ({ ...p, value: e.target.value }))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <input value={formData.description} onChange={e => setFormData(p => ({ ...p, description: e.target.value }))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400" />
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={formData.active} onChange={e => setFormData(p => ({ ...p, active: e.target.checked }))} className="accent-gold-500" />
                Actif
              </label>
            </div>
            <div className="flex justify-end gap-3 p-6 border-t border-gray-100">
              <button onClick={() => setShowModal(false)} className="px-5 py-2.5 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50">Annuler</button>
              <button onClick={handleSave} className="px-5 py-2.5 bg-gold-500 text-white rounded-xl text-sm font-medium hover:bg-gold-600 flex items-center gap-2">
                <Save size={16} /> Enregistrer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
