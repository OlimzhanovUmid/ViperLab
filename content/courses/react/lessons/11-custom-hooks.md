---
title: "Пользовательские хуки, useRef, useMemo и useCallback"
duration: 45
summary: "Выносим повторяющуюся логику в свои хуки, учимся хранить данные между рендерами в useRef и оптимизируем вычисления и передачу функций с помощью useMemo и useCallback."
tags: [react, hooks, useref, usememo, usecallback]
resources:
  - type: docs
    title: "Переиспользование логики через свои хуки"
    url: "https://react.dev/learn/reusing-logic-with-custom-hooks"
    lang: en
    note: "Весь раздел: от двух компонентов с дублированием до собственного хука useFetch."
  - type: docs
    title: "useRef: справка"
    url: "https://react.dev/reference/react/useRef"
    lang: en
    note: "Разделы Usage: значение ref, доступ к DOM-элементу и содержимое, которое не нужно для рендера."
  - type: docs
    title: "useMemo: справка"
    url: "https://react.dev/reference/react/useMemo"
    lang: en
    note: "Разделы Usage: кеширование дорогих вычислений и пропуск повторного рендеринга, а раздел Pitfalls — почему это не оптимизация по умолчанию."
  - type: docs
    title: "useCallback: справка"
    url: "https://react.dev/reference/react/useCallback"
    lang: en
    note: "Разделы Usage: пропуск повторного рендеринга и обновление кешированных функций."
---

Вы знаете основные хуки, и в проекте появляются повторения: один и тот же запрос нужен двум компонентам, а карточки перерисовываются на каждое нажатие клавиши. Разберём, как выносить логику в свои хуки и когда действительно нужны `useRef`, `useMemo` и `useCallback`.

## Теория

### Пользовательский хук

Хук — это функция, имя которой начинается с `use`. Внутри она может вызывать другие хуки, а снаружи выглядит как обычная функция, которая возвращает готовые данные:

```jsx
function useFetch(url) {
  const [data, setData] = useState(null);
  useEffect(() => {
    // загрузка по адресу url
  }, [url]);
  return data;
}
```

Тот же `useFetch` теперь можно вызвать в любом компоненте. Правила хуков общие: вызывайте их только на верхнем уровне компонента или другого хука, не внутри условий, циклов и вложенных функций.

### useRef

`useRef` — это «коробка» с полем `current`, которая живёт между рендерами. В отличие от state, изменение `current` не вызывает рендер. Два главных применения:

- доступ к DOM-элементу через атрибут `ref`: фокус, прокрутка, измерение размеров;
- значение, которое нужно помнить между рендерами, но не показывать: идентификатор таймера, прошлое значение пропа.

```jsx
const inputRef = useRef(null);

useEffect(() => {
  inputRef.current.focus();
}, []);

<input ref={inputRef} />
```

### useMemo

`useMemo` запоминает результат вычисления между рендерами и пересчитывает его только при изменении зависимостей. Зависимости работают так же, как в `useEffect`: изменилась хотя бы одна — вычисление выполняется заново. Он нужен для действительно дорогих вычислений: фильтрации тысяч записей, сложной сортировки. На шести фильмах разницы не будет.

### useCallback

`useCallback` делает то же самое для функции: между рендерами остаётся та же функция, пока не изменятся зависимости. Это важно, когда функцию получает дочерний компонент, обёрнутый в `memo`: он сравнивает props и пропускает рендер, если ничего не изменилось. Без `useCallback` каждый рендер родителя создавал бы новую функцию, и `memo` не помогал бы.

:::warning Осторожно
`useMemo` и `useCallback` — не украшения по умолчанию. Сначала напишите без них, а оптимизируйте, только когда заметите тормоза.
:::

## Практика

1. Создайте папку `src/hooks` и файл `useFetch.js`. Хук забирает себе состояние и эффект из урока про побочные эффекты. Первая часть:

```js
import { useEffect, useState } from "react";

function useFetch(url) {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;
    setStatus("loading");

    const load = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Ошибка ${response.status}`);
        const json = await response.json();
        if (!ignore) {
          setData(json);
          setStatus("success");
        }
      } catch {
        if (!ignore) setStatus("error");
      }
    };
```

Вторая часть — запуск запроса, очистка и возврат значений:

```js
    load();

    return () => {
      ignore = true;
    };
  }, [url, attempt]);

  return { data, status, retry: () => setAttempt((current) => current + 1) };
}

export default useFetch;
```

2. Упростите `src/components/Reviews.jsx` до вызова хука и трёх вариантов разметки:

```jsx
import useFetch from "../hooks/useFetch";

function Reviews() {
  const { data, status, retry } = useFetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5",
  );

  if (status === "loading") return <p>Загружаем отзывы…</p>;
  if (status === "error") {
    return (
      <p>
        Не удалось загрузить отзывы.
        <button onClick={retry}>Повторить</button>
      </p>
    );
  }

  return (
    <section>
      <h2>Отзывы зрителей</h2>
      <ul>
        {data.map((review) => (
          <li key={review.id}>{review.title}</li>
        ))}
      </ul>
    </section>
  );
}

export default Reviews;
```

3. Создайте `src/components/SearchField.jsx`: при появлении на странице поле само получает фокус.

```jsx
import { useEffect, useRef } from "react";

function SearchField({ value, onChange }) {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleChange = (event) => onChange(event.target.value);

  return (
    <input
      ref={inputRef}
      value={value}
      onChange={handleChange}
      placeholder="Поиск по названию"
    />
  );
}

export default SearchField;
```

4. Соберите `src/App.jsx`. Форму на время уберём, чтобы сосредоточиться на хуках:

```jsx
import { useCallback, useMemo, useState } from "react";
import MovieList from "./components/MovieList";
import Reviews from "./components/Reviews";
import SearchField from "./components/SearchField";
import initialMovies from "./data/movies";

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [query, setQuery] = useState("");

  const visibleMovies = useMemo(() => {
    const text = query.trim().toLowerCase();
    return movies.filter((movie) => movie.title.toLowerCase().includes(text));
  }, [movies, query]);

  const handleDelete = useCallback((id) => {
    setMovies((current) => current.filter((movie) => movie.id !== id));
  }, []);

  return (
    <main>
      <h1>Каталог фильмов</h1>
      <SearchField value={query} onChange={setQuery} />
      <MovieList movies={visibleMovies} onDelete={handleDelete} />
      <Reviews />
    </main>
  );
}

export default App;
```

5. Оберните `MovieCard` в `memo`, чтобы карточка перерисовывалась только при изменении своих props:

```jsx
import { memo } from "react";
import Card from "./Card";

const MovieCard = memo(function MovieCard({ movie, onDelete }) {
  return (
    <Card title={movie.title} highlighted={movie.rating >= 8.6}>
      <p>
        {movie.genre} · {movie.year} · рейтинг {movie.rating}
      </p>
      <p>{movie.description}</p>
      <button onClick={() => onDelete(movie.id)}>Удалить</button>
    </Card>
  );
});

export default MovieCard;
```

6. Сохраните файлы. При загрузке фокус стоит в поле поиска, отзывы и удаление работают как раньше. Печатайте в поиске: карточки не перерисовываются, потому что их props не изменились. Проверить это можно в React DevTools, включив подсветку перерисовок.

:::task Потренируйся
Напишите хук `useLocalStorage(key, initialValue)`, который хранит состояние в `localStorage`. Чтение — ленивая инициализация `useState(() => ...)`, запись — эффект с зависимостью от значения.
:::

## Самопроверка

- [ ] Я создаю свой хук и понимаю, что его имя должно начинаться с `use`
- [ ] Я называю правила хуков и не нарушаю их
- [ ] Я использую `useRef` для доступа к DOM и для хранения значения без рендера
- [ ] Я объясняю, что делают `useMemo` и `useCallback` и когда они нужны
- [ ] Я применил `memo` к дочернему компоненту и знаю, когда он пропускает рендер
