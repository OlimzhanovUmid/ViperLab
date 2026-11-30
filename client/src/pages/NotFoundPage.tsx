import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import './NotFound.css';

export default function NotFoundPage() {
  return (
    <div className="container nf">
      <p className="nf__code mono">404</p>
      <h1>Такой страницы нет</h1>
      <p className="nf__text">Возможно, урок переименовали или в адресе опечатка. Вернитесь на карту и найдите нужный курс.</p>
      <Link className="btn btn--primary" to="/">
        <span>На главную</span>
        <span className="btn__icon">
          <Icon name="arrowRight" size={18} />
        </span>
      </Link>
    </div>
  );
}
