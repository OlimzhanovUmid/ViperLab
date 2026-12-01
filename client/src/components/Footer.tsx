import { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { SitePayload } from '../../../shared/api';
import { useApi } from '../api/useApi';
import { exportProgress, importProgress, resetAllProgress, useProgress } from '../lib/progress';
import { Logo } from './Logo';
import { Icon } from './Icon';
import './Footer.css';
import { t } from '../lib/i18n';

export function Footer() {
  const progress = useProgress();
  const navigate = useNavigate();
  const { data } = useApi<{ site: SitePayload }>('/api/site');
  const fileRef = useRef<HTMLInputElement>(null);
  const hasProgress = Object.keys(progress.lessons).length > 0 || Object.keys(progress.checks).length > 0;
  const site = data?.site;

  const onDownload = () => {
    const blob = new Blob([exportProgress()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'viperlab-progress.json';
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const onImport = async (file: File | undefined) => {
    if (!file) return;
    const text = await file.text();
    if (importProgress(text)) {
      navigate(0);
    } else {
      window.alert('Не удалось прочитать файл прогресса. Нужен JSON, который вы экспортировали ранее.');
    }
  };

  const onReset = () => {
    if (window.confirm(t('Сбросить весь прогресс: отмеченные уроки и чекбоксы домашек? Действие нельзя отменить.'))) {
      resetAllProgress();
      navigate(0);
    }
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo />
          <p className="footer__text">{site?.tagline ?? t('Бесплатные курсы по фронтенду для тех, кто хочет делать.')}</p>
          <p className="footer__text">{t("Уроки и домашние задания открыты всем, прогресс хранится в вашем браузере — регистрация не нужна.")}</p>
        </div>

        <nav className="footer__nav" aria-label={t("Ссылки в подвале")}>
          <p className="footer__heading">{t("Разделы")}</p>
          <Link to="/">{t("Роадмап")}</Link>
          <Link to="/#courses">{t("Курсы")}</Link>
          <Link to="/#how">{t("Как заниматься")}</Link>
        </nav>

        <div className="footer__nav">
          <p className="footer__heading">{t("Прогресс")}</p>
          <button type="button" onClick={onDownload} disabled={!hasProgress}>
            {t("Скачать файл")}
          </button>
          <button type="button" onClick={() => fileRef.current?.click()}>
            {t("Загрузить файл")}
          </button>
          <button type="button" className="footer__danger" onClick={onReset} disabled={!hasProgress}>
            {t("Сбросить всё")}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="sr-only"
            tabIndex={-1}
            aria-hidden="true"
            onChange={(event) => {
              void onImport(event.target.files?.[0]);
              event.target.value = '';
            }}
          />
        </div>

        {site && site.contacts.length > 0 ? (
          <nav className="footer__nav footer__nav--wide" aria-label={t("Обратная связь")}>
            <p className="footer__heading">{t("Обратная связь")}</p>
            {site.contacts.map((contact) => (
              <a key={contact.url} href={contact.url} target="_blank" rel="noopener noreferrer" className="footer__link">
                {contact.title}
                <Icon name="arrowUpRight" size={15} />
              </a>
            ))}
          </nav>
        ) : null}
      </div>
      <div className="container footer__meta">
        <span className="mono">
          © {new Date().getFullYear()} {site?.name ?? 'ViperLab'}
        </span>
        <span>{t("Уроки и задания — Markdown и JSON в папке content/.")}</span>
      </div>
    </footer>
  );
}
