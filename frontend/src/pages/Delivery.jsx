import { Link } from 'react-router-dom';
import api from '../services/api';
import './Delivery.css';

export default function Delivery() {
  return (
    <div className="delivery-page">
      <section className="delivery-hero">
        <div className="container">
          <h1 className="delivery-main-title">Доставка и получение</h1>
          <p className="delivery-subtitle">
            Привезем товар вовремя прямо к вашему порогу или подготовим к самовывозу
          </p>
        </div>
      </section>

      <section className="delivery-section">
        <div className="delivery-container">

          <div className="delivery-bento-grid">

            <div className="delivery-card card-large">
              <div className="delivery-card-icon wrapper-blue">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13" /><polygon points="16 8 20 8 23 11 23 16 16 16 16 8" /><circle cx="5.5" cy="18.5" r="2.5" /><circle cx="18.5" cy="18.5" r="2.5" /></svg>
              </div>
              <h2 className="delivery-card-title">Как получить товар?</h2>
              <p className="delivery-card-desc">Выбирайте наиболее удобный для вас способ получения заказа. Мы ценим ваше время и гарантируем пунктуальность.</p>

              <ul className="delivery-list">
                <li className="delivery-list-item"><span>Курьерская доставка «до двери»:</span> доставим в часовой интервал, поднимем на этаж, поможем распаковать и проверить исправность.</li>
                <li className="delivery-list-item"><span>Быстрый самовывоз:</span> заберите самостоятельно из нашего центрального пункта выдачи. Товар будет забронирован и подготовлен к вашему приезду.</li>
                <li className="delivery-list-item"><span>Интервалы доставки:</span> возим ежедневно с 09:00 до 22:00, включая выходные и праздничные дни.</li>
              </ul>
            </div>

            <div className="delivery-card card-medium">
              <div className="delivery-card-icon wrapper-orange">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
              </div>
              <h2 className="delivery-card-title">Стоимость доставки</h2>
              <p className="delivery-card-desc">Прозрачные тарифы без доплат за вес или габариты техники.</p>

              <ul className="delivery-list">
                <li className="delivery-list-item"><span>В пределах города:</span> фиксированная стоимость — 390 рублей (в обе стороны — 700 рублей).</li>
                <li className="delivery-list-item"><span>За город (до 30 км):</span> расчет индивидуальный, в среднем 390 руб + 30 руб за каждый километр от КПП.</li>
                <li className="delivery-list-item"><span>Бесплатно:</span> при сумме заказа от 5 000 рублей доставим и заберем бесплатно.</li>
              </ul>
            </div>

            <div className="delivery-card card-medium">
              <div className="delivery-card-icon wrapper-orange">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
              </div>
              <h2 className="delivery-card-title">Правила передачи</h2>
              <p className="delivery-card-desc">Пожалуйста, ознакомьтесь с регламентом встречи с курьером.</p>

              <ul className="delivery-list">
                <li className="delivery-list-item"><span>Проверка при получении:</span> вы осматриваете внешний вид и проверяете работоспособность техники вместе с курьером (на это выделяется до 15 минут).</li>
                <li className="delivery-list-item"><span>Документы:</span> передача осуществляется строго лицу, заключившему договор, при предъявлении паспорта.</li>
                <li className="delivery-list-item"><span>Обратный вывоз:</span> за день до окончания проката мы свяжемся с вами, чтобы согласовать время приезда курьера для возврата.</li>
              </ul>
            </div>

            <div className="delivery-card card-full-width">
              <div className="delivery-banner-content">
                <h2 className="delivery-card-title delivery-card-title-faq">Нужна доставка на сегодня?</h2>
                <p className="delivery-card-desc delivery-card-desc-faq">Оформите заказ до 16:00, и мы привезем исправную технику в день обращения. Менеджер рассчитает точную стоимость логистики до вашего адреса сразу во время подтверждения заявки.</p>
              </div>
              <a href="#" className="delivery-btn">Рассчитать доставку</a>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}