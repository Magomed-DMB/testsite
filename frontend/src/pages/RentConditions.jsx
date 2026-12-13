import { Link } from 'react-router-dom';
import api from '../services/api';
import './RentConditions.css';

export default function RentConditions() {
  return (
    <div className="rent-conditions">
      <section className="rent-hero">
        <div className="container">
          <h1 className="terms-main-title">Условия проката</h1>
        </div>
      </section>

      <section className="rental-terms">
        <div className="terms-container">
          <div className="terms-bento-grid">

            <div className="terms-card card-large">
              <h2 className="terms-card-title">ВАЙПРОКАТ — это информационная платформа которая предоставляет возможность находить и размещать объявления об аренде имущества </h2>
              <p className="terms-card-desc">Сервис не является стороной сделки, не владеет сдаваемым имуществом и не принимает оплату. Сделка заключается напрямую между Арендодателем (владельцем вещи) и Арендатором</p>
            </div>

            <div className="terms-card card-medium">
              <h2 className="terms-card-title">Порядок бронирования</h2>
              <ul className="terms-list">
                <li className="terms-list-item"><span>Выбор и связь:</span> арендатор выбирает имущество в каталоге и связывается с Арендодателем через форму на сайте по указанным контактам</li>
                <li className="terms-list-item"><span>Договор (акт приема передачи):</span> арендодатель вправе предоставить товар с заключением договора (акта приема-передачи)</li>
                <li className="terms-list-item"><span>Изменение условий:</span> сроки, время и место передачи имущества стороны согласовывают самостоятельно</li>
              </ul>
            </div>

            <div className="terms-card card-medium">
              <h2 className="terms-card-title">Оплата</h2>
              <ul className="terms-list">
                <li className="terms-list-item"><span>Прямая оплата:</span> все расчеты за прокат осуществляются между Арендатором и Арендодателем напрямую.</li>
                <li className="terms-list-item"><span>Стоимость:</span> цены, указанные в карточках товаров, устанавливаются Арендодателями.</li>
                <li className="terms-list-item"><span>Залог:</span> арендодатель вправе потребовать обеспечительный платеж (залог). Размер, форма внесения и условия возврата залога определяются Арендодателем. Платформа не контролирует залоговые суммы.</li>
              </ul>
            </div>

            <div className="terms-card card-medium">
              <h2 className="terms-card-title">Арендатор обязуется</h2>
              <ul className="terms-list">
                <li className="terms-list-item"><span>Использовать товар по назначению</span></li>
                <li className="terms-list-item"><span>Соблюдать правила эксплуатации</span></li>
                <li className="terms-list-item"><span>Не передавать товар третьим лицам</span></li>
              </ul>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}