import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { CourseSummary, RoadmapPayload } from '../../../shared/api';
import { useApi } from '../api/useApi';
import { Icon } from '../components/Icon';
import { TintChip } from '../components/Resources';
import { ErrorState, Loading, ProgressRing, Reveal } from '../components/State';
import { RoadmapCanvas } from '../components/roadmap/RoadmapCanvas';
import { assetUrl } from '../lib/assets';
import { countLabel, formatHours, LEVEL_LABEL, percent } from '../lib/format';
import { layoutRoadmap, MARKER_COLORS, type RoadmapLayout } from '../lib/layout';
import { useTheme } from '../lib/theme';
import { doneLessons, useProgress } from '../lib/progress';
import './Roadmap.css';
import { isUntranslated, t } from '../lib/i18n';

type ViewMode = 'canvas' | 'list';
const VIEW_KEY = 'viperlab.roadmap.view';

function readViewMode(): ViewMode {
  try {
    const saved = localStorage.getItem(VIEW_KEY);
    if (saved === 'canvas' || saved === 'list') return saved;
  } catch {
    // Хранилище недоступно — выбираем по ширине экрана.
  }
  return window.matchMedia('(max-width: 760px)').matches ? 'list' : 'canvas';
}

const isCourse = (item: { type: string }): item is { type: 'course'; id: string; course: CourseSummary } => item.type === 'course';

function ProgressRow({ course, value }: { course: CourseSummary; value: number }) {
  return (
    <li>
      <Link to={`/course/${course.slug}`} className="prow" aria-label={t('{title}: пройдено {percent}%', { title: course.title, percent: value })}>
        <TintChip tint={course.tint} icon={course.icon} size="sm" />
        <span className="prow__body">
          <span className="prow__top">
            <span className="prow__title">
              {course.title}
              {isUntranslated(course.lang) ? <span className="pill">RU</span> : null}
            </span>
            <span className="prow__value mono">{value}%</span>
          </span>
          <span className="bar" aria-hidden="true">
            <span className="bar__fill" style={{ width: `${value}%` }} />
          </span>
        </span>
      </Link>
    </li>
  );
}

