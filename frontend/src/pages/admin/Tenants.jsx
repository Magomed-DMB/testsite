import { useEffect, useState } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import AdminLayout from './AdminLayout';

export default function AdminTenants() {
  const [tenants, setTenants] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    username: '',
    password: '',
    email: '',
    tenant_name: '',
    tenant_description: '',
    is_active: true
  });

  const load = () => api.get('/vaydb/users').then(r =>
    setTenants(r.data.filter(u => u.role === 'tenant'))
  );

  useEffect(() => { load(); }, []);

  const openModal = (tenant = null) => {
    if (tenant) {
      setEditing(tenant);
      setForm({
        username: tenant.username,
        password: '',
        email: tenant.email || '',
        tenant_name: tenant.tenant_name || '',
        tenant_description: tenant.tenant_description || '',
        is_active: Boolean(tenant.is_active)
      });
    } else {
      setEditing(null);
      setForm({ username: '', password: '', email: '', tenant_name: '', tenant_description: '', is_active: true });
    }
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await api.put(`/vaydb/users/${editing.id}`, form);
        toast.success('Обновлено');
      } else {
        await api.post('/vaydb/users', form);
        toast.success('Арендодатор создан');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Ошибка');
    }
  };

  const remove = async (tenant) => {
    if (!confirm(`Удалить арендодатора "${tenant.tenant_name || tenant.username}"? Все его товары будут удалены.`)) return;
    try {
      await api.delete(`/vaydb/users/${tenant.id}`);
      toast.success('Удалено');
      load();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Ошибка удаления');
    }
  };

  return (
    <AdminLayout title="Управление арендодаторами">
      <div className="admin-toolbar">
        <p style={{ color: 'var(--text-muted)' }}>
          Всего арендодаторов: {tenants.length} •
          Товаров: {tenants.reduce((sum, t) => sum + (t.products_count || 0), 0)}
        </p>
        <button className="btn btn-primary" onClick={() => openModal()}>+ Добавить арендодатора</button>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Логин</th>
              <th>Название</th>
              <th>Email</th>
              <th>Товары</th>
              <th>Статус</th>
              <th>Создан</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {tenants.map(t => (
              <tr key={t.id}>
                <td><strong>{t.username}</strong></td>
                <td>{t.tenant_name || '—'}</td>
                <td>{t.email || '—'}</td>
                <td>
                  <span style={{
                    padding: '4px 12px',
                    background: t.products_count > 0 ? '#E3ECF7' : 'var(--bg)',
                    color: t.products_count > 0 ? 'var(--primary)' : 'var(--text-muted)',
                    borderRadius: '12px',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    display: 'inline-block',
                    minWidth: '40px',
                    textAlign: 'center'
                  }}>
                    {t.products_count || 0}
                  </span>
                </td>
                <td>
                  <span className={`status-badge ${t.is_active ? 'status-badge--available' : 'status-badge--rented'}`}>
                    {t.is_active ? '✅ Активен' : '❌ Отключён'}
                  </span>
                </td>
                <td>{new Date(t.created_at).toLocaleDateString()}</td>
                <td>
                  <div className="action-btns">
                    <button className="btn btn-sm btn-outline" onClick={() => openModal(t)}>✏️</button>
                    <button className="btn btn-sm btn-danger" onClick={() => remove(t)}>🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
            {!tenants.length && (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                  Арендодаторов пока нет
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="admin-modal" onClick={() => setModalOpen(false)}>
          <div className="admin-modal__content" onClick={e => e.stopPropagation()}>
            <div className="admin-modal__head">
              <h3>{editing ? 'Редактировать арендодатора' : 'Новый арендодатор'}</h3>
              <button onClick={() => setModalOpen(false)}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Логин *</label>
                <input
                  required
                  value={form.username}
                  onChange={e => setForm({ ...form, username: e.target.value })}
                  disabled={!!editing}
                />
              </div>
              <div className="form-group">
                <label>Пароль {editing ? '(оставьте пустым, чтобы не менять)' : '*'}</label>
                <input
                  type="password"
                  required={!editing}
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Название магазина *</label>
                <input
                  required
                  value={form.tenant_name}
                  onChange={e => setForm({ ...form, tenant_name: e.target.value })}
                  placeholder="Например: Магазин инструментов"
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Описание</label>
                <textarea
                  value={form.tenant_description}
                  onChange={e => setForm({ ...form, tenant_description: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={form.is_active}
                    onChange={e => setForm({ ...form, is_active: e.target.checked })}
                    style={{
                      width: '20px',
                      height: '20px',
                      cursor: 'pointer',
                      accentColor: 'var(--accent)'
                    }}
                  />
                  Активен (может входить в систему)
                </label>
              </div>
              <div className="admin-modal__actions">
                <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)}>Отмена</button>
                <button type="submit" className="btn btn-primary">
                  {editing ? 'Сохранить' : 'Создать'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}