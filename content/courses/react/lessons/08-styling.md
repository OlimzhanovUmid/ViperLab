---
title: "Стили в React: обычный CSS, CSS-модули и классы по условию"
duration: 35
summary: "Разбираем глобальный CSS и CSS-модули, учимся менять классы в зависимости от данных и приводим в порядок каталог фильмов."
tags: [react, css, css-модули, стили]
resources:
  - type: docs
    title: "Обычные элементы: div, button и другие"
    url: "https://react.dev/reference/react-dom/components/common"
    lang: en
    note: "Разделы className и style: какие значения принимают эти атрибуты у встроенных элементов."
  - type: docs
    title: "Условный рендеринг"
    url: "https://react.dev/learn/conditional-rendering"
    lang: en
    note: "Приёмы с && и тернарником из этого раздела работают и в атрибуте className: повторите их на примерах."
---

Компоненты без стилей работают, но пользоваться ими неприятно. В React стили пишут на обычном CSS — новый язык учить не нужно, — а вот подключают их особым образом. Разберём два подхода и научимся менять классы по условию.

## Теория

### Обычный CSS

Файл `index.css` подключён в `main.jsx` и действует на всё приложение: такие стили называют глобальными. Они подходят для базовых вещей — шрифтов, фона, цвета текста, обёртки страницы. Селекторы — обычные классы, их пишут через `className`. Чтобы имена не сталкивались, используйте схему «блок — элемент — модификатор»: `card`, `card__title`, `card--top`. Глобальные стили не привязаны к компоненту: класс `card` из `index.css` затронет любую карточку в приложении. Поэтому чем меньше глобальных правил, тем проще разбираться, откуда взялось оформление.

### CSS-модули

У каждого компонента может быть свой файл стилей с окончанием `.module.css`. Имена классов в нём видны только внутри компонента, поэтому `title` в `Card` и `title` в `MovieForm` не конфликтуют.

```jsx
import styles from "./Card.module.css";

<h2 className={styles.title}>Начало</h2>
```

Vite превращает классы в уникальные имена и отдаёт их объектом `styles`, где ключ — имя класса из файла. Пишите классы в модуле горбатым регистром (`filterButton`), чтобы обращаться через точку. Иначе придётся писать `styles["filter-button"]`.

### Классы по условию

Часто класс зависит от данных: выделить популярный фильм, подсветить активный фильтр. Проще всего собрать строку тернарником:

```jsx
const className = isTop ? `${styles.card} ${styles.top}` : styles.card;
```

Когда условий много, классы собирают в массив, убирают пустые и склеивают:

```jsx
const className = [styles.card, isTop && styles.top, isCompact && styles.compact]
  .filter(Boolean)
  .join(" ");
```

В больших проектах для этого ставят небольшую библиотеку вроде `clsx`, но пока хватит этих приёмов.

:::tip Совет
Инлайн-стили в React передают объектом: `style={{ color: "red" }}`. Они годятся для значений, которые считаются во время работы, например ширины индикатора. Для всего остального — классы.
:::

## Практика

1. Обновите `src/index.css`: базовые стили и сетка для карточек останутся глобальными.

```css title="src/index.css"
body {
  margin: 0;
  font-family: system-ui, sans-serif;
  background: #14181c;
  color: #e6e6e6;
}

main {
  max-width: 960px;
  margin: 0 auto;
  padding: 24px;
}

button,
input,
select,
textarea {
  font: inherit;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}
```

2. Создайте `src/components/Card.module.css` и опишите в нём карточку, заголовок и модификатор для фильмов с высоким рейтингом:

```css title="src/components/Card.module.css"
.card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  border: 1px solid #2d3742;
  border-radius: 12px;
  background: #1f262e;
  transition: border-color 0.2s;
}

.card:hover {
  border-color: #4a5563;
}

.top {
  border-color: #f5c518;
}

.title {
  margin: 0;
  font-size: 20px;
}
```

3. Подключите модуль в `src/components/Card.jsx` и добавьте проп `highlighted`, который включает модификатор:

```jsx
import styles from "./Card.module.css";

function Card({ title, highlighted = false, children }) {
  const className = highlighted ? `${styles.card} ${styles.top}` : styles.card;

  return (
    <section className={className}>
      <h2 className={styles.title}>{title}</h2>
      {children}
    </section>
  );
}

export default Card;
```

4. Обновите `src/components/MovieCard.jsx`: `Card` умеет выделяться, а `MovieCard` знает, когда это нужно.

```jsx
import Card from "./Card";

function MovieCard({ movie, compact = false }) {
  return (
    <Card title={movie.title} highlighted={movie.rating >= 8.6}>
      <p>
        {movie.genre} · {movie.year} · рейтинг {movie.rating}
      </p>
      {!compact && <p>{movie.description}</p>}
    </Card>
  );
}

export default MovieCard;
```

5. Создайте `src/App.module.css` для панели фильтров:

```css title="src/App.module.css"
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 16px 0;
}

.button {
  padding: 6px 12px;
  border: 1px solid #2d3742;
  border-radius: 999px;
  background: transparent;
  color: #e6e6e6;
  cursor: pointer;
}

.active {
  border-color: #f5c518;
  color: #f5c518;
}
```

6. Подключите модуль в `src/App.jsx` и замените панель фильтров:

```jsx
import styles from "./App.module.css";

// внутри return, после поля поиска
<div className={styles.filters}>
  {genres.map((item) => (
    <button
      key={item}
      className={item === genre ? `${styles.button} ${styles.active}` : styles.button}
      onClick={() => setGenre(item)}
    >
      {item === "все" ? "Все" : item}
    </button>
  ))}
  <select value={sort} onChange={(event) => setSort(event.target.value)}>
    <option value="default">По умолчанию</option>
    <option value="rating">По рейтингу</option>
    <option value="year">По году</option>
    <option value="title">По названию</option>
  </select>
</div>
```

7. Сохраните файлы. Карточки легли в сетку, фильмы с рейтингом 8.6 и выше получили золотую рамку, активный жанр подсвечен.

Теперь у каждого компонента свои стили: их можно переносить между проектами вместе с разметкой.

:::task Потренируйся
Добавьте в `Card.module.css` модификатор `compact` с меньшими отступами и включайте его, когда проп `compact` в `MovieCard` истинен. Для этого передайте условие из `MovieCard` в `Card` ещё одним пропом.
:::

## Самопроверка

- [ ] Я подключаю глобальные стили и понимаю, для чего они подходят
- [ ] Я создаю CSS-модуль и обращаюсь к его классам через `styles`
- [ ] Я знаю, почему имена классов в модуле лучше писать горбатым регистром
- [ ] Я собираю класс по условию и могу объединить несколько классов
- [ ] Я собрал каталог с сеткой карточек и подсветкой активного фильтра
