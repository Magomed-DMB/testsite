import { Link, useLocation, useNavigate } from 'react-router-dom';
import Logo from '../../components/Logo';
import useSettings from '../../hooks/useSettings';
import './Admin.css';

export default function AdminLayout({ title, children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { settings } = useSettings();

  // Получаем роль пользователя из localStorage
  const user = JSON.parse(localStorage.getItem('admin_user') || '{}');
  const isAdmin = user.role === 'admin';

  const menu = [
    { path: '/vaydb', label: 'Дашборд', exact: true },
    ...(isAdmin ? [{ path: '/vaydb/tenants', label: 'Арендодаторы' }] : []),
    ...(isAdmin ? [{ path: '/vaydb/categories', label: 'Категории' }] : []),
    { path: '/vaydb/products', label: 'Товары' },
    { path: '/vaydb/messengers', label: 'Мессенджеры' },
  ];

  const logout = async () => {
    try {
      await api.post('/admin/logout'); // ✅ Очищаем cookie на сервере
    } catch (err) {
      console.error('Ошибка выхода:', err);
    }
    localStorage.removeItem('admin_user');
    navigate('/vaydb/login');
  };

  return (
    <div className="admin">
      <aside className="admin__sidebar">
        <Logo to="/vaydb" size="small" />
        <nav className="admin__nav">
          {menu.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={
                item.exact
                  ? location.pathname === item.path ? 'active' : ''
                  : location.pathname.startsWith(item.path) ? 'active' : ''
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="admin__sidebar-footer">
          <Link to="/" target="_blank">🌐 На сайт</Link>
          <button onClick={logout} className="admin__logout">🚪 Выйти</button>
        </div>
      </aside>
      <main className="admin__main">
        <header className="admin__header">
          <h1>{title}</h1>
        </header>
        <div className="admin__content">
          {children}
        </div>
      </main>
    </div>
  );
}