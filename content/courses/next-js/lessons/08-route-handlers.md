---
title: "Route Handlers и вход по cookie"
duration: 60
summary: "Создаём API приложения на Route Handlers, добавляем вход с httpOnly cookie и подписанным токеном и закрываем страницы заметок от гостей."
tags: [next, route-handlers, cookie, csrf]
resources:
  - type: docs
    title: "route.ts: Route Handlers"
    url: "https://nextjs.org/docs/app/api-reference/file-conventions/route"
    lang: en
    note: "Разделы HTTP Methods, Parameters и Request Body: какие функции экспортировать и как читать тело запроса."
  - type: docs
    title: "cookies: справочник"
    url: "https://nextjs.org/docs/app/api-reference/functions/cookies"
    lang: en
    note: "Таблицы Methods и Options и раздел Good to know: как читать cookie и где их можно менять."
  - type: docs
    title: "Аутентификация: руководство"
    url: "https://nextjs.org/docs/app/guides/authentication"
    lang: en
    note: "Разделы Session Management и Route Handlers: секрет, настройки cookie и проверка прав в обработчиках."
  - type: docs
    title: "Защита от CSRF — OWASP"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html"
    lang: en
    note: "Разделы про проверку заголовка Origin, атрибут SameSite и CSRF-токены: почему одной настройки cookie мало."
---

«Заметки» сейчас может менять любой посетитель, а из курса про JWT вы знаете: прежде чем менять данные, приложение должно узнать пользователя. В этом уроке вынесем изменения данных в API приложения — Route Handlers, — добавим вход по логину и паролю и закроем страницы от гостей.

## Теория

### Route Handler: адрес, который отвечает не страницей

Страница возвращает HTML. Route Handler — файл `route.ts` в папке маршрута — возвращает ответ API, чаще всего JSON. Функции в нём называют по HTTP-методу: `GET`, `POST`, `PUT`, `PATCH`, `DELETE`. Файл `app/api/notes/route.ts` отвечает по адресу `/api/notes`.

```ts
import { notes } from "../../notes/data";

export async function GET() {
  return Response.json(notes);
}
```

`Response.json()` — стандартный способ веб-платформы вернуть JSON; вторым аргументом можно передать статус, например `{ status: 401 }`. GET-обработчики не кэшируются по умолчанию, список всегда свежий. Тело запроса читают методом `request.json()`.

### Cookie и подписанный токен

Cookie — запись, которую сервер просит браузер хранить и прикладывать к каждому запросу на этот сайт. В курсе про JWT токен лежал в `localStorage`. Для Next.js cookie с флагом `httpOnly` лучше:

| | `localStorage` | cookie с `httpOnly` |
| --- | --- | --- |
| Кто читает | любой скрипт страницы | только сервер |
| Попадает на сервер | вручную, через заголовок | сам, с каждым запросом |
| Кража через XSS | возможна | нет |

Токен подпишем секретом. Подпись HMAC — хэш от данных и секретного ключа, без ключа её не подделать. Токен состоит из данных и их подписи через точку. Сервер пересчитывает подпись и сверяет: подменил кто-то логин в cookie — подпись не совпала. Секрет берут из переменной окружения: в коде его держать нельзя. В настоящих проектах токены подписывает библиотека — например, Jose.

### CSRF: когда cookie работает на чужого

Раз браузер сам прикладывает cookie к любому запросу на ваш сайт, чужая страница может заставить его отправить запрос от имени вошедшего пользователя. Это CSRF — подделка межсайтового запроса. Защита из двух слоёв:

- `sameSite: "lax"` в настройках cookie — браузер не прикладывает её к запросам с чужих сайтов, кроме переходов по ссылкам;
- проверка заголовка `Origin` в обработчиках, которые что-то меняют: в нём записан адрес страницы, откуда пришёл запрос. Чужой адрес — отказ со статусом 403.

Если заголовка `Origin` нет, выручает CSRF-токен — случайное значение, которое страница вкладывает в форму, а сервер сверяет. Подробности — в шпаргалке OWASP из материалов.

### Чтение cookie на сервере

В серверном коде cookie читает асинхронная функция `cookies()` из `next/headers`:

```ts
const store = await cookies();
const token = store.get("session")?.value ?? "";
```

Менять cookie можно только в Server Action и Route Handler: они формируют ответ, в заголовке которого браузер получает команду сохранить cookie. Страница без действующего токена вызывает `redirect("/login")`, обработчик возвращает 401.

:::note Запомни
`cookies()` асинхронная: `const store = await cookies();`. Выставить и удалить cookie можно только в Server Action или Route Handler.
:::

