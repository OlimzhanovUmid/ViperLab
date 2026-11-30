---
title: "Refresh-токены: короткий access, долгий refresh и выход"
duration: 40
summary: "Делим токен на короткий access и долгий refresh, храним refresh в httpOnly cookie, добавляем обновление токена и выход с отзывом."
tags: [refresh-токен, jwt, cookie, сессии]
resources:
  - type: docs
    title: "Refresh-токены в документации Auth0"
    url: https://auth0.com/docs/secure/tokens/refresh-tokens
    lang: en
    note: "Зачем нужен отдельный токен для обновления и как выглядит его жизненный цикл."
  - type: docs
    title: "Access-токены в документации Auth0"
    url: https://auth0.com/docs/secure/tokens/access-tokens
    lang: en
    note: "Почему access-токен живёт минуты, а не недели."
  - type: docs
    title: "HTTP-куки на MDN"
    url: https://developer.mozilla.org/ru/docs/Web/HTTP/Cookies
    lang: ru
    note: "Атрибуты HttpOnly, Secure, SameSite и Max-Age."
  - type: docs
    title: "Управление сессиями: шпаргалка OWASP"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
    lang: en
    note: "Обновление и завершение сеанса: что должно происходить при выходе."
---

Сейчас после входа выдаётся один токен на час. Если его украсть, злоумышленник целый час сможет пользоваться аккаунтом, а отозвать токен мы не в силах. Разделим его на два: короткий access для запросов и долгий refresh, который хранится на сервере — и потому его можно отозвать.

## Теория

### Зачем нужны два токена

JWT нельзя отменить раньше срока. Можно сделать токен коротким — на 15 минут, — но тогда пользователя заставят входить заново каждые 15 минут. Решение — пара токенов.

Access-токен живёт минуты и прикладывается к каждому запросу. Refresh-токен живёт дни и используется с одной целью: получить новый access-токен, когда старый истёк. Если access украли — вред ограничен пятнадцатью минутами. Нужно перекрыть доступ — отзываем refresh, и через 15 минут у злоумышленника не остаётся ничего.

### Схема

1. При входе сервер выдаёт access-токен в JSON и refresh-токен в httpOnly cookie.
2. Каждый запрос клиент подписывает access-токеном.
3. Когда access истёк, сервер отвечает 401 «Токен истёк».
4. Клиент тихо, без формы входа, вызывает `POST /api/auth/refresh`.
5. Сервер проверяет refresh-токен и выдаёт новый access.

Refresh-токен у нас — не JWT, а случайная строка `randomUUID()`. Сервер запоминает её в коллекции `Map` вместе с пользователем и сроком действия. Получился сеанс из урока 3, только живёт он в cookie и нужен лишь для обновления.

### Отзыв при выходе

Выход — это две операции: удалить запись о refresh-токене из `Map` и попросить браузер стереть cookie. Access-токен у клиента останется, но умрёт максимум через 15 минут — это цена, которую принимают.

### Где хранить токены на клиенте

| Токен | Где хранится | Почему |
| --- | --- | --- |
| access | в переменной в памяти страницы | исчезает при перезагрузке, но быстро восстанавливается |
| refresh | в httpOnly cookie | браузер отправляет её сам, JavaScript страницы её не видит |

:::note Запомни
`httpOnly` запрещает JavaScript читать cookie. Даже если злоумышленнику удастся выполнить свой скрипт на странице (об этом — в уроке 9), refresh-токен он не прочитает.
:::

## Практика

1. Установите пакет для чтения cookie и обновите импорты в начале `server.js`.

```bash title="Терминал"
npm install cookie-parser
```

```js title="server.js: импорты"
import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { randomUUID } from "node:crypto";
```

Рядом с `app.use(cors());` добавьте `app.use(cookieParser());` — теперь cookie доступны в `req.cookies`.

2. Добавьте хранилище refresh-токенов сразу после `const notes = [];`.

```js title="server.js: хранилище"
const refreshTokens = new Map(); // refreshToken -> { userId, expiresAt }
const REFRESH_TTL = 7 * 24 * 60 * 60 * 1000; // 7 суток в миллисекундах
```

3. Сократите жизнь access-токена: в функции `createAccessToken` замените `"1h"` на `"15m"`. Сразу после неё добавьте выдачу refresh-токена.

```js title="server.js: выдача refresh-токена"
function issueRefreshToken(res, userId) {
  const refreshToken = randomUUID();
  const expiresAt = Date.now() + REFRESH_TTL;
  refreshTokens.set(refreshToken, { userId, expiresAt });
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    maxAge: REFRESH_TTL,
  });
}
```

4. В обработчике `register` добавьте строку `issueRefreshToken(res, user.id);` прямо перед `res.status(201).json(authResponse(user));`. В обработчике `login` — ту же строку перед `res.json(authResponse(user));`.

5. Добавьте два маршрута после `login`.

```js title="server.js: обновление и выход"
app.post("/api/auth/refresh", (req, res) => {
  const token = req.cookies.refreshToken;
  const session = token ? refreshTokens.get(token) : undefined;
  const user = session && users.find((item) => item.id === session.userId);
  if (!user || session.expiresAt < Date.now()) {
    return res.status(401).json({ error: "Сессия истекла, войдите снова" });
  }
  res.json(authResponse(user));
});

app.post("/api/auth/logout", (req, res) => {
  refreshTokens.delete(req.cookies.refreshToken);
  res.clearCookie("refreshToken");
  res.status(204).end();
});
```

Выход не требует access-токена: если тот уже истёк, пользователь всё равно должен суметь выйти.

6. Войдите и сохраните cookie в файл.

```bash title="Терминал"
curl -c cookies.txt -i -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "anya@example.com", "password": "password-anya"}'
```

Среди заголовков найдите `Set-Cookie` со значением `refreshToken=...` и флагами `HttpOnly`, `SameSite=Strict`. Браузер сохранит его сам.

7. Обновите токен — в ответе придёт новый `accessToken`.

```bash title="Терминал"
curl -b cookies.txt -X POST http://localhost:3000/api/auth/refresh
```

8. Выйдите и попробуйте обновиться ещё раз.

```bash title="Терминал"
curl -b cookies.txt -X POST http://localhost:3000/api/auth/logout
curl -b cookies.txt -i -X POST http://localhost:3000/api/auth/refresh
```

Первый запрос даст 204, второй — 401: refresh-токен отозван, хотя cookie ещё лежит в файле.

:::tip Совет
`-c cookies.txt` просит curl сохранить полученные cookie в файл, а `-b cookies.txt` — приложить их к запросу. Браузер делает то же самое автоматически, а curl нужно сказать явно.
:::

:::warning Осторожно
В учебном проекте refresh-токены лежат в памяти и пропадают при перезапуске сервера: после каждого сохранения файла придётся войти заново. В настоящем проекте их хранят в базе данных — вместе с пользователем, сроком действия и названием устройства.
:::

## Самопроверка

- [ ] Я умею объяснить, зачем access-токен делают коротким, а refresh — долгим.
- [ ] Мой сервер выдаёт refresh-токен в httpOnly cookie и обновляет access по нему.
- [ ] После выхода refresh-токен больше не работает.
- [ ] Я знаю, где на клиенте хранится каждый из токенов.
