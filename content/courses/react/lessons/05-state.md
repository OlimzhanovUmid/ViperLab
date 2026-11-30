---
title: "Состояние: useState, неизменяемость и форма с несколькими полями"
duration: 45
summary: "Знакомимся с useState, разбираемся, почему state нельзя менять напрямую, и делаем панель лайков и форму с несколькими полями в одном объекте."
tags: [react, state, usestate, форма]
resources:
  - type: docs
    title: "Состояние: память компонента"
    url: "https://react.dev/learn/state-a-components-memory"
    lang: en
    note: "Разделы про добавление state и его обновление: когда обычной переменной недостаточно."
  - type: docs
    title: "Состояние как снимок"
    url: "https://react.dev/learn/state-as-a-snapshot"
    lang: en
    note: "Весь раздел: почему state не меняется сразу после вызова сеттера."
  - type: docs
    title: "Очередь обновлений состояния"
    url: "https://react.dev/learn/queueing-a-series-of-state-updates"
    lang: en
    note: "Разделы про несколько обновлений подряд: объяснят пример с двумя лайками и функцию, которая считает новое значение из предыдущего."
  - type: docs
    title: "Управление состоянием"
    url: "https://react.dev/learn/managing-state"
    lang: en
    note: "Разделы про структуру state: когда объединить значения в один объект, а когда нет."
---

Каталог, который ничего не помнит, — это просто картинка. Чтобы счётчик лайков рос, а кнопка «В избранном» менялась, компоненту нужна память. В React такая память называется состоянием, а управляет ею хук `useState`.

## Теория

### Зачем нужно состояние

Обычная переменная не подходит по двум причинам. Во-первых, при новом рендере функция компонента вызывается заново — и переменная снова получает начальное значение. Во-вторых, даже если поменять её значение, React об этом не узнает и страницу не обновит. Состояние живёт вне функции компонента, а его изменение запускает новый рендер.

### useState возвращает пару

```jsx
import { useState } from "react";

const [likes, setLikes] = useState(0);
```

Хук `useState` принимает начальное значение и возвращает массив из двух элементов: текущее состояние и функцию, которая его меняет. Мы разбираем массив по именам. Имена свободные, но второе всегда начинают с `set`. Вызов `setLikes(5)` — просьба к React: «запомни 5 и перерисуй компонент».

### State — это снимок

Когда компонент рендерится, он видит состояние на момент этого рендера, как фотографию. Поэтому два одинаковых вызова подряд не дадут плюс два:

```jsx
const handleDoubleClick = () => {
  setLikes(likes + 1);
  setLikes(likes + 1);
};
```

Оба вызова видят на снимке, например, `0`, и оба просят поставить `1`. Если новое значение считается из предыдущего, передавайте функцию:

```jsx
setLikes((current) => current + 1);
setLikes((current) => current + 1);
```

React выполнит их по очереди: сначала получит `1`, потом `2`.

### Почему нельзя менять state напрямую

Состояние должно быть неизменным. Если изменить объект или массив «на месте», React увидит ту же ссылку и решит, что ничего не произошло:

```jsx
const [list, setList] = useState(movies);

const handleAddWrong = (movie) => {
  list.push(movie);
  setList(list);
};

const handleAdd = (movie) => {
  setList([...list, movie]);
};
```

Вместо `push` — spread, вместо `splice` — `filter`, вместо изменения поля объекта — новый объект через spread.

### Один объект для формы

Когда полей несколько, удобнее хранить их в одном объекте. Обновляют его так: копируют старый и заменяют одно поле. Квадратные скобки позволяют подставить имя поля из переменной:

```jsx
setForm({ ...form, [name]: value });
```

## Практика

1. Создайте `src/components/LikePanel.jsx` с двумя состояниями:

```jsx
import { useState } from "react";

function LikePanel() {
  const [likes, setLikes] = useState(0);
  const [favorite, setFavorite] = useState(false);

  const handleLike = () => setLikes((current) => current + 1);
  const handleFavorite = () => setFavorite(!favorite);

  return (
    <div>
      <button onClick={handleLike}>Лайк · {likes}</button>
      <button onClick={handleFavorite}>
        {favorite ? "В избранном" : "Добавить в избранное"}
      </button>
    </div>
  );
}

export default LikePanel;
```

2. Подключите панель в `src/App.jsx` под первой карточкой:

```jsx
import LikePanel from "./components/LikePanel";
import MovieCard from "./components/MovieCard";
import MovieFormPreview from "./components/MovieFormPreview";
import movies from "./data/movies";

function App() {
  return (
    <main>
      <h1>Каталог фильмов</h1>
      <MovieCard movie={movies[0]} />
      <LikePanel />
      <MovieFormPreview />
    </main>
  );
}
```

3. Сохраните файлы и понажимайте кнопки: число растёт, текст второй кнопки меняется. Панель перерисовывается, а карточка сверху остаётся нетронутой.

4. Теперь форма. Создайте `src/components/MovieFormPreview.jsx`. Все поля хранятся в одном объекте, а `handleChange` по атрибуту `name` понимает, какое поле менять:

```jsx
import { useState } from "react";

const initialForm = { title: "", year: "", genre: "" };

function MovieFormPreview() {
  const [form, setForm] = useState(initialForm);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

  return (
    <form>
      <input name="title" value={form.title} onChange={handleChange} placeholder="Название" />
      <input name="year" value={form.year} onChange={handleChange} placeholder="Год" />
      <input name="genre" value={form.genre} onChange={handleChange} placeholder="Жанр" />
```

Продолжение того же файла:

```jsx
      <p>
        Превью: {form.title || "Без названия"} ({form.year || "год не указан"}),
        жанр — {form.genre || "не выбран"}
      </p>
    </form>
  );
}

export default MovieFormPreview;
```

5. Сохраните и печатайте в полях — превью внизу обновляется на каждый символ.

Обратите внимание: в `value` всегда лежит состояние, а `onChange` сразу записывает введённое обратно. React контролирует поле от начала до конца. Подробнее об этом — в следующем уроке.

:::task Потренируйся
Добавьте кнопку «Сбросить», которая возвращает `likes` в ноль, а `favorite` — в `false`. Затем добавьте в форму поле «Рейтинг» и выведите его в превью.
:::

## Самопроверка

- [ ] Я объясняю, почему обычная переменная не подходит для данных, которые меняются
- [ ] Я вызываю `useState` и обновляю состояние функцией-сеттером
- [ ] Я понимаю, почему нельзя менять массив или объект состояния напрямую
- [ ] Я храню поля формы в одном объекте и обновляю одно поле через spread
- [ ] Я собрал панель лайков и форму с живым превью
