import { useState, useEffect } from 'react';
import { Search, Mail, Calendar, Eye, X, UserCheck, UserX, Users, ShoppingBag, RefreshCw } from 'lucide-react';

interface ClientUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  postalCode?: string;
  newsletter: boolean;
  createdAt: string;
}

export default function AdminClients() {
  const [clients, setClients] = useState<ClientUser[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClient, setSelectedClient] = useState<ClientUser | null>(null);
  const [filterNewsletter, setFilterNewsletter] = useState('all');

  const loadClients = () => {
    const data = localStorage.getItem('rimas_users');
    if (data) {
      const users = JSON.parse(data).map((u: Record<string, unknown>) => {
        const { password: _, ...profile } = u;
        return profile;
      });
      setClients(users);
    }
  };

  useEffect(() => {
    loadClients();
  }, []);

  const filteredClients = clients.filter(c => {
    const matchesSearch = `${c.firstName} ${c.lastName} ${c.email}`.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesNewsletter = filterNewsletter === 'all' ||
      (filterNewsletter === 'yes' && c.newsletter) ||
      (filterNewsletter === 'no' && !c.newsletter);
    return matchesSearch && matchesNewsletter;
  });

  const newsletterCount = clients.filter(c => c.newsletter).length;

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Clients</h1>
          <p className="text-sm text-gray-500 mt-1">{clients.length} clients inscrits</p>
        </div>
        <button
          onClick={loadClients}
          className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors"
        >
          <RefreshCw size={16} /> Actualiser
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-2xl border border-gray-200 p-4">
          <Users size={20} className="text-gold-500 mb-2" />
          <p className="text-2xl font-bold text-gray-900">{clients.length}</p>
          <p className="text-xs text-gray-500">Clients inscrits</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-4">
          <Mail size={20} className="text-blue-500 mb-2" />
          <p className="text-2xl font-bold text-gray-900">{newsletterCount}</p>
          <p className="text-xs text-gray-500">Abonnés newsletter</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-4">
          <UserCheck size={20} className="text-emerald-500 mb-2" />
          <p className="text-2xl font-bold text-gray-900">{clients.filter(c => c.address).length}</p>
          <p className="text-xs text-gray-500">Profils complets</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-4">
          <ShoppingBag size={20} className="text-purple-500 mb-2" />
          <p className="text-2xl font-bold text-gray-900">0</p>
          <p className="text-xs text-gray-500">Commandes (total)</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par nom ou email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-gold-400"
            />
          </div>
          <select
            value={filterNewsletter}
            onChange={(e) => setFilterNewsletter(e.target.value)}
            className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-gold-400"
          >
            <option value="all">Tous les clients</option>
            <option value="yes">Abonnés newsletter</option>
            <option value="no">Non abonnés</option>
          </select>
        </div>
      </div>

      {/* Clients Table */}
      {clients.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
          <Users size={48} className="text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Aucun client inscrit</h3>
          <p className="text-sm text-gray-500">
            Les clients apparaîtront ici une fois qu'ils se seront inscrits sur le site.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-5 py-3">Client</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-5 py-3 hidden md:table-cell">Email</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-5 py-3 hidden sm:table-cell">Inscrit le</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-5 py-3 hidden lg:table-cell">Newsletter</th>
                  <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-5 py-3 hidden lg:table-cell">Profil</th>
                  <th className="text-right text-xs font-semibold text-gray-500 uppercase tracking-wider px-5 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredClients.map((client) => (
                  <tr key={client.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center text-gold-600 font-bold text-sm flex-shrink-0">
                          {client.firstName.charAt(0)}{client.lastName.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">{client.firstName} {client.lastName}</p>
                          <p className="text-xs text-gray-400 md:hidden">{client.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <span className="text-sm text-gray-600">{client.email}</span>
                    </td>
                    <td className="px-5 py-4 hidden sm:table-cell">
                      <div className="flex items-center gap-1.5 text-xs text-gray-500">
                        <Calendar size={12} />
                        {new Date(client.createdAt).toLocaleDateString('fr-FR')}
                      </div>
                    </td>
                    <td className="px-5 py-4 hidden lg:table-cell">
                      {client.newsletter ? (
                        <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
                          <UserCheck size={14} /> Abonné
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-xs text-gray-400">
                          <UserX size={14} /> Non
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4 hidden lg:table-cell">
                      <span className={`text-xs px-2 py-1 rounded-lg font-medium ${
                        client.address ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-100 text-gray-500'
                      }`}>
                        {client.address ? 'Complet' : 'Incomplet'}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end">
                        <button
                          onClick={() => setSelectedClient(client)}
                          className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Voir les détails"
                        >
                          <Eye size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredClients.length === 0 && clients.length > 0 && (
            <div className="text-center py-12">
              <Search size={40} className="text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 text-sm">Aucun client trouvé</p>
            </div>
          )}
        </div>
      )}

      {/* Client Detail Modal */}
      {selectedClient && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-lg my-8 shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Détails du client</h2>
              <button onClick={() => setSelectedClient(null)} className="p-2 hover:bg-gray-100 rounded-xl">
                <X size={20} className="text-gray-500" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {/* Avatar and name */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gold-100 flex items-center justify-center text-gold-600 font-bold text-xl">
                  {selectedClient.firstName.charAt(0)}{selectedClient.lastName.charAt(0)}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{selectedClient.firstName} {selectedClient.lastName}</h3>
                  <p className="text-sm text-gray-500">{selectedClient.email}</p>
                  <p className="text-xs text-gray-400">ID: {selectedClient.id}</p>
                </div>
              </div>

              {/* Info grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Téléphone</p>
                  <p className="text-sm text-gray-700">{selectedClient.phone || 'Non renseigné'}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Newsletter</p>
                  <p className="text-sm text-gray-700">{selectedClient.newsletter ? '✅ Inscrit' : '❌ Non inscrit'}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 col-span-2">
                  <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Adresse</p>
                  {selectedClient.address ? (
                    <p className="text-sm text-gray-700">
                      {selectedClient.address}<br />
                      {selectedClient.postalCode} {selectedClient.city}
                    </p>
                  ) : (
                    <p className="text-sm text-gray-400">Non renseignée</p>
                  )}
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Inscrit le</p>
                  <p className="text-sm text-gray-700">
                    {new Date(selectedClient.createdAt).toLocaleDateString('fr-FR', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Commandes</p>
                  <p className="text-sm text-gray-700">0 commande</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
