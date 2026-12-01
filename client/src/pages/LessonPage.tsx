import { useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import type { CoursePayload, LessonPayload } from '../../../shared/api';
import { useApi } from '../api/useApi';
import { Icon } from '../components/Icon';
import { ResourceList } from '../components/Resources';
import { HomeworkBlock } from '../components/learn/HomeworkBlock';
import LazyMarkdown from '../components/markdown/LazyMarkdown';
import { ErrorState, Loading } from '../components/State';
import { formatMinutes } from '../lib/format';
import { useHashScroll, useTitle } from '../lib/dom';
import { headingsOf } from '../lib/markdown';
import { isLessonDone, toggleLesson, useProgress } from '../lib/progress';
import { Crumbs, homeworkDocKey } from './CoursePage';
import './learn.css';
import { isUntranslated, t } from '../lib/i18n';

export default function LessonPage() {
  const { course: courseSlug, lesson: lessonSlug } = useParams();
  const { data, error, pending, reload } = useApi<{ lesson: LessonPayload }>(`/api/courses/${courseSlug}/lessons/${lessonSlug}`);
  const course = useApi<{ course: CoursePayload }>(`/api/courses/${courseSlug}`);
  const progress = useProgress();
  const location = useLocation();
  const [navOpen, setNavOpen] = useState(false);
  const info = data?.lesson;
  useTitle(info ? `${info.title} — ${info.courseTitle} — ViperLab` : undefined);
  useHashScroll(location.hash, Boolean(info));
  const headings = useMemo(() => (info ? headingsOf(info.body) : []), [info]);
  const done = info ? isLessonDone(progress, info.courseSlug, info.slug) : false;

  if (pending) return <Loading full label={t("Загружаем урок")} />;
  if (error || !info) {
    return (
      <div className="container learn-page learn-page--center">
        <ErrorState
          title={error?.status === 404 ? t('Урок не найден') : t('Не удалось загрузить урок')}
          text={error?.status === 404 ? t('Возможно, урок переименовали или в адресе опечатка.') : error?.message}
          details={error?.errors}
          onRetry={error?.status === 404 ? undefined : reload}
        />
        <Link className="btn btn--ghost btn--sm" to={`/course/${courseSlug}`}>
          {t("К курсу")}
        </Link>
      </div>
    );
  }

  const coursePath = `/course/${info.courseSlug}`;
  const lessons = course.data?.course.lessons ?? [];
  const resourcesId = 'materials';

  return (
    <div className="lesson-page">
      <div className="container">
        <Crumbs
          items={[
            { label: t('Роадмап'), to: '/' },
            { label: info.courseTitle, to: coursePath },
            { label: t('Урок {number}', { number: String(info.number).padStart(2, '0') }) },
          ]}
        />
      </div>

      <div className="container lesson-layout">
        <aside className="lesson-nav" data-open={navOpen || undefined}>
          <button
            type="button"
            className="lesson-nav__toggle"
            aria-expanded={navOpen}
            onClick={() => setNavOpen((open) => !open)}
          >
            <Icon name="list" size={18} />
            {t("Уроки курса")}
            <span className="mono lesson-nav__count">
              {lessons.filter((lesson) => isLessonDone(progress, info.courseSlug, lesson.slug)).length}/{lessons.length || '…'}
            </span>
            <Icon name="chevronDown" size={18} className="lesson-nav__chevron" />
          </button>
          <nav className="lesson-nav__panel" aria-label={t("Уроки курса")}>
            <ol>
              {lessons.map((lesson) => {
                const lessonDone = isLessonDone(progress, info.courseSlug, lesson.slug);
                return (
                  <li key={lesson.slug}>
                    <Link
                      to={`${coursePath}/${lesson.slug}`}
                      className="lesson-nav__item"
                      aria-current={lesson.slug === info.slug ? 'page' : undefined}
                      data-done={lessonDone || undefined}
                      onClick={() => setNavOpen(false)}
                    >
                      <span className="mono lesson-nav__num" aria-hidden="true">
                        {lessonDone ? <Icon name="check" size={14} /> : String(lesson.number).padStart(2, '0')}
                      </span>
                      <span className="lesson-nav__title">{lesson.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </nav>
        </aside>

        <article className="lesson">
          <header className="lesson__head">
            <p className="eyebrow">
              {t('Урок {number}', { number: String(info.number).padStart(2, '0') })} · {formatMinutes(info.duration)}
            </p>
            <h1 className="lesson__title">{info.title}</h1>
            <p className="lesson__summary">{info.summary}</p>
            {isUntranslated(info.lang) ? (
              <p className="lesson__summary">{t('Этот урок ещё не переведён — показан русский текст.')}</p>
            ) : null}
            {info.tags.length > 0 ? (
              <ul className="lesson__tags" aria-label={t("Теги")}>
                {info.tags.map((tag) => (
                  <li key={tag} className="pill">
                    {tag}
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="lesson__actions">
              <button
                type="button"
                className={`btn ${done ? 'btn--soft' : 'btn--primary'}`}
                aria-pressed={done}
                onClick={() => toggleLesson(info.courseSlug, info.slug)}
              >
                <span className="btn__icon" aria-hidden="true">
                  <Icon name={done ? 'check' : 'checkCircle'} size={18} />
                </span>
                <span>{done ? t('Урок пройден') : t('Отметить пройденным')}</span>
              </button>
              {info.homework ? (
                <a className="btn btn--ghost" href="#homework">
                  <Icon name="checkCircle" size={18} />
                  {t("Домашнее задание")}
                </a>
              ) : null}
            </div>
          </header>

          <LazyMarkdown source={info.body} docKey={`${info.courseSlug}/${info.slug}`} />

          {info.resources.length > 0 ? (
            <section id={resourcesId} className="lesson__resources" aria-labelledby="materials-title">
              <h2 id="materials-title">{t("Материалы к уроку")}</h2>
              <ResourceList resources={info.resources} />
            </section>
          ) : null}

          {info.homework ? (
            <section id="homework" className="lesson__homework" aria-label={t("Домашнее задание")}>
              <HomeworkBlock homework={info.homework} docKey={homeworkDocKey(info.courseSlug, info.slug, info.homework.slug)} />
            </section>
          ) : null}

          <nav className="pager" aria-label={t("Соседние уроки")}>
            {info.prev ? (
              <Link to={`${coursePath}/${info.prev.slug}`} className="pager__link pager__link--prev">
                <Icon name="arrowLeft" size={18} />
                <span>
                  <span className="pager__label">{t("Предыдущий урок")}</span>
                  <span className="pager__title">{info.prev.title}</span>
                </span>
              </Link>
            ) : (
              <Link to={coursePath} className="pager__link pager__link--prev">
                <Icon name="arrowLeft" size={18} />
                <span>
                  <span className="pager__label">{t("К курсу")}</span>
                  <span className="pager__title">{info.courseTitle}</span>
                </span>
              </Link>
            )}
            {info.next ? (
              <Link to={`${coursePath}/${info.next.slug}`} className="pager__link pager__link--next">
                <span>
                  <span className="pager__label">{t("Следующий урок")}</span>
                  <span className="pager__title">{info.next.title}</span>
                </span>
                <Icon name="arrowRight" size={18} />
              </Link>
            ) : info.homework ? (
              <a href="#homework" className="pager__link pager__link--next">
                <span>
                  <span className="pager__label">{t("Это последний урок")}</span>
                  <span className="pager__title">{t("Домашнее задание")}</span>
                </span>
                <Icon name="arrowRight" size={18} />
              </a>
            ) : (
              <Link to="/" className="pager__link pager__link--next">
                <span>
                  <span className="pager__label">{t("Курс завершён")}</span>
                  <span className="pager__title">{t("Вернуться на карту")}</span>
                </span>
                <Icon name="arrowRight" size={18} />
              </Link>
            )}
          </nav>
        </article>

        <aside className="toc" aria-label={t("Содержание урока")}>
          <p className="toc__title">{t("В уроке")}</p>
          <ol>
            {headings.map((heading) => (
              <li key={heading.id} className={heading.level === 3 ? 'is-sub' : undefined}>
                <a href={`#${heading.id}`}>{heading.text}</a>
              </li>
            ))}
            {info.resources.length > 0 ? (
              <li>
                <a href={`#${resourcesId}`}>{t("Материалы")}</a>
              </li>
            ) : null}
            {info.homework ? (
              <li>
                <a href="#homework">{t("Домашнее задание")}</a>
              </li>
            ) : null}
          </ol>
        </aside>
      </div>
    </div>
  );
}
