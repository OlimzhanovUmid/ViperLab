---
title: "Flexbox: расставляем элементы по местам"
duration: 35
summary: "Выравниваем элементы в ряд и в колонку, распределяем пространство и центрируем что угодно — на примере шапки портфолио и списка навыков."
tags: [css, flexbox, раскладка]
resources:
  - type: docs
    title: "MDN: Basic concepts of flexbox"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox"
    lang: en
    note: "Разделы The flex container и Flex item properties"
  - type: article
    title: "A Complete Guide to Flexbox"
    author: "CSS-Tricks"
    url: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/"
    lang: en
    note: "Держите открытым как шпаргалку с картинками"
  - type: playground
    title: "Flexbox Froggy"
    url: "https://flexboxfroggy.com/"
    note: "Игра: выберите русский язык и проведите лягушек по листьям"
---

В шапке вашего портфолио имя сайта стоит над меню, а не рядом с ним. Карточки на странице работ уходят вниз, хотя могли бы встать в ряд. Всё это одна и та же задача: расставить элементы внутри контейнера. Десятилетиями её решали хитрыми трюками с `float`, а потом появился Flexbox — и стало легко.

:::definition Flexbox
Flexible Box Layout — способ раскладки, при котором элементы контейнера умеют растягиваться, сжиматься и выравниваться по двум осям.
:::

## Теория

### Контейнер и элементы

Flexbox включается одной строкой для родителя:

```css title="styles.css"
.menu {
  display: flex;
}
```

После этого все **прямые дети** `.menu` становятся flex-элементами: встают в ряд и получают управление своим размером. Внуки про flexbox ничего не знают — только дети.

### Две оси

У flex-контейнера две оси:

- **главная** — направление, в котором выстраиваются элементы (по умолчанию слева направо);
- **поперечная** — перпендикулярна главной (по умолчанию сверху вниз).

Направление задаёт свойство `flex-direction`:

```css
.row {
  flex-direction: row; /* в ряд, слева направо */
}

.column {
  flex-direction: column; /* в колонку, сверху вниз */
}
```

### Главная ось: `justify-content`

Свойство распределяет свободное место **вдоль главной оси**:

```css title="styles.css"
.site-header {
  display: flex;
  justify-content: space-between; /* первый элемент влево, последний вправо */
}
```

| Значение | Что делает |
| --- | --- |
| `flex-start` | в начало оси (по умолчанию) |
| `center` | по центру |
| `flex-end` | в конец |
| `space-between` | по краям, промежутки равные |
| `space-around` | равные отступы вокруг каждого элемента |

### Поперечная ось: `align-items`

Свойство выравнивает элементы **поперёк** главной оси. Классический приём «отцентрировать всё и вся» — это три строки:

```css title="styles.css"
.intro {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
}
```

:::tip Почему центрирование иногда не работает
`align-items: center` центрирует только внутри высоты контейнера. Если контейнер ниже содержимого, центрировать нечего — задайте ему `min-height`.
:::

### Элементы: `flex`, `gap` и перенос строк

Чтобы элементы делили ширину и подстраивались под экран:

```css title="styles.css"
.skills {
  display: flex;
  flex-wrap: wrap; /* переносить на новую строку, если не помещаются */
  gap: 12px; /* расстояние между элементами */
  list-style: none;
  margin: 0;
  padding: 0;
}

.skills li {
  flex: 1 1 140px; /* расти, сжиматься, минимум 140px */
}
```

`gap` — самый простой способ задать промежутки между элементами. Он работает и во Flexbox, и в Grid.

:::warning Не перепутайте оси
Если задать `flex-direction: column`, оси меняются местами: `justify-content` работает сверху вниз, а `align-items` — слева направо.
:::

## Практика

Наведите порядок в шапке портфолио и соберите список навыков в один ряд.

1. Откройте `styles.css` и добавьте в правило `.site-header` три строки:

```css title="styles.css"
.site-header {
  padding: 16px;
  background-color: #eef2ff;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
```

2. В правило `.menu` добавьте `display: flex` и `gap`:

```css title="styles.css"
.menu {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  gap: 24px;
}
```

3. Сохраните и откройте `index.html`: имя сайта слева, меню справа. Повторять для `about.html` и `works.html` не нужно — стили общие.
4. На `about.html` найдите список навыков (раздел «Что я умею») и присвойте ему класс `skills`. Добавьте стили из раздела про `flex` и `gap`. Если списка ещё нет — сделайте его из четырёх пунктов.
5. Сузьте окно до ширины телефона. Меню наезжает на имя сайта? Вернитесь в `.site-header` и добавьте `flex-wrap: wrap; justify-content: center;` — теперь на узком экране меню переносится под имя.
6. Пройдите первые 10 уровней Flexbox Froggy — минут десять, зато руки запомнят.

## Самопроверка

- [ ] Я могу объяснить разницу между главной и поперечной осью
- [ ] Я знаю, чем `justify-content` отличается от `align-items`
- [ ] Я расставил шапку портфолио при помощи Flexbox
- [ ] Я использовал `gap` для отступов между элементами
- [ ] Я прошёл 10 уровней Flexbox Froggy
