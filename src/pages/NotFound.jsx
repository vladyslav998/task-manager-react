import { Link } from 'react-router-dom';
import Icon from '../components/Icon';

export default function NotFound() {
  return (
    <div className="not-found">
      <div className="eyebrow">Помилка 404</div>
      <h1>Сторінку не знайдено</h1>
      <p>Можливо, завдання видалено або адреса змінилася.</p>
      <Link className="button primary" to="/">
        <Icon name="back" size={18} />
        На головну
      </Link>
    </div>
  );
}
