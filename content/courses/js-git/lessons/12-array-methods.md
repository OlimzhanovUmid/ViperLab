---
title: "Методы массивов и колбэки: forEach, map, filter, find, reduce, sort"
duration: 45
summary: "Учим программу работать со списками без ручных циклов: колбэки и методы forEach, map, filter, find, reduce и sort на примере фильтров в списке дел."
tags: [javascript, массивы, колбэки, методы]
resources:
  - type: tutorial
    title: "Введение: колбэки"
    url: "https://learn.javascript.ru/callbacks"
    lang: ru
    note: "Короткая статья о том, что такое функция-колбэк и зачем её передавать в другую функцию."
  - type: tutorial
    title: "Методы массивов"
    url: "https://learn.javascript.ru/array-methods"
    lang: ru
    note: "Разделы про forEach, filter, map, sort и reduce. Остальные верните позже."
  - type: docs
    title: "Array.prototype.map на MDN"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map"
    lang: en
    note: "Синтаксис и примеры: что возвращает callback и почему map не меняет исходный массив."
  - type: docs
    title: "Array.prototype.reduce на MDN"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce"
    lang: en
    note: "Параметры callback: accumulator и currentValue, и зачем нужно начальное значение."
---

Список дел умеет добавлять и отмечать дела, но в нём нет фильтров и счётчиков. Чтобы их сделать, придётся постоянно перебирать массив и отбирать нужное. Для этого у массивов есть готовые методы — и все они работают с функциями-колбэками.

## Теория

### Что такое колбэк

Колбэк — это функция, которую вы передаёте другой функции, чтобы та вызвала её позже. Вы уже использовали колбэк в `addEventListener`: браузер вызывает вашу функцию при клике. С массивами то же самое, только вызов происходит для каждого элемента.

### forEach: сделать для каждого

```js title="Консоль"
const tasks = ["Сделать уроки", "Полить цветы", "Почитать книгу"];

tasks.forEach((task, index) => {
  console.log((index + 1) + ". " + task);
});
```

`forEach` вызывает функцию для каждого элемента. Первый аргумент — элемент, второй — его индекс. Метод ничего не возвращает.

### map: преобразовать каждый

```js title="Консоль"
const lengths = tasks.map((task) => task.length);

console.log(lengths); // [13, 12, 14]
```

`map` возвращает новый массив той же длины, собранный из результатов функции. Исходный массив не меняется.

### filter: отобрать нужное

```js title="Консоль"
const numbers = [12, 5, 8, 130, 44];
const big = numbers.filter((number) => number > 10);

console.log(big); // [12, 130, 44]
```

`filter` возвращает новый массив из тех элементов, для которых функция вернула `true`.

### find: найти один

```js title="Консоль"
const long = tasks.find((task) => task.length > 13);

console.log(long); // Почитать книгу
```

`find` возвращает первый подходящий элемент или `undefined`.

### reduce: свернуть к одному значению

```js title="Консоль"
const prices = [120, 250, 80];
const sum = prices.reduce((acc, price) => acc + price, 0);

console.log(sum); // 450
```

`reduce` проходит по массиву и на каждом шаге передаёт в функцию накопитель `acc` и текущий элемент. Второй аргумент `0` — начальное значение накопителя.

### sort: отсортировать

```js title="Консоль"
const numbers = [40, 1, 5, 200];
numbers.sort((a, b) => a - b); // числа по возрастанию

console.log(numbers); // [1, 5, 40, 200]

const words = ["груша", "яблоко", "ананас"];
words.sort((a, b) => a.localeCompare(b));

console.log(words); // ["ананас", "груша", "яблоко"]
```

:::warning Осторожно
Без функции `sort()` сравнивает элементы как строки: `[40, 1, 5, 200].sort()` даст `[1, 200, 40, 5]`. Для чисел всегда передавайте функцию сравнения. И помните: `sort` меняет исходный массив.
:::

### Цепочки методов

Методы, возвращающие массив, можно соединять в цепочку.

```js title="Консоль"
const numbers = [12, 5, 8, 130, 44];
const result = numbers.filter((n) => n > 10).map((n) => n * 2);

console.log(result); // [24, 16, 260, 88]
```

Так описание «отбери, преобразуй» читается слева направо как одно предложение.

