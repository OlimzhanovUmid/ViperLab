---
title: "События: addEventListener, клики, клавиатура и объект event"
duration: 45
summary: "Учим страницу реагировать на пользователя: подписываемся на события через addEventListener, обрабатываем клики и нажатия клавиш, разбираем объект event и делегирование."
tags: [javascript, события, event, делегирование]
resources:
  - type: docs
    title: "addEventListener на MDN"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener"
    lang: en
    note: "Синтаксис метода и таблица примеров в начале статьи."
  - type: tutorial
    title: "Действия браузера по умолчанию"
    url: "https://learn.javascript.ru/default-browser-action"
    lang: ru
    note: "Раздел про preventDefault: как отменить отправку формы и переход по ссылке."
  - type: tutorial
    title: "Делегирование событий"
    url: "https://learn.javascript.ru/event-delegation"
    lang: ru
    note: "Достаточно первых разделов: зачем вешать один обработчик на общего родителя."
---

Список дел уже появляется на странице, но с ним ничего нельзя сделать: ни добавить дело, ни отметить его. Сегодня страница начнёт слушать пользователя. Вы научитесь ловить клики и нажатия клавиш, добавлять дела в список и удалять их.

## Теория

### Что такое событие

Событие — это сигнал от браузера: «кликнули», «нажали клавишу», «ввели текст», «отправили форму». JavaScript может подписаться на сигнал и выполнить функцию, когда он придёт. Такая функция называется обработчиком события.

### addEventListener

Добавьте в `index.html` кнопку `<button id="button" type="button">Нажми меня</button>` и подключите к ней обработчик.

```js title="script.js"
const button = document.querySelector("#button");

function handleClick() {
  console.log("Клик!");
}

button.addEventListener("click", handleClick);
```

Первый аргумент — имя события, второй — функция-обработчик. Обратите внимание: после `handleClick` нет скобок — мы не вызываем функцию, а передаём её браузеру.

### Объект event

Браузер передаёт обработчику объект события — обычно его называют `event`. В нём лежит всё, что произошло.

```js title="script.js"
button.addEventListener("click", (event) => {
  console.log(event.type);   // click
  console.log(event.target); // кнопка, по которой кликнули
});
```

`event.target` — элемент, на котором произошло событие. `event.type` — имя события. У событий клавиатуры есть `event.key` — название нажатой клавиши.

### Клавиатура и ввод

```js title="script.js"
const input = document.querySelector("#input");

input.addEventListener("keydown", (event) => {
  console.log("Нажата клавиша: " + event.key);
});

input.addEventListener("input", () => {
  console.log("Сейчас в поле: " + input.value);
});
```

`keydown` срабатывает при нажатии клавиши, `input` — при каждом изменении текста в поле. Текст поля лежит в свойстве `value`.

### Действие по умолчанию и preventDefault

Некоторые элементы имеют встроенное поведение: клик по ссылке открывает адрес, кнопка «Отправить» в форме перезагружает страницу. `event.preventDefault()` отменяет это поведение.

```js title="script.js"
const link = document.querySelector("#clear");

link.addEventListener("click", (event) => {
  event.preventDefault();
  console.log("Ссылка не сработает");
});
```

:::warning Осторожно
Если обработчик `submit` формы не вызовет `preventDefault`, страница перезагрузится и всё, что вы добавили на страницу, исчезнет. Это самая частая ошибка новичков в формах.
:::

### Делегирование событий: обзор

Можно повесить обработчик не на каждый элемент, а на общего родителя. Событие «всплывает» вверх по дереву, и родитель узнаёт о клике по любому ребёнку. Кто именно кликнут — подскажет `event.target`.

```js title="script.js"
const list = document.querySelector("#list");

list.addEventListener("click", (event) => {
  if (event.target.classList.contains("task-title")) {
    event.target.classList.toggle("done");
  }
});
```

Такой приём называют делегированием. Он избавляет от необходимости вешать обработчики на каждый новый элемент — применим его в следующем уроке.

:::tip Совет
Если обработчик нужен в одном месте, пишите стрелочную функцию прямо внутри `addEventListener`. Если в нескольких — объявите функцию с именем и передайте её.
:::

## Практика

Оживим список дел: форма добавляет дело, клик по тексту отмечает его, кнопка убирает.

1. Замените содержимое `index.html`: добавьте форму с полем ввода и счётчик дел.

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
  <form id="form" class="form">
    <input id="input" type="text" placeholder="Новое дело" autocomplete="off">
    <button type="submit">Добавить</button>
  </form>
  <p id="count" class="counter">Дел: 0</p>
  <ul id="list" class="list"></ul>
  <script src="script.js"></script>
</body>
</html>
```

2. Добавьте в конец `style.css` из прошлого урока:

```css title="style.css"
.form {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.form input {
  flex: 1;
  padding: 8px;
}

.task {
  display: flex;
  align-items: center;
  gap: 12px;
}

.task-title {
  flex: 1;
  cursor: pointer;
}
```

3. Замените `script.js`. Первая часть — поиск элементов и функция, которая обновляет счётчик: `list.children` — это коллекция детей списка.

```js title="script.js"
const form = document.querySelector("#form");
const input = document.querySelector("#input");
const list = document.querySelector("#list");
const count = document.querySelector("#count");

function updateCount() {
  count.textContent = "Дел: " + list.children.length;
}
```

4. Вторая часть — функция добавления дела. Она создаёт элемент и сразу вешает на его части обработчики.

```js title="script.js"
function addTask(text) {
  const item = document.createElement("li");
  item.className = "task";

  const title = document.createElement("span");
  title.className = "task-title";
  title.textContent = text;
  title.addEventListener("click", () => {
    item.classList.toggle("done");
  });

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.textContent = "Удалить";
  removeButton.addEventListener("click", () => {
    item.remove();
    updateCount();
  });

  item.append(title, removeButton);
  list.append(item);
  updateCount();
}
```

5. Третья часть — обработка формы и клавиатуры. Enter в поле внутри формы сам вызывает `submit`, отдельный обработчик не нужен. `input.focus()` возвращает курсор в поле.

```js title="script.js"
const initialTasks = ["Сделать уроки", "Полить цветы"];

for (const text of initialTasks) {
  addTask(text);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (text === "") {
    return;
  }
  addTask(text);
  input.value = "";
  input.focus();
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    input.value = "";
    input.focus();
  }
});
```

6. Сохраните и проверьте: на странице два дела. Введите новое и нажмите Enter — оно добавится, а страница не перезагрузится. Кликните по тексту дела — оно зачеркнётся. Нажмите «Удалить» — дело исчезнет, счётчик обновится.

## Самопроверка

- [ ] Я подписываюсь на событие через `addEventListener` и передаю функцию без скобок.
- [ ] Я использую `event.target` и `event.key`.
- [ ] Я отменяю действие браузера по умолчанию через `preventDefault`.
- [ ] Я объясняю, зачем вешать обработчик на общего родителя.
- [ ] В моём списке дел добавляются, зачёркиваются и удаляются дела.
