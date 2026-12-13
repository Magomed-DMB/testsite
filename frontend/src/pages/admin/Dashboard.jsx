import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import AdminLayout from './AdminLayout';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    products: 0,
    categories: 0,
    rented: 0,
    tenants: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const user = JSON.parse(localStorage.getItem('admin_user') || '{}');
  const isAdmin = user.role === 'admin';

  useEffect(() => {
    setLoading(true);
    setError(null);

    if (isAdmin) {
      Promise.all([
        api.get('/products?limit=1'),
        api.get('/categories'),
        api.get('/products?status=rented&limit=1'),
        api.get('/vaydb/users')
      ])
        .then(([productsRes, categoriesRes, rentedRes, usersRes]) => {
          const totalProducts = productsRes.data.total || productsRes.data.products?.length || 0;
          const totalCategories = Array.isArray(categoriesRes.data) ? categoriesRes.data.length : 0;
          const totalRented = rentedRes.data.total || rentedRes.data.products?.length || 0;
          const totalTenants = Array.isArray(usersRes.data)
            ? usersRes.data.filter(u => u.role === 'tenant').length
            : 0;

          setStats({
            products: totalProducts,
            categories: totalCategories,
            rented: totalRented,
            tenants: totalTenants
          });
        })
        .catch(err => {
          console.error('Ошибка загрузки статистики:', err);
          setError('Не удалось загрузить данные');
        })
        .finally(() => setLoading(false));
    } else {
      Promise.all([
        api.get('/products/my/list'),
        api.get('/categories')
      ])
        .then(([productsRes, categoriesRes]) => {
          const myProducts = Array.isArray(productsRes.data) ? productsRes.data : [];
          const totalCategories = Array.isArray(categoriesRes.data) ? categoriesRes.data.length : 0;
          const rentedCount = myProducts.filter(p => p.status === 'rented').length;

          setStats({
            products: myProducts.length,
            categories: totalCategories,
            rented: rentedCount,
            tenants: 0
          });
        })
        .catch(err => {
          console.error('Ошибка загрузки:', err);
          setError('Не удалось загрузить данные');
        })
        .finally(() => setLoading(false));
    }
  }, [isAdmin]);

  if (loading) {
    return (
      <AdminLayout title="Панель управления">
        <div style={{ textAlign: 'center', padding: '40px' }}>Загрузка...</div>
      </AdminLayout>
    );
  }

  if (error) {
    return (
      <AdminLayout title="Панель управления">
        <div style={{ 
          textAlign: 'center', 
          padding: '40px', 
          color: '#EF4444' 
        }}>
          ⚠️ {error}
          <br />
          <button 
            onClick={() => window.location.reload()} 
            className="btn btn-primary"
            style={{ marginTop: '20px' }}
          >
            Повторить
          </button>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="Панель управления">
      <div className="stats-grid">
        {/* Товары */}
        <div className="stat-card">
          <div className="stat-card__label">
            {isAdmin ? 'Всего товаров' : 'Мои товары'}
          </div>
          <div className="stat-card__value">{stats.products}</div>
        </div>

        <div className="stat-card stat-card--accent">
          <div className="stat-card__label">Категорий</div>
          <div className="stat-card__value">{stats.categories}</div>
        </div>

        <div className="stat-card stat-card--success">
          <div className="stat-card__label">В аренде</div>
          <div className="stat-card__value">{stats.rented}</div>
        </div>

        {isAdmin && (
          <div className="stat-card">
            <div className="stat-card__label">Арендодаторов</div>
            <div className="stat-card__value">{stats.tenants}</div>
          </div>
        )}
      </div>

      <div className="card" style={{ padding: '24px' }}>
        <h3 style={{ marginBottom: '12px', color: 'var(--primary)' }}>
          Быстрые действия
        </h3>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <Link to="/vaydb/products?modal=add" className="btn btn-primary">
            + Добавить товар
          </Link>
          {isAdmin && (
            <Link to="/vaydb/tenants" className="btn btn-outline">
              Управление Арендодаторами
            </Link>
          )}
          {isAdmin && (
            <Link to="/vaydb/categories" className="btn btn-outline">
              Управление категориями
            </Link>
          )}
          <Link to="/vaydb/messengers" className="btn btn-outline">
            Контакты мессенджеров
          </Link>
        </div>
      </div>
    </AdminLayout>
  );
}