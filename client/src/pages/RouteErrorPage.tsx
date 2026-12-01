import { Link, isRouteErrorResponse, useRouteError } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Logo } from '../components/Logo';
import './RouteError.css';
import { t } from '../lib/i18n';

/** Экран ошибки маршрута: заменяет системную заглушку React Router на страницу в стиле сайта. */
export default function RouteErrorPage() {
  const error = useRouteError();
  const status = isRouteErrorResponse(error) ? error.status : undefined;
  const title = status === 404 ? t('Страница не найдена') : status === 503 ? t('Контент временно недоступен') : t('Что-то пошло не так');
  const text =
    status === 404
      ? t('Возможно, урок переименовали или в адресе опечатка.')
      : status === 503
        ? t('Сервер запущен, но папка content/ пока не проходит проверку. Загляните в терминал сервера: там перечислены ошибки.')
        : t('Попробуйте перезагрузить страницу. Если не поможет, вернитесь на карту и откройте нужный курс заново.');

  return (
    <div className="route-error">
      <div className="container route-error__inner">
        <Logo />
        <p className="eyebrow route-error__code">{status ?? t('Ошибка')}</p>
        <h1>{title}</h1>
        <p className="route-error__text">{text}</p>
        <div className="route-error__actions">
          <button type="button" className="btn btn--primary" onClick={() => window.location.reload()}>
            <span>{t("Перезагрузить")}</span>
            <span className="btn__icon" aria-hidden="true">
              <Icon name="reset" size={18} />
            </span>
          </button>
          <Link className="btn btn--ghost" to="/">
            {t("На главную")}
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
