const baseUrl = import.meta.env.BASE_URL;
// Иконки для мессенджеров
export const MESSENGER_ICONS = {
  telegram: `${baseUrl}icons/telegram-logo.svg`,
  whatsapp: `${baseUrl}icons/whatsapp-logo.svg`,
  phone: `${baseUrl}icons/phone.svg`,
  max: `${baseUrl}icons/max-logo.svg`,
};

// Названия типов
export const TYPE_LABELS = {
  telegram: 'Telegram',
  whatsapp: 'WhatsApp',
  phone: 'Телефон',
  max: 'Max',
};

// Цвета по умолчанию
export const DEFAULT_COLORS = {
  telegram: '#0088cc',
  whatsapp: '#25D366',
  phone: '#10B981',
  max: '#8B5CF6',
};

// ✅ Нормализация типа (приводим к нижнему регистру)
export const normalizeType = (type) => {
  const normalized = type.toLowerCase().trim();
  const typeMap = {
    'telegram': 'telegram',
    'whatsapp': 'whatsapp',
    'телефон': 'phone',
    'max': 'max',
  };
  return typeMap[normalized] || normalized;
};

export default {
  MESSENGER_ICONS,
  TYPE_LABELS,
  DEFAULT_COLORS,
  normalizeType
};