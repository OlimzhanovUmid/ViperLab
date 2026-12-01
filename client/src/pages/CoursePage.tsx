import { Link, useParams } from 'react-router-dom';
import type { CoursePayload } from '../../../shared/api';
import { useApi } from '../api/useApi';
import { Icon } from '../components/Icon';
import { ResourceList, TintChip } from '../components/Resources';
import { ErrorState, Loading, ProgressRing } from '../components/State';
import { countLabel, DIFFICULTY_LABEL, formatHours, formatMinutes, LEVEL_LABEL, percent } from '../lib/format';
import { useTitle } from '../lib/dom';
import { clearCourseProgress, isLessonDone, useProgress } from '../lib/progress';
import './learn.css';
import { isUntranslated, t } from '../lib/i18n';

export function Crumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav className="crumbs" aria-label={t("Хлебные крошки")}>
      <ol>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`}>
            {item.to ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export const HOMEWORK_KIND_LABEL = (slug: string) => (slug === 'project' ? t('Итоговый проект') : t('Самостоятельная работа'));

export const homeworkDocKey = (courseSlug: string, lessonSlug: string | null, homeworkSlug: string): string =>
  lessonSlug ? `${courseSlug}/${lessonSlug}:homework` : `${courseSlug}/homework/${homeworkSlug}:homework`;

export default function CoursePage() {
  const { course: courseSlug } = useParams();
  const { data, error, pending, reload } = useApi<{ course: CoursePayload }>(`/api/courses/${courseSlug}`);
  const progress = useProgress();
  const info = data?.course;
  useTitle(info ? `${info.title} — ViperLab` : undefined);

  const done = info ? info.lessons.filter((lesson) => isLessonDone(progress, info.slug, lesson.slug)).length : 0;
  const value = info ? percent(done, info.lessonCount) : 0;
  const nextLesson = info?.lessons.find((lesson) => !isLessonDone(progress, info.slug, lesson.slug)) ?? info?.lessons[0];
  const hasAnyProgress = info
    ? done > 0 ||
      info.lessons.some((lesson) => Boolean(progress.checks[`${info.slug}/${lesson.slug}:homework`])) ||
      info.homework.some((item) => Boolean(progress.checks[homeworkDocKey(info.slug, null, item.slug)]))
    : false;

  if (pending) return <Loading full label={t("Загружаем курс")} />;
  if (error || !info) {
    return (
      <div className="container learn-page learn-page--center">
        <ErrorState
          title={error?.status === 404 ? t('Курс не найден') : t('Не удалось загрузить курс')}
          text={error?.status === 404 ? t('Возможно, адрес изменился. На карте курсов есть все доступные курсы.') : error?.message}
          details={error?.errors}
          onRetry={error?.status === 404 ? undefined : reload}
        />
        <Link className="btn btn--ghost btn--sm" to="/">
          {t("Вернуться на карту")}
        </Link>
      </div>
    );
  }

  const reset = () => {
    if (window.confirm(t('Сбросить прогресс курса «{title}»: отмеченные уроки и чекбоксы?', { title: info.title }))) clearCourseProgress(info.slug);
  };

  return (
    <div className="learn-page">
      <div className="container">
        <Crumbs items={[{ label: t('Роадмап'), to: '/' }, { label: info.title }]} />
      </div>

      <header className="container">
        <div className={`course-hero course-hero--${info.tint}`}>
          <div className="course-hero__main">
            <div className="course-hero__badges">
              <TintChip tint={info.tint} icon={info.icon} size="lg" />
              <span className="pill">{t(LEVEL_LABEL[info.level])}</span>
              {value >= 100 ? <span className="pill pill--accent">{t("Курс пройден")}</span> : null}
            </div>
            <h1>
              {info.title}
              {isUntranslated(info.lang) ? <span className="pill">RU</span> : null}
            </h1>
            <p className="course-hero__lede">{info.description}</p>
            <ul className="course-hero__meta" aria-label={t("Курс в цифрах")}>
              <li>
                <Icon name="course" size={18} />
                {countLabel(info.lessonCount, 'урок', 'урока', 'уроков')}
              </li>
              <li>
                <Icon name="checkCircle" size={18} />
                {countLabel(info.homeworkCount, 'домашка', 'домашки', 'домашек')}
              </li>
              <li>
                <Icon name="clock" size={18} />
                {formatHours(info.hours)}
              </li>
            </ul>
            <div className="course-hero__actions">
              {nextLesson ? (
                <Link className="btn btn--primary" to={`/course/${info.slug}/${nextLesson.slug}`}>
                  <span>
                    {t(done > 0 ? 'Продолжить с урока {number}' : 'Начать с урока {number}', {
                      number: String(nextLesson.number).padStart(2, '0'),
                    })}
                  </span>
                  <span className="btn__icon">
                    <Icon name="arrowRight" size={18} />
                  </span>
                </Link>
              ) : null}
            </div>
          </div>

          <div className="course-hero__side">
            <div className="course-hero__ring">
              <ProgressRing value={value} size={128} stroke={10} label={`${value}%`} />
              <p>
                {t('{done} из {total}', { done: countLabel(done, 'урок', 'урока', 'уроков'), total: info.lessonCount })}
              </p>
            </div>
            {info.youWillBuild.length > 0 ? (
              <div className="course-hero__build">
                <p className="eyebrow">{t("Что получится в руках")}</p>
                <ul>
                  {info.youWillBuild.map((item) => (
                    <li key={item}>
                      <Icon name="check" size={17} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </header>

      <div className="container learn-layout">
        <section className="learn-main" aria-labelledby="lessons-title">
          <h2 id="lessons-title">{t("Уроки")}</h2>
          <ol className="lessons">
            {info.lessons.map((lesson) => {
              const lessonDone = isLessonDone(progress, info.slug, lesson.slug);
              return (
                <li key={lesson.slug}>
                  <Link to={`/course/${info.slug}/${lesson.slug}`} className="lrow" data-done={lessonDone || undefined}>
                    <span className="lrow__index mono" aria-hidden="true">
                      {String(lesson.number).padStart(2, '0')}
                    </span>
                    <span className="lrow__body">
                      <span className="lrow__title">
                        {lesson.title}
                        {isUntranslated(lesson.lang) ? <span className="pill">RU</span> : null}
                      </span>
                      <span className="lrow__summary">{lesson.summary}</span>
                      <span className="lrow__meta">
                        <span>
                          <Icon name="clock" size={15} />
                          {formatMinutes(lesson.duration)}
                        </span>
                        {lesson.hasHomework ? (
                          <span>
                            <Icon name="checkCircle" size={15} />
                            {t("домашка")}
                          </span>
                        ) : null}
                      </span>
                    </span>
                    <span className="lrow__state" aria-hidden="true">
                      {lessonDone ? <Icon name="checkCircle" size={22} /> : <Icon name="chevronRight" size={20} />}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>

        <aside className="learn-aside">
          {info.homework.map((item) => (
            <Link key={item.slug} to={`/course/${info.slug}/homework/${item.slug}`} className="aside-card aside-card--project">
              <p className="eyebrow">{HOMEWORK_KIND_LABEL(item.slug)}</p>
              <span className="aside-card__title">
                {item.title}
                {isUntranslated(item.lang) ? <span className="pill">RU</span> : null}
              </span>
              {item.summary ? <span className="aside-card__text">{item.summary}</span> : null}
              <span className="aside-card__meta">
                {formatMinutes(item.estimate)} · {t(DIFFICULTY_LABEL[item.difficulty])}
              </span>
              <span className="aside-card__go">
                {t("Открыть")}
                <Icon name="arrowRight" size={16} />
              </span>
            </Link>
          ))}
          {info.resources.length > 0 ? (
            <section className="aside-card" aria-labelledby="course-resources-title">
              <h2 id="course-resources-title" className="aside-card__heading">
                {t("Материалы курса")}
              </h2>
              <ResourceList resources={info.resources} />
            </section>
          ) : null}
          {hasAnyProgress ? (
            <button type="button" className="btn btn--ghost btn--sm learn-reset" onClick={reset}>
              <Icon name="reset" size={16} />
              {t("Сбросить прогресс курса")}
            </button>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
