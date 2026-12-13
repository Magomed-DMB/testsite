import { Link } from 'react-router-dom';
import './AboutPlatform.css';

export default function AboutPlatform() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <h1 className="about-main-title">Вай<span className='about-main-title about-title-text'>Прокат</span></h1>
          <p className="about-subtitle">
            площадка, где вы сможете разместить свои товары для проката
          </p>
        </div>
      </section>

      <section className="about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-card card-medium">
              <h2 className="about-card-title">⚠️ Отказ от ответственности</h2>
              <p className="about-card-desc">
                Площадка <strong>не несет ответственности</strong> за сделки, заключенные между владельцем товара (арендодателем) и пользователем (арендатором). 
                Мы предоставляем исключительно техническую возможность размещать объявления о сдаче имущества в аренду. 
                Сервис не является стороной сделки, не владеет сдаваемым имуществом и не принимает оплату за прокат.
              </p>
            </div>

            <div className="about-card card-small">
              <h2 className="about-card-title">👥 Прямые договоренности</h2>
              <p className="about-card-desc">
                Все условия аренды, передача имущества, проверка состояния и финансовые расчеты осуществляются 
                <strong> напрямую</strong> между владельцем товара (арендодателем) и пользователем (арендатором).
              </p>
            </div>

            <div className="about-card card-large">
              <h2 className="about-card-title">🤝 Сотрудничество</h2>
              <p className="about-card-desc">
                Хотите добавить свои товары на нашу площадку? 
                Свяжитесь с нами <a href="tel:+79640550882"><strong>+7 (123) 123-45-67</strong></a>.
              </p>
            </div>
          </div>
          
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link to="/" className="btn btn-outline">Вернуться на главную</Link>
          </div>
        </div>
      </section>
    </div>
  );
}