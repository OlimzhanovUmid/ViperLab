---
title: "Списки и ключи: рендеринг массивов, key, фильтрация и сортировка"
duration: 40
summary: "Выводим карточки фильмов из массива с помощью map, разбираемся, зачем нужны key, и учимся фильтровать, искать и сортировать список."
tags: [react, списки, key, фильтрация]
resources:
  - type: docs
    title: "Рендеринг списков"
    url: "https://react.dev/learn/rendering-lists"
    lang: en
    note: "Весь раздел, особенно часть про key: где брать ключи и почему индекс массива не годится."
  - type: docs
    title: "Сохранение и сброс состояния"
    url: "https://react.dev/learn/preserving-and-resetting-state"
    lang: en
    note: "Первые два раздела: почему state привязан к позиции в дереве и как key помогает React различать элементы."
  - type: docs
    title: "Как думать на React"
    url: "https://react.dev/learn/thinking-in-react"
    lang: en
    note: "Шаг 3: найдите минимальный набор state. Там объясняется, почему отфильтрованный список — это не state."
---

В каталоге десятки фильмов, и вызывать `MovieCard` руками для каждого — плохая идея. В React списки выводят из массива методом `map`, а чтобы React следил за элементами при изменениях, каждому нужен ключ.

## Теория

### Рендеринг массива

`map` возвращает новый массив, а React умеет выводить массив элементов JSX:

```jsx
const cards = movies.map((movie) => <MovieCard movie={movie} key={movie.id} />);
return <div>{cards}</div>;
```

То же самое пишут прямо в разметке:

```jsx
<ul>
  {movies.map((movie) => (
    <li key={movie.id}>{movie.title}</li>
  ))}
</ul>
```

### Зачем нужен key

Ключ — уникальный идентификатор элемента, по которому React узнаёт его при следующем рендере. Если удалить первый фильм, React должен понять, что исчез именно он, а не последний, и что остальные карточки перестраивать не нужно. От этого зависит и состояние внутри элементов: без ключей ввод в форме может «перепрыгнуть» на соседний элемент. Пример: в списке из трёх фильмов вы удаляете первый. С ключами-индексами React решит, что изменились данные второго и третьего, а последний элемент исчез, — и состояние, привязанное к строкам, поедет не туда.

Правила простые:

- ключ уникален среди соседей и не меняется между рендерами;
- подходит `id` из данных, не подходят индекс массива и `Math.random()`;
- ключ ставят на самый внешний элемент, который возвращает `map`.

:::warning Осторожно
Индекс массива как ключ допустим, только если список никогда не сортируют, не фильтруют и не удаляют из него элементы. В остальных случаях индекс приводит к трудноуловимым ошибкам.
:::

### Фильтрация и сортировка

Отфильтрованный список — это не состояние, а результат вычисления из состояния. Его считают прямо при рендере:

```jsx
const visible = genre === "все" ? movies : movies.filter((m) => m.genre === genre);
```

В состоянии хранят только то, что выбрал пользователь: жанр, запрос, способ сортировки. Для сортировки копируйте массив, потому что `sort` меняет его на месте: `[...visible].sort(...)`.

## Практика

1. Замените `src/App.jsx`. Панель лайков и форму пока уберём — они вернутся, когда научимся передавать данные между компонентами. Состояние — жанр, запрос и сортировка, а список вычисляется из них:

```jsx
import { useState } from "react";
import MovieCard from "./components/MovieCard";
import movies from "./data/movies";

const genres = ["все", "фантастика", "драма", "криминал", "мультфильм"];

function App() {
  const [genre, setGenre] = useState("все");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("default");

  const text = query.trim().toLowerCase();
  const visible = movies.filter((movie) => {
    const matchesGenre = genre === "все" || movie.genre === genre;
    const matchesQuery = movie.title.toLowerCase().includes(text);
    return matchesGenre && matchesQuery;
  });
```

2. Добавьте сортировку. Она всегда работает с копией и не трогает исходный массив:

```jsx
  const sorted = [...visible].sort((a, b) => {
    if (sort === "rating") return b.rating - a.rating;
    if (sort === "year") return b.year - a.year;
    if (sort === "title") return a.title.localeCompare(b.title);
    return 0;
  });
```

3. Опишите разметку: поиск и панель с кнопками жанров и селектом сортировки:

```jsx
  return (
    <main>
      <h1>Каталог фильмов</h1>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Поиск по названию"
      />
      <div className="filters">
        {genres.map((item) => (
          <button
            key={item}
            className={item === genre ? "filter filter--active" : "filter"}
            onClick={() => setGenre(item)}
          >
            {item === "все" ? "Все" : item}
          </button>
        ))}
```

4. Завершите панель и выведите сетку карточек. Сообщение показывается вместо пустой сетки:

```jsx
        <select value={sort} onChange={(event) => setSort(event.target.value)}>
          <option value="default">По умолчанию</option>
          <option value="rating">По рейтингу</option>
          <option value="year">По году</option>
          <option value="title">По названию</option>
        </select>
      </div>
      {sorted.length === 0 && <p>Ничего не найдено</p>}
      <div className="grid">
        {sorted.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </main>
  );
}

export default App;
```

5. Добавьте в конец `src/index.css` сетку и панель фильтров:

```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 16px 0;
}
```

6. Сохраните файлы и проверьте. Нажмите «фантастика» — останутся три фильма. Выберите «По рейтингу» — первым встанет «Побег из Шоушенка». Введите в поиск «мат» — останется одна «Матрица», а на «ой» появится «Ничего не найдено».

Обратите внимание: в state только три значения, которые выбрал пользователь. Список `sorted` каждый раз вычисляется заново, поэтому фильтры всегда согласованы между собой.

:::task Потренируйся
Добавьте под списком строку «Показано N из M» и чекбокс «Только с рейтингом 8.5 и выше». Новое состояние — одно булево значение, а в фильтр добавится ещё одно условие.
:::

## Самопроверка

- [ ] Я вывожу массив элементов через `map`
- [ ] Я объясняю, зачем нужен `key` и почему индекс массива — плохой ключ
- [ ] Я вычисляю отфильтрованный список при рендере, не храня его в состоянии
- [ ] Я сортирую копию массива и не меняю исходные данные
- [ ] Я собрал каталог с поиском, фильтром по жанру и сортировкой
