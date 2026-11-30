---
title: "Навигация: React Router, маршруты, Link, параметры и страница 404"
duration: 50
summary: "Превращаем каталог в многостраничное приложение: настраиваем React Router, создаём маршруты и общий макет, страницу фильма по параметру и страницу 404."
tags: [react, react-router, маршрутизация, spa]
resources:
  - type: docs
    title: "Установка React Router"
    url: "https://reactrouter.com/start/declarative/installation"
    lang: en
    note: "Разделы про установку пакета и подключение в приложение для декларативного режима."
  - type: docs
    title: "Outlet: справка"
    url: "https://reactrouter.com/api/components/Outlet"
    lang: en
    note: "Разделы Usage: как вложенные маршруты рисуются внутри родительского."
  - type: docs
    title: "NavLink: справка"
    url: "https://reactrouter.com/api/components/NavLink"
    lang: en
    note: "Раздел про className и функцию с isActive: она нужна для подсветки активного пункта."
  - type: docs
    title: "useParams: справка"
    url: "https://reactrouter.com/api/hooks/useParams"
    lang: en
    note: "Разделы Usage: чтение параметров маршрута. Обратите внимание, что параметры приходят строками."
---

Наш каталог живёт на одном экране, а настоящее приложение — это несколько страниц: список, страница фильма, избранное. Адрес при этом должен меняться, чтобы ссылкой можно было поделиться. Эту задачу решает React Router — стандартная библиотека маршрутизации для React.

## Теория

### Маршрутизация на клиенте

В одностраничном приложении сервер отдаёт один и тот же HTML, а браузер не перезагружается. Маршрутизатор следит за адресной строкой и показывает тот компонент, который соответствует адресу. Такой адрес, как `/movies/3`, называют маршрутом, а число `3` — параметром маршрута.

### Установка и подключение

```bash
npm install react-router
```

В седьмой версии пакет называется `react-router`, а для классического сайта используют декларативный режим. Компонент `BrowserRouter` оборачивает всё приложение и связывает маршруты с адресной строкой.

### Маршруты и вложение

Маршруты описывают декларативно, вложением:

```jsx
<Routes>
  <Route path="/" element={<Layout />}>
    <Route index element={<HomePage />} />
    <Route path="movies/:id" element={<MoviePage />} />
  </Route>
</Routes>
```

`Routes` выбирает один маршрут, который совпал с адресом. Дочерние маршруты рисуются там, где в `Layout` стоит `<Outlet />`: шапка и меню общие для всех страниц, а меняется только содержимое. `index` — маршрут для самого `/`. Запись `path="*"` ловит любой адрес, для которого маршрута нет.

### Link, NavLink и параметры

Обычный тег `<a>` перезагружает страницу, поэтому в React Router используют `Link`:

```jsx
<Link to={`/movies/${movie.id}`}>Подробнее</Link>
```

`NavLink` — та же ссылка, но она знает, активна ли сейчас, и подходит для меню. Параметр из адреса достают хуком:

```jsx
const { id } = useParams();
const movie = movies.find((item) => item.id === Number(id));
```

Параметры всегда приходят строками, поэтому их приводят к числу.

:::note Запомни
Переходы бывают не только по ссылкам. Хук `useNavigate` позволяет перейти программно: после удаления фильма — `navigate("/")`, на шаг назад — `navigate(-1)`.
:::

## Практика

1. Установите библиотеку. Сервер разработки перезапускать не нужно.

```bash title="Терминал"
npm install react-router
```

2. В `src/main.jsx` оберните `App` в `BrowserRouter`:

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
```

3. Создайте `src/components/Layout.jsx` — общую рамку со шапкой и меню:

```jsx
import { NavLink, Outlet } from "react-router";

const linkClass = ({ isActive }) => (isActive ? "link link--active" : "link");

