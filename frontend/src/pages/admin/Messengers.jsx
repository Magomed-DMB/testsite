import { useEffect, useState } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import AdminLayout from './AdminLayout';
import { MESSENGER_ICONS, TYPE_LABELS, DEFAULT_COLORS, normalizeType } from '../../constants/messengerIcons';

export default function AdminMessengers() {
  const [items, setItems] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);

  // Получаем роль пользователя
  const user = JSON.parse(localStorage.getItem('admin_user') || '{}');
  const isAdmin = user.role === 'admin';

  const [form, setForm] = useState({
    type: '',
    label: '',
    value: '',
    color: '',
    sort_order: 0,
    is_active: true
  });

  const load = () => {
    setLoading(true);
    api.get('/messengers/all')
      .then(r => setItems(r.data))
      .catch(err => toast.error('Ошибка загрузки контактов'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const openModal = (item = null) => {
    if (item) {
      setEditing(item);
      const normalizedType = normalizeType(item.type);
      setForm({
        type: normalizedType,
        label: item.label || '',
        value: item.value || '',
        color: item.color || DEFAULT_COLORS[normalizedType] || '#1E5AA8',
        sort_order: item.sort_order || 0,
        is_active: Boolean(item.is_active)
      });
    } else {
      setEditing(null);
      setForm({
        type: 'phone',
        label: 'Телефон',
        value: '',
        color: DEFAULT_COLORS['phone'],
        sort_order: 0,
        is_active: true
      });
    }
    setModalOpen(true);
  };

  const handleTypeChange = (newType) => {
    setForm({
      ...form,
      type: newType,
      color: DEFAULT_COLORS[newType] || form.color,
      label: TYPE_LABELS[newType] || ''
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Валидация
    if (!form.label.trim()) {
      toast.error('Заполните название контакта');
      return;
    }
    if (!form.value.trim()) {
      toast.error('Заполните значение (ссылку или номер)');
      return;
    }

    try {
      if (editing) {
        await api.put(`/messengers/${editing.id}`, form);
        toast.success('Контакт обновлён');
      } else {
        await api.post('/messengers', form);
        toast.success('Контакт добавлен');
      }
      setModalOpen(false);
      load();
    } catch (err) {
      toast.error('Ошибка: ' + (err.response?.data?.error || 'Неизвестная ошибка'));
    }
  };

  const remove = async (id) => {
    if (!confirm('Удалить контакт?')) return;
    try {
      await api.delete(`/messengers/${id}`);
      toast.success('Контакт удалён');
      load();
    } catch (err) {
      toast.error('Ошибка: ' + (err.response?.data?.error || 'Неизвестная ошибка'));
    }
  };

  const getValuePlaceholder = () => {
    switch (form.type) {
      case 'phone': return '+7 (900) 123-45-67';
      case 'telegram': return 'Вводим только имя пользователя';
      case 'whatsapp': return '+7 900 123-45-67';
      case 'max': return 'https://max.ru/username';
      default: return 'https://...';
    }
  };

  const getValueLabel = () => {
    const redStar = <span style={{ color: 'red' }}>*</span>;
    if (form.type === 'phone' || form.type === 'whatsapp' || form.type === 'viber') {
      return <>Номер телефона {redStar}</>;
    }
    return <>Имя пользователя {redStar}</>;
  };

  const getValueHint = () => {
    switch (form.type) {
      case 'phone': return '';
      case 'telegram': return 'Ссылка сформируется автоматически как t.me/username';
      case 'whatsapp': return '';
      case 'max': return 'https://max.ru/username';
      default: return '';
    }
  };

  return (
    <AdminLayout title="Мессенджеры и контакты">
      <div className="admin-toolbar">
        <p style={{ color: 'var(--text-muted)' }}>
          {isAdmin
            ? 'Все контакты арендодаторов. Эти кнопки увидят клиенты при аренде товаров.'
            : 'Ваши контакты. Эти кнопки увидят клиенты при аренде ваших товаров.'
          }
        </p>
        <button className="btn btn-primary" onClick={() => openModal()}>
          + Добавить контакт
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
          Загрузка...
        </div>
      ) : (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                {isAdmin && <th>Арендодатор</th>}
                <th>Тип</th>
                <th>Название</th>
                <th>Ссылка / Номер</th>
                <th>Порядок</th>
                <th>Активен</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              {items.map(m => {
                const normalizedType = normalizeType(m.type);
                return (
                  <tr key={m.id}>
                    {isAdmin && (
                      <td>
                        <span style={{
                          padding: '4px 12px',
                          background: 'var(--bg)',
                          borderRadius: '12px',
                          fontSize: '0.85rem'
                        }}>
                          {m.tenant_name || m.username || 'Неизвестно'}
                        </span>
                      </td>
                    )}
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <img
                          src={MESSENGER_ICONS[normalizedType]}
                          alt={TYPE_LABELS[normalizedType]}
                          style={{ width: '24px', height: '24px', objectFit: 'contain' }}
                        />
                        <span style={{
                          padding: '4px 12px',
                          background: m.color || DEFAULT_COLORS[normalizedType] || '#1E5AA8',
                          color: 'white',
                          borderRadius: '20px',
                          fontSize: '0.85rem',
                          fontWeight: 600
                        }}>
                          {TYPE_LABELS[normalizedType] || normalizedType}
                        </span>
                      </div>
                    </td>
                    <td><strong>{m.label}</strong></td>
                    <td>
                      <code style={{
                        fontSize: '0.8rem',
                        background: 'var(--bg)',
                        padding: '4px 8px',
                        borderRadius: '4px'
                      }}>
                        {m.value}
                      </code>
                    </td>
                    <td>{m.sort_order}</td>
                    <td>
                      <span style={{ fontSize: '1.2rem' }}>
                        {m.is_active ? '✅' : '❌'}
                      </span>
                    </td>
                    <td>
                      <div className="action-btns">
                        <button
                          className="btn btn-sm btn-outline"
                          onClick={() => openModal(m)}
                        >
                          ✏️
                        </button>
                        <button
                          className="btn btn-sm"
                          style={{ background: '#FEE2E2', color: '#991B1B' }}
                          onClick={() => remove(m.id)}
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {!items.length && (
                <tr>
                  <td colSpan={isAdmin ? "7" : "6"} style={{
                    textAlign: 'center',
                    padding: '40px',
                    color: 'var(--text-muted)'
                  }}>
                    Контактов пока нет. Добавьте первый контакт!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <div className="admin-modal" onClick={() => setModalOpen(false)}>
          <div className="admin-modal__content" onClick={e => e.stopPropagation()}>
            <div className="admin-modal__head">
              <h3>{editing ? 'Редактировать контакт' : 'Новый контакт'}</h3>
              <button onClick={() => setModalOpen(false)}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Тип <span style={{ color: 'red' }}>*</span></label>
                <select
                  value={form.type}
                  onChange={e => handleTypeChange(e.target.value)}
                >
                  <option value="phone">Телефон</option>
                  <option value="whatsapp">WhatsApp</option>
                  <option value="telegram">Telegram</option>
                  <option value="max">Max</option>
                </select>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                background: 'var(--bg)',
                borderRadius: '8px',
                marginBottom: '16px'
              }}>
                <img
                  src={MESSENGER_ICONS[form.type]}
                  alt={TYPE_LABELS[form.type]}
                  style={{ width: '52px', height: '52px', objectFit: 'contain' }}
                />
                <div>
                  <div style={{ fontWeight: 600 }}>
                    {TYPE_LABELS[form.type] || form.type}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Цвет: {form.color}
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label>{getValueLabel()}</label>
                <input
                  required
                  value={form.value}
                  onChange={e => setForm({ ...form, value: e.target.value })}
                  placeholder={getValuePlaceholder()}
                />
                {getValueHint() && (
                  <small style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.85rem',
                    display: 'block',
                    marginTop: '4px'
                  }}>
                    {getValueHint()}
                  </small>
                )}
              </div>

              <div className="form-group">
                <label>Порядок сортировки</label>
                <input
                  type="number"
                  value={form.sort_order}
                  onChange={e => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })}
                />
              </div>

              <div className="form-group">
                <label style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  fontWeight: 500
                }}>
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
                  Активен (отображается клиентам)
                </label>
              </div>

              <div className="admin-modal__actions">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setModalOpen(false)}
                >
                  Отмена
                </button>
                <button type="submit" className="btn btn-primary">
                  {editing ? 'Сохранить' : 'Добавить'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}