:::warning Осторожно
Route Handler — общедоступный адрес: запрос на него можно прислать в обход страницы. Проверки данных и прав должны быть внутри обработчика.
:::

## Практика

Сервер разработки пусть работает. Логин и пароль в уроке демонстрационные: `admin` и `school123`.

1. Сделайте массив заметок общим. Страницы и обработчики Next.js собирает по отдельности, и файл данных может загрузиться в двух копиях — со своим массивом у каждой. Общий массив хранят в `globalThis`. В `app/notes/data.ts` замените объявление `notes`:

```ts title="app/notes/data.ts"
const globalStore = globalThis as typeof globalThis & {
  notesStore?: Note[];
};

export const notes: Note[] = (globalStore.notesStore ??= [
  {
    id: "1",
    title: "Идеи для проекта",
    text: "Сделать приложение для списка дел и показать его на уроке информатики.",
  },
  {
    id: "2",
    title: "Что спросить у учителя",
    text: "Как сохранить заметки в файл и что почитать про серверы.",
  },
  {
    id: "3",
    title: "Сборы на экскурсию",
    text: "Рюкзак, блокнот, две ручки, зарядка и зонт.",
  },
]);
```

В конец файла добавьте функцию, которая создаёт заметку:

```ts title="app/notes/data.ts"
export function addNote(title: string, text: string): Note {
  const note: Note = { id: String(notes.length + 1), title, text };
  notes.push(note);
  return note;
}
```

2. Создайте секрет. В корне проекта создайте `.env.local` с одной строкой — придумайте случайную строку подлиннее или сгенерируйте командой `openssl rand -base64 32`:

```bash title=".env.local"
AUTH_SECRET=случайная-строка-для-подписи
```

3. Создайте файл `app/auth.ts` — подпись, токен и две вспомогательные функции:

```ts title="app/auth.ts"
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

function getSecret() {
  const secret = process.env.AUTH_SECRET;

  if (!secret) {
    throw new Error("Нет переменной окружения AUTH_SECRET");
  }

  return secret;
}

function sign(value: string) {
  return createHmac("sha256", getSecret()).update(value).digest("base64url");
}

export function createToken(login: string) {
  const payload = Buffer.from(JSON.stringify({ login })).toString("base64url");

  return `${payload}.${sign(payload)}`;
}
```

```ts title="app/auth.ts"
export function verifyToken(token: string): string | null {
  const [payload, signature] = token.split(".");

  if (!payload || !signature) {
    return null;
  }

  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(signature);

  if (expected.length !== given.length || !timingSafeEqual(expected, given)) {
    return null;
  }

  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());

    return typeof data.login === "string" ? data.login : null;
  } catch {
    return null;
  }
}
```

```ts title="app/auth.ts"
export async function getSessionLogin(): Promise<string | null> {
  const store = await cookies();

  return verifyToken(store.get("session")?.value ?? "");
}

export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");

  if (!origin || !host) {
    return false;
  }

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
```

`createToken` кодирует логин и добавляет подпись, `verifyToken` пересчитывает подпись и сверяет её. `getSessionLogin` читает cookie `session` и возвращает логин или `null`, `isSameOrigin` сверяет `Origin` с адресом сайта.

4. Создайте `app/api/login/route.ts`:

```ts title="app/api/login/route.ts"
import { cookies } from "next/headers";
import { createToken, isSameOrigin } from "../../auth";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return Response.json({ error: "Запрос с чужого сайта" }, { status: 403 });
  }

  const body = await request.json();
  const login = String(body.login ?? "");
  const password = String(body.password ?? "");

  if (login !== "admin" || password !== "school123") {
    return Response.json({ error: "Неверный логин или пароль" }, { status: 401 });
  }

  const store = await cookies();

  store.set("session", createToken(login), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24,
  });

  return Response.json({ ok: true });
}
```

`httpOnly` прячет cookie от скриптов, `secure` разрешает отправлять её только по HTTPS, `maxAge` задаёт срок жизни в секундах. Пароль в коде — только для урока: в настоящем приложении хранят хэши паролей.

5. Создайте страницу `app/login/page.tsx` и форму `app/login/login-form.tsx`:

```tsx title="app/login/page.tsx"
import Link from "next/link";
import { LoginForm } from "./login-form";

export default function LoginPage() {
  return (
    <main>
      <h1>Вход</h1>
      <p>Демо-доступ: логин admin, пароль school123.</p>
      <LoginForm />
      <Link href="/">На главную</Link>
    </main>
  );
}
```

