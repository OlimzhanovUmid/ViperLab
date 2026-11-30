---
title: "Общее состояние: поднимаем state и передаём колбэки вниз"
duration: 45
summary: "Учимся делать так, чтобы форма и список работали вместе: храним состояние в общем родителе, передаём данные и колбэки через props и обновляем список."
tags: [react, state, lifting, props]
resources:
  - type: docs
    title: "Общее состояние компонентов"
    url: "https://react.dev/learn/sharing-state-between-components"
    lang: en
    note: "Весь раздел на примере аккордеона: поднимаем state и передаём колбэки. Пример другой, приём тот же."
  - type: docs
    title: "Состояние: память компонента"
    url: "https://react.dev/learn/state-a-components-memory"
    lang: en
    note: "Повторите разделы про обновление объектов и массивов в state."
  - type: docs
    title: "Управление состоянием"
    url: "https://react.dev/learn/managing-state"
    lang: en
    note: "Разделы про структуру state и принцип «не дублируйте состояние»."
---

В прошлом уроке форма умеет проверять данные, но добавленный фильм исчезает: список о нём не знает. Форма и список — соседи, и у каждого своё состояние. Исправить это можно одним приёмом: поднять состояние в общего родителя.

## Теория

### Проблема соседей

Данные в React текут вниз через props. Дочерний компонент не может изменить состояние родителя или брата — только попросить его об этом. Если двум компонентам нужны одни данные, их хранят в ближайшем общем родителе. Это называется «поднять состояние».

Представьте, что список живёт в `MovieList`, а форма хочет добавить фильм. Записать его в чужое состояние она не может, а копия массива внутри формы сразу разошлась бы с оригиналом.

### Данные вниз, события вверх

Родитель хранит массив фильмов и передаёт детям через props:

- списку — сами фильмы;
- форме — функцию `onAdd`, которую та вызовет с новым фильмом;
- карточке — функцию `onDelete`.

Функцию, которую передают ребёнку, чтобы он сообщил о чём-то, называют колбэком. Ребёнок ничего не знает о состоянии родителя: он просто вызывает `onAdd(movie)`.

### Правила обновления

Список обновляют только новыми массивами: добавление — `[...movies, movie]`, удаление — `movies.filter(...)`. Идентификатор нового фильма считают как максимум существующих плюс один — так ключи остаются уникальными.

:::note Запомни
Если состояние нужно одному компоненту — храните его там. Поднимайте только то, что действительно нужно нескольким. Поднятое состояние нельзя дублировать в детях: иначе данные разойдутся.
:::

### Поток данных в одну сторону

Получается круг: состояние родителя → props → разметка детей → событие → колбэк → новое состояние родителя. Данные идут только в одном направлении, поэтому за поведением легко следить: чтобы понять, откуда взялся фильм, достаточно найти, кто вызывает `onAdd`.

## Практика

1. Замените `src/App.jsx`: состояние с фильмами живёт здесь, а детям уходят данные и колбэки. Поиск и фильтры на время уберём, чтобы не отвлекаться.

```jsx
import { useState } from "react";
import MovieForm from "./components/MovieForm";
import MovieList from "./components/MovieList";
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

  return (
    <main>
      <h1>Каталог фильмов · {movies.length}</h1>
      <MovieForm onAdd={handleAdd} />
      <MovieList movies={movies} onDelete={handleDelete} />
    </main>
  );
}

export default App;
```

2. Создайте `src/components/MovieList.jsx`. Он рисует сетку, а для пустого каталога показывает сообщение:

```jsx
import MovieCard from "./MovieCard";

function MovieList({ movies, onDelete }) {
  if (movies.length === 0) {
    return <p>В каталоге пока нет фильмов</p>;
  }

  return (
    <div className="grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default MovieList;
```

3. Обновите `src/components/MovieCard.jsx`: добавьте кнопку удаления, которая вызывает колбэк с `id` фильма.

```jsx
import Card from "./Card";

function MovieCard({ movie, onDelete }) {
  return (
    <Card title={movie.title} highlighted={movie.rating >= 8.6}>
      <p>
        {movie.genre} · {movie.year} · рейтинг {movie.rating}
      </p>
      <p>{movie.description}</p>
      <button onClick={() => onDelete(movie.id)}>Удалить</button>
    </Card>
  );
}

export default MovieCard;
```

4. В `MovieForm.jsx` добавьте проп `onAdd` и вызывайте его в `handleSubmit`. Состояние `message`, его вывод в разметке и строку `const [message, setMessage] = useState("")` удалите — теперь результат виден в списке.

```jsx
function MovieForm({ onAdd }) {
  // состояния и validate — без изменений

  const handleSubmit = (event) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    onAdd({
      title: form.title.trim(),
      year: Number(form.year),
      genre: form.genre,
      rating: Number(form.rating),
      description: form.description.trim(),
    });
    setForm(initialForm);
  };
```

5. Сохраните файлы. Добавьте фильм через форму — он появится в списке. Нажмите «Удалить» — исчезнет, а счётчик в заголовке изменится.

Форма по-прежнему ничего не знает о списке, а список — о форме. Их общим центром стал только `App`.

:::task Потренируйся
Добавьте в карточку кнопку «В избранное», которая меняет у фильма поле `favorite`. Колбэк `onToggleFavorite` находит фильм по `id` и заменяет его в массиве новой версией через `map`.
:::

## Самопроверка

- [ ] Я объясняю, почему два компонента-соседа не могут поделиться состоянием напрямую
- [ ] Я поднимаю состояние в ближайшего общего родителя
- [ ] Я передаю колбэк через props и вызываю его из дочернего компонента
- [ ] Я обновляю массивы без мутаций
- [ ] Я собрал приложение, где форма и список работают вместе
