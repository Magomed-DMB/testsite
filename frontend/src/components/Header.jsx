import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import Logo from './Logo';
import useSettings from '../hooks/useSettings';
import './Header.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { settings } = useSettings();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // ✅ Значение поля берётся из URL (search параметр)
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');

  // ✅ Синхронизируем состояние при изменении URL
  useEffect(() => {
    setSearchQuery(searchParams.get('search') || '');
  }, [searchParams]);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      // ✅ НЕ очищаем поле после поиска — оно остаётся с введённым текстом
      navigate(`/catalog?search=${encodeURIComponent(q)}`);
      setMenuOpen(false);
    }
  };

  return (
    <header className="header">
      <div className="container header__inner">
        <Logo settings={settings} to="/" size="default" />

        <form className="header__search" onSubmit={handleSearch}>
          <input
            type="search"
            name="search"
            placeholder="Поиск товара..."
            aria-label="Поиск товаров"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="header__search-btn">🔍</button>
        </form>

        <nav className={`nav ${menuOpen ? 'nav--open' : ''}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Главная</Link>
          <Link to="/catalog" onClick={() => setMenuOpen(false)}>Каталог</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>О площадке</Link>
          {/* <Link to="/rent-conditions" onClick={() => setMenuOpen(false)}>Условия проката</Link> */}
          {/* <Link to="/delivery" onClick={() => setMenuOpen(false)}>Доставка</Link> */}
        </nav>

        <button
          className={`burger ${menuOpen ? 'burger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Меню"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}