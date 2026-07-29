import { useState, useEffect } from 'react';
import {
  DollarSign, ShoppingCart, Package, Users, TrendingUp,
  ArrowUpRight, Eye, Clock, AlertTriangle, CheckCircle, XCircle,
  BarChart3, PieChart, HandCoins
} from 'lucide-react';
import { useProducts } from '../../contexts/ProductContext';

interface Order {
  id: string;
  date: string;
  customer: { firstName: string; lastName: string; email: string; phone: string };
  items: { id: number; name: string; price: number; quantity: number; image: string }[];
  total: number;
  status: string;
  paymentMethod: string;
  deliveryMethod: string;
  notes?: string;
}

interface Client {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: string;
}

const statusLabels: Record<string, { label: string; color: string }> = {
  'en-attente': { label: 'En attente', color: 'bg-amber-100 text-amber-700' },
  'confirmee': { label: 'Confirmée', color: 'bg-blue-100 text-blue-700' },
  'en-preparation': { label: 'En préparation', color: 'bg-purple-100 text-purple-700' },
  'prete': { label: 'Prête à remettre', color: 'bg-indigo-100 text-indigo-700' },
  'remise': { label: 'Remise effectuée', color: 'bg-emerald-100 text-emerald-700' },
  'annulee': { label: 'Annulée', color: 'bg-red-100 text-red-700' },
};

const revenueData = [
  { month: 'Jan', value: 12400 },
  { month: 'Fév', value: 15800 },
  { month: 'Mar', value: 14200 },
  { month: 'Avr', value: 18600 },
  { month: 'Mai', value: 16900 },
  { month: 'Jun', value: 21300 },
  { month: 'Jul', value: 19800 },
  { month: 'Aoû', value: 17500 },
  { month: 'Sep', value: 22100 },
  { month: 'Oct', value: 20400 },
  { month: 'Nov', value: 23800 },
  { month: 'Déc', value: 24580 },
];

