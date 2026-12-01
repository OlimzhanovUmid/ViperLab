import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import './NotFound.css';
import { t } from '../lib/i18n';

export default function NotFoundPage() {
  return (
    <div className="container nf">
      <p className="nf__code mono">404</p>
      <h1>{t("Такой страницы нет")}</h1>
      <p className="nf__text">{t("Возможно, урок переименовали или в адресе опечатка. Вернитесь на карту и найдите нужный курс.")}</p>
      <Link className="btn btn--primary" to="/">
        <span>{t("На главную")}</span>
        <span className="btn__icon">
          <Icon name="arrowRight" size={18} />
        </span>
      </Link>
    </div>
  );
}