```tsx title="app/login/login-form.tsx"
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setPending(true);
    const response = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fields),
    });
    const data = await response.json();

    if (!response.ok) {
      setError(data.error ?? "Не удалось войти");
      setPending(false);
      return;
    }

    router.push("/notes");
  }
```

```tsx title="app/login/login-form.tsx"
  return (
    <form onSubmit={handleSubmit}>
      <label>
        Логин
        <input type="text" name="login" required />
      </label>
      <label>
        Пароль
        <input type="password" name="password" required />
      </label>
      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={pending}>
        {pending ? "Входим…" : "Войти"}
      </button>
    </form>
  );
}
```

`onSubmit` перехватывает отправку: `preventDefault()` отменяет перезагрузку, `fetch` шлёт JSON, а `router.push` переводит на страницу списка.

6. Добавьте ссылку «Войти» в шапку. Замените `app/notes/layout.tsx`:

```tsx title="app/notes/layout.tsx"
import Link from "next/link";

export default function NotesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header>
        <nav>
          <Link href="/">Главная</Link>
          <Link href="/notes">Все заметки</Link>
          <Link href="/notes/new">Новая заметка</Link>
          <Link href="/login">Войти</Link>
        </nav>
      </header>
      {children}
    </>
  );
}
```

7. Проверьте вход: неверный пароль даёт сообщение, `admin` и `school123` переводят на `/notes`. В инструментах разработчика (Application в Chrome, Storage в Firefox), в разделе Cookies, есть `session` с галочкой HttpOnly.

8. Создайте `app/api/notes/route.ts`:

```ts title="app/api/notes/route.ts"
import { addNote, notes } from "../../notes/data";
import { getSessionLogin, isSameOrigin } from "../../auth";

export async function GET() {
  return Response.json(notes);
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return Response.json({ error: "Запрос с чужого сайта" }, { status: 403 });
  }

  if (!(await getSessionLogin())) {
    return Response.json({ error: "Нужен вход" }, { status: 401 });
  }

  const body = await request.json();
  const title = String(body.title ?? "").trim();
  const text = String(body.text ?? "").trim();

  if (title.length < 3 || !text) {
    return Response.json(
      { error: "Заголовок — от трёх символов, текст обязателен" },
      { status: 400 }
    );
  }

  return Response.json(addNote(title, text), { status: 201 });
}
```

Откройте `/api/notes` — браузер покажет список в виде JSON. `POST` без действующей cookie вернёт 401. Удалите из `app/notes/actions.ts` функцию `createNote`; если в файле больше ничего нет, удалите его целиком.

9. Перепишите форму на `fetch`. Замените `app/notes/note-form.tsx`:

```tsx title="app/notes/note-form.tsx"
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function NoteForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setPending(true);
    const response = await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fields),
    });
    const data = await response.json();

    if (!response.ok) {
      setError(data.error ?? "Не удалось сохранить");
      setPending(false);
      return;
    }

    router.push("/notes");
  }
```

```tsx title="app/notes/note-form.tsx"
  return (
    <form onSubmit={handleSubmit}>
      <label>
        Заголовок
        <input type="text" name="title" required />
      </label>
      <label>
        Текст
        <textarea name="text" required />
      </label>
      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={pending}>
        {pending ? "Сохраняем…" : "Сохранить"}
      </button>
    </form>
  );
}
```

Проверьте: после сохранения вы на `/notes` с новой заметкой.

10. Закройте страницу заметки от гостей. В `app/notes/[id]/page.tsx` добавьте три импорта и проверку в начале `NotePage`:

```tsx title="app/notes/[id]/page.tsx"
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "../../auth";

export default async function NotePage({ params }: NotePageProps) {
  const store = await cookies();
  const token = store.get("session")?.value ?? "";

  if (!verifyToken(token)) {
    redirect("/login");
  }

  const { id } = await params;
```

Остальное в файле не меняется.

11. Проверьте как гость в окне инкогнито: `/notes/1` перебросит на `/login`, а `/notes/new` после отправки покажет «Нужен вход». В обычном окне всё работает как раньше.

## Самопроверка

- [ ] Я создаю `route.ts` с функциями `GET` и `POST` и читаю тело запроса через `request.json()`
- [ ] Я объясняю, почему токен входа хранят в httpOnly cookie и как подпись HMAC защищает его от подмены
- [ ] Я объясняю, что такое CSRF, и проверяю заголовок `Origin` в обработчиках, которые меняют данные
- [ ] Я читаю cookie через `await cookies()` и отправляю гостя на `/login` через `redirect`
- [ ] Я возвращаю 401 из Route Handler, если пользователь не вошёл
