import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import CookieBanner from './components/CookieBanner';
import PrivacyPolicy from './pages/PrivacyPolicy';  
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import RentConditions from './pages/RentConditions';
import Delivery from './pages/Delivery';
import AboutPlatform from './pages/AboutPlatform';
import ProductPage from './pages/ProductPage';
import AdminLogin from './pages/admin/Login';
import AdminDashboard from './pages/admin/Dashboard';
import AdminProducts from './pages/admin/Products';
import AdminCategories from './pages/admin/Categories';
import AdminMessengers from './pages/admin/Messengers';

import ProtectedRoute from './components/ProtectedRoute';
import useSettings from './hooks/useSettings';
import AdminTenants from './pages/admin/Tenants';
import NotFound from './pages/NotFound';

function TitleUpdater() {
  const { settings } = useSettings();
  const location = useLocation();

  useEffect(() => {
    const pageTitles = {
      '/': 'Главная',
      '/catalog': 'Каталог',
      '/privacy-policy': 'Политика конфиденциальности',
      '/vaydb': 'Админ-панель',
      '/vaydb/login': 'Вход в админку',
      '/vaydb/products': 'Товары',
      '/vaydb/categories': 'Категории',
      '/vaydb/messengers': 'Мессенджеры',
    };
    
    let pageTitle = pageTitles[location.pathname];

    if (!pageTitle && location.pathname.startsWith('/product/')) {
      pageTitle = 'Товар';
    }
    if (!pageTitle && location.pathname.startsWith('/catalog/')) {
      pageTitle = 'Каталог';
    }

    const siteName = settings.site_name || 'RentHub';

    document.title = pageTitle
      ? `${pageTitle} — ${siteName}`
      : siteName;
  }, [location, settings.site_name]);

  return null;
}

export default function App() {

   const location = useLocation();

  useEffect(() => {
    const url = new URL(window.location.href);
    const paramsToRemove = [
      'fbclid', 'gclid', 'yclid', 
      'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term',
      '_openstat'
    ];
    
    let hasChanges = false;
    paramsToRemove.forEach(param => {
      if (url.searchParams.has(param)) {
        url.searchParams.delete(param);
        hasChanges = true;
      }
    });

    if (hasChanges) {
      window.history.replaceState({}, document.title, url.pathname + url.search);
    }
  }, [location.pathname]);

  const handleCookieAccept = () => {
    if (typeof window.ym !== 'undefined') {
      console.log('✅ Аналитика разрешена пользователем');
    }
  };
  return (
    <div className="app">
      <ScrollToTop />
      <TitleUpdater />
      <CookieBanner onAccept={handleCookieAccept} />
      <Routes>
        {/* Админ-страницы без общего layout */}
        <Route path="/vaydb/login" element={<AdminLogin />} />
        <Route path="/vaydb" element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        <Route path="/vaydb/products" element={
          <ProtectedRoute><AdminProducts /></ProtectedRoute>
        } />
        <Route path="/vaydb/categories" element={
          <ProtectedRoute><AdminCategories /></ProtectedRoute>
        } />
        <Route path="/vaydb/messengers" element={
          <ProtectedRoute><AdminMessengers /></ProtectedRoute>
        } />
        <Route path="/vaydb/tenants" element={
          <ProtectedRoute>
            <AdminTenants />
          </ProtectedRoute>
        } />

        {/* Публичные страницы */}
        <Route path="*" element={
          <>
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/catalog" element={<Catalog />} />
                <Route path="/catalog/:category" element={<Catalog />} />
                <Route path="/product/:slug" element={<ProductPage />} />
                <Route path="/about" element={<AboutPlatform />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="*" element={<NotFound />} />
                {/* <Route path="/rent-conditions" element={<RentConditions />} /> */}
                {/* <Route path="/delivery" element={<Delivery />} /> */}
              </Routes>
            </main>
            <Footer />
          </>
        } />
      </Routes>
    </div>
  );
}