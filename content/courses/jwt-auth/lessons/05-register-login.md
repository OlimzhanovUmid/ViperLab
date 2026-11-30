---
title: "Регистрация и вход: хранение пользователей и хэширование паролей"
duration: 40
summary: "Добавляем на сервер настоящую регистрацию и вход: храним пользователей, хэшируем пароли bcryptjs, проверяем пароль и выдаём JWT."
tags: [регистрация, bcrypt, пароли, jwt]
resources:
  - type: docs
    title: "Репозиторий bcrypt.js"
    url: https://github.com/dcodeIO/bcrypt.js
    lang: en
    note: "Раздел Usage: как работают функции hash и compare."
  - type: docs
    title: "Хранение паролей: шпаргалка OWASP"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
    lang: en
    note: "Почему пароли хранят в хэшированном виде, что такое соль и почему обычный хэш без соли не спасает."
  - type: docs
    title: "Репозиторий node-jsonwebtoken"
    url: https://github.com/auth0/node-jsonwebtoken
    lang: en
    note: "jwt.sign() и опция expiresIn."
  - type: docs
    title: "Аутентификация: шпаргалка OWASP"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
    lang: en
    note: "Требования к паролям и что писать пользователю при ошибке входа."
---

В уроке 3 вход работал только по email — это была заглушка. Сегодня сделаем настоящее: пользователь регистрируется с email и паролем, сервер хранит пароль только в хэшированном виде, а после входа выдаёт JWT из урока 4.

## Теория

### Где живут пользователи

Пользователь — это объект `{ id, email, passwordHash }`. В учебном проекте мы держим их в массиве в памяти сервера. При перезапуске массив очищается — для занятий это нормально и даже удобно.

:::note Запомни
Массив в памяти подходит только для учебного проекта. В настоящем проекте пользователей хранят в базе данных: она не теряется при перезапуске, быстро находит запись по email и общая для всех серверов приложения.
:::

### Хэширование паролей

Хэш — одностороннее преобразование: из пароля получается хэш, а обратно из хэша пароль не получить. Плюс bcrypt добавляет случайную соль, поэтому у одинаковых паролей хэши разные. И ещё bcrypt специально медленный: перебор паролей становится дорогим.

Проверка пароля — тоже хэширование: `bcrypt.compare` хэширует введённый пароль с той же солью и сравнивает два хэша.

```js title="bcrypt на примере"
import bcrypt from "bcryptjs";

const hash = await bcrypt.hash("my-secret-password", 10);
console.log(hash); // длинная строка, начинающаяся с $2
console.log(await bcrypt.compare("my-secret-password", hash)); // true
console.log(await bcrypt.compare("wrong-password", hash)); // false
```

Число 10 — стоимость: сколько работы заложено в один хэш. Чем больше, тем медленнее перебор.

### Регистрация

Порядок такой: проверить данные (иначе 400), убедиться, что email свободен (иначе 409 Conflict), хэшировать пароль, сохранить пользователя, выдать токен и ответить 201.

### Вход и проверка пароля

Найти пользователя по email, проверить пароль через `bcrypt.compare` и в случае успеха выдать токен. Если email или пароль неверные — один и тот же ответ 401.

### Выдача токена

Функция `createAccessToken` подписывает payload с `userId` на один час. Ответ сервера — `{ accessToken, user }`: токен и публичные данные пользователя. Токен мы сразу назвали access, потому что в уроке 7 к нему добавится второй, refresh.

## Практика

1. Потренируйтесь на отдельном файле: создайте `bcrypt-demo.js` с кодом из раздела про хэширование и запустите его.

```bash title="Терминал"
node bcrypt-demo.js
```

Запустите дважды: хэш каждый раз новый, а проверка всё равно даёт `true`. Файл можно удалить.

2. Замените `server.js` целиком. Ниже он разбит на три блока — вставьте их подряд. Первый блок: настройки, хранилища и функции для токена.

```js title="server.js: блок 1"
import "dotenv/config";
import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { randomUUID } from "node:crypto";

const app = express();
const secret = process.env.JWT_SECRET;
if (!secret) throw new Error("JWT_SECRET не задан: проверьте файл .env");

app.use(express.json());
app.use(cors());

const users = [];
const notes = [];

function createAccessToken(userId) {
  return jwt.sign({ userId }, secret, { expiresIn: "1h" });
}

function authResponse(user) {
  return {
    accessToken: createAccessToken(user.id),
    user: { id: user.id, email: user.email },
  };
}
```

Секрет читается один раз при старте, а проверка сразу подсказывает, если `.env` забыли. Функция `authResponse` собирает ответ: свежий токен и публичные данные пользователя.

3. Второй блок: регистрация и вход.

```js title="server.js: блок 2"
app.post("/api/auth/register", async (req, res) => {
  const { email, password } = req.body ?? {};
  const valid = typeof email === "string" && typeof password === "string" && password.length >= 8;
  if (!valid) {
    return res.status(400).json({ error: "Нужны email и пароль длиной от 8 символов" });
  }
  const exists = users.some((user) => user.email === email);
  if (exists) {
    return res.status(409).json({ error: "Этот email уже зарегистрирован" });
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const user = { id: randomUUID(), email, passwordHash };
  users.push(user);
  res.status(201).json(authResponse(user));
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  const user = users.find((item) => item.email === email);
  const passwordOk =
    user && typeof password === "string" && (await bcrypt.compare(password, user.passwordHash));
  if (!passwordOk) {
    return res.status(401).json({ error: "Неверный email или пароль" });
  }
  res.json(authResponse(user));
});
```

4. Третий блок: маршруты заметок, обработчик ошибок и запуск.

```js title="server.js: блок 3"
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

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Внутренняя ошибка сервера" });
});

app.listen(3000, () => {
  console.log("Сервер запущен: http://localhost:3000");
});
```

Обработчик ошибок — middleware с четырьмя аргументами. В Express 5 ошибка внутри асинхронного обработчика сама попадает сюда, и клиент получает понятный 500 вместо зависшего запроса.

5. Зарегистрируйте первого пользователя.

```bash title="Терминал"
curl -i -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "anya@example.com", "password": "password-anya"}'
```

В ответе — код 201, поле `accessToken` и пользователь без пароля.

6. Проверьте отказы: повторная регистрация того же email даст 409, пароль короче восьми символов — 400. Затем войдите с неверным паролем (401) и с верным.

```bash title="Терминал"
curl -i -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "anya@example.com", "password": "password-anya"}'
```

7. Вставьте токен из ответа на jwt.io: в payload вы увидите `userId`, `iat` и `exp` — ровно на час позже `iat`.

:::warning Осторожно
Пароли нельзя хранить и записывать в логи открытым текстом — только хэш. И не возвращайте `passwordHash` клиенту: в ответе мы собираем отдельный объект только с `id` и `email`.
:::

:::tip Совет
Сервер перезапускается при каждом сохранении файла, и пользователи исчезают. Держите под рукой команды curl из этого урока, чтобы быстро зарегистрировать Аню и Бориса заново.
:::

## Самопроверка

- [ ] Я могу объяснить, почему пароли хранят в хэшированном виде и что такое соль.
- [ ] Мой сервер регистрирует пользователя и отвечает 201 с токеном.
- [ ] Вход с неверным паролем даёт 401, с верным — токен.
- [ ] Я знаю, почему в учебном проекте можно хранить пользователей в памяти, а в настоящем нельзя.
