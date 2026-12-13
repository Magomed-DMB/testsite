import { useEffect, useState } from 'react';
import api from '../services/api';
import { MESSENGER_ICONS } from '../constants/messengerIcons';
import './RentModal.css';

export default function RentModal({ product, onClose }) {
  const [messengers, setMessengers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/messengers/by-product/${product.slug}`)
      .then(r => {
        setMessengers(r.data);
        if (!r.data.length) {
          console.warn('У арендодатора нет контактов');
        }
      })
      .catch(err => {
        console.error('Ошибка загрузки контактов:', err);
      })
      .finally(() => setLoading(false));

    document.body.style.overflow = 'hidden';
    const onEsc = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onEsc);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onEsc);
    };
  }, [product.slug, onClose]);

  const orderText = encodeURIComponent(
    `Хочу арендовать товар:\n\n` +
    `📦 ${product.title}\n` +
    `💰 Цена: ${product.price_per_day} ₽/день\n` +
    `🔗 ${window.location.origin}/product/${product.slug}\n\n`
  );

  const getMessengerUrl = (m) => {
    const cleanPhone = (phone) => phone.replace(/[\s\-\(\)]/g, '');

    switch (m.type) {

      case 'phone':
        return `tel:${cleanPhone(m.value)}`;

      case 'telegram':
        const tgValue = m.value.startsWith('@') ? m.value.substring(1) : m.value;
        return `https://t.me/${tgValue}?text=${orderText}`;

      case 'whatsapp':
        let waPhone = cleanPhone(m.value);
        if (waPhone.startsWith('8')) {
          waPhone = '+7' + waPhone.substring(1);
        }
        waPhone = waPhone.replace(/^/, '');
        return `https://wa.me/${waPhone}?text=${orderText}`;

      case 'max':
        return m.value.startsWith('http') ? m.value : `https://max.ru/${m.value}`;

      default:
        return m.value;
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="Закрыть">✕</button>

        <div className="modal__header">
          <h2>Арендовать товар</h2>
          <p className="modal__product">
            <strong>{product.title}</strong> · {product.price_per_day} ₽/день
          </p>
        </div>

        <div className="modal__body">
          <p className="modal__hint">
            Выберите удобный способ связи с арендодатором:
          </p>

          {loading ? (
            <div className="modal__loading">Загрузка...</div>
          ) : messengers.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '20px',
              color: 'var(--text-muted)'
            }}>
              ️ У арендодатора не указаны контакты
            </div>
          ) : (
            <div className="messenger-list">
              {messengers.map(m => (
                <a
                  key={m.id}
                  href={getMessengerUrl(m)}
                  target={m.type === 'phone' ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  className="messenger-btn"
                  style={{ '--m-color': m.color }}
                >
                  <img
                    src={MESSENGER_ICONS[m.type]}
                    alt={m.label}
                    style={{
                      width: '52px',
                      height: '52px',
                      objectFit: 'contain'
                    }}
                  />
                  <span className="messenger-btn__label">{m.label}</span>
                  <span className="messenger-btn__arrow">→</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}