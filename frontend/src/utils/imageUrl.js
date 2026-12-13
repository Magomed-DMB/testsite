// URL вашего backend на Railway
export const API_BASE_URL = '';

/**
 * Формирует полный URL для изображения
 * @param {string} imagePath - путь из БД (например, '/uploads/xxx.webp')
 * @returns {string} полный URL
 */
export function getImageUrl(imagePath) {
  if (!imagePath) {
    return '/icons/image-placeholder.png';
  }
  
  // Если это уже полный URL — возвращаем как есть
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }
  
  // Если путь начинается с /uploads — добавляем базовый URL
  if (imagePath.startsWith('/uploads/')) {
    return `${API_BASE_URL}${imagePath}`;
  }
  
  // Если путь без /uploads — добавляем
  if (!imagePath.startsWith('/')) {
    return `${API_BASE_URL}/uploads/${imagePath}`;
  }
  
  return `${API_BASE_URL}${imagePath}`;
}

export default getImageUrl;