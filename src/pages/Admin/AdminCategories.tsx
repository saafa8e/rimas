import { useState } from 'react';
import { Edit3, Layers, Plus, Save, Trash2, X } from 'lucide-react';
import { media } from '../../data/assets';

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  productCount: number;
  image: string;
  active: boolean;
}

interface Collection {
  id: string;
  name: string;
  productCount: number;
  active: boolean;
}

const initialCategories: Category[] = [
  { id: '1', name: 'Bagues', slug: 'bagues', description: 'Articles a personnaliser', productCount: 2, image: media.ringHand, active: true },
  { id: '2', name: 'Colliers', slug: 'colliers', description: 'Articles a personnaliser', productCount: 2, image: media.setLinked, active: true },
  { id: '3', name: 'Bracelets', slug: 'bracelets', description: 'Articles a personnaliser', productCount: 1, image: media.squareSet, active: true },
  { id: '4', name: "Boucles d'oreilles", slug: 'boucles-oreilles', description: 'Articles a personnaliser', productCount: 2, image: media.starSet, active: true },
  { id: '5', name: 'Parfums', slug: 'parfums', description: 'Articles a personnaliser', productCount: 3, image: media.yaraWhite, active: true },
];

const initialCollections: Collection[] = [
  { id: '1', name: 'Nouveautes', productCount: 8, active: true },
  { id: '2', name: 'Mariage & alliances', productCount: 2, active: true },
];

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [collections, setCollections] = useState<Collection[]>(initialCollections);
  const [activeTab, setActiveTab] = useState<'categories' | 'collections'>('categories');
  const [showCatModal, setShowCatModal] = useState(false);
  const [showColModal, setShowColModal] = useState(false);
  const [editingCat, setEditingCat] = useState<Category | null>(null);
  const [editingCol, setEditingCol] = useState<Collection | null>(null);
  const [catForm, setCatForm] = useState({ name: '', slug: '', description: '' });
  const [colForm, setColForm] = useState({ name: '' });

  const openAddCategory = () => {
    setEditingCat(null);
    setCatForm({ name: '', slug: '', description: '' });
    setShowCatModal(true);
  };

  const openEditCategory = (cat: Category) => {
    setEditingCat(cat);
    setCatForm({ name: cat.name, slug: cat.slug, description: cat.description });
    setShowCatModal(true);
  };

  const saveCategory = () => {
    if (editingCat) {
      setCategories(prev => prev.map(c => c.id === editingCat.id ? { ...c, ...catForm } : c));
    } else {
      setCategories(prev => [...prev, {
        id: Date.now().toString(), ...catForm, productCount: 0,
        image: media.setLinked, active: true,
      }]);
    }
    setShowCatModal(false);
  };

  const openAddCollection = () => {
    setEditingCol(null);
    setColForm({ name: '' });
    setShowColModal(true);
  };

  const openEditCollection = (col: Collection) => {
    setEditingCol(col);
    setColForm({ name: col.name });
    setShowColModal(true);
  };

  const saveCollection = () => {
    if (editingCol) {
      setCollections(prev => prev.map(c => c.id === editingCol.id ? { ...c, ...colForm } : c));
    } else {
      setCollections(prev => [...prev, { id: Date.now().toString(), name: colForm.name, productCount: 0, active: true }]);
    }
    setShowColModal(false);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Categories & collections</h1>
          <p className="text-sm text-gray-500 mt-1">Structure du catalogue</p>
        </div>
        <button onClick={activeTab === 'categories' ? openAddCategory : openAddCollection} className="flex items-center gap-2 bg-gold-500 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-gold-600 transition-colors">
          <Plus size={18} /> Ajouter
        </button>
      </div>

      <div className="flex gap-3 mb-6">
        <button onClick={() => setActiveTab('categories')} className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-colors ${activeTab === 'categories' ? 'bg-gold-500 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-gold-300'}`}>
          Categories ({categories.length})
        </button>
        <button onClick={() => setActiveTab('collections')} className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-colors ${activeTab === 'collections' ? 'bg-gold-500 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-gold-300'}`}>
          Collections ({collections.length})
        </button>
      </div>

      {activeTab === 'categories' ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map(cat => (
            <div key={cat.id} className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
              <img src={cat.image} alt={cat.name} className="w-full h-40 object-cover" />
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-gray-900">{cat.name}</h3>
                    <p className="text-xs text-gray-400">/{cat.slug}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${cat.active ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>
                    {cat.active ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-3">{cat.description}</p>
                <p className="text-xs text-gold-600 mt-3">{cat.productCount} article(s)</p>
                <div className="flex gap-2 mt-4">
                  <button onClick={() => openEditCategory(cat)} className="flex-1 flex items-center justify-center gap-2 py-2 border border-gray-200 rounded-lg text-sm hover:border-gold-300">
                    <Edit3 size={14} /> Modifier
                  </button>
                  <button onClick={() => setCategories(prev => prev.filter(c => c.id !== cat.id))} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          {collections.map(col => (
            <div key={col.id} className="flex items-center justify-between p-5 border-b border-gray-100 last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold-50 flex items-center justify-center">
                  <Layers size={18} className="text-gold-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{col.name}</h3>
                  <p className="text-xs text-gray-500">{col.productCount} article(s)</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => openEditCollection(col)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <Edit3 size={16} />
                </button>
                <button onClick={() => setCollections(prev => prev.filter(c => c.id !== col.id))} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showCatModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
            <ModalHeader title={editingCat ? 'Modifier la categorie' : 'Nouvelle categorie'} onClose={() => setShowCatModal(false)} />
            <div className="p-6 space-y-4">
              <Field label="Nom" value={catForm.name} onChange={value => setCatForm(p => ({ ...p, name: value }))} />
              <Field label="Slug" value={catForm.slug} onChange={value => setCatForm(p => ({ ...p, slug: value }))} />
              <Field label="Description" value={catForm.description} onChange={value => setCatForm(p => ({ ...p, description: value }))} />
            </div>
            <ModalFooter onClose={() => setShowCatModal(false)} onSave={saveCategory} />
          </div>
        </div>
      )}

      {showColModal && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
            <ModalHeader title={editingCol ? 'Modifier la collection' : 'Nouvelle collection'} onClose={() => setShowColModal(false)} />
            <div className="p-6 space-y-4">
              <Field label="Nom" value={colForm.name} onChange={value => setColForm({ name: value })} />
            </div>
            <ModalFooter onClose={() => setShowColModal(false)} onSave={saveCollection} />
          </div>
        </div>
      )}
    </div>
  );
}

function ModalHeader({ title, onClose }: { title: string; onClose: () => void }) {
  return (
    <div className="flex items-center justify-between p-6 border-b border-gray-100">
      <h2 className="font-serif text-xl font-bold">{title}</h2>
      <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
        <X size={20} />
      </button>
    </div>
  );
}

function ModalFooter({ onClose, onSave }: { onClose: () => void; onSave: () => void }) {
  return (
    <div className="flex justify-end gap-3 p-6 border-t border-gray-100">
      <button onClick={onClose} className="px-5 py-2.5 border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50">Annuler</button>
      <button onClick={onSave} className="px-5 py-2.5 bg-gold-500 text-white rounded-xl text-sm font-medium hover:bg-gold-600 flex items-center gap-2">
        <Save size={16} /> Enregistrer
      </button>
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input value={value} onChange={e => onChange(e.target.value)} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400" />
    </div>
  );
}
