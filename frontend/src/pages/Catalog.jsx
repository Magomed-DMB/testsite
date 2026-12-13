import { useEffect, useState, useCallback, useRef, useMemo } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import CategoryGrid from '../components/CategoryGrid';
import { getSearchVariants, qwertyToRussian, isRussian } from '../utils/keyboardLayout';
import './Catalog.css';

export default function Catalog() {
  const { category } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const locationFilter = searchParams.get('location') || '';
  const categoryFilter = searchParams.get('category_filter') || '';

  const displaySearchQuery = useMemo(() => {
    if (!searchQuery) return '';
    return isRussian(searchQuery) ? searchQuery : qwertyToRussian(searchQuery);
  }, [searchQuery]);

  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [locations, setLocations] = useState([]);
  const [currentCategory, setCurrentCategory] = useState(null);
  const [subcategories, setSubcategories] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  // ✅ НОВОЕ: состояние для раскрытых категорий
  const [expandedCategories, setExpandedCategories] = useState(new Set());

  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const categoryDropdownRef = useRef();
  const cityDropdownRef = useRef();
  const searchTimer = useRef();

  // Загрузка категорий и городов
  useEffect(() => {
    api.get('/categories/hierarchy').then(r => setCategories(r.data)).catch(console.error);
    api.get('/locations').then(r => setLocations(r.data)).catch(console.error);
  }, []);

  // Закрытие dropdown при клике вне его
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(event.target)) {
        setCategoryDropdownOpen(false);
      }
      if (cityDropdownRef.current && !cityDropdownRef.current.contains(event.target)) {
        setCityDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Обработка текущей категории из URL
  useEffect(() => {
    if (category) {
      const findCategory = (cats, slug) => {
        for (const cat of cats) {
          if (cat.slug === slug) return cat;
          if (cat.children) {
            const found = findCategory(cat.children, slug);
            if (found) return found;
          }
        }
        return null;
      };
      const found = findCategory(categories, category);
      setCurrentCategory(found);
      if (found && found.children && found.children.length > 0) {
        setSubcategories(found.children);
        setProducts([]);
      } else {
        setSubcategories([]);
      }

      // ✅ АВТОРАСКРЫТИЕ: если мы на странице подкатегории, раскрываем её родителя
      if (found) {
        const findParentId = (cats, targetSlug, parentId = null) => {
          for (const cat of cats) {
            if (cat.slug === targetSlug) return parentId;
            if (cat.children) {
              const f = findParentId(cat.children, targetSlug, cat.id);
              if (f !== null) return f;
            }
          }
          return null;
        };
        const parentId = findParentId(categories, category);
        if (parentId) {
          setExpandedCategories(prev => new Set([...prev, parentId]));
        }
      }
    } else {
      setCurrentCategory(null);
      setSubcategories([]);
    }
  }, [category, categories]);

  // Загрузка товаров при поиске
  useEffect(() => {
    if (searchQuery) {
      setLoading(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      api.get('/products', { params: { limit: 1000 } })
        .then(r => setAllProducts(r.data.products || []))
        .catch(err => console.error('Ошибка загрузки для поиска:', err))
        .finally(() => setLoading(false));
    } else {
      setAllProducts([]);
    }
  }, [searchQuery]);

  // Фильтрация товаров
  const displayedProducts = useMemo(() => {
    if (!searchQuery) return products;
    const searchVariants = getSearchVariants(searchQuery);
    return allProducts.filter(product => {
      return searchVariants.some(variant => {
        if (!variant) return false;
        return (
          product.title?.toLowerCase().includes(variant) ||
          product.description?.toLowerCase().includes(variant) ||
          product.category_name?.toLowerCase().includes(variant)
        );
      });
    });
  }, [searchQuery, allProducts, products]);

  // Загрузка товаров
  const loadProducts = useCallback(async (pageNum = 1, append = false) => {
    if (searchQuery) return;
    setLoading(true);
    try {
      const params = new URLSearchParams();
      const categoryToUse = categoryFilter || category;
      if (categoryToUse) params.append('category', categoryToUse);
      if (locationFilter) params.append('location', locationFilter);
      params.append('page', pageNum);
      params.append('limit', 12);
      const { data } = await api.get(`/products?${params.toString()}`);
      setProducts(prev => append ? [...prev, ...data.products] : data.products);
      setHasMore(data.hasMore);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [category, categoryFilter, searchQuery, locationFilter]);

  useEffect(() => {
    if (subcategories.length === 0 && !searchQuery) {
      setPage(1);
      setProducts([]);
      loadProducts(1, false);
    }
  }, [loadProducts, subcategories, searchQuery, category, categoryFilter, locationFilter]);

  const { ref: loadMoreRef, inView } = useInView({ threshold: 0 });
  useEffect(() => {
    if (inView && hasMore && !loading && subcategories.length === 0 && !searchQuery) {
      const nextPage = page + 1;
      setPage(nextPage);
      loadProducts(nextPage, true);
    }
  }, [inView, hasMore, loading, page, loadProducts, subcategories, searchQuery]);

  // Хлебные крошки
  const breadcrumbs = [];
  if (currentCategory) {
    breadcrumbs.push({ label: 'Все категории', path: '/catalog' });
    const findParent = (cats, targetSlug) => {
      for (const cat of cats) {
        if (cat.children) {
          const found = cat.children.find(c => c.slug === targetSlug);
          if (found) return cat;
          const deep = findParent(cat.children, targetSlug);
          if (deep) return deep;
        }
      }
      return null;
    };
    const parent = findParent(categories, category);
    if (parent) {
      breadcrumbs.push({ label: parent.name, path: `/catalog/${parent.slug}` });
    }
    breadcrumbs.push({ label: currentCategory.name, path: null });
  }

  // ✅ Toggle раскрытия категории
  const toggleExpand = (categoryId, e) => {
    e.stopPropagation();
    setExpandedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(categoryId)) {
        newSet.delete(categoryId);
      } else {
        newSet.add(categoryId);
      }
      return newSet;
    });
  };

  // ✅ Клик на категорию
  const handleCategoryClick = (cat, e) => {
    e.stopPropagation();
    const hasChildren = cat.children && cat.children.length > 0;
    if (hasChildren) {
      // Раскрываем/сворачиваем
      toggleExpand(cat.id, e);
    } else {
      // Применяем фильтр
      const newParams = new URLSearchParams(searchParams);
      newParams.set('category_filter', cat.slug);
      setSearchParams(newParams);
      setCategoryDropdownOpen(false);
      setPage(1);
      setProducts([]);
    }
  };

  // ✅ Рекурсивный рендеринг категорий с аккордеоном
  const renderCategoryOptions = (cats, level = 0) => {
    return cats.map(cat => {
      const hasChildren = cat.children && cat.children.length > 0;
      const isExpanded = expandedCategories.has(cat.id);
      const isActive = categoryFilter === cat.slug || category === cat.slug;

      return (
        <div key={cat.id}>
          <div
            className={`category-dropdown__item ${isActive ? 'category-dropdown__item--active' : ''} ${level > 0 ? 'category-dropdown__item--child' : ''}`}
            style={{ paddingLeft: `${level * 20 + 16}px` }}
            onClick={(e) => handleCategoryClick(cat, e)}
          >
            {/* ✅ Стрелка раскрытия (только для категорий с детьми) */}
            {hasChildren ? (
              <span
                className={`category-dropdown__arrow-icon ${isExpanded ? 'category-dropdown__arrow-icon--open' : ''}`}
                onClick={(e) => toggleExpand(cat.id, e)}
              >
                ▶
              </span>
            ) : (
              <span className="category-dropdown__arrow-placeholder" />
            )}

            <span className="category-dropdown__name">{cat.name}</span>
            <span className="category-dropdown__count">
              {cat.total_products_count || cat.products_count || 0}
            </span>
          </div>

          {/* ✅ Подкатегории рендерятся ТОЛЬКО если категория раскрыта */}
          {hasChildren && isExpanded && (
            <div className="category-dropdown__submenu">
              {renderCategoryOptions(cat.children, level + 1)}
            </div>
          )}
        </div>
      );
    });
  };

  // Получение имени выбранной категории
  const getSelectedCategoryName = () => {
    const activeSlug = categoryFilter || category;
    if (!activeSlug) return 'Все категории';
    const findName = (cats, slug) => {
      for (const cat of cats) {
        if (cat.slug === slug) return cat.name;
        if (cat.children) {
          const found = findName(cat.children, slug);
          if (found) return found;
        }
      }
      return null;
    };
    return findName(categories, activeSlug) || 'Все категории';
  };

  // Получение имени выбранного города
  const getSelectedCityName = () => {
    if (!locationFilter) return 'Все города';
    const city = locations.find(loc => loc.id.toString() === locationFilter);
    return city ? city.name : 'Все города';
  };

  // Сброс фильтра по категории
  const handleResetCategory = () => {
    const newParams = new URLSearchParams(searchParams);
    newParams.delete('category_filter');
    setSearchParams(newParams);
    setCategoryDropdownOpen(false);
    setPage(1);
    setProducts([]);
  };

  // Обработка смены города
  const handleCitySelect = (cityId) => {
    const newParams = new URLSearchParams(searchParams);
    if (cityId) {
      newParams.set('location', cityId);
    } else {
      newParams.delete('location');
    }
    setSearchParams(newParams);
    setCityDropdownOpen(false);
    setPage(1);
    setProducts([]);
  };

  return (
    <div className="catalog">
      <div className="container">
        {/* Хлебные крошки */}
        {breadcrumbs.length > 0 && (
          <div className="breadcrumbs">
            {breadcrumbs.map((crumb, index) => (
              <span key={index} className="breadcrumbs__item">
                {crumb.path ? (
                  <Link to={crumb.path}>{crumb.label}</Link>
                ) : (
                  <span>{crumb.label}</span>
                )}
                {index < breadcrumbs.length - 1 && <span className="breadcrumbs__separator">/</span>}
              </span>
            ))}
          </div>
        )}

        {/* Заголовок и Фильтры */}
        <div className="catalog__head">
          <h1>
            {searchQuery
              ? `Результаты поиска: "${displaySearchQuery}"`
              : currentCategory
                ? currentCategory.name
                : 'Каталог товаров'
            }
          </h1>

          <div className="catalog__filters-row">
            {/* ✅ Dropdown категорий с аккордеоном */}
            <div className="category-dropdown" ref={categoryDropdownRef}>
              <button
                className="category-dropdown__trigger"
                onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
              >
                <span className="category-dropdown__value">{getSelectedCategoryName()}</span>
                <span className={`category-dropdown__arrow ${categoryDropdownOpen ? 'category-dropdown__arrow--open' : ''}`}>
                  ▼
                </span>
              </button>

              {categoryDropdownOpen && (
                <div className="category-dropdown__menu">
                  
                  {renderCategoryOptions(categories)}
                </div>
              )}
            </div>

            {/* Dropdown городов */}
            {!searchQuery && (
              <div className="category-dropdown" ref={cityDropdownRef}>
                <button
                  className="category-dropdown__trigger"
                  onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
                >
                  <span className="category-dropdown__value">{getSelectedCityName()}</span>
                  <span className={`category-dropdown__arrow ${cityDropdownOpen ? 'category-dropdown__arrow--open' : ''}`}>
                    ▼
                  </span>
                </button>

                {cityDropdownOpen && (
                  <div className="category-dropdown__menu">
                    {locations.map(loc => (
                      <div
                        key={loc.id}
                        className={`category-dropdown__item ${locationFilter === loc.id.toString() ? 'category-dropdown__item--active' : ''}`}
                        onClick={() => handleCitySelect(loc.id)}
                      >
                        <span className="category-dropdown__name">
                          {loc.name}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {subcategories.length === 0 && !searchQuery && (
              <p className="catalog__count">
                {products.length} {products.length === 1 ? 'товар' : 'товаров'}
              </p>
            )}
          </div>
        </div>

        {/* Подкатегории */}
        {subcategories.length > 0 && !searchQuery && !categoryFilter && (
          <div className="catalog__section">
            <CategoryGrid categories={subcategories} />
          </div>
        )}

        {/* Товары */}
        {(subcategories.length === 0 || searchQuery || categoryFilter) && (
          <div className="catalog__content">
            {displayedProducts.length === 0 && !loading ? (
              <div className="empty-state">
                <div className="empty-state__icon">🔍</div>
                <h3>Ничего не найдено</h3>
                <p>
                  {searchQuery
                    ? `По запросу "${displaySearchQuery}" товаров не найдено`
                    : 'В этой категории пока нет товаров'
                  }
                </p>
              </div>
            ) : (
              <>
                {searchQuery && (
                  <p className="catalog__count catalog__count--search">
                    Найдено: {displayedProducts.length}{' '}
                    {displayedProducts.length === 1
                      ? 'товар'
                      : displayedProducts.length < 5
                        ? 'товара'
                        : 'товаров'
                    }
                  </p>
                )}
                <div className="products-grid">
                  {displayedProducts.map(p => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
                {!searchQuery && (
                  <div ref={loadMoreRef} className="load-more">
                    {loading && (
                      <div className="spinner">
                        <div className="spinner__circle" />
                        <span>Загрузка...</span>
                      </div>
                    )}
                    {!hasMore && products.length > 0 && (
                      <p className="end-message">— Вы просмотрели все товары —</p>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}