---
title: "События и управляемые формы: onClick, onChange, onSubmit и валидация"
duration: 45
summary: "Учимся обрабатывать события, связывать поля формы с состоянием, работать с input, textarea и select и проверять данные перед отправкой."
tags: [react, события, формы, валидация]
resources:
  - type: docs
    title: "Реакция на события"
    url: "https://react.dev/learn/responding-to-events"
    lang: en
    note: "Весь раздел: передача функций как обработчиков и чтение объекта события."
  - type: docs
    title: "input: документация в React"
    url: "https://react.dev/reference/react-dom/components/input"
    lang: en
    note: "Разделы Reference: пропсы value и onChange, управление содержимым поля."
  - type: docs
    title: "Обычные элементы: div, button и другие"
    url: "https://react.dev/reference/react-dom/components/common"
    lang: en
    note: "Какие общие пропсы есть у всех HTML-элементов в React: события, className и ref."
---

Кнопка, на которую нельзя нажать, и форма, которая ничего не отправляет, — это просто картинка. В этом уроке мы научим компоненты реагировать на действия пользователя и соберём форму добавления фильма с проверкой данных перед отправкой.

## Теория

### Обработка событий

События в React передают как пропы с именем в горбатом регистре: `onClick`, `onChange`, `onSubmit`. Значение — функция, а не её вызов:

```jsx
<button onClick={handleAdd}>Добавить</button>
<button onClick={handleAdd()}>Добавить</button>
```

Вторая строка вызовет функцию сразу при рендере — это ошибка. Первый аргумент обработчика — объект события. У него есть `event.target` (элемент, с которым что-то произошло) и методы вроде `event.preventDefault()`.

### Управляемые поля

Поле называется управляемым, когда его значение лежит в состоянии, а React решает, что показывать. Для этого достаточно двух атрибутов:

```jsx
<input value={title} onChange={(event) => setTitle(event.target.value)} />
```

React становится единственным источником истины: значение поля нельзя изменить в обход состояния. У `textarea` значение тоже передают через `value`, а не внутрь тега. У `select` атрибут `value` ставят на самом селекте, а не `selected` на варианте.

```jsx
<textarea value={description} onChange={handleChange} />
<select name="genre" value={form.genre} onChange={handleChange}>
  <option value="">Выберите жанр</option>
  <option value="фантастика">Фантастика</option>
</select>
```

Есть и второй подход — неуправляемые поля: React не следит за значением, а читает его через `ref` или объект `FormData` при отправке. Он требует меньше кода, но с ним сложнее показывать ошибки на лету и сбрасывать форму, поэтому в курсе мы используем управляемые поля.

### Отправка и валидация

Форму обрабатывают на `onSubmit`, а перезагрузку страницы отменяют вызовом `event.preventDefault()`. Проверку данных делают в обработчике: собирают ошибки в объект и показывают рядом с полями.

```jsx
const handleSubmit = (event) => {
  event.preventDefault();
  const errors = validate();
  setErrors(errors);
  if (Object.keys(errors).length > 0) return;
  // данных достаточно — можно отправлять
};
```

:::note Запомни
Атрибут `noValidate` отключает встроенные подсказки браузера, чтобы показать свои. А `type="number"` сам по себе данные не проверяет — проверка остаётся за вами.
:::

## Практика

1. Создайте `src/components/MovieForm.jsx`. Состояния — сам фильм, ошибки и сообщение об успехе:

```jsx
import { useState } from "react";

const genres = ["фантастика", "драма", "криминал", "мультфильм"];
const initialForm = { title: "", year: "", genre: "", rating: "", description: "" };
const currentYear = new Date().getFullYear();

function MovieForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const validate = () => {
    const next = {};
    if (form.title.trim().length < 2) next.title = "Введите название";
    const year = Number(form.year);
    if (!year || year < 1895 || year > currentYear) next.year = "Укажите год от 1895 до " + currentYear;
    if (!form.genre) next.genre = "Выберите жанр";
    const rating = Number(form.rating);
    if (!rating || rating < 1 || rating > 10) next.rating = "Рейтинг — от 1 до 10";
    if (form.description.trim().length < 10) next.description = "Минимум 10 символов";
    return next;
  };
```

2. Добавьте обработчики. `handleChange` универсальный для всех полей, а `handleSubmit` проверяет данные и, если всё в порядке, отправляет:

```jsx
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setMessage(`Фильм «${form.title.trim()}» добавлен`);
    setForm(initialForm);
  };
```

3. Опишите текстовые поля. У каждого — `name`, `value` и `onChange`, под полем — сообщение об ошибке:

```jsx
  return (
    <form onSubmit={handleSubmit} noValidate>
      <label>
        Название
        <input name="title" value={form.title} onChange={handleChange} />
        {errors.title && <span className="error">{errors.title}</span>}
      </label>
      <label>
        Год
        <input name="year" type="number" value={form.year} onChange={handleChange} />
        {errors.year && <span className="error">{errors.year}</span>}
      </label>
      <label>
        Рейтинг
        <input name="rating" type="number" value={form.rating} onChange={handleChange} />
        {errors.rating && <span className="error">{errors.rating}</span>}
      </label>
```

4. Добавьте селект, текстовую область, кнопку и сообщение об успехе:

```jsx
      <label>
        Жанр
        <select name="genre" value={form.genre} onChange={handleChange}>
          <option value="">Выберите жанр</option>
          {genres.map((genre) => (
            <option key={genre} value={genre}>{genre}</option>
          ))}
        </select>
        {errors.genre && <span className="error">{errors.genre}</span>}
      </label>
      <label>
        Описание
        <textarea name="description" value={form.description} onChange={handleChange} />
        {errors.description && <span className="error">{errors.description}</span>}
      </label>
      <button type="submit">Добавить фильм</button>
      {message && <p>{message}</p>}
    </form>
  );
}

export default MovieForm;
```

5. Подключите форму в `src/App.jsx`. Файл `MovieFormPreview.jsx` и его импорт удалите — он больше не нужен.

```jsx
import MovieCard from "./components/MovieCard";
import MovieForm from "./components/MovieForm";
import movies from "./data/movies";

function App() {
  return (
    <main>
      <h1>Каталог фильмов</h1>
      <MovieForm />
      <MovieCard movie={movies[0]} />
      <MovieCard movie={movies[1]} />
    </main>
  );
}

export default App;
```

6. Отправьте пустую форму — под каждым полем появится ошибка, а форма не очистится. Заполните всё правильно — появится сообщение о добавлении, поля опустеют.

Список фильмов пока не меняется: форме некуда передать новый фильм. В уроке про общее состояние мы решим это с помощью колбэка.

:::task Потренируйся
Добавьте чекбокс «Уже посмотрел»: значение читают из `event.target.checked`, поэтому универсальный `handleChange` не подойдёт — напишите отдельный обработчик. Выводите состояние чекбокса в сообщении об успехе.
:::

## Самопроверка

- [ ] Я подключаю обработчик через проп `on…` и передаю функцию, а не её вызов
- [ ] Я делаю поле управляемым через `value` и `onChange`
- [ ] Я работаю с `textarea` и `select` в React
- [ ] Я отменяю отправку формы и проверяю данные перед отправкой
- [ ] Я собрал форму с сообщениями об ошибках
