import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect, useState, useCallback } from 'react';
import SplashScreen from './components/SplashScreen';
import { CartProvider } from './contexts/CartContext';
import { WishlistProvider } from './contexts/WishlistContext';
import { AdminProvider, useAdmin } from './contexts/AdminContext';
import { AuthProvider } from './contexts/AuthContext';
import { ProductProvider } from './contexts/ProductContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import SizeGuide from './pages/SizeGuide';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';
import Account from './pages/Account';

// Admin pages
import AdminLogin from './pages/Admin/AdminLogin';
import AdminLayout from './pages/Admin/AdminLayout';
import AdminDashboard from './pages/Admin/AdminDashboard';
import AdminProducts from './pages/Admin/AdminProducts';
import AdminOrders from './pages/Admin/AdminOrders';
import AdminCategories from './pages/Admin/AdminCategories';
import AdminPromos from './pages/Admin/AdminPromos';
import AdminClients from './pages/Admin/AdminClients';
import AdminSettings from './pages/Admin/AdminSettings';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function StorefrontLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar />
      <CartDrawer />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/boutique" element={<Shop />} />
          <Route path="/produit/:id" element={<ProductDetail />} />
          <Route path="/a-propos" element={<About />} />
          <Route path="/guide-tailles" element={<SizeGuide />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/favoris" element={<Wishlist />} />
          <Route path="/commande" element={<Checkout />} />
          <Route path="/compte" element={<Account />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

// Protected admin route wrapper
function AdminProtected({ children }: { children: React.ReactNode }) {
  const { isAdminLoggedIn } = useAdmin();
  if (!isAdminLoggedIn) {
    return <Navigate to="/admin/login" replace />;
  }
  return <>{children}</>;
}

// Redirect if already logged in
function AdminLoginRoute() {
  const { isAdminLoggedIn } = useAdmin();
  if (isAdminLoggedIn) {
    return <Navigate to="/admin/dashboard" replace />;
  }
  return <AdminLogin />;
}

export default function App() {
  const [showSplash, setShowSplash] = useState(() => {
    return !sessionStorage.getItem('rimas_splash_shown');
  });

  const handleSplashFinish = useCallback(() => {
    setShowSplash(false);
    sessionStorage.setItem('rimas_splash_shown', 'true');
  }, []);

  return (
    <>
      {showSplash && <SplashScreen onFinish={handleSplashFinish} />}
      <Router>
        <ScrollToTop />
        <AuthProvider>
          <AdminProvider>
            <ProductProvider>
              <CartProvider>
                <WishlistProvider>
                  <Routes>
                    {/* Admin Login */}
                    <Route path="/admin/login" element={<AdminLoginRoute />} />

                    {/* Admin redirect */}
                    <Route path="/admin" element={<Navigate to="/admin/login" replace />} />

                    {/* Admin Protected Routes */}
                    <Route path="/admin" element={<AdminProtected><AdminLayout /></AdminProtected>}>
                      <Route path="dashboard" element={<AdminDashboard />} />
                      <Route path="produits" element={<AdminProducts />} />
                      <Route path="commandes" element={<AdminOrders />} />
                      <Route path="categories" element={<AdminCategories />} />
                      <Route path="promos" element={<AdminPromos />} />
                      <Route path="clients" element={<AdminClients />} />
                      <Route path="parametres" element={<AdminSettings />} />
                    </Route>

                    {/* Storefront Routes */}
                    <Route path="/*" element={<StorefrontLayout />} />
                  </Routes>
                </WishlistProvider>
              </CartProvider>
            </ProductProvider>
          </AdminProvider>
        </AuthProvider>
      </Router>
    </>
  );
}
