---
title: "DOM: ищем элементы, меняем текст и атрибуты, создаём и удаляем теги"
duration: 45
summary: "Начинаем оживлять страницу: находим элементы через querySelector, меняем текст и атрибуты, создаём и удаляем теги и управляем классами через classList."
tags: [javascript, dom, queryselector, classlist]
resources:
  - type: tutorial
    title: "DOM-дерево"
    url: "https://learn.javascript.ru/dom-nodes"
    lang: ru
    note: "Читайте первые разделы: что такое DOM и как браузер превращает HTML в дерево объектов."
  - type: tutorial
    title: "Изменение документа"
    url: "https://learn.javascript.ru/modifying-document"
    lang: ru
    note: "Разделы про createElement, append и remove."
  - type: tutorial
    title: "Стили и классы"
    url: "https://learn.javascript.ru/styles-and-classes"
    lang: ru
    note: "Раздел про classList: add, remove и toggle."
  - type: docs
    title: "querySelector на MDN"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector"
    lang: en
    note: "Синтаксис метода и примеры CSS-селекторов, которые он принимает."
---

Девять уроков наши программы печатали в консоль, а сама страница оставалась неподвижной. Сегодня это изменится: вы научитесь находить элементы страницы и менять их из JavaScript. Начнём главный проект курса — «Список дел»: в этом уроке он появится на странице, в следующих двух научится реагировать на клики и фильтры.

## Теория

### Что такое DOM

Браузер читает HTML и строит из него дерево объектов — DOM (Document Object Model). Каждый тег становится объектом со свойствами и методами. JavaScript может найти объект, изменить его текст, атрибуты или стили, удалить его — и страница сразу обновится.

### Ищем элементы

```html title="index.html"
<h1 class="title">Мои дела</h1>
<p id="hint">Дел пока нет</p>
<ul id="list">
  <li class="task">Сделать уроки</li>
</ul>
```

```js title="script.js"
const title = document.querySelector(".title");   // по классу
const hint = document.querySelector("#hint");     // по id
const firstTask = document.querySelector("li");   // по тегу
const tasks = document.querySelectorAll(".task");  // все подходящие
```

`querySelector` возвращает первый подходящий элемент или `null`, если ничего не найдено. `querySelectorAll` возвращает коллекцию всех подходящих — её можно перебрать циклом `for...of`. Селектор пишется так же, как в CSS.

### Меняем текст

```js title="script.js"
title.textContent = "Список дел на неделю";
```

`textContent` меняет текст элемента, безопасно и быстро. Есть ещё `innerHTML` — он вставляет HTML-код как есть. Пользоваться им стоит осторожно: если вставить туда текст, введённый пользователем, в страницу может попасть чужой скрипт.

:::warning Осторожно
Если `querySelector` не нашёл элемент, он вернёт `null`, а следующая строка упадёт с ошибкой «Cannot read properties of null». Проверьте, что селектор совпадает с HTML и что скрипт подключён в конце `body`.
:::

### Меняем атрибуты

```js title="script.js"
hint.setAttribute("hidden", "");           // скрыть элемент
hint.removeAttribute("hidden");            // показать снова
console.log(hint.hasAttribute("hidden"));  // false
```

`setAttribute` добавляет или меняет атрибут, `getAttribute` читает его, `removeAttribute` удаляет. Частые атрибуты можно менять и напрямую: `link.href`, `img.src`, `input.value`.

### Создаём и удаляем элементы

```js title="script.js"
const list = document.querySelector("#list");
const item = document.createElement("li"); // создать элемент

item.textContent = "Полить цветы";
item.classList.add("task");
list.append(item);                         // добавить в конец списка
item.remove();                             // удалить
```

`createElement` создаёт элемент только в памяти. Чтобы он появился на странице, его нужно добавить в существующий элемент, например через `append`.

### Классы: classList

```js title="script.js"
item.classList.add("done");                    // добавить класс
item.classList.remove("done");                 // убрать класс
item.classList.toggle("done");                 // нет — добавить, есть — убрать
console.log(item.classList.contains("done"));  // false
```

JavaScript не раскрашивает элементы сам: он вешает класс, а CSS уже решает, как этот класс выглядит. Такое разделение держит код понятным.

## Практика

Выведем дела из массива на страницу, а выполненные отметим классом.

1. Создайте папку проекта с тремя файлами: `index.html`, `style.css` и `script.js`. Разметка:

```html title="index.html"
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Список дел</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1 class="title">Мои дела</h1>
  <p id="hint" hidden>Дел пока нет</p>
  <ul id="list" class="list"></ul>
  <script src="script.js"></script>
</body>
</html>
```

2. Стили:

```css title="style.css"
body {
  font-family: Arial, sans-serif;
  max-width: 480px;
  margin: 40px auto;
  padding: 0 16px;
}

.list {
  list-style: none;
  padding: 0;
}

.task {
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin-bottom: 8px;
}

.task.done {
  color: #999;
  text-decoration: line-through;
}
```

3. Напишите `script.js`: найдите элементы, поменяйте заголовок и выведите дела из массива. Каждое дело — вложенный массив из текста и отметки «сделано». Подсказка с `id="hint"` видна, только если дел нет.

```js title="script.js"
const tasks = [
  ["Сделать уроки", true],
  ["Полить цветы", false],
  ["Почитать книгу", false]
];
const title = document.querySelector(".title");
const hint = document.querySelector("#hint");
const list = document.querySelector("#list");

title.textContent = "Список дел на неделю";

function createTask(text, done) {
  const item = document.createElement("li");
  item.className = done ? "task done" : "task";
  item.textContent = text;
  return item;
}

for (const task of tasks) {
  list.append(createTask(task[0], task[1]));
}

if (tasks.length === 0) {
  hint.removeAttribute("hidden");
} else {
  hint.setAttribute("hidden", "");
}
```

4. Сохраните и откройте `index.html` в браузере: на странице список из трёх дел, первое зачёркнуто. Затем поэкспериментируйте в консоли: `document.querySelector(".task").remove()` удалит первое дело, а `document.querySelector("#hint").removeAttribute("hidden")` покажет подсказку.
5. Удалите из массива все дела, оставив `[]`, и обновите страницу — подсказка «Дел пока нет» появится сама. Верните дела обратно.

## Самопроверка

- [ ] Я нахожу элементы через `querySelector` и `querySelectorAll` и пишу для них CSS-селекторы.
- [ ] Я меняю текст через `textContent` и атрибуты через `setAttribute`.
- [ ] Я создаю элемент через `createElement`, добавляю через `append` и удаляю через `remove`.
- [ ] Я управляю классами через `classList`.
- [ ] На моей странице появился список дел, а выполненные дела зачёркнуты.
