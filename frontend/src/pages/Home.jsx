import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import CategoryCard from '../components/CategoryCard';
import InfoBlock from '../components/InfoBlock';
import HeroMorphing from '../components/HeroMorphing';
import useSettings from '../hooks/useSettings';
import './Home.css';
import { getImageUrl } from '../utils/imageUrl';
import DOMPurify from 'dompurify';

export default function Home() {
  const [categories, setCategories] = useState([]);
  const { settings } = useSettings();

  // ✅ ПРАВИЛЬНО: baseUrl и массив ВНУТРИ компонента + обратные кавычки
  const baseUrl = import.meta.env.BASE_URL;

  const morphingItemsUrl = [
    { type: 'image', src: `${baseUrl}icons/comp.png`, label: 'Инструменты' },
    { type: 'image', src: `${baseUrl}icons/home.png`, label: 'Электроника' },
    { type: 'image', src: `${baseUrl}icons/velosiped.png`, label: 'Транспорт' },
    { type: 'image', src: `${baseUrl}icons/playstations.png`, label: 'Спорт' }
  ];

  useEffect(() => {
    // ✅ Загружаем ТОЛЬКО категории. Настройки уже загружены статически.
    api.get('/categories/hierarchy')
      .then(res => setCategories(res.data))
      .catch(err => console.error('Ошибка загрузки категорий:', err));
  }, []);

  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__content">
            <h1 dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(settings.hero_title, {
                ALLOWED_TAGS: ['span', 'b', 'i', 'em', 'strong', 'br'],
                ALLOWED_ATTR: ['className']
              })
            }} />
            <p className="hero__subtitle">
              {settings.hero_subtitle}
            </p>
            <div className="hero__actions">
              <Link
                to={settings.hero_button_link || '/catalog'}
                className="btn btn-primary"
              >
                {settings.hero_button_text || 'Открыть каталог'}
              </Link>
              <a
                href="#how"
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.getElementById('how');
                  if (element) {
                    const headerOffset = 80; // Высота вашего header
                    const elementPosition = element.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                      top: offsetPosition,
                      behavior: 'smooth'
                    });
                  }
                }}
                className="btn btn-outline"
              >
                Как это работает
              </a>
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__circle hero__circle--1"></div>
            <div className="hero__circle hero__circle--2"></div>
            <HeroMorphing
              items={morphingItemsUrl}
              size="large"
              duration={3000}
              animationDuration={500}
              showIndicators={false}
            />
          </div>
        </div>
      </section>

      {/* КАТЕГОРИИ */}
      <section className="section section--cat" id="cataloghow">
        <div className="container">
          <div className="section__head">
            <h2>Категории товаров</h2>
            <Link to="/catalog" className="section__link">Все категории →</Link>
          </div>
          <div className="categories-grid">
            {categories.map(cat => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* КАК ЭТО РАБОТАЕТ - СОВРЕМЕННЫЙ ДИЗАЙН */}
      <section className="section how-it-works" id="how">
        <div className="container">
          <h2 className="section-title">Как это работает</h2>
          <p className="section-subtitle">Всего 5 простых шагов до проката</p>

          <div className="steps-grid">

            <div className="process-line"></div>


            <div className="step-card">
              <div className="step-number">01</div>
              <div className="icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
              </div>
              <h3 className="step-title">Выберите товар</h3>
              <p className="step-desc">Найдите нужное в каталоге или через быстрый поиск</p>
            </div>


            <div className="step-card">
              <div className="step-number">02</div>
              <div className="icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
              </div>
              <h3 className="step-title">Напишите владельцу</h3>
              <p className="step-desc">Свяжитесь удобным для вас способом</p>
            </div>


            <div className="step-card">
              <div className="step-number">03</div>
              <div className="icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></svg>
              </div>
              <h3 className="step-title">Согласуйте с владельцем</h3>
              <p className="step-desc">Время бронирования и оплату</p>
            </div>


            <div className="step-card">
              <div className="step-number">04</div>
              <div className="icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21" /><polygon points="12 22.08 12 12 3 6.92 3 17.01 12 22.08" /><polygon points="12 22.08 21 17.01 21 6.92 12 12 12 22.08" /><polygon points="12 12 21 6.92 12 1.84 3 6.92 12 12" /></svg>
              </div>
              <h3 className="step-title">Получите товар</h3>
              <p className="step-desc">Заберите самостоятельно или закажите доставку</p>
            </div>


            <div className="step-card">
              <div className="step-number">05</div>
              <div className="icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" /></svg>
              </div>
              <h3 className="step-title">Пользуйтесь!</h3>
              <p className="step-desc">Относитесь бережно к арендованному товару</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}