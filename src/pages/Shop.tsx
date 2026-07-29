import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { useProducts } from '../contexts/ProductContext';
import ProductCard from '../components/ProductCard';

const metals = ['Plaqué or 18k', 'Argent sterling 925', 'Acier inoxydable'];
const colors = ['Or', 'Argent', 'Or Rose'];
const styles = ['Classique', 'Minimaliste', 'Bohème'];
const priceRanges = [
  { label: 'Moins de 50 DH', min: 0, max: 50 },
  { label: '50 - 100 DH', min: 50, max: 100 },
  { label: '100 - 200 DH', min: 100, max: 200 },
  { label: '200 - 300 DH', min: 200, max: 300 },
  { label: 'Plus de 300 DH', min: 300, max: 9999 },
];

type SortOption = 'default' | 'price-asc' | 'price-desc' | 'name' | 'rating';

export default function Shop() {
  const { products, categoryNames } = useProducts();
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || '';
  const initialCollection = searchParams.get('collection') || '';
  const initialSearch = searchParams.get('search') || '';

  const [filtersOpen, setFiltersOpen] = useState(false);
  const [category, setCategory] = useState(initialCategory);
  const [collection, setCollection] = useState(initialCollection);
  const [search, setSearch] = useState(initialSearch);
  const [metal, setMetal] = useState('');
  const [color, setColor] = useState('');
  const [style, setStyle] = useState('');
  const [priceRange, setPriceRange] = useState<{ min: number; max: number } | null>(null);
  const [sort, setSort] = useState<SortOption>('default');

  // Reset filters when URL params change
  useMemo(() => {
    setCategory(searchParams.get('category') || '');
    setCollection(searchParams.get('collection') || '');
    setSearch(searchParams.get('search') || '');
  }, [searchParams]);

  const filtered = useMemo(() => {
    let result = [...products];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.metal.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q) ||
        p.style.toLowerCase().includes(q)
      );
    }
    if (category) result = result.filter(p => p.category === category);
    if (collection) result = result.filter(p => p.collection.includes(collection));
    if (metal) result = result.filter(p => p.metal === metal);
    if (color) result = result.filter(p => p.color === color);
    if (style) result = result.filter(p => p.style === style);
    if (priceRange) result = result.filter(p => p.price >= priceRange.min && p.price < priceRange.max);

    switch (sort) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'name': result.sort((a, b) => a.name.localeCompare(b.name)); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
    }

    return result;
  }, [category, collection, search, metal, color, style, priceRange, sort]);

  const clearFilters = () => {
    setCategory('');
    setCollection('');
    setSearch('');
    setMetal('');
    setColor('');
    setStyle('');
    setPriceRange(null);
    setSort('default');
  };

  const activeFilters = [category, collection, metal, color, style, priceRange ? 'price' : '', search].filter(Boolean).length;

  const getTitle = () => {
    if (search) return `Résultats pour "${search}"`;
    if (category) return categoryNames[category] || 'Boutique';
    if (collection) {
      const colNames: Record<string, string> = { nouveautes: 'Nouveautés', bestseller: 'Best-sellers', mariage: 'Mariage & Fiançailles', cadeaux: 'Idées Cadeaux' };
      return colNames[collection] || 'Collection';
    }
    return 'Tous nos bijoux';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-12">
      {/* Breadcrumb */}
      <div className="text-xs text-warm-gray mb-6">
        <span className="hover:text-gold-500 cursor-pointer">Accueil</span>
        <span className="mx-2">/</span>
        <span className="text-charcoal font-medium">Boutique</span>
        {category && <><span className="mx-2">/</span><span className="text-charcoal font-medium">{categoryNames[category]}</span></>}
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="font-serif text-3xl lg:text-4xl font-bold text-charcoal">{getTitle()}</h1>
          <p className="text-warm-gray text-sm mt-1">{filtered.length} produit{filtered.length !== 1 ? 's' : ''}</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="flex items-center gap-2 border border-gold-200 rounded-full px-4 py-2 text-sm hover:border-gold-400 transition-colors lg:hidden"
          >
            <SlidersHorizontal size={16} /> Filtres
            {activeFilters > 0 && <span className="bg-gold-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">{activeFilters}</span>}
          </button>
          <div className="relative">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="appearance-none border border-gold-200 rounded-full px-4 py-2 pr-8 text-sm bg-white focus:outline-none focus:border-gold-400 cursor-pointer"
            >
              <option value="default">Tri par défaut</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
              <option value="name">Nom A-Z</option>
              <option value="rating">Meilleures notes</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-warm-gray" />
          </div>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <aside className={`${filtersOpen ? 'fixed inset-0 z-50 bg-white p-6 overflow-y-auto' : 'hidden'} lg:block lg:static lg:w-64 lg:flex-shrink-0`}>
          <div className="flex items-center justify-between mb-6 lg:hidden">
            <h2 className="font-serif text-xl font-bold">Filtres</h2>
            <button onClick={() => setFiltersOpen(false)}><X size={24} /></button>
          </div>

          {activeFilters > 0 && (
            <button onClick={clearFilters} className="text-xs text-red-500 hover:text-red-600 mb-6 underline">
              Effacer tous les filtres ({activeFilters})
            </button>
          )}

          {/* Category filter */}
          <div className="mb-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gold-500 mb-3">Catégorie</h3>
            <div className="space-y-2">
              {Object.entries(categoryNames).map(([key, name]) => (
                <label key={key} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="category"
                    checked={category === key}
                    onChange={() => setCategory(category === key ? '' : key)}
                    className="accent-gold-500"
                  />
                  <span className="text-sm text-warm-gray group-hover:text-charcoal transition-colors">{name}</span>
                  <span className="text-[11px] text-warm-gray ml-auto">({products.filter(p => p.category === key).length})</span>
                </label>
              ))}
            </div>
          </div>

          {/* Metal filter */}
          <div className="mb-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gold-500 mb-3">Métal</h3>
            <div className="space-y-2">
              {metals.map(m => (
                <label key={m} className="flex items-center gap-2 cursor-pointer group">
                  <input type="radio" name="metal" checked={metal === m} onChange={() => setMetal(metal === m ? '' : m)} className="accent-gold-500" />
                  <span className="text-sm text-warm-gray group-hover:text-charcoal transition-colors">{m}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Color filter */}
          <div className="mb-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gold-500 mb-3">Couleur</h3>
            <div className="flex gap-2">
              {colors.map(c => {
                const bg = c === 'Or' ? 'bg-yellow-400' : c === 'Argent' ? 'bg-gray-300' : 'bg-rose-300';
                return (
                  <button
                    key={c}
                    onClick={() => setColor(color === c ? '' : c)}
                    className={`w-8 h-8 rounded-full ${bg} border-2 transition-all ${color === c ? 'border-charcoal scale-110' : 'border-transparent hover:scale-105'}`}
                    title={c}
                  />
                );
              })}
            </div>
          </div>

          {/* Style filter */}
          <div className="mb-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gold-500 mb-3">Style</h3>
            <div className="flex flex-wrap gap-2">
              {styles.map(s => (
                <button
                  key={s}
                  onClick={() => setStyle(style === s ? '' : s)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${style === s ? 'bg-gold-500 text-white border-gold-500' : 'border-gold-200 text-warm-gray hover:border-gold-400'
                    }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Price filter */}
          <div className="mb-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-gold-500 mb-3">Prix</h3>
            <div className="space-y-2">
              {priceRanges.map(pr => (
                <label key={pr.label} className="flex items-center gap-2 cursor-pointer group">
                  <input
                    type="radio"
                    name="price"
                    checked={priceRange?.min === pr.min && priceRange?.max === pr.max}
                    onChange={() => setPriceRange(priceRange?.min === pr.min ? null : pr)}
                    className="accent-gold-500"
                  />
                  <span className="text-sm text-warm-gray group-hover:text-charcoal transition-colors">{pr.label}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            onClick={() => setFiltersOpen(false)}
            className="lg:hidden w-full bg-gold-500 text-white py-3 rounded-xl font-semibold text-sm mt-4"
          >
            Voir {filtered.length} résultat{filtered.length !== 1 ? 's' : ''}
          </button>
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-6xl mb-4">💍</p>
              <h3 className="font-serif text-xl font-bold text-charcoal mb-2">Aucun bijou trouvé</h3>
              <p className="text-sm text-warm-gray mb-6">Essayez de modifier vos filtres pour trouver ce que vous cherchez.</p>
              <button onClick={clearFilters} className="bg-gold-500 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-gold-600 transition-colors">
                Effacer les filtres
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
              {filtered.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
