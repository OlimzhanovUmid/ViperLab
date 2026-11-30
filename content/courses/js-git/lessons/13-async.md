---
title: "Асинхронность: setTimeout, промисы, fetch и async/await"
duration: 45
summary: "Разбираемся, почему JavaScript не ждёт: таймеры, промисы, запросы к серверу через fetch и удобная запись async и await с обработкой ошибок."
tags: [javascript, асинхронность, промисы, fetch]
resources:
  - type: tutorial
    title: "Промисы"
    url: "https://learn.javascript.ru/promise-basics"
    lang: ru
    note: "Читайте про то, что такое промис, его состояния и методы then и catch."
  - type: tutorial
    title: "Async/await"
    url: "https://learn.javascript.ru/async-await"
    lang: ru
    note: "Разделы про async, await и обработку ошибок через try и catch."
  - type: tutorial
    title: "Fetch"
    url: "https://learn.javascript.ru/fetch"
    lang: ru
    note: "Первые разделы: базовый синтаксис fetch, проверка response.ok и чтение JSON."
  - type: docs
    title: "Using the Fetch API на MDN"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch"
    lang: en
    note: "Разделы про проверку статуса ответа и обработку ошибок сети."
---

Кнопка «Добавить» в списке дел срабатывает мгновенно, а запрос к серверу — нет: ответ может идти секунды. Если бы JavaScript просто ждал, страница замирала бы. Сегодня разберёмся, как язык работает с долгими операциями, и загрузим на страницу настоящие данные из интернета.

## Теория

### Зачем нужна асинхронность

JavaScript выполняет код построчно и не любит ждать. Долгие операции — таймер, загрузку файла, запрос к серверу — он запускает и идёт дальше, а результат получает позже через функцию-колбэк.

### setTimeout

```js title="script.js"
console.log("Начало");

setTimeout(() => {
  console.log("Прошло 2 секунды");
}, 2000);

console.log("Конец");
// Порядок: Начало, Конец, Прошло 2 секунды
```

`setTimeout` принимает функцию и задержку в миллисекундах. Строка «Конец» напечатается раньше — JavaScript не ждёт таймер.

### Промисы

Промис — это объект-обещание: результат появится позже. Он находится в одном из состояний: ожидание, выполнен или отклонён. Результат получают через `then`, ошибку — через `catch`.

```js title="script.js"
const wait = new Promise((resolve, reject) => {
  setTimeout(() => resolve("Готово"), 1000);
});

wait
  .then((result) => console.log(result))
  .catch((error) => console.log(error.message));
```

Внутри промиса две функции: `resolve(value)` — «всё получилось, вот результат», `reject(error)` — «что-то пошло не так».

### fetch

`fetch` загружает данные по адресу и возвращает промис. Публичный сервис JSONPlaceholder отдаёт тестовые данные — например, список пользователей.

```js title="script.js"
fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  .then((users) => console.log(users))
  .catch((error) => console.log(error.message));
```

`response.json()` читает ответ и превращает его в объект или массив. Это тоже промис, поэтому вызов ставят в следующем `then`.

### async и await

Запись с `then` быстро становится громоздкой. Ключевые слова `async` и `await` позволяют писать асинхронный код как обычный.

```js title="script.js"
async function loadUsers() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await response.json();
  console.log(users);
}
```

`async` ставится перед `function`, `await` — перед промисом, которого нужно дождаться. Внутри такой функции код ждёт результата, а страница продолжает работать.

### Ошибки: try, catch, finally

```js title="script.js"
async function loadUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
      throw new Error("Сервер ответил: " + response.status);
    }
    const users = await response.json();
    console.log("Пользователей: " + users.length);
  } catch (error) {
    console.log("Не получилось: " + error.message);
  } finally {
    console.log("Запрос завершён");
  }
}
```

`try` — «пробуем», `catch` — «если что-то пошло не так», `finally` выполняется всегда. `throw new Error` создаёт ошибку вручную.

:::note Запомни
`fetch` считает успешным и ответ 404 — промис выполнится, просто в данных будет сообщение об ошибке. Поэтому статус проверяют сами через `response.ok` и создают ошибку через `throw`.
:::

## Практика

Загрузим список пользователей из JSONPlaceholder и покажим его карточками.

1. Создайте папку проекта с тремя файлами. Разметка:

```html title="index.html"
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Пользователи</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Пользователи</h1>
  <button id="load" type="button">Загрузить</button>
  <p id="status" class="status"></p>
  <ul id="users" class="users"></ul>
  <script src="script.js"></script>
</body>
</html>
```

2. Стили:

```css title="style.css"
body {
  font-family: Arial, sans-serif;
  max-width: 560px;
  margin: 40px auto;
  padding: 0 16px;
}

.status {
  min-height: 24px;
  color: #666;
}

.users {
  list-style: none;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.user {
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
}

.user h2 {
  margin: 0 0 4px;
  font-size: 16px;
}
```

3. Первая часть `script.js` — адрес сервиса, элементы и функция, которая рисует карточки.

```js title="script.js"
const API_URL = "https://jsonplaceholder.typicode.com/users";

const loadButton = document.querySelector("#load");
const statusText = document.querySelector("#status");
const usersList = document.querySelector("#users");

function renderUsers(users) {
  usersList.innerHTML = "";

  users.forEach((user) => {
    const item = document.createElement("li");
    item.className = "user";

    const name = document.createElement("h2");
    name.textContent = user.name;

    const email = document.createElement("p");
    email.textContent = user.email;

    const city = document.createElement("p");
    city.textContent = `Город: ${user.address.city}`;

    item.append(name, email, city);
    usersList.append(item);
  });
}
```

4. Вторая часть — асинхронная загрузка. Кнопка блокируется на время запроса, а `finally` возвращает её в работу.

```js title="script.js"
async function loadUsers() {
  loadButton.disabled = true;
  statusText.textContent = "Загружаем...";

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error("сервер ответил " + response.status);
    }
    const users = await response.json();
    renderUsers(users);
    statusText.textContent = "Загружено пользователей: " + users.length;
  } catch (error) {
    statusText.textContent = "Не получилось загрузить: " + error.message;
  } finally {
    loadButton.disabled = false;
  }
}

loadButton.addEventListener("click", loadUsers);
```

5. Сохраните и нажмите «Загрузить»: появятся десять карточек. Затем отключите интернет и нажмите ещё раз — вы увидите сообщение об ошибке, а страница продолжит работать.
6. Добавьте в начало файла функцию задержки, а в `loadUsers` перед `fetch` — строку `await delay(1500);`. Теперь надпись «Загружаем...» видна полторы секунды.

```js title="script.js"
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
```

## Самопроверка

- [ ] Я объясняю, почему код после `setTimeout` выполняется раньше таймера.
- [ ] Я использую промисы с `then` и `catch`.
- [ ] Я делаю запрос через `fetch`, проверяю `response.ok` и читаю ответ через `json()`.
- [ ] Я пишу async-функцию с `await` и обрабатываю ошибки через `try` и `catch`.
- [ ] У меня на странице загружается список пользователей, а при ошибке появляется понятное сообщение.
