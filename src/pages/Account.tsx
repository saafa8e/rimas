import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useAdmin } from '../contexts/AdminContext';
import { User, Package, MapPin, Heart, LogIn, LogOut, Edit3, Save, X, Eye, EyeOff } from 'lucide-react';

export default function Account() {
  const { user, isLoggedIn, login, register, logout, updateProfile } = useAuth();
  const { adminLogin } = useAdmin();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('login');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);

  // Login form
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register form
  const [regFirstName, setRegFirstName] = useState('');
  const [regLastName, setRegLastName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [regNewsletter, setRegNewsletter] = useState(false);

  // Edit profile form
  const [editPhone, setEditPhone] = useState(user?.phone || '');
  const [editAddress, setEditAddress] = useState(user?.address || '');
  const [editCity, setEditCity] = useState(user?.city || '');
  const [editPostalCode, setEditPostalCode] = useState(user?.postalCode || '');

  const [accountTab, setAccountTab] = useState<'overview' | 'orders' | 'profile' | 'addresses'>('overview');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Check for admin login
    if (adminLogin(loginEmail, loginPassword)) {
      navigate('/admin/dashboard');
      return;
    }

    const result = login(loginEmail, loginPassword);
    if (!result.success) {
      setError(result.error || 'Erreur de connexion');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (regPassword !== regConfirm) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }
    const result = register({
      firstName: regFirstName,
      lastName: regLastName,
      email: regEmail,
      password: regPassword,
      newsletter: regNewsletter,
    });
    if (!result.success) {
      setError(result.error || "Erreur lors de l'inscription");
    }
  };

  const handleSaveProfile = () => {
    updateProfile({
      phone: editPhone,
      address: editAddress,
      city: editCity,
      postalCode: editPostalCode,
    });
    setEditingProfile(false);
    setSuccess('Profil mis à jour avec succès !');
    setTimeout(() => setSuccess(''), 3000);
  };

  // NOT LOGGED IN — show login/register forms
  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto px-4 py-12 lg:py-20">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-gold-100 flex items-center justify-center mx-auto mb-4">
            <User size={28} className="text-gold-500" />
          </div>
          <h1 className="font-serif text-3xl font-bold text-charcoal">Mon Compte</h1>
          <p className="text-warm-gray text-sm mt-2">Connectez-vous ou créez un compte pour accéder à votre espace</p>
        </div>

        {/* Tab switcher */}
        <div className="flex bg-gold-50 rounded-xl p-1 mb-8">
          <button
            onClick={() => { setActiveTab('login'); setError(''); }}
            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === 'login' ? 'bg-white text-charcoal shadow-sm' : 'text-warm-gray'
              }`}
          >
            Connexion
          </button>
          <button
            onClick={() => { setActiveTab('register'); setError(''); }}
            className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === 'register' ? 'bg-white text-charcoal shadow-sm' : 'text-warm-gray'
              }`}
          >
            Inscription
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm text-center">
            {error}
          </div>
        )}

        {activeTab === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">E-mail</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full border border-gold-200 rounded-xl px-4 py-3 text-sm bg-cream focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-100"
                placeholder="votre@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Mot de passe</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full border border-gold-200 rounded-xl px-4 py-3 pr-12 text-sm bg-cream focus:outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-100"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-warm-gray hover:text-charcoal"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="accent-gold-500" />
                Se souvenir de moi
              </label>
              <a href="#" className="text-xs text-gold-500 hover:text-gold-600">Mot de passe oublié ?</a>
            </div>
            <button type="submit" className="w-full bg-gold-500 text-white py-3.5 rounded-xl font-semibold hover:bg-gold-600 transition-colors text-sm uppercase tracking-wider flex items-center justify-center gap-2">
              <LogIn size={16} /> Se connecter
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Prénom *</label>
                <input
                  type="text"
                  required
                  value={regFirstName}
                  onChange={(e) => setRegFirstName(e.target.value)}
                  className="w-full border border-gold-200 rounded-xl px-4 py-3 text-sm bg-cream focus:outline-none focus:border-gold-400"
                  placeholder="Prénom"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Nom *</label>
                <input
                  type="text"
                  required
                  value={regLastName}
                  onChange={(e) => setRegLastName(e.target.value)}
                  className="w-full border border-gold-200 rounded-xl px-4 py-3 text-sm bg-cream focus:outline-none focus:border-gold-400"
                  placeholder="Nom"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">E-mail *</label>
              <input
                type="email"
                required
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                className="w-full border border-gold-200 rounded-xl px-4 py-3 text-sm bg-cream focus:outline-none focus:border-gold-400"
                placeholder="votre@email.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Mot de passe * <span className="text-warm-gray font-normal">(min. 6 caractères)</span></label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="w-full border border-gold-200 rounded-xl px-4 py-3 pr-12 text-sm bg-cream focus:outline-none focus:border-gold-400"
                  placeholder="Min. 6 caractères"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-warm-gray hover:text-charcoal"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Confirmer le mot de passe *</label>
              <input
                type="password"
                required
                value={regConfirm}
                onChange={(e) => setRegConfirm(e.target.value)}
                className="w-full border border-gold-200 rounded-xl px-4 py-3 text-sm bg-cream focus:outline-none focus:border-gold-400"
                placeholder="••••••••"
              />
            </div>
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                checked={regNewsletter}
                onChange={(e) => setRegNewsletter(e.target.checked)}
                className="mt-1 accent-gold-500"
              />
              <p className="text-xs text-warm-gray">
                Je souhaite recevoir la newsletter et les offres exclusives de Rimas Jewelry.
              </p>
            </div>
            <button type="submit" className="w-full bg-gold-500 text-white py-3.5 rounded-xl font-semibold hover:bg-gold-600 transition-colors text-sm uppercase tracking-wider">
              Créer mon compte
            </button>
          </form>
        )}
      </div>
    );
  }

  // LOGGED IN — show account dashboard
  if (!user) return null;
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-gold-100 flex items-center justify-center text-gold-600 font-bold text-xl">
            {user.firstName.charAt(0)}{user.lastName.charAt(0)}
          </div>
          <div>
            <h1 className="font-serif text-2xl lg:text-3xl font-bold text-charcoal">
              Bonjour, {user.firstName} 👋
            </h1>
            <p className="text-warm-gray text-sm mt-0.5">{user.email}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex items-center gap-2 text-sm text-red-500 hover:text-red-600 font-medium bg-red-50 hover:bg-red-100 px-4 py-2 rounded-xl transition-colors"
        >
          <LogOut size={16} /> Se déconnecter
        </button>
      </div>

      {success && (
        <div className="mb-6 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-600 text-sm text-center">
          ✓ {success}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-8">
        {[
          { key: 'overview' as const, label: 'Vue d\'ensemble', icon: User },
          { key: 'orders' as const, label: 'Mes commandes', icon: Package },
          { key: 'profile' as const, label: 'Mon profil', icon: Edit3 },
          { key: 'addresses' as const, label: 'Mes adresses', icon: MapPin },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setAccountTab(tab.key)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${accountTab === tab.key
                ? 'bg-gold-500 text-white'
                : 'bg-white border border-gold-100 text-charcoal hover:border-gold-300'
              }`}
          >
            <tab.icon size={16} /> {tab.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {accountTab === 'overview' && (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {[
              { icon: Package, label: 'Mes commandes', value: '0', desc: 'commandes passées', color: 'text-blue-500 bg-blue-50' },
              { icon: Heart, label: 'Mes favoris', value: '0', desc: 'bijoux sauvegardés', color: 'text-pink-500 bg-pink-50' },
              { icon: MapPin, label: 'Mes adresses', value: user.address ? '1' : '0', desc: 'adresses enregistrées', color: 'text-emerald-500 bg-emerald-50' },
              { icon: User, label: 'Mon profil', value: user.phone ? '✓' : '○', desc: user.phone ? 'Profil complet' : 'À compléter', color: 'text-gold-500 bg-gold-50' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl border border-gold-100 p-6 hover:border-gold-300 transition-colors cursor-pointer">
                <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center mb-3`}>
                  <item.icon size={20} />
                </div>
                <p className="font-semibold text-charcoal text-sm">{item.label}</p>
                <p className="text-2xl font-bold text-charcoal my-1">{item.value}</p>
                <p className="text-xs text-warm-gray">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Account Info Summary */}
          <div className="bg-white rounded-2xl border border-gold-100 p-6 lg:p-8">
            <h2 className="font-serif text-xl font-bold mb-6">Informations du compte</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-cream rounded-xl p-4">
                <p className="text-xs font-semibold text-gold-500 uppercase tracking-wider mb-2">Identité</p>
                <p className="text-sm font-medium text-charcoal">{user.firstName} {user.lastName}</p>
                <p className="text-xs text-warm-gray mt-1">{user.email}</p>
                {user.phone && <p className="text-xs text-warm-gray mt-0.5">{user.phone}</p>}
              </div>
              <div className="bg-cream rounded-xl p-4">
                <p className="text-xs font-semibold text-gold-500 uppercase tracking-wider mb-2">Adresse de livraison</p>
                {user.address ? (
                  <>
                    <p className="text-sm text-charcoal">{user.address}</p>
                    <p className="text-xs text-warm-gray mt-0.5">{user.postalCode} {user.city}</p>
                  </>
                ) : (
                  <p className="text-xs text-warm-gray">Aucune adresse enregistrée</p>
                )}
              </div>
              <div className="bg-cream rounded-xl p-4">
                <p className="text-xs font-semibold text-gold-500 uppercase tracking-wider mb-2">Newsletter</p>
                <p className="text-sm text-charcoal">{user.newsletter ? '✅ Inscrit(e)' : '❌ Non inscrit(e)'}</p>
              </div>
              <div className="bg-cream rounded-xl p-4">
                <p className="text-xs font-semibold text-gold-500 uppercase tracking-wider mb-2">Membre depuis</p>
                <p className="text-sm text-charcoal">
                  {new Date(user.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Orders Tab */}
      {accountTab === 'orders' && (() => {
        const allOrders = JSON.parse(localStorage.getItem('rimas_orders') || '[]');
        const userOrders = allOrders.filter((o: any) =>
          o.customer?.email?.toLowerCase() === user.email.toLowerCase()
        );
        const statusLabels: Record<string, { label: string; color: string }> = {
          'en-attente': { label: 'En attente', color: 'bg-amber-100 text-amber-700' },
          'confirmee': { label: 'Confirmée', color: 'bg-blue-100 text-blue-700' },
          'en-preparation': { label: 'En préparation', color: 'bg-purple-100 text-purple-700' },
          'prete': { label: 'Prête', color: 'bg-indigo-100 text-indigo-700' },
          'remise': { label: 'Remise effectuée', color: 'bg-emerald-100 text-emerald-700' },
          'annulee': { label: 'Annulée', color: 'bg-red-100 text-red-700' },
        };
        return (
          <div className="bg-white rounded-2xl border border-gold-100 p-6 lg:p-8">
            <h2 className="font-serif text-xl font-bold mb-6">Mes commandes</h2>
            {userOrders.length === 0 ? (
              <div className="text-center py-12">
                <Package size={48} className="text-gold-200 mx-auto mb-4" />
                <h3 className="font-semibold text-charcoal mb-2">Aucune commande</h3>
                <p className="text-sm text-warm-gray mb-4">Vous n'avez pas encore passé de commande.</p>
                <a href="#/boutique" className="inline-block bg-gold-500 text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-gold-600 transition-colors">
                  Découvrir nos bijoux
                </a>
              </div>
            ) : (
              <div className="space-y-4">
                {[...userOrders].reverse().map((order: any, idx: number) => {
                  const s = statusLabels[order.status] || { label: order.status, color: 'bg-gray-100 text-gray-700' };
                  return (
                    <div key={idx} className="border border-gold-100 rounded-xl p-5 hover:border-gold-300 transition-colors">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                        <div>
                          <p className="text-sm font-bold text-charcoal">{order.id}</p>
                          <p className="text-xs text-warm-gray mt-0.5">
                            {new Date(order.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${s.color}`}>{s.label}</span>
                          <span className="text-sm font-bold text-gold-600">{order.total?.toFixed(2)} DH</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        {order.items?.map((item: any, j: number) => (
                          <div key={j} className="flex items-center gap-3 bg-cream rounded-lg p-2">
                            <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded-lg" />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium text-charcoal truncate">{item.name}</p>
                              <p className="text-[11px] text-warm-gray">× {item.quantity}</p>
                            </div>
                            <p className="text-xs font-semibold">{(item.price * item.quantity).toFixed(2)} DH</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })()}

      {/* Profile Tab */}
      {accountTab === 'profile' && (
        <div className="bg-white rounded-2xl border border-gold-100 p-6 lg:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-xl font-bold">Mon profil</h2>
            {!editingProfile && (
              <button
                onClick={() => {
                  setEditPhone(user.phone || '');
                  setEditAddress(user.address || '');
                  setEditCity(user.city || '');
                  setEditPostalCode(user.postalCode || '');
                  setEditingProfile(true);
                }}
                className="flex items-center gap-2 text-sm text-gold-500 hover:text-gold-600 font-medium"
              >
                <Edit3 size={16} /> Modifier
              </button>
            )}
          </div>

          <div className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">Prénom</label>
                <input
                  type="text"
                  value={user.firstName}
                  readOnly
                  className="w-full border border-gold-200 rounded-xl px-4 py-3 text-sm bg-gray-50 text-warm-gray cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">Nom</label>
                <input
                  type="text"
                  value={user.lastName}
                  readOnly
                  className="w-full border border-gold-200 rounded-xl px-4 py-3 text-sm bg-gray-50 text-warm-gray cursor-not-allowed"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">E-mail</label>
              <input
                type="email"
                value={user.email}
                readOnly
                className="w-full border border-gold-200 rounded-xl px-4 py-3 text-sm bg-gray-50 text-warm-gray cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">Téléphone</label>
              <input
                type="tel"
                value={editingProfile ? editPhone : (user.phone || '')}
                onChange={(e) => setEditPhone(e.target.value)}
                readOnly={!editingProfile}
                className={`w-full border border-gold-200 rounded-xl px-4 py-3 text-sm ${editingProfile ? 'bg-cream focus:outline-none focus:border-gold-400' : 'bg-gray-50 text-warm-gray cursor-not-allowed'}`}
                placeholder="+212 6 XX XX XX XX"
              />
            </div>

            {editingProfile && (
              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleSaveProfile}
                  className="flex items-center gap-2 bg-gold-500 text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-gold-600 transition-colors"
                >
                  <Save size={16} /> Sauvegarder
                </button>
                <button
                  onClick={() => setEditingProfile(false)}
                  className="flex items-center gap-2 bg-gray-100 text-charcoal px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors"
                >
                  <X size={16} /> Annuler
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Addresses Tab */}
      {accountTab === 'addresses' && (
        <div className="bg-white rounded-2xl border border-gold-100 p-6 lg:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-xl font-bold">Mes adresses</h2>
            {!editingProfile && (
              <button
                onClick={() => {
                  setEditAddress(user.address || '');
                  setEditCity(user.city || '');
                  setEditPostalCode(user.postalCode || '');
                  setEditingProfile(true);
                }}
                className="flex items-center gap-2 text-sm text-gold-500 hover:text-gold-600 font-medium"
              >
                <Edit3 size={16} /> {user.address ? 'Modifier' : 'Ajouter une adresse'}
              </button>
            )}
          </div>

          {editingProfile ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-2">Adresse *</label>
                <input
                  type="text"
                  value={editAddress}
                  onChange={(e) => setEditAddress(e.target.value)}
                  className="w-full border border-gold-200 rounded-xl px-4 py-3 text-sm bg-cream focus:outline-none focus:border-gold-400"
                  placeholder="Rue, numéro..."
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Code postal *</label>
                  <input
                    type="text"
                    value={editPostalCode}
                    onChange={(e) => setEditPostalCode(e.target.value)}
                    className="w-full border border-gold-200 rounded-xl px-4 py-3 text-sm bg-cream focus:outline-none focus:border-gold-400"
                    placeholder="75000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-2">Ville *</label>
                  <input
                    type="text"
                    value={editCity}
                    onChange={(e) => setEditCity(e.target.value)}
                    className="w-full border border-gold-200 rounded-xl px-4 py-3 text-sm bg-cream focus:outline-none focus:border-gold-400"
                    placeholder="Paris"
                  />
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleSaveProfile}
                  className="flex items-center gap-2 bg-gold-500 text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-gold-600 transition-colors"
                >
                  <Save size={16} /> Sauvegarder
                </button>
                <button
                  onClick={() => setEditingProfile(false)}
                  className="flex items-center gap-2 bg-gray-100 text-charcoal px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors"
                >
                  <X size={16} /> Annuler
                </button>
              </div>
            </div>
          ) : user.address ? (
            <div className="bg-cream rounded-xl p-5 border border-gold-100">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="text-gold-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-charcoal">Adresse principale</p>
                  <p className="text-sm text-warm-gray mt-1">{user.address}</p>
                  <p className="text-sm text-warm-gray">{user.postalCode} {user.city}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <MapPin size={48} className="text-gold-200 mx-auto mb-4" />
              <h3 className="font-semibold text-charcoal mb-2">Aucune adresse</h3>
              <p className="text-sm text-warm-gray">Ajoutez une adresse pour faciliter vos commandes.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
