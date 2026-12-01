import { Link, useParams } from 'react-router-dom';
import type { HomeworkPayload } from '../../../shared/api';
import { useApi } from '../api/useApi';
import { Icon } from '../components/Icon';
import { HomeworkBlock } from '../components/learn/HomeworkBlock';
import { ErrorState, Loading } from '../components/State';
import { useTitle } from '../lib/dom';
import { Crumbs, HOMEWORK_KIND_LABEL, homeworkDocKey } from './CoursePage';
import './learn.css';
import { t } from '../lib/i18n';

/** Самостоятельная работа курса, не привязанная к уроку: итоговый проект и подобные. */
export default function HomeworkPage() {
  const { course: courseSlug, homework: homeworkSlug } = useParams();
  const { data, error, pending, reload } = useApi<{ homework: HomeworkPayload }>(`/api/courses/${courseSlug}/homework/${homeworkSlug}`);
  const info = data?.homework;
  useTitle(info ? `${info.title} — ${info.courseTitle} — ViperLab` : undefined);

  if (pending) return <Loading full label={t("Загружаем задание")} />;
  if (error || !info) {
    return (
      <div className="container learn-page learn-page--center">
        <ErrorState
          title={error?.status === 404 ? t('Задание не найдено') : t('Не удалось загрузить задание')}
          text={error?.status === 404 ? t('Возможно, адрес изменился. Все задания курса есть на его странице.') : error?.message}
          details={error?.errors}
          onRetry={error?.status === 404 ? undefined : reload}
        />
        <Link className="btn btn--ghost btn--sm" to={`/course/${courseSlug}`}>
          {t("К курсу")}
        </Link>
      </div>
    );
  }

  const kind = HOMEWORK_KIND_LABEL(info.slug);
  const coursePath = `/course/${info.courseSlug}`;

  return (
    <div className="learn-page">
      <div className="container">
        <Crumbs
          items={[
            { label: t('Роадмап'), to: '/' },
            { label: info.courseTitle, to: coursePath },
            { label: kind },
          ]}
        />
      </div>

      <div className="container learn-single">
        <HomeworkBlock homework={info} docKey={homeworkDocKey(info.courseSlug, null, info.slug)} eyebrow={kind} headingLevel={1} />

        <nav className="pager" aria-label={t("Дальше")}>
          <Link to={coursePath} className="pager__link pager__link--prev">
            <Icon name="arrowLeft" size={18} />
            <span>
              <span className="pager__label">{t("Назад")}</span>
              <span className="pager__title">{info.courseTitle}</span>
            </span>
          </Link>
          <Link to="/" className="pager__link pager__link--next">
            <span>
              <span className="pager__label">{t("На карту пути")}</span>
              <span className="pager__title">{t("Все курсы")}</span>
            </span>
            <Icon name="arrowRight" size={18} />
          </Link>
        </nav>
      </div>
    </div>
  );
}
