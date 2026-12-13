import { Link } from 'react-router-dom';
import './CategoryCard.css';
import { getImageUrl } from '../utils/imageUrl';

export default function CategoryCard({ category }) {
  // Проверяем, что значение существует и не пустая строка
  const imageUrl = category.image || category.icon_url || '';
  const hasImage = imageUrl.trim() !== '';

  return (
    <Link to={`/catalog/${category.slug}`} className="category-card card">
      <div className="category-card__image-wrap">
        {hasImage ? (
          <img
            src={getImageUrl(imageUrl)}
            alt={category.name}
            className="category-card__image"
            loading="lazy"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        ) : (
          <div className="category-card__icon">
            {category.icon || '📦'}
          </div>
        )}
        {hasImage && (
          <div className="category-card__icon fallback-overlay">
            {category.icon || '📦'}
          </div>
        )}
      </div>
      
      <h3 className="category-card__title">{category.name}</h3>
      <span className="category-card__count">
        {category.total_products_count || category.products_count || 0} товаров
      </span>
    </Link>
  );
}