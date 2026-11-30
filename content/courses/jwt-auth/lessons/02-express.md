---
title: "Первый сервер на Express: маршруты, middleware и CORS"
duration: 40
summary: "Создаём проект на Express 5, поднимаем сервер заметок, пишем маршруты GET и POST, подключаем express.json(), CORS и автоперезапуск."
tags: [nodejs, express, middleware, cors]
resources:
  - type: docs
    title: "Установка Express"
    url: https://expressjs.com/en/starter/installing.html
    lang: en
    note: "Как создать package.json и установить Express: сравните с первыми шагами практики."
  - type: docs
    title: "Маршрутизация в Express"
    url: https://expressjs.com/en/guide/routing.html
    lang: en
    note: "Разделы Basic routing и Route paths: как адрес запроса находит свой обработчик."
  - type: docs
    title: "Использование middleware"
    url: https://expressjs.com/en/guide/using-middleware.html
    lang: en
    note: "Как app.use() выстраивает функции в цепочку и что происходит при вызове next()."
  - type: docs
    title: "CORS на MDN"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS
    lang: en
    note: "Зачем браузеру заголовок Access-Control-Allow-Origin и что такое источник."
---

В прошлом уроке вы отправляли запросы на чужой сервер. Теперь напишем свой: он будет принимать запросы, разбирать JSON и отвечать. Именно на этот сервер мы позже добавим регистрацию, вход и защиту заметок.

## Теория

### Express и маршруты

Express — самый популярный фреймворк для серверов на Node.js. Он берёт на себя рутину: приём соединений, разбор адреса, отправку ответа. Вам остаётся описать маршруты.

Маршрут — это связка «метод + адрес + обработчик». Обработчик получает два объекта: `req` (что пришло) и `res` (что ответить). Метод `res.json()` отправляет JSON и сам ставит заголовок `Content-Type`, а `res.status()` задаёт код состояния.

```js title="Один маршрут"
app.get("/api/notes", (req, res) => {
  res.json(notes);
});
```

### Middleware

Middleware — функция, которая стоит между запросом и обработчиком и получает три аргумента: `req`, `res` и `next`. Вызвав `next()`, она пропускает запрос дальше по цепочке. Не вызвав — отвечает сама, и обработчик не сработает. Подключают middleware командой `app.use()`.

```js title="Простейший middleware"
function logRequest(req, res, next) {
  console.log(req.method, req.url);
  next();
}
```

Главный middleware этого урока — `express.json()`. Он читает тело запроса, разбирает JSON и кладёт результат в `req.body`. Без него обработчик POST получит пустой объект.

### GET и POST

GET отдаёт данные, POST создаёт новые. Если всё хорошо, POST отвечает кодом 201. Если клиент прислал некорректные данные — 400 и сообщение об ошибке.

### CORS

Браузер запрещает странице отправлять запросы на другой источник. Источник — это схема, домен и порт: `localhost:5173` и `localhost:3000` — разные источники. Наш React-клиент будет работать на одном порту, а сервер — на другом, поэтому браузер станет блокировать запросы.

CORS — способ для сервера разрешить такие запросы: он добавляет в ответ заголовок `Access-Control-Allow-Origin` с адресом страницы, которой доверяет. Пакет `cors` делает это одной строкой.

## Практика

1. Создайте папку проекта и файл `package.json`.

```bash title="Терминал"
mkdir notes-server && cd notes-server
npm init -y
```

2. Откройте папку в редакторе и замените содержимое `package.json`.

```json title="package.json"
{
  "name": "notes-server",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "node --watch server.js",
    "start": "node server.js"
  }
}
```

Строка `"type": "module"` включает современный синтаксис `import`. Флаг `--watch` — автоперезапуск: сервер сам перезапустится, когда вы сохраните файл.

3. Установите зависимости. Два последних пакета понадобятся в уроках про пароли и токены — ставим сразу, чтобы больше к этому не возвращаться.

```bash title="Терминал"
npm install express cors bcryptjs jsonwebtoken
```

4. Создайте `server.js` с одним маршрутом.

```js title="server.js"
import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Сервер заметок работает");
});

app.listen(3000, () => {
  console.log("Сервер запущен: http://localhost:3000");
});
```

5. Запустите сервер и откройте http://localhost:3000 в браузере. Останавливают сервер сочетанием Ctrl+C.

```bash title="Терминал"
npm start
```

6. Добавьте разбор JSON и два маршрута. Файл целиком:

```js title="server.js"
import express from "express";
import { randomUUID } from "node:crypto";

const app = express();
app.use(express.json());

const notes = [{ id: randomUUID(), title: "Первая заметка" }];

app.get("/", (req, res) => {
  res.send("Сервер заметок работает");
});

app.get("/api/notes", (req, res) => {
  res.json(notes);
});

app.post("/api/notes", (req, res) => {
  const { title } = req.body ?? {};
  if (!title) {
    return res.status(400).json({ error: "Поле title обязательно" });
  }
  const note = { id: randomUUID(), title };
  notes.push(note);
  res.status(201).json(note);
});

app.listen(3000, () => {
  console.log("Сервер запущен: http://localhost:3000");
});
```

Запись `req.body ?? {}` защищает от запроса без тела: в нём `req.body` равно `undefined`.

7. Запустите сервер в режиме разработки и проверьте маршруты в другом терминале.

```bash title="Терминал"
npm run dev
```

```bash title="Терминал"
curl http://localhost:3000/api/notes
```

```bash title="Терминал"
curl -i -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy milk"}'
```

Вы получите 201 и созданную заметку с её `id`. Уберите из тела `title` — сервер ответит 400. Измените что-нибудь в `server.js` и сохраните: в терминале появится сообщение о перезапуске, а второй запрос покажет уже две заметки.

8. Подключите CORS: добавьте в начало файла `import cors from "cors";`, а рядом с `app.use(express.json());` — строку `app.use(cors());`.

:::note Запомни
Middleware выполняются сверху вниз. `express.json()` должен стоять выше маршрутов, которые читают `req.body`, иначе обработчик получит пустой объект.
:::

:::tip Совет
Ответ сервера можно посмотреть и в браузере: откройте http://localhost:3000/api/notes — это обычный GET-запрос.
:::

:::warning Осторожно
Ошибка `EADDRINUSE` означает, что порт 3000 занят — скорее всего, сервер уже запущен в другом терминале. Остановите его сочетанием Ctrl+C и запустите снова.
:::

## Самопроверка

- [ ] Я создал проект и запускаю сервер командой `npm run dev`.
- [ ] Я могу объяснить, что такое middleware и зачем нужен `express.json()`.
- [ ] Мой сервер отдаёт заметки через GET и создаёт их через POST с кодом 201.
- [ ] Я знаю, почему React-клиенту понадобится CORS.