function RoadmapList({ roadmap, layout }: { roadmap: RoadmapPayload; layout: RoadmapLayout }) {
  return (
    <ol className="rlist">
      {roadmap.stages.map((stage, index) => {
        const slugs = new Set(stage.items.filter(isCourse).map((item) => item.course.slug));
        const extras = roadmap.extras.filter((extra) => slugs.has(extra.attachTo));
        const courseOffset = roadmap.stages.slice(0, index).reduce((sum, item) => sum + item.items.filter(isCourse).length, 0);
        let seen = 0;
        return (
          <li key={stage.id} className="rlist__stage">
            <header className="rlist__head">
              <span className="stage__index mono" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="rlist__title">{stage.title}</h3>
                <p className="rlist__text">{stage.description}</p>
              </div>
            </header>
            <ol className="rlist__items">
              {stage.items.map((item) => {
                if (!isCourse(item)) {
                  return (
                    <li key={item.id} className="rlist__point">
                      <span className="mnode__icon" aria-hidden="true">
                        <Icon name="target" size={20} />
                      </span>
                      <div>
                        <p className="rlist__point-title">{item.title}</p>
                        {item.description ? <p className="rlist__point-text">{item.description}</p> : null}
                      </div>
                    </li>
                  );
                }
                seen += 1;
                const node = layout.nodes.find((candidate) => candidate.id === item.id);
                const value = node && node.data.kind === 'course' ? node.data.percent : 0;
                const number = courseOffset + seen;
                return (
                  <li key={item.id}>
                    <Link to={`/course/${item.course.slug}`} className="rrow" aria-label={t('Курс {number}. {title}. Пройдено {percent}%.', { number, title: item.course.title, percent: value })}>
                      <span className="rrow__index mono" aria-hidden="true">
                        {String(number).padStart(2, '0')}
                      </span>
                      <TintChip tint={item.course.tint} icon={item.course.icon} />
                      <span className="rrow__body">
                        <span className="rrow__title">
                          {item.course.title}
                          {isUntranslated(item.course.lang) ? <span className="pill">RU</span> : null}
                        </span>
                        <span className="rrow__tagline">{item.course.tagline}</span>
                        <span className="rrow__meta">
                          {countLabel(item.course.lessonCount, 'урок', 'урока', 'уроков')} ·{' '}
                          {countLabel(item.course.homeworkCount, 'домашка', 'домашки', 'домашек')}
                        </span>
                      </span>
                      <span className="rrow__side">
                        {value > 0 ? <span className="mono rrow__value">{value}%</span> : null}
                        <Icon name={value >= 100 ? 'checkCircle' : 'chevronRight'} size={20} />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
            {extras.length > 0 ? (
              <ul className="rlist__extras">
                {extras.map((extra) =>
                  extra.type === 'link' ? (
                    <li key={extra.id} className="rlist__extra">
                      <Icon name="book" size={17} />
                      <a href={extra.url} target="_blank" rel="noopener noreferrer">
                        {extra.title}
                        {extra.note ? <span className="rlist__extra-note"> — {extra.note}</span> : null}
                      </a>
                    </li>
                  ) : (
                    <li key={extra.id} className="rlist__extra rlist__extra--note">
                      <Icon name="bulb" size={17} />
                      <span>{extra.text}</span>
                    </li>
                  ),
                )}
              </ul>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

export default function RoadmapPage() {
  const { data, error, pending, reload } = useApi<RoadmapPayload>('/api/roadmap');
  const progress = useProgress();
  const location = useLocation();
  const [theme] = useTheme();
  const [view, setView] = useState<ViewMode>(readViewMode);

  const courses = useMemo(() => (data ? data.stages.flatMap((stage) => stage.items.filter(isCourse).map((item) => item.course)) : []), [data]);

  const coursePercent = useCallback(
    (slug: string) => {
      const course = courses.find((item) => item.slug === slug);
      return course ? percent(doneLessons(progress, slug), course.lessonCount) : 0;
    },
    [courses, progress],
  );

  const markerColors = MARKER_COLORS[theme];
  const layout = useMemo(
    () => (data ? layoutRoadmap(data, { coursePercent, markerColors }) : null),
    [data, coursePercent, markerColors],
  );
  const overall = data ? percent(courses.reduce((sum, course) => sum + Math.min(doneLessons(progress, course.slug), course.lessonCount), 0), data.stats.lessons) : 0;
  const nextCourse = courses.find((course) => coursePercent(course.slug) < 100) ?? courses[0];
  const lastStage = data?.stages[data.stages.length - 1];
  const finalPoint = lastStage?.items.find((item) => item.type === 'milestone');

  useEffect(() => {
    if (!data || !location.hash) return;
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [data, location.hash]);

  const changeView = (mode: ViewMode) => {
    setView(mode);
    try {
      localStorage.setItem(VIEW_KEY, mode);
    } catch {
      // Не критично.
    }
  };

  if (pending) return <Loading full label={t("Загружаем роадмап")} />;
  if (error || !data || !layout) {
    return (
      <div className="container section">
        <ErrorState
          title={error?.status === 503 ? t('Контент не прошёл проверку') : t('Не удалось загрузить роадмап')}
          text={error?.status === 503 ? t('Сервер запущен, но в папке content/ есть ошибки. Список ниже.') : error?.message}
          details={error?.errors}
          onRetry={reload}
        />
      </div>
    );
  }

  const { stats } = data;
  const hasProgress = overall > 0;
  const [firstHalf, secondHalf] = [courses.slice(0, Math.ceil(courses.length / 2)), courses.slice(Math.ceil(courses.length / 2))];

  return (
    <>
      <section className="hero">
        <div className="ambient" aria-hidden="true">
          <span className="ambient__blob ambient__blob--a" />
          <span className="ambient__blob ambient__blob--b" />
        </div>
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow eyebrow--dot">{t("Бесплатные курсы · без регистрации")}</p>
            <h1 className="hero__title">{data.title}</h1>
            <p className="hero__lede">{data.description}</p>
            <div className="hero__actions">
              {nextCourse ? (
                <Link className="btn btn--primary" to={`/course/${nextCourse.slug}`}>
                  <span>{hasProgress ? t('Продолжить путь') : t('Начать с «{title}»', { title: nextCourse.title })}</span>
                  <span className="btn__icon">
                    <Icon name="arrowRight" size={18} />
                  </span>
                </Link>
              ) : null}
              <a className="btn btn--ghost" href="#how">
                {t("Как заниматься")}
              </a>
            </div>
            <dl className="hero__stats">
              <div>
                <dt className="mono">{stats.courses}</dt>
                <dd>{countLabel(stats.courses, 'курс', 'курса', 'курсов')}</dd>
              </div>
              <div>
                <dt className="mono">{stats.lessons}</dt>
                <dd>{countLabel(stats.lessons, 'урок', 'урока', 'уроков')}</dd>
              </div>
              <div>
                <dt className="mono">{stats.homework}</dt>
                <dd>{countLabel(stats.homework, 'домашка', 'домашки', 'домашек')}</dd>
              </div>
              <div>
                <dt className="mono">{formatHours(stats.hours)}</dt>
                <dd>{t("практики и теории")}</dd>
              </div>
            </dl>
          </div>
          <figure className="hero__art">
            <picture>
              <source srcSet={assetUrl('mascot.webp')} type="image/webp" />
              <img src={assetUrl('mascot.jpg')} alt={t("Гадюка в белом халате и очках сидит за ноутбуком с кодом на экране")} width={1200} height={1200} />
            </picture>
          </figure>
        </div>
      </section>

      <section className="container section" aria-labelledby="progress-title">
        <div className="bezel">
          <div className="progress">
            <div className="progress__head">
              <h2 id="progress-title">{t("Ваш прогресс")}</h2>
              <p className="muted">{t("Отмечайте пройденные уроки и пункты домашек — всё сохраняется в этом браузере.")}</p>
            </div>
            <div className="progress__grid">
              <ul className="progress__list">
                {firstHalf.map((course) => (
                  <ProgressRow key={course.slug} course={course} value={coursePercent(course.slug)} />
                ))}
              </ul>
              <div className="progress__ring">
                <ProgressRing value={overall} size={172} stroke={11} label={`${overall}%`} />
                <p className="progress__ring-text">{hasProgress ? t('пути пройдено') : t('Путь ещё не начат')}</p>
              </div>
              <ul className="progress__list">
                {secondHalf.map((course) => (
                  <ProgressRow key={course.slug} course={course} value={coursePercent(course.slug)} />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="container section" aria-labelledby="map-title">
        <div className="section__head">
          <div>
            <p className="eyebrow">{t("Карта пути")}</p>
            <h2 id="map-title">
              {countLabel(data.stages.length, 'этап', 'этапа', 'этапов')}
              {finalPoint ? (
                <>
                  {' '}
                  {t('до точки «')}<span className="accent-text">{finalPoint.title}</span>{t('»')}
                </>
              ) : null}
            </h2>
          </div>
          <div className="segmented" role="group" aria-label={t("Вид роадмапа")}>
            <button type="button" aria-pressed={view === 'canvas'} onClick={() => changeView('canvas')}>
              <Icon name="map" size={17} />
              {t("Полотно")}
            </button>
            <button type="button" aria-pressed={view === 'list'} onClick={() => changeView('list')}>
              <Icon name="list" size={17} />
              {t("Списком")}
            </button>
          </div>
        </div>
        {view === 'canvas' ? (
          <>
            <RoadmapCanvas nodes={layout.nodes} edges={layout.edges} />
            <p className="map-hint muted">
              <Icon name="info" size={16} /> {t('Перетаскивайте полотно, чтобы двигаться по карте.')} <kbd>Ctrl</kbd> +{' '}
              {t('колесо — масштаб. Нажмите на курс, чтобы открыть его.')}
            </p>
          </>
        ) : (
          <RoadmapList roadmap={data} layout={layout} />
        )}
      </section>

      <section className="container section" id="courses" aria-labelledby="courses-title">
        <div className="section__head">
          <div>
            <p className="eyebrow">{t("Программа")}</p>
            <h2 id="courses-title">
              {countLabel(stats.courses, 'курс', 'курса', 'курсов')} — {t('по порядку, без перескакиваний')}
            </h2>
          </div>
        </div>
        <div className="course-grid">
          {courses.map((course, index) => (
            <Reveal key={course.slug} delay={(index % 4) * 60}>
              <Link to={`/course/${course.slug}`} className="ccard">
                <div className="ccard__top">
                  <TintChip tint={course.tint} icon={course.icon} />
                  <span className="pill">{t(LEVEL_LABEL[course.level])}</span>
                </div>
                <h3 className="ccard__title">
                  {course.title}
                  {isUntranslated(course.lang) ? <span className="pill">RU</span> : null}
                </h3>
                <p className="ccard__tagline">{course.tagline}</p>
                <p className="ccard__meta">
                  {countLabel(course.lessonCount, 'урок', 'урока', 'уроков')} · {countLabel(course.homeworkCount, 'домашка', 'домашки', 'домашек')} ·{' '}
                  {formatHours(course.hours)}
                </p>
                <span className="bar" aria-hidden="true">
                  <span className="bar__fill" style={{ width: `${coursePercent(course.slug)}%` }} />
                </span>
                <span className="ccard__go">
                  {coursePercent(course.slug) >= 100 ? t('Пройден') : coursePercent(course.slug) > 0 ? t('Продолжить') : t('Открыть курс')}
                  <Icon name="arrowRight" size={18} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container section" id="how" aria-labelledby="how-title">
        <div className="section__head">
          <div>
            <p className="eyebrow">{t("Как заниматься")}</p>
            <h2 id="how-title">{t("Три правила, которые работают")}</h2>
          </div>
        </div>
        <ol className="how">
          <li className="how__card">
            <span className="how__index mono">01</span>
            <h3>{t("Идите по этапам")}</h3>
            <p>{t("Каждый курс опирается на предыдущий. Не перескакивайте: если что-то забудется, вернитесь на карту и повторите урок.")}</p>
          </li>
          <li className="how__card">
            <span className="how__index mono">02</span>
            <h3>{t("Делайте домашки руками")}</h3>
            <p>{t("Урок без домашки — это прочитанное, а не умеемое. В каждом курсе есть задания и итоговый проект, который можно показать.")}</p>
          </li>
          <li className="how__card how__card--wide">
            <span className="how__index mono">03</span>
            <h3>{t("Нейросеть — ментор, а не автор")}</h3>
            <p>
              {t("Сначала напишите код сами. Застряли — попросите объяснить ошибку, показать похожий пример или проверить ваш вариант. Код, написанный за вас, не учит.")}
            </p>
          </li>
        </ol>
      </section>

      <section className="band">
        <div className="container band__inner">
          <div>
            <p className="eyebrow band__eyebrow">{t("Начало пути")}</p>
            <h2 className="band__title">{t("Готовы сделать первый шаг?")}</h2>
            <p className="band__text">{t("Уроки и домашние задания открыты всем. Прогресс отмечается в один клик и никуда не теряется.")}</p>
          </div>
          {nextCourse ? (
            <Link className="btn band__btn" to={`/course/${nextCourse.slug}`}>
              <span>{hasProgress ? t('Продолжить') : t('Открыть первый курс')}</span>
              <span className="btn__icon">
                <Icon name="arrowRight" size={18} />
              </span>
            </Link>
          ) : null}
        </div>
      </section>
    </>
  );
}
