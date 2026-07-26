import { useState } from 'react';
import { Plus, Edit3, Trash2, Layers, GripVertical, X, Save, Image } from 'lucide-react';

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
  icon: string;
  productCount: number;
  active: boolean;
}

const initialCategories: Category[] = [
  { id: '1', name: 'Bagues', slug: 'bagues', description: 'Bagues de tous styles : classiques, bohèmes, minimalistes', productCount: 3, image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=200&h=200&fit=crop', active: true },
  { id: '2', name: 'Colliers', slug: 'colliers', description: 'Colliers, ras du cou, sautoirs et pendentifs', productCount: 3, image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=200&h=200&fit=crop', active: true },
  { id: '3', name: 'Bracelets', slug: 'bracelets', description: 'Bracelets chaîne, joncs et bracelets de perles', productCount: 3, image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=200&h=200&fit=crop', active: true },
  { id: '4', name: "Boucles d'Oreilles", slug: 'boucles-oreilles', description: 'Puces, créoles, pendantes et clips', productCount: 3, image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=200&h=200&fit=crop', active: true },
];

const initialCollections: Collection[] = [
  { id: '1', name: 'Nouveautés', icon: '✨', productCount: 8, active: true },
  { id: '2', name: 'Best-sellers', icon: '🏆', productCount: 5, active: true },
  { id: '3', name: 'Mariage & Fiançailles', icon: '💍', productCount: 4, active: true },
  { id: '4', name: 'Idées Cadeaux', icon: '🎁', productCount: 5, active: true },
  { id: '5', name: 'Éditions Limitées', icon: '💎', productCount: 1, active: true },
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
  const [colForm, setColForm] = useState({ name: '', icon: '' });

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
        image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=200&h=200&fit=crop', active: true
      }]);
    }
    setShowCatModal(false);
  };

  const deleteCategory = (id: string) => setCategories(prev => prev.filter(c => c.id !== id));
  const toggleCatActive = (id: string) => setCategories(prev => prev.map(c => c.id === id ? { ...c, active: !c.active } : c));

  const openAddCollection = () => {
    setEditingCol(null);
    setColForm({ name: '', icon: '' });
    setShowColModal(true);
  };

  const openEditCollection = (col: Collection) => {
    setEditingCol(col);
    setColForm({ name: col.name, icon: col.icon });
    setShowColModal(true);
  };

  const saveCollection = () => {
    if (editingCol) {
      setCollections(prev => prev.map(c => c.id === editingCol.id ? { ...c, ...colForm } : c));
    } else {
      setCollections(prev => [...prev, { id: Date.now().toString(), ...colForm, productCount: 0, active: true }]);
    }
    setShowColModal(false);
  };

  const deleteCollection = (id: string) => setCollections(prev => prev.filter(c => c.id !== id));
  const toggleColActive = (id: string) => setCollections(prev => prev.map(c => c.id === id ? { ...c, active: !c.active } : c));

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Catégories & Collections</h1>
          <p className="text-sm text-gray-500 mt-1">Organisez votre boutique</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('categories')}
          className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-colors ${activeTab === 'categories' ? 'bg-gold-500 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-gold-300'}`}
        >
          <Layers size={14} className="inline mr-2" />
          Catégories ({categories.length})
        </button>
        <button
          onClick={() => setActiveTab('collections')}
          className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-colors ${activeTab === 'collections' ? 'bg-gold-500 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-gold-300'}`}
        >
          Collections ({collections.length})
        </button>
      </div>

      {activeTab === 'categories' ? (
        <>
          <div className="flex justify-end mb-4">
            <button onClick={openAddCategory} className="flex items-center gap-2 px-4 py-2.5 bg-gold-500 text-white rounded-xl text-sm font-medium hover:bg-gold-600">
              <Plus size={16} /> Nouvelle catégorie
            </button>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {categories.map(cat => (
              <div key={cat.id} className={`bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-md transition-all ${!cat.active ? 'opacity-50' : ''}`}>
                <div className="flex">
                  <img src={cat.image} alt="" className="w-24 h-24 object-cover" />
                  <div className="flex-1 p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900 text-sm">{cat.name}</h3>
                        <p className="text-xs text-gray-500 mt-0.5">{cat.description}</p>
                        <p className="text-xs text-gold-600 mt-1">{cat.productCount} produits</p>
                      </div>
                      <div className="flex gap-1">
                        <button onClick={() => toggleCatActive(cat.id)} className={`p-1.5 rounded-lg text-xs ${cat.active ? 'text-emerald-600 bg-emerald-50' : 'text-gray-400 bg-gray-50'}`}>
                          {cat.active ? 'Actif' : 'Inactif'}
                        </button>
                        <button onClick={() => openEditCategory(cat)} className="p-1.5 text-gray-400 hover:text-gold-600 hover:bg-gold-50 rounded-lg">
                          <Edit3 size={14} />
                        </button>
                        <button onClick={() => deleteCategory(cat.id)} className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="flex justify-end mb-4">
            <button onClick={openAddCollection} className="flex items-center gap-2 px-4 py-2.5 bg-gold-500 text-white rounded-xl text-sm font-medium hover:bg-gold-600">
              <Plus size={16} /> Nouvelle collection
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <div className="divide-y divide-gray-100">
              {collections.map(col => (
                <div key={col.id} className={`flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors ${!col.active ? 'opacity-50' : ''}`}>
                  <GripVertical size={16} className="text-gray-300 cursor-grab" />
                  <span className="text-xl">{col.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{col.name}</p>
                    <p className="text-xs text-gray-500">{col.productCount} produits</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => toggleColActive(col.id)} className={`px-2.5 py-1 rounded-lg text-xs font-medium ${col.active ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-50 text-gray-400'}`}>
                      {col.active ? 'Actif' : 'Inactif'}
                    </button>
                    <button onClick={() => openEditCollection(col)} className="p-2 text-gray-400 hover:text-gold-600 hover:bg-gold-50 rounded-lg">
                      <Edit3 size={14} />
                    </button>
                    <button onClick={() => deleteCollection(col.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Category Modal */}
      {showCatModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold">{editingCat ? 'Modifier' : 'Nouvelle'} catégorie</h2>
              <button onClick={() => setShowCatModal(false)} className="p-2 hover:bg-gray-100 rounded-xl"><X size={20} className="text-gray-500" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center cursor-pointer hover:border-gold-300">
                <Image size={24} className="text-gray-400 mx-auto mb-1" />
                <p className="text-xs text-gray-500">Ajouter une image</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nom *</label>
                <input value={catForm.name} onChange={e => setCatForm(p => ({ ...p, name: e.target.value }))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400" placeholder="Ex: Bagues" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
                <input value={catForm.slug} onChange={e => setCatForm(p => ({ ...p, slug: e.target.value }))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400" placeholder="bagues" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea rows={2} value={catForm.description} onChange={e => setCatForm(p => ({ ...p, description: e.target.value }))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400 resize-none" />
              </div>
            </div>
            <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-200">
              <button onClick={() => setShowCatModal(false)} className="px-4 py-2.5 text-sm bg-gray-100 rounded-xl hover:bg-gray-200">Annuler</button>
              <button onClick={saveCategory} className="flex items-center gap-2 px-4 py-2.5 text-sm bg-gold-500 text-white rounded-xl hover:bg-gold-600"><Save size={14} /> Sauvegarder</button>
            </div>
          </div>
        </div>
      )}

      {/* Collection Modal */}
      {showColModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold">{editingCol ? 'Modifier' : 'Nouvelle'} collection</h2>
              <button onClick={() => setShowColModal(false)} className="p-2 hover:bg-gray-100 rounded-xl"><X size={20} className="text-gray-500" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nom *</label>
                <input value={colForm.name} onChange={e => setColForm(p => ({ ...p, name: e.target.value }))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400" placeholder="Nouveautés" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Icône (emoji)</label>
                <input value={colForm.icon} onChange={e => setColForm(p => ({ ...p, icon: e.target.value }))} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-gold-400" placeholder="✨" />
              </div>
            </div>
            <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-200">
              <button onClick={() => setShowColModal(false)} className="px-4 py-2.5 text-sm bg-gray-100 rounded-xl hover:bg-gray-200">Annuler</button>
              <button onClick={saveCollection} className="flex items-center gap-2 px-4 py-2.5 text-sm bg-gold-500 text-white rounded-xl hover:bg-gold-600"><Save size={14} /> Sauvegarder</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
