---
title: "Защищаем маршруты: проверка JWT, ошибки токена и права доступа"
duration: 40
summary: "Пишем middleware, который проверяет JWT из заголовка Authorization, разбираемся с ошибками токена и разрешаем удалять только свои заметки."
tags: [jwt, middleware, авторизация, express]
resources:
  - type: docs
    title: "Заголовок Authorization на MDN"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Authorization
    lang: en
    note: "Схема Bearer: как именно передаётся токен в заголовке."
  - type: docs
    title: "Как писать middleware для Express"
    url: https://expressjs.com/en/guide/writing-middleware.html
    lang: en
    note: "Как работают аргументы req, res и next в собственной функции."
  - type: docs
    title: "Обработка ошибок в Express"
    url: https://expressjs.com/en/guide/error-handling.html
    lang: en
    note: "Обработчик ошибок с четырьмя аргументами и чем он отличается от обычного middleware."
  - type: docs
    title: "Безопасность REST: шпаргалка OWASP"
    url: https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html
    lang: en
    note: "Мысль «запрещено всё, что не разрешено явно» и проверка прав на каждом запросе."
---

Регистрация и вход работают, но заметки по-прежнему доступны всем: сервер просто не знает, кто их просит. Добавим middleware, который проверяет JWT и сообщает обработчику, кто к нему пришёл, — а заодно научимся проверять права доступа.

## Теория

### Заголовок Authorization

Клиент передаёт токен в заголовке `Authorization` в формате `Bearer <токен>`. Слово Bearer означает «предъявитель»: считается, что токен показывает тот, кому он выдан. В fetch это выглядит так:

```js title="Запрос с токеном"
const response = await fetch("http://localhost:3000/api/notes", {
  headers: { Authorization: "Bearer " + token },
});
```

### Middleware проверки

Схема одна и та же в любом проекте: достать токен из заголовка, проверить подпись и срок через `jwt.verify`, записать payload в `req.user` и вызвать `next()`. Обработчики ниже смогут читать `req.user.userId`, не задумываясь о токенах.

### Ошибки токена

Ответ всегда 401, но с разным текстом. Нет заголовка или это не Bearer — «Нужен токен». Подпись не совпала — «Токен недействителен». Срок вышел — «Токен истёк». Разница в тексте нужна клиенту: получив «истёк», он сможет тихо обновить токен и повторить запрос — сделаем это в уроке 8.

### Права доступа

Аутентификация говорит «это Аня», авторизация — «эта заметка не Ани, удалять нельзя». Оба решения принимает сервер, и только сервер: клиент — это чужой компьютер, ему нельзя верить. Заметки мы отфильтруем по владельцу, а при удалении сверим автора заметки с пользователем из токена.

:::warning Осторожно
Идентификатор пользователя берите только из `req.user` — он получен из проверенного токена. Если верить `userId` из тела запроса, любой сможет читать и удалять чужие заметки.
:::

## Практика

1. Добавьте функцию `auth` после `authResponse` — она и есть middleware проверки.

```js title="server.js: middleware проверки"
function auth(req, res, next) {
  const [scheme, token] = (req.headers.authorization ?? "").split(" ");
  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ error: "Нужен токен" });
  }
  try {
    req.user = jwt.verify(token, secret);
    next();
  } catch (error) {
    const reason = error.name === "TokenExpiredError" ? "Токен истёк" : "Токен недействителен";
    res.status(401).json({ error: reason });
  }
}
```

2. Замените оба маршрута заметок: теперь они с `auth` и работают только с заметками текущего пользователя.

```js title="server.js: защищённые заметки"
app.get("/api/notes", auth, (req, res) => {
  const own = notes.filter((note) => note.userId === req.user.userId);
  res.json(own);
});

app.post("/api/notes", auth, (req, res) => {
  const { title } = req.body ?? {};
  if (!title) {
    return res.status(400).json({ error: "Поле title обязательно" });
  }
  const note = { id: randomUUID(), userId: req.user.userId, title };
  notes.push(note);
  res.status(201).json(note);
});
```

3. Добавьте удаление. Свою заметку можно, чужую — нет.

```js title="server.js: удаление заметки"
app.delete("/api/notes/:id", auth, (req, res) => {
  const index = notes.findIndex((note) => note.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "Заметка не найдена" });
  }
  if (notes[index].userId !== req.user.userId) {
    return res.status(403).json({ error: "Это не ваша заметка" });
  }
  notes.splice(index, 1);
  res.status(204).end();
});
```

4. Зарегистрируйте двух пользователей и создайте заметку от имени Ани. Токены скопируйте из ответов.

```bash title="Терминал"
curl -X POST http://localhost:3000/api/auth/register -H "Content-Type: application/json" \
  -d '{"email": "anya@example.com", "password": "password-anya"}'
curl -X POST http://localhost:3000/api/auth/register -H "Content-Type: application/json" \
  -d '{"email": "boris@example.com", "password": "password-boris"}'
```

```bash title="Терминал"
curl -i -X POST http://localhost:3000/api/notes \
  -H "Authorization: Bearer <токен Ани>" \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy milk"}'
```

5. Проверьте доступ: подставляйте токены вместо текста в угловых скобках.

```bash title="Терминал"
curl -i http://localhost:3000/api/notes -H "Authorization: Bearer <токен Ани>"
curl -i http://localhost:3000/api/notes
curl -i http://localhost:3000/api/notes -H "Authorization: Bearer <токен Бориса>"
```

Аня получит свою заметку, запрос без токена — 401 «Нужен токен», Борис — пустой массив.

6. Пусть Борис удалит Анину заметку: вставьте её `id` из шага 4.

```bash title="Терминал"
curl -i -X DELETE http://localhost:3000/api/notes/<id заметки> \
  -H "Authorization: Bearer <токен Бориса>"
```

Ответ — 403 «Это не ваша заметка». Тот же запрос с токеном Ани даст 204, а повторный — уже 404.

7. Доведите токен до истечения: замените в `createAccessToken` `"1h"` на `"20s"`, войдите заново, подождите 20 секунд и запросите заметки — получите 401 «Токен истёк». Верните `"1h"` обратно.

:::note Запомни
Middleware указывают перед обработчиком: `app.get("/api/notes", auth, (req, res) => {...})`. Запрос дойдёт до обработчика только если `auth` вызовет `next()`.
:::

:::tip Совет
Получили 401 — смотрите текст в поле `error`. «Нужен токен» — забыли заголовок, «Токен истёк» — войдите заново, «Токен недействителен» — токен повреждён или подписан другим ключом.
:::

## Самопроверка

- [ ] Я написал middleware, который проверяет JWT и передаёт пользователя в `req.user`.
- [ ] Я умею объяснить, почему все ошибки токена — это 401, а чужая заметка — 403.
- [ ] Мой сервер отдаёт каждому только его заметки и не даёт удалять чужие.
- [ ] Я видел ответ «Токен истёк» на самом деле.
