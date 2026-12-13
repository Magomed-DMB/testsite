import { Link } from 'react-router-dom';
import './NotFound.css';

export default function NotFound() {
  return (
    <div className="not-found-page">
      <div className="container">
        <div className="not-found-content">
          <div className="not-found-icon">🔍</div>
          <h1>404</h1>
          <h2>Произошла ошибка!</h2>
          <p>Страница, которую вы ищете, не существует или была перемещена.</p>
          <Link to="/" className="btn btn-primary">
            Вернуться на главную
          </Link>
        </div>
      </div>
    </div>
  );
}