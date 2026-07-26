import { useState } from 'react';
import { Plus, Edit3, Trash2, Copy, CheckCircle, X, Save, Tags, Calendar, Percent, DollarSign } from 'lucide-react';

interface PromoCode {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minOrder: number;
  maxUses: number;
  usedCount: number;
  startDate: string;
  endDate: string;
  active: boolean;
  description: string;
}

const initialPromos: PromoCode[] = [
  { id: '1', code: 'BIENVENUE10', type: 'percentage', value: 10, minOrder: 50, maxUses: 500, usedCount: 234, startDate: '2024-01-01', endDate: '2025-12-31', active: true, description: 'Réduction de bienvenue pour les nouveaux clients' },
  { id: '2', code: 'NOEL2024', type: 'percentage', value: 20, minOrder: 100, maxUses: 200, usedCount: 89, startDate: '2024-12-01', endDate: '2024-12-31', active: true, description: 'Offre spéciale Noël' },
  { id: '3', code: 'LIVRAISON', type: 'fixed', value: 5, minOrder: 0, maxUses: 1000, usedCount: 456, startDate: '2024-01-01', endDate: '2025-06-30', active: true, description: 'Livraison offerte (5€ de réduction)' },
  { id: '4', code: 'FLASH30', type: 'percentage', value: 30, minOrder: 150, maxUses: 50, usedCount: 50, startDate: '2024-11-25', endDate: '2024-11-30', active: false, description: 'Vente flash Black Friday' },
  { id: '5', code: 'VIP15', type: 'percentage', value: 15, minOrder: 75, maxUses: 100, usedCount: 12, startDate: '2024-10-01', endDate: '2025-03-31', active: true, description: 'Code VIP pour clients fidèles' },
];