## Практика

Переделаем список дел: данные станут массивом объектов, а фильтры и счётчики соберём на методах массивов.

1. Замените `index.html` — добавится панель фильтров — и допишите стили.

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
  <div class="filters">
    <button type="button" class="filter" data-filter="all">Все</button>
    <button type="button" class="filter" data-filter="active">Остались</button>
    <button type="button" class="filter" data-filter="done">Сделано</button>
  </div>
  <p id="count" class="counter"></p>
  <ul id="list" class="list"></ul>
  <script src="script.js"></script>
</body>
</html>
```

```css title="style.css"
.filters {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
}

.filter.is-active {
  background: #222;
  color: #fff;
}
```

2. Замените `script.js`. Первая часть — данные, элементы и функция, которая через `filter` возвращает только видимые дела. Переменная `filter` хранит текущий фильтр.

```js title="script.js"
let tasks = [
  { id: 1, text: "Сделать уроки", done: false },
  { id: 2, text: "Полить цветы", done: true },
  { id: 3, text: "Почитать книгу", done: false }
];

let filter = "all";
let nextId = 4;

const form = document.querySelector("#form");
const input = document.querySelector("#input");
const list = document.querySelector("#list");
const count = document.querySelector("#count");
const filters = document.querySelector(".filters");
const filterButtons = document.querySelectorAll(".filter");

function getVisibleTasks() {
  if (filter === "done") {
    return tasks.filter((task) => task.done);
  }
  if (filter === "active") {
    return tasks.filter((task) => !task.done);
  }
  return tasks;
}
```

3. Вторая часть — функция `render()`, которая полностью перерисовывает список. Строка `item.dataset.id = task.id` записывает в тег атрибут `data-id`, а `item.dataset.id` читает его обратно.

```js title="script.js"
function render() {
  list.innerHTML = "";

  getVisibleTasks().forEach((task) => {
    const item = document.createElement("li");
    item.className = task.done ? "task done" : "task";
    item.dataset.id = task.id;

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.text;

    const removeButton = document.createElement("button");
    removeButton.className = "task-remove";
    removeButton.type = "button";
    removeButton.textContent = "Удалить";

    item.append(title, removeButton);
    list.append(item);
  });

  const left = tasks.filter((task) => !task.done).length;
  const done = tasks.reduce((sum, task) => sum + (task.done ? 1 : 0), 0);
  count.textContent = `Осталось: ${left}, сделано: ${done}`;

  filterButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filter === filter);
  });
}
```

4. Третья часть — форма и фильтры. Здесь применяется делегирование: обработчик фильтров висит на общем блоке, а `closest(".filter")` находит кнопку, по которой кликнули.

```js title="script.js"
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (text === "") {
    return;
  }
  tasks.push({ id: nextId, text: text, done: false });
  nextId += 1;
  input.value = "";
  render();
});

filters.addEventListener("click", (event) => {
  const button = event.target.closest(".filter");
  if (!button) {
    return;
  }
  filter = button.dataset.filter;
  render();
});
```

5. Четвёртая часть — клики по списку через делегирование и первый запуск. `closest(".task")` ищет ближайшего родителя с классом `task`, включая сам элемент, по которому кликнули.

```js title="script.js"
list.addEventListener("click", (event) => {
  const item = event.target.closest(".task");
  if (!item) {
    return;
  }
  const id = Number(item.dataset.id);

  if (event.target.classList.contains("task-remove")) {
    tasks = tasks.filter((task) => task.id !== id);
  } else {
    tasks.forEach((task) => {
      if (task.id === id) {
        task.done = !task.done;
      }
    });
  }
  render();
});

render();
```

6. Сохраните и проверьте: три дела, второе зачёркнуто. Добавьте дело, отметьте его, удалите другое. Переключите фильтры — счётчики и подсветка активной кнопки меняются.

## Самопроверка

- [ ] Я объясняю, что такое колбэк, и передаю функцию в метод массива.
- [ ] Я использую `forEach`, `map`, `filter`, `find` и `reduce` и знаю, что каждый возвращает.
- [ ] Я сортирую числа и строки с функцией сравнения.
- [ ] Я применяю делегирование и читаю data-атрибуты через `dataset`.
- [ ] В моём списке дел работают фильтры и счётчик.
