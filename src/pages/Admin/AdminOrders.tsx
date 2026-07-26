import { useState, useEffect } from 'react';
import {
  ShoppingCart, Eye, Clock, Search, Filter, HandCoins,
  Phone, Mail, MessageCircle, ChevronDown, X
} from 'lucide-react';

interface Order {
  id: string;
  date: string;
  customer: { firstName: string; lastName: string; email: string; phone: string };
  items: { id: number; name: string; price: number; quantity: number; image: string }[];
  total: number;
  discount: number;
  discountAmount: number;
  status: string;
  paymentMethod: string;
  deliveryMethod: string;
  notes?: string;
}

const statusOptions = [
  { value: 'en-attente', label: 'En attente', color: 'bg-amber-100 text-amber-700' },
  { value: 'confirmee', label: 'Confirmée', color: 'bg-blue-100 text-blue-700' },
  { value: 'en-preparation', label: 'En préparation', color: 'bg-purple-100 text-purple-700' },
  { value: 'prete', label: 'Prête à remettre', color: 'bg-indigo-100 text-indigo-700' },
  { value: 'remise', label: 'Remise effectuée ✓', color: 'bg-emerald-100 text-emerald-700' },
  { value: 'annulee', label: 'Annulée', color: 'bg-red-100 text-red-700' },
];

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    const saved = JSON.parse(localStorage.getItem('rimas_orders') || '[]');
    setOrders(saved.reverse());
  };

  const updateStatus = (orderId: string, newStatus: string) => {
    const all = JSON.parse(localStorage.getItem('rimas_orders') || '[]');
    const idx = all.findIndex((o: Order) => o.id === orderId);
    if (idx !== -1) {
      all[idx].status = newStatus;
      localStorage.setItem('rimas_orders', JSON.stringify(all));
      loadOrders();
      if (selectedOrder?.id === orderId) {
        setSelectedOrder({ ...selectedOrder, status: newStatus });
      }
    }
  };

  const deleteOrder = (orderId: string) => {
    if (!confirm('Supprimer cette commande ?')) return;
    const all = JSON.parse(localStorage.getItem('rimas_orders') || '[]');
    const filtered = all.filter((o: Order) => o.id !== orderId);
    localStorage.setItem('rimas_orders', JSON.stringify(filtered));
    loadOrders();
    if (selectedOrder?.id === orderId) setSelectedOrder(null);
  };

  const filtered = orders.filter(o => {
    const matchSearch = search === '' ||
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      `${o.customer.firstName} ${o.customer.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.phone.includes(search);
    const matchStatus = filterStatus === 'all' || o.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const getStatusInfo = (status: string) => {
    return statusOptions.find(s => s.value === status) || { value: status, label: status, color: 'bg-gray-100 text-gray-700' };
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Commandes</h1>
          <p className="text-sm text-gray-500 mt-1">{orders.length} commande(s) au total</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par ID, nom, téléphone..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-yellow-500"
          />
        </div>
        <div className="relative">
          <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="pl-10 pr-8 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-yellow-500 appearance-none"
          >
            <option value="all">Tous les statuts</option>
            {statusOptions.map(s => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
          <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
          <ShoppingCart size={48} className="mx-auto text-gray-200 mb-4" />
          <h3 className="font-semibold text-gray-900 mb-2">
            {orders.length === 0 ? 'Aucune commande' : 'Aucun résultat'}
          </h3>
          <p className="text-sm text-gray-500">
            {orders.length === 0
              ? 'Les commandes de vos clients apparaîtront ici.'
              : 'Essayez de modifier vos filtres.'
            }
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="text-left text-xs font-medium text-gray-500 px-5 py-3">Commande</th>
                  <th className="text-left text-xs font-medium text-gray-500 px-5 py-3">Client</th>
                  <th className="text-left text-xs font-medium text-gray-500 px-5 py-3 hidden md:table-cell">Date</th>
                  <th className="text-left text-xs font-medium text-gray-500 px-5 py-3">Paiement</th>
                  <th className="text-left text-xs font-medium text-gray-500 px-5 py-3">Total</th>
                  <th className="text-left text-xs font-medium text-gray-500 px-5 py-3">Statut</th>
                  <th className="text-left text-xs font-medium text-gray-500 px-5 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(order => {
                  const s = getStatusInfo(order.status);
                  return (
                    <tr key={order.id} className="hover:bg-gray-50/50">
                      <td className="px-5 py-4">
                        <p className="text-sm font-semibold text-gray-900">{order.id}</p>
                        <p className="text-xs text-gray-400">{order.items.length} article(s)</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-gray-900">{order.customer.firstName} {order.customer.lastName}</p>
                        <p className="text-xs text-gray-400 flex items-center gap-1">
                          <Phone size={10} /> {order.customer.phone}
                        </p>
                      </td>
                      <td className="px-5 py-4 hidden md:table-cell">
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          <Clock size={12} />
                          {new Date(order.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-xs text-gray-600 flex items-center gap-1">
                          <HandCoins size={12} />
                          {order.paymentMethod === 'cash' ? 'Espèces' : 'Virement'}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-sm font-bold text-gray-900">{order.total.toFixed(2)}€</span>
                      </td>
                      <td className="px-5 py-4">
                        <select
                          value={order.status}
                          onChange={(e) => updateStatus(order.id, e.target.value)}
                          className={`text-xs font-medium px-2 py-1 rounded-lg border-0 cursor-pointer ${s.color}`}
                        >
                          {statusOptions.map(opt => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => setSelectedOrder(order)}
                            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Détails"
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            onClick={() => deleteOrder(order.id)}
                            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Supprimer"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelectedOrder(null)}>
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white rounded-t-2xl">
              <div>
                <h2 className="font-bold text-lg text-gray-900">Commande {selectedOrder.id}</h2>
                <p className="text-xs text-gray-500">{new Date(selectedOrder.date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
              </div>
              <button onClick={() => setSelectedOrder(null)} className="p-2 hover:bg-gray-100 rounded-xl">
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Client */}
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs font-semibold text-yellow-600 uppercase tracking-wider mb-3">Client</p>
                <p className="text-sm font-medium text-gray-900">{selectedOrder.customer.firstName} {selectedOrder.customer.lastName}</p>
                <div className="flex items-center gap-4 mt-2">
                  <a href={`mailto:${selectedOrder.customer.email}`} className="text-xs text-blue-600 flex items-center gap-1 hover:underline">
                    <Mail size={12} /> {selectedOrder.customer.email}
                  </a>
                </div>
                <a href={`tel:${selectedOrder.customer.phone}`} className="text-xs text-emerald-600 flex items-center gap-1 mt-1 hover:underline">
                  <Phone size={12} /> {selectedOrder.customer.phone}
                </a>
              </div>

              {/* Mode de remise */}
              <div className="bg-blue-50 rounded-xl p-4">
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2">Mode de remise</p>
                <p className="text-sm font-medium text-gray-900 flex items-center gap-2">
                  <HandCoins size={16} className="text-blue-500" /> Remise en main propre
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  Paiement : {selectedOrder.paymentMethod === 'cash' ? '💵 En espèces à la remise' : '💳 Par virement avant la remise'}
                </p>
                {selectedOrder.notes && (
                  <p className="text-xs text-gray-600 mt-1 flex items-start gap-1">
                    <MessageCircle size={12} className="mt-0.5 flex-shrink-0" /> {selectedOrder.notes}
                  </p>
                )}
              </div>

              {/* Articles */}
              <div>
                <p className="text-xs font-semibold text-yellow-600 uppercase tracking-wider mb-3">Articles</p>
                <div className="space-y-2">
                  {selectedOrder.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                      <img src={item.image} alt="" className="w-12 h-12 rounded-lg object-cover" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{item.name}</p>
                        <p className="text-xs text-gray-500">× {item.quantity}</p>
                      </div>
                      <p className="text-sm font-semibold">{(item.price * item.quantity).toFixed(2)}€</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Totals */}
              <div className="border-t border-gray-100 pt-4 space-y-2">
                {selectedOrder.discount > 0 && (
                  <div className="flex justify-between text-sm text-emerald-600">
                    <span>Réduction (-{selectedOrder.discount}%)</span>
                    <span>-{selectedOrder.discountAmount.toFixed(2)}€</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Remise en main propre</span>
                  <span className="text-emerald-600 font-medium">Gratuit</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t border-gray-100 pt-2">
                  <span>Total</span>
                  <span className="text-yellow-600">{selectedOrder.total.toFixed(2)}€</span>
                </div>
              </div>

              {/* Change status */}
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Changer le statut</p>
                <div className="grid grid-cols-2 gap-2">
                  {statusOptions.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => updateStatus(selectedOrder.id, opt.value)}
                      className={`text-xs font-medium px-3 py-2 rounded-xl transition-all ${
                        selectedOrder.status === opt.value
                          ? opt.color + ' ring-2 ring-offset-1 ring-gray-300'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Contact client button */}
              <div className="flex gap-3">
                <a
                  href={`tel:${selectedOrder.customer.phone}`}
                  className="flex-1 flex items-center justify-center gap-2 bg-emerald-500 text-white py-2.5 rounded-xl text-sm font-medium hover:bg-emerald-600 transition-colors"
                >
                  <Phone size={16} /> Appeler
                </a>
                <a
                  href={`https://wa.me/${selectedOrder.customer.phone.replace(/\s/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-green-500 text-white py-2.5 rounded-xl text-sm font-medium hover:bg-green-600 transition-colors"
                >
                  <MessageCircle size={16} /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