function Layout() {
  return (
    <>
      <header className="header">
        <NavLink to="/" className="logo">
          ViperLab Movies
        </NavLink>
        <nav>
          <NavLink to="/" end className={linkClass}>
            Каталог
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            О проекте
          </NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
```

4. Добавьте стили шапки в конец `src/index.css`:

```css
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  border-bottom: 1px solid #2d3742;
}

.header a {
  color: #e6e6e6;
  text-decoration: none;
}

.header nav a {
  margin-left: 16px;
}

.logo {
  color: #f5c518;
  font-weight: 700;
}

.link--active {
  color: #f5c518;
}
```

5. Создайте папку `src/pages`, а в ней `HomePage.jsx`. Здесь живёт всё, что было в `App`: форма и список. Данные приходят через props.

```jsx
import MovieForm from "../components/MovieForm";
import MovieList from "../components/MovieList";

function HomePage({ movies, onAdd }) {
  return (
    <>
      <h1>Каталог фильмов · {movies.length}</h1>
      <MovieForm onAdd={onAdd} />
      <MovieList movies={movies} />
    </>
  );
}

export default HomePage;
```

6. Упростите `src/components/MovieList.jsx`: удалять фильмы будем на странице фильма, поэтому колбэк списку больше не нужен.

```jsx
import MovieCard from "./MovieCard";

function MovieList({ movies }) {
  if (movies.length === 0) {
    return <p>В каталоге пока нет фильмов</p>;
  }

  return (
    <div className="grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default MovieList;
```

7. Добавьте `src/pages/MoviePage.jsx`. Она находит фильм по параметру, а если его нет — показывает сообщение:

```jsx
import { Link, useParams, useNavigate } from "react-router";

function MoviePage({ movies, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find((item) => item.id === Number(id));

  if (!movie) {
    return (
      <p>
        Фильм не найден. <Link to="/">Вернуться в каталог</Link>
      </p>
    );
  }

  const handleDelete = () => {
    onDelete(movie.id);
    navigate("/");
  };
```

Продолжение — разметка страницы:

```jsx
  return (
    <article>
      <h1>{movie.title}</h1>
      <p>
        {movie.genre} · {movie.year} · рейтинг {movie.rating}
      </p>
      <p>{movie.description}</p>
      <button onClick={handleDelete}>Удалить фильм</button>
      <Link to="/">Назад в каталог</Link>
    </article>
  );
}

export default MoviePage;
```

8. Добавьте две короткие страницы — `src/pages/AboutPage.jsx` и `src/pages/NotFoundPage.jsx`:

```jsx
function AboutPage() {
  return (
    <>
      <h1>О проекте</h1>
      <p>Учебный каталог фильмов курса React для ViperLab.</p>
    </>
  );
}

export default AboutPage;
```

```jsx
function NotFoundPage() {
  return <h1>404 — такой страницы нет</h1>;
}

export default NotFoundPage;
```

9. Опишите маршруты в `src/App.jsx`. Состояние фильмов остаётся здесь и уходит страницам через props:

```jsx
import { useState } from "react";
import { Route, Routes } from "react-router";
import Layout from "./components/Layout";
import AboutPage from "./pages/AboutPage";
import HomePage from "./pages/HomePage";
import MoviePage from "./pages/MoviePage";
import NotFoundPage from "./pages/NotFoundPage";
import initialMovies from "./data/movies";

function App() {
  const [movies, setMovies] = useState(initialMovies);

  const handleAdd = (movie) => {
    const nextId = Math.max(...movies.map((item) => item.id), 0) + 1;
    setMovies([...movies, { ...movie, id: nextId }]);
  };

  const handleDelete = (id) => {
    setMovies(movies.filter((item) => item.id !== id));
  };
```

Продолжение — дерево маршрутов:

```jsx
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage movies={movies} onAdd={handleAdd} />} />
        <Route path="about" element={<AboutPage />} />
        <Route
          path="movies/:id"
          element={<MoviePage movies={movies} onDelete={handleDelete} />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
```

10. В `src/components/MovieCard.jsx` замените кнопку удаления ссылкой на страницу фильма:

```jsx
import { Link } from "react-router";
import Card from "./Card";

function MovieCard({ movie }) {
  return (
    <Card title={movie.title} highlighted={movie.rating >= 8.6}>
      <p>
        {movie.genre} · {movie.year} · рейтинг {movie.rating}
      </p>
      <Link to={`/movies/${movie.id}`}>Подробнее</Link>
    </Card>
  );
}

export default MovieCard;
```

11. Сохраните файлы и проверьте. Нажмите «Подробнее» — адрес сменится на `/movies/1`, откроется страница фильма. Введите `/movies/99` — увидите сообщение, а `/hello` — страницу 404.

:::task Потренируйся
Добавьте на главную страницу под списком ссылку «Случайный фильм»: выберите фильм из массива через `movies[Math.floor(Math.random() * movies.length)]` и передайте его `id` в `Link`.
:::

## Самопроверка

- [ ] Я объясняю, как маршрутизация работает в одностраничном приложении
- [ ] Я описываю маршруты, вкладываю их и использую `Outlet` в родителе
- [ ] Я перехожу по страницам через `Link` и `NavLink` без перезагрузки
- [ ] Я читаю параметр маршрута через `useParams` и нахожу по нему данные
- [ ] Я сделал страницу 404 и переход через `useNavigate`
