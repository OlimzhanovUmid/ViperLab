import { useCallback, useEffect, useState } from 'react';
import { Suspense, lazy } from 'react';
import { Outlet, useLocation, createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ensure } from './api/useApi';
import { DEFAULT_LANG, lang, t } from './lib/i18n';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Loading } from './components/State';
import { SearchDialog } from './components/SearchDialog';

const RoadmapPage = lazy(() => import('./pages/RoadmapPage'));
const CoursePage = lazy(() => import('./pages/CoursePage'));
const LessonPage = lazy(() => import('./pages/LessonPage'));
const HomeworkPage = lazy(() => import('./pages/HomeworkPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const RouteErrorPage = lazy(() => import('./pages/RouteErrorPage'));

/** Новая страница всегда открывается сверху; якорями (#id) занимаются сами страницы. */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  }, []);

  useEffect(() => {
    // Сбрасываем сразу, не дожидаясь данных: страница в состоянии загрузки короткая.
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function Shell() {
  const [searchOpen, setSearchOpen] = useState(false);
  const openSearch = useCallback(() => setSearchOpen(true), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const onSearchHover = useCallback(() => ensure('/api/search'), []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        {t('Перейти к содержимому')}
      </a>
      <ScrollManager />
      <Header onSearch={openSearch} onSearchHover={onSearchHover} />
      <main id="main">
        <Suspense fallback={<Loading full label={t('Загружаем страницу')} />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      {searchOpen ? <SearchDialog onClose={closeSearch} /> : null}
    </>
  );
}

// Язык — часть адреса: русский живёт в корне сайта, остальные языки — в /<код>/ (узбекский в /uz/).
// На GitHub Pages к этому добавляется базовый путь сборки: /ViperLab/uz/.
const basename = lang === DEFAULT_LANG ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}${lang}`;

const router = createBrowserRouter(
  [
    {
      element: <Shell />,
      // Ошибка в любой части страницы показывает экран в стиле сайта, а не системную заглушку.
      errorElement: (
        <Suspense fallback={<Loading full label={t('Загружаем')} />}>
          <RouteErrorPage />
        </Suspense>
      ),
      children: [
        { path: '/', element: <RoadmapPage /> },
        { path: '/course/:course', element: <CoursePage /> },
        { path: '/course/:course/homework/:homework', element: <HomeworkPage /> },
        { path: '/course/:course/:lesson', element: <LessonPage /> },
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ],
  { basename },
);

export function App() {
  return <RouterProvider router={router} />;
}
