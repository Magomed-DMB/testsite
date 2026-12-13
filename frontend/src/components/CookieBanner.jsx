import { useState, useEffect } from 'react';
import './CookieBanner.css';

export default function CookieBanner({ onAccept }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie_consent');
    if (!consent) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      // Если согласие уже дано — инициализируем аналитику
      if (typeof window.initYandexMetrika === 'function') {
        window.initYandexMetrika();
      }
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie_consent', 'true');
    localStorage.setItem('cookie_consent_date', new Date().toISOString());
    setIsVisible(false);
    
    // Инициализируем аналитику
    if (typeof window.initYandexMetrika === 'function') {
      window.initYandexMetrika();
    }
    
    if (onAccept) onAccept();
  };


  if (!isVisible) return null;

  return (
    <!-- <div className="cookie-banner">
      <div className="cookie-banner__content">
        <div className="cookie-banner__text">
          <h3>Использование cookies</h3>
          <p>
            Мы используем файлы cookie для анализа работы сайта, улучшения пользовательского опыта 
            и персонализации контента. Продолжая использовать сайт, вы соглашаетесь с нашей 
            <a href="/privacy-policy" target="_blank" rel="noopener noreferrer"> политикой конфиденциальности</a>.
          </p>
        </div>
        <div className="cookie-banner__buttons">
          <button className="cookie-banner__btn cookie-banner__btn--accept" onClick={handleAccept}>
            Принять все
          </button>
          <button className="cookie-banner__btn cookie-banner__btn--reject" onClick={handleAccept}>
            Отклонить
          </button>
        </div>
      </div>
    </div> -->
  );
}
