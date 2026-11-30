import { Link, isRouteErrorResponse, useRouteError } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Logo } from '../components/Logo';
import './RouteError.css';

/** Экран ошибки маршрута: заменяет системную заглушку React Router на страницу в стиле сайта. */
export default function RouteErrorPage() {
  const error = useRouteError();
  const status = isRouteErrorResponse(error) ? error.status : undefined;
  const title = status === 404 ? 'Страница не найдена' : status === 503 ? 'Контент временно недоступен' : 'Что-то пошло не так';
  const text =
    status === 404
      ? 'Возможно, урок переименовали или в адресе опечатка.'
      : status === 503
        ? 'Сервер запущен, но папка content/ пока не проходит проверку. Загляните в терминал сервера: там перечислены ошибки.'
        : 'Попробуйте перезагрузить страницу. Если не поможет, вернитесь на карту и откройте нужный курс заново.';

  return (
    <div className="route-error">
      <div className="container route-error__inner">
        <Logo />
        <p className="eyebrow route-error__code">{status ?? 'Ошибка'}</p>
        <h1>{title}</h1>
        <p className="route-error__text">{text}</p>
        <div className="route-error__actions">
          <button type="button" className="btn btn--primary" onClick={() => window.location.reload()}>
            <span>Перезагрузить</span>
            <span className="btn__icon" aria-hidden="true">
              <Icon name="reset" size={18} />
            </span>
          </button>
          <Link className="btn btn--ghost" to="/">
            На главную
          </Link>
        </div>
        {import.meta.env.DEV && error instanceof Error ? (
          <pre className="route-error__stack">
            <code>{error.stack ?? error.message}</code>
          </pre>
        ) : null}
      </div>
    </div>
  );
}
