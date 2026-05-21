import { useEffect, useState } from 'react';
import { type LucideIcon, Package, ShoppingCart, Users } from 'lucide-react';
import { categoryNames, products } from '../../data/products';

interface Order {
  id: string;
  total: number;
  status: string;
}

interface Client {
  id: string;
}

export default function AdminDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [clients, setClients] = useState<Client[]>([]);

  useEffect(() => {
    setOrders(JSON.parse(localStorage.getItem('rimas_orders') || '[]'));
    setClients(JSON.parse(localStorage.getItem('rimas_users') || '[]'));
  }, []);

  const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);
  const pendingOrders = orders.filter(order => order.status === 'en-attente').length;
  const categoryBreakdown = Object.entries(categoryNames).map(([key, name]) => ({
    key,
    name,
    count: products.filter(product => product.category === key).length,
  }));

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
        <p className="text-sm text-gray-500 mt-1">Apercu base sur les donnees locales reelles de la boutique.</p>
      </div>

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        <StatCard icon={ShoppingCart} label="Commandes" value={String(orders.length)} detail={pendingOrders > 0 ? `${pendingOrders} en attente` : 'Aucune commande en attente'} />
        <StatCard icon={Package} label="Articles" value={String(products.length)} detail={`${products.filter(product => product.inStock).length} disponibles`} />
        <StatCard icon={Users} label="Clients inscrits" value={String(clients.length)} detail="Depuis les comptes locaux" />
        <StatCard icon={ShoppingCart} label="Chiffre d'affaires" value={`${totalRevenue.toFixed(0)}€`} detail="Hors livraison a confirmer" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <section className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="font-serif text-xl font-bold text-gray-900 mb-5">Categories</h2>
          <div className="space-y-4">
            {categoryBreakdown.map(category => (
              <div key={category.key}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-700">{category.name}</span>
                  <span className="text-gray-500">{category.count} article(s)</span>
                </div>
                <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                  <div
                    className="h-full bg-gold-500"
                    style={{ width: `${products.length ? (category.count / products.length) * 100 : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-gray-200 p-6">
          <h2 className="font-serif text-xl font-bold text-gray-900 mb-5">Articles a completer</h2>
          <div className="space-y-3">
            {products.slice(0, 6).map(product => (
              <div key={product.id} className="flex items-center gap-3">
                <img src={product.images[0]} alt={product.name} className="w-12 h-12 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-gray-900 truncate">{product.name}</p>
                  <p className="text-xs text-gray-500">{product.price > 0 ? `${product.price}€` : 'Prix a renseigner'}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, detail }: { icon: LucideIcon; label: string; value: string; detail: string }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-5">
      <div className="w-11 h-11 rounded-xl bg-gold-50 flex items-center justify-center mb-4">
        <Icon size={22} className="text-gold-500" />
      </div>
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
      <p className="text-xs text-gray-400 mt-2">{detail}</p>
    </div>
  );
}