export default function AdminPromos() {
  const [promos, setPromos] = useState<PromoCode[]>(initialPromos);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<PromoCode | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    code: '', type: 'percentage' as 'percentage' | 'fixed', value: '',
    minOrder: '', maxUses: '', startDate: '', endDate: '', description: '', active: true
  });

  const openAdd = () => {
    setEditing(null);
    setFormData({ code: '', type: 'percentage', value: '', minOrder: '', maxUses: '', startDate: '', endDate: '', description: '', active: true });
    setShowModal(true);
  };

  const openEdit = (promo: PromoCode) => {
    setEditing(promo);
    setFormData({
      code: promo.code, type: promo.type, value: promo.value.toString(),
      minOrder: promo.minOrder.toString(), maxUses: promo.maxUses.toString(),
      startDate: promo.startDate, endDate: promo.endDate, description: promo.description, active: promo.active
    });
    setShowModal(true);
  };

  const handleSave = () => {
    if (editing) {
      setPromos(prev => prev.map(p => p.id === editing.id ? {
        ...p, code: formData.code, type: formData.type, value: parseFloat(formData.value),
        minOrder: parseFloat(formData.minOrder || '0'), maxUses: parseInt(formData.maxUses || '0'),
        startDate: formData.startDate, endDate: formData.endDate, description: formData.description, active: formData.active
      } : p));
    } else {
      setPromos(prev => [...prev, {
        id: Date.now().toString(), code: formData.code.toUpperCase(), type: formData.type,
        value: parseFloat(formData.value), minOrder: parseFloat(formData.minOrder || '0'),
        maxUses: parseInt(formData.maxUses || '0'), usedCount: 0,
        startDate: formData.startDate, endDate: formData.endDate, description: formData.description, active: formData.active
      }]);
    }
    setShowModal(false);
  };

  const copyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleActive = (id: string) => {
    setPromos(prev => prev.map(p => p.id === id ? { ...p, active: !p.active } : p));
  };

  const deletePromo = (id: string) => {
    setPromos(prev => prev.filter(p => p.id !== id));
  };

  const activeCount = promos.filter(p => p.active).length;
  const totalUsage = promos.reduce((sum, p) => sum + p.usedCount, 0);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Codes Promo</h1>
          <p className="text-sm text-gray-500 mt-1">{promos.length} codes · {activeCount} actifs · {totalUsage} utilisations</p>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2.5 bg-gold-500 text-white rounded-xl text-sm font-medium hover:bg-gold-600 transition-colors">
          <Plus size={16} /> Nouveau code promo
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-2xl border border-gray-200 p-4">
          <Tags size={20} className="text-gold-500 mb-2" />
          <p className="text-2xl font-bold text-gray-900">{promos.length}</p>
          <p className="text-xs text-gray-500">Codes au total</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-4">
          <CheckCircle size={20} className="text-emerald-500 mb-2" />
          <p className="text-2xl font-bold text-gray-900">{activeCount}</p>
          <p className="text-xs text-gray-500">Codes actifs</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-4">
          <Percent size={20} className="text-blue-500 mb-2" />
          <p className="text-2xl font-bold text-gray-900">{totalUsage}</p>
          <p className="text-xs text-gray-500">Utilisations totales</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-4">
          <DollarSign size={20} className="text-purple-500 mb-2" />
          <p className="text-2xl font-bold text-gray-900">{promos.filter(p => p.type === 'percentage').length}</p>
          <p className="text-xs text-gray-500">Réductions en %</p>
        </div>
      </div>

      {/* Promo Cards */}
      <div className="space-y-4">
        {promos.map(promo => (
          <div key={promo.id} className={`bg-white rounded-2xl border border-gray-200 p-5 hover:shadow-md transition-all ${!promo.active ? 'opacity-60' : ''}`}>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {/* Code */}
              <div className="flex items-center gap-3 flex-1">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold ${promo.type === 'percentage' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'}`}>
                  {promo.type === 'percentage' ? `${promo.value}%` : `${promo.value}€`}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <code className="text-sm font-bold text-gray-900 bg-gray-100 px-2.5 py-1 rounded-lg font-mono">{promo.code}</code>
                    <button
                      onClick={() => copyCode(promo.id, promo.code)}
                      className="p-1 text-gray-400 hover:text-gold-600 rounded"
                      title="Copier"
                    >
                      {copiedId === promo.id ? <CheckCircle size={14} className="text-emerald-500" /> : <Copy size={14} />}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{promo.description}</p>
                </div>
              </div>

              {/* Info */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <Calendar size={12} />
                  <span>{promo.startDate} → {promo.endDate}</span>
                </div>
                <div>
                  Min. {promo.minOrder}€
                </div>
                <div>
                  <span className="font-semibold text-gray-700">{promo.usedCount}</span>/{promo.maxUses} utilisations
                </div>
                <div className="w-24 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${promo.usedCount >= promo.maxUses ? 'bg-red-400' : 'bg-gold-400'}`}
                    style={{ width: `${Math.min((promo.usedCount / promo.maxUses) * 100, 100)}%` }}
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => toggleActive(promo.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${promo.active ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-100 text-gray-500'}`}
                >
                  {promo.active ? 'Actif' : 'Inactif'}
                </button>
                <button onClick={() => openEdit(promo)} className="p-2 text-gray-400 hover:text-gold-600 hover:bg-gold-50 rounded-lg">
                  <Edit3 size={15} />
                </button>
                <button onClick={() => deletePromo(promo.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg">
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-lg my-8 shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold">{editing ? 'Modifier' : 'Nouveau'} code promo</h2>
              <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-xl"><X size={20} className="text-gray-500" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Code promo *</label>
                <input value={formData.code} onChange={e => setFormData(p => ({ ...p, code: e.target.value.toUpperCase() }))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400 uppercase font-mono" placeholder="BIENVENUE10" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <input value={formData.description} onChange={e => setFormData(p => ({ ...p, description: e.target.value }))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400" placeholder="Description du code..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
                  <select value={formData.type} onChange={e => setFormData(p => ({ ...p, type: e.target.value as 'percentage' | 'fixed' }))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400">
                    <option value="percentage">Pourcentage (%)</option>
                    <option value="fixed">Montant fixe (€)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Valeur *</label>
                  <input type="number" value={formData.value} onChange={e => setFormData(p => ({ ...p, value: e.target.value }))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400" placeholder={formData.type === 'percentage' ? '10' : '5'} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Commande min. (€)</label>
                  <input type="number" value={formData.minOrder} onChange={e => setFormData(p => ({ ...p, minOrder: e.target.value }))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400" placeholder="50" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Utilisations max.</label>
                  <input type="number" value={formData.maxUses} onChange={e => setFormData(p => ({ ...p, maxUses: e.target.value }))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400" placeholder="500" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date de début</label>
                  <input type="date" value={formData.startDate} onChange={e => setFormData(p => ({ ...p, startDate: e.target.value }))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date de fin</label>
                  <input type="date" value={formData.endDate} onChange={e => setFormData(p => ({ ...p, endDate: e.target.value }))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400" />
                </div>
              </div>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={formData.active} onChange={e => setFormData(p => ({ ...p, active: e.target.checked }))} className="w-4 h-4 accent-gold-500 rounded" />
                <span className="text-sm font-medium text-gray-700">Code actif</span>
              </label>
            </div>
            <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-200">
              <button onClick={() => setShowModal(false)} className="px-4 py-2.5 text-sm bg-gray-100 rounded-xl hover:bg-gray-200">Annuler</button>
              <button onClick={handleSave} className="flex items-center gap-2 px-4 py-2.5 text-sm bg-gold-500 text-white rounded-xl hover:bg-gold-600"><Save size={14} /> Sauvegarder</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