export default function AdminDashboard() {
  const [period, setPeriod] = useState('month');
  const [orders, setOrders] = useState<Order[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const { products, categoryNames } = useProducts();
  const maxRevenue = Math.max(...revenueData.map(d => d.value));

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('rimas_orders') || '[]');
    setOrders(savedOrders);
    const savedClients = JSON.parse(localStorage.getItem('rimas_users') || '[]');
    setClients(savedClients);
  }, []);

  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const pendingOrders = orders.filter(o => o.status === 'en-attente').length;

  const stats = [
    { label: "Chiffre d'affaires", value: totalRevenue > 0 ? `${totalRevenue.toFixed(0)} DH` : '0 DH', change: orders.length > 0 ? `${orders.length} commandes` : 'Aucune commande', icon: DollarSign, color: 'bg-emerald-500' },
    { label: 'Commandes', value: String(orders.length), change: pendingOrders > 0 ? `${pendingOrders} en attente` : 'Tout à jour', icon: ShoppingCart, color: 'bg-blue-500' },
    { label: 'Produits', value: String(products.length), change: `${products.filter(p => p.inStock).length} en stock`, icon: Package, color: 'bg-purple-500' },
    { label: 'Clients inscrits', value: String(clients.length), change: clients.length > 0 ? 'Clients actifs' : 'Aucun inscrit', icon: Users, color: 'bg-yellow-500' },
  ];

  // Stock analysis
  const inStockCount = products.filter(p => p.inStock).length;
  const outOfStockCount = products.filter(p => !p.inStock).length;
  const totalProducts = products.length;

  // Category breakdown
  const categoryBreakdown = Object.entries(categoryNames).map(([key, name]) => {
    const count = products.filter(p => p.category === key).length;
    const inStock = products.filter(p => p.category === key && p.inStock).length;
    return { key, name, count, inStock, outOfStock: count - inStock };
  });

  // Top products
  const topProducts = [...products]
    .sort((a, b) => b.reviews - a.reviews)
    .slice(0, 5)
    .map(p => ({
      name: p.name,
      sales: p.reviews,
      revenue: `${(p.price * p.reviews).toFixed(0)} DH`,
      image: p.images[0],
      inStock: p.inStock,
    }));

  // Alerts
  const alerts = [
    ...products.filter(p => !p.inStock).map(p => ({
      type: 'danger' as const,
      message: `${p.name} est en rupture de stock`,
      icon: XCircle,
    })),
    ...(pendingOrders > 0 ? [{
      type: 'warning' as const,
      message: `${pendingOrders} commande(s) en attente de traitement`,
      icon: Clock,
    }] : []),
  ];

  // Recent orders (last 5)
  const recentOrders = [...orders].reverse().slice(0, 5);

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
          <p className="text-sm text-gray-500 mt-1">Bienvenue ! Voici un aperçu de votre activité.</p>
        </div>
        <div className="flex bg-gray-100 rounded-xl p-1">
          {['week', 'month', 'year'].map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${period === p ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
            >
              {p === 'week' ? 'Semaine' : p === 'month' ? 'Mois' : 'Année'}
            </button>
          ))}
        </div>
      </div>

      {/* Alerts */}
      {alerts.length > 0 && (
        <div className="mb-6 space-y-2">
          {alerts.slice(0, 3).map((alert, i) => (
            <div key={i} className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm ${alert.type === 'danger' ? 'bg-red-50 text-red-700 border border-red-100' : 'bg-amber-50 text-amber-700 border border-amber-100'
              }`}>
              <alert.icon size={16} />
              <span>{alert.message}</span>
            </div>
          ))}
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center`}>
                <stat.icon size={20} className="text-white" />
              </div>
              <span className="flex items-center gap-1 text-xs font-semibold text-gray-500">
                <TrendingUp size={14} />
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Stock Overview */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-5">
            <PieChart size={18} className="text-gray-500" />
            <h2 className="font-semibold text-gray-900">État du stock</h2>
          </div>

          <div className="relative w-32 h-32 mx-auto mb-4">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15.5" fill="none" stroke="#f3f4f6" strokeWidth="3" />
              <circle
                cx="18" cy="18" r="15.5" fill="none"
                stroke="#10b981" strokeWidth="3"
                strokeDasharray={`${(inStockCount / totalProducts) * 97.5} 97.5`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-gray-900">{Math.round((inStockCount / totalProducts) * 100)}%</span>
              <span className="text-[10px] text-gray-500">en stock</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-gray-600">
                <CheckCircle size={14} className="text-emerald-500" /> En stock
              </span>
              <span className="font-semibold text-gray-900">{inStockCount}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-gray-600">
                <XCircle size={14} className="text-red-500" /> Rupture
              </span>
              <span className="font-semibold text-gray-900">{outOfStockCount}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-gray-600">
                <Package size={14} className="text-gray-400" /> Total
              </span>
              <span className="font-semibold text-gray-900">{totalProducts}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-5">
            <BarChart3 size={18} className="text-gray-500" />
            <h2 className="font-semibold text-gray-900">Stock par catégorie</h2>
          </div>

          <div className="space-y-4">
            {categoryBreakdown.map(cat => (
              <div key={cat.key}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-gray-700">{cat.name}</span>
                  <span className="text-xs text-gray-500">
                    <span className="text-emerald-600 font-semibold">{cat.inStock}</span> en stock
                    {cat.outOfStock > 0 && (
                      <> · <span className="text-red-500 font-semibold">{cat.outOfStock}</span> rupture</>
                    )}
                  </span>
                </div>
                <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden flex">
                  <div
                    className="h-full bg-emerald-400 rounded-l-full"
                    style={{ width: `${(cat.inStock / Math.max(cat.count, 1)) * 100}%` }}
                  />
                  {cat.outOfStock > 0 && (
                    <div
                      className="h-full bg-red-400 rounded-r-full"
                      style={{ width: `${(cat.outOfStock / Math.max(cat.count, 1)) * 100}%` }}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>

          {outOfStockCount > 0 && (
            <div className="mt-6 p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3">
              <AlertTriangle size={16} className="text-amber-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-amber-800">Attention au stock</p>
                <p className="text-xs text-amber-600 mt-0.5">
                  {outOfStockCount} produit{outOfStockCount > 1 ? 's' : ''} en rupture de stock.
                  <a href="#/admin/produits" className="underline ml-1">Gérer les produits →</a>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-semibold text-gray-900">Chiffre d'affaires</h2>
              <p className="text-xs text-gray-500">Évolution mensuelle 2024</p>
            </div>
          </div>
          <div className="flex items-end gap-2 h-48">
            {revenueData.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full relative group">
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                    {d.value.toLocaleString()} DH
                  </div>
                  <div
                    className={`w-full rounded-t-md transition-all hover:opacity-80 ${i === revenueData.length - 1 ? 'bg-gradient-to-t from-yellow-500 to-yellow-400' : 'bg-gradient-to-t from-gray-300 to-gray-200'}`}
                    style={{ height: `${(d.value / maxRevenue) * 160}px` }}
                  />
                </div>
                <span className="text-[10px] text-gray-400">{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold text-gray-900">Top Produits</h2>
            <Eye size={16} className="text-gray-400" />
          </div>
          <div className="space-y-4">
            {topProducts.map((product, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-xs font-bold text-gray-400 w-4">#{i + 1}</span>
                <img src={product.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{product.name}</p>
                  <div className="flex items-center gap-2">
                    <p className="text-xs text-gray-500">{product.sales} ventes</p>
                    {!product.inStock && (
                      <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-medium">Rupture</span>
                    )}
                  </div>
                </div>
                <span className="text-xs font-semibold text-gray-700">{product.revenue}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="font-semibold text-gray-900">Commandes récentes</h2>
            <p className="text-xs text-gray-500 mt-0.5">
              {orders.length > 0 ? `${orders.length} commande(s) au total` : 'Aucune commande pour le moment'}
            </p>
          </div>
          <a href="#/admin/commandes" className="flex items-center gap-1 text-xs text-yellow-600 hover:text-yellow-700 font-medium">
            Voir tout <ArrowUpRight size={12} />
          </a>
        </div>

        {recentOrders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left text-xs font-medium text-gray-500 pb-3 pr-4">Commande</th>
                  <th className="text-left text-xs font-medium text-gray-500 pb-3 pr-4">Client</th>
                  <th className="text-left text-xs font-medium text-gray-500 pb-3 pr-4 hidden sm:table-cell">Date</th>
                  <th className="text-left text-xs font-medium text-gray-500 pb-3 pr-4">Remise</th>
                  <th className="text-left text-xs font-medium text-gray-500 pb-3 pr-4">Total</th>
                  <th className="text-left text-xs font-medium text-gray-500 pb-3">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentOrders.map((order, i) => {
                  const s = statusLabels[order.status] || { label: order.status, color: 'bg-gray-100 text-gray-700' };
                  return (
                    <tr key={i} className="hover:bg-gray-50/50">
                      <td className="py-3 pr-4">
                        <span className="text-sm font-medium text-gray-900">{order.id}</span>
                        <span className="text-xs text-gray-400 ml-1">({order.items.length} art.)</span>
                      </td>
                      <td className="py-3 pr-4">
                        <p className="text-sm text-gray-900">{order.customer.firstName} {order.customer.lastName}</p>
                        <p className="text-xs text-gray-400">{order.customer.phone}</p>
                      </td>
                      <td className="py-3 pr-4 hidden sm:table-cell">
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Clock size={12} />
                          {new Date(order.date).toLocaleDateString('fr-FR')}
                        </div>
                      </td>
                      <td className="py-3 pr-4">
                        <span className="flex items-center gap-1 text-xs text-gray-500">
                          <HandCoins size={12} /> Main propre
                        </span>
                      </td>
                      <td className="py-3 pr-4">
                        <span className="text-sm font-semibold text-gray-900">{order.total.toFixed(2)} DH</span>
                      </td>
                      <td className="py-3">
                        <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${s.color}`}>
                          {s.label}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12">
            <ShoppingCart size={40} className="mx-auto text-gray-200 mb-4" />
            <p className="text-sm text-gray-500">Aucune commande pour le moment.</p>
            <p className="text-xs text-gray-400 mt-1">Les commandes des clients apparaîtront ici.</p>
          </div>
        )}
      </div>
    </div>
  );
}
