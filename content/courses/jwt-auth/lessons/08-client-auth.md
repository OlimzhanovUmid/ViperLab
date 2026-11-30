---
title: "Вход на клиенте: формы, состояние пользователя и защищённые маршруты"
duration: 45
summary: "Подключаем к серверу React: формы входа и регистрации, токен в памяти, контекст пользователя, RequireAuth, автоматическое обновление токена и выход."
tags: [react, формы, контекст, маршруты]
resources:
  - type: docs
    title: "CORS на MDN"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS
    lang: en
    note: "Раздел о запросах с учётными данными: почему для cookie нужны credentials и точный origin."
  - type: docs
    title: "HTTP-cookie на MDN"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies
    lang: en
    note: "Как браузер сам отправляет cookie и что делают атрибуты HttpOnly и SameSite."
  - type: docs
    title: "Access-токены в документации Auth0"
    url: https://auth0.com/docs/secure/tokens/access-tokens
    lang: en
    note: "Раздел о жизни access-токена: когда он перестаёт действовать и что делает клиент."
---

Сервер уже умеет регистрировать, впускать и обновлять токен, но проверяли мы это только curl. В этом уроке подключим React: формы входа и регистрации, личный кабинет с заметками, защищённый маршрут и автоматическое обновление токена.

## Теория

### Где что хранится

Access-токен лежит в обычной переменной модуля `api.js` — это и есть память приложения. После перезагрузки страницы он пропадает, и это нормально: при старте приложение само тихо просит новый. Refresh-токен браузер хранит сам в httpOnly cookie — от нас требуется лишь указать в каждом запросе `credentials: "include"`, иначе cookie не прикрепится к запросу на другой порт.

### Состояние пользователя

Контекст `AuthContext` хранит два состояния. `user` — вошедший пользователь или `null`. `ready` — «мы уже спросили сервер, вошли ли мы»: пока он `false`, приложение показывает «Загружаем», а не мигает формой входа.

### Защищённые маршруты

Обёртка `<RequireAuth>` решает, показывать ли страницу: не готово — ждём, пользователя нет — перекидываем на `/login`, иначе показываем дочерний элемент.

### Обновление токена

Все запросы идут через функцию `api()`. Она добавляет заголовок `Authorization`, а получив 401, вызывает `refreshSession()`: получила новый access — повторяет запрос один раз, не получила — сбрасывает пользователя, и `RequireAuth` уводит на страницу входа.

### Выход

`logout` отправляет `POST /api/auth/logout` — сервер отзывает refresh-токен и стирает cookie, — после чего очищает `user`.

## Практика

1. В папке, где лежит `notes-server`, создайте React-приложение.

```bash title="Терминал"
npm create vite@latest notes-client -- --template react
cd notes-client
npm install
npm install react-router-dom
```

2. Запустите оба проекта в двух терминалах: `npm run dev` в `notes-server` и `npm run dev` в `notes-client`. Клиент откроется на http://localhost:5173.

3. Разрешите серверу принимать cookie с адреса клиента — замените строку с `cors()`.

```js title="server.js"
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
```

Звёздочка тут не подойдёт: для cookie браузер требует точный адрес источника и явное разрешение `credentials`.

4. Создайте файл `src/api.js` — все запросы к серверу. Первая часть: адрес сервера, место для токена и базовая отправка.

```js title="src/api.js: часть 1"
const SERVER = "http://localhost:3000";

let accessToken = null;
let onSessionLost = () => {};

export function setSessionLostHandler(handler) {
  onSessionLost = handler;
}

async function send(path, method = "GET", body) {
  const headers = {};
  if (body) headers["Content-Type"] = "application/json";
  if (accessToken) headers.Authorization = "Bearer " + accessToken;
  const response = await fetch(SERVER + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
    credentials: "include",
  });
  return response;
}
```

5. Вторая часть: вход, регистрация и восстановление сессии.

```js title="src/api.js: часть 2"
export async function login(email, password) {
  const response = await send("/api/auth/login", "POST", { email, password });
  return readAuthResponse(response);
}

export async function register(email, password) {
  const response = await send("/api/auth/register", "POST", { email, password });
  return readAuthResponse(response);
}

async function readAuthResponse(response) {
  const data = await response.json();
  if (response.ok) accessToken = data.accessToken;
  return { ok: response.ok, user: data.user ?? null, error: data.error };
}

export async function refreshSession() {
  const response = await send("/api/auth/refresh", "POST");
  if (!response.ok) {
    accessToken = null;
    return null;
  }
  const data = await response.json();
  accessToken = data.accessToken;
  return data.user;
}
```

6. Третья часть: выход и главная функция `api` с автообновлением.

```js title="src/api.js: часть 3"
export async function logoutRequest() {
  await send("/api/auth/logout", "POST");
  accessToken = null;
}

export async function api(path, method = "GET", body) {
  let response = await send(path, method, body);
  if (response.status === 401) {
    const user = await refreshSession();
    if (!user) {
      onSessionLost();
      return response;
    }
    response = await send(path, method, body);
  }
  return response;
}
```

7. Создайте `src/auth.jsx` — контекст пользователя.

```jsx title="src/auth.jsx"
import { createContext, useContext, useEffect, useState } from "react";
import { logoutRequest, refreshSession, setSessionLostHandler } from "./api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSessionLostHandler(() => setUser(null));
    refreshSession().then((restored) => {
      setUser(restored);
      setReady(true);
    });
  }, []);

  async function logout() {
    await logoutRequest();
    setUser(null);
  }

  const value = { user, ready, setUser, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
```

8. Создайте `src/RequireAuth.jsx`.

```jsx title="src/RequireAuth.jsx"
import { Navigate } from "react-router-dom";
import { useAuth } from "./auth";

export function RequireAuth({ children }) {
  const { user, ready } = useAuth();
  if (!ready) return <p>Загружаем...</p>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}
```

9. Создайте `src/AuthForm.jsx` — общая форма для входа и регистрации. Первая часть: состояние и отправка.

```jsx title="src/AuthForm.jsx: часть 1"
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login, register } from "./api";
import { useAuth } from "./auth";

export function AuthForm({ mode }) {
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const isRegister = mode === "register";

  async function handleSubmit(event) {
    event.preventDefault();
    const request = isRegister ? register : login;
    try {
      const result = await request(email, password);
      if (result.ok) {
        setUser(result.user);
        navigate("/cabinet");
      } else {
        setError(result.error);
      }
    } catch {
      setError("Не получилось связаться с сервером");
    }
  }
```

10. Вторая часть — разметка.

```jsx title="src/AuthForm.jsx: часть 2"
  return (
    <form onSubmit={handleSubmit}>
      <h1>{isRegister ? "Регистрация" : "Вход"}</h1>
      {error && <p role="alert">{error}</p>}
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Пароль"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        required
        minLength={8}
      />
      <button type="submit">{isRegister ? "Создать аккаунт" : "Войти"}</button>
      <Link to={isRegister ? "/login" : "/register"}>
        {isRegister ? "Уже есть аккаунт" : "Нет аккаунта"}
      </Link>
    </form>
  );
}
```

11. Создайте `src/Cabinet.jsx` — личный кабинет. Первая часть: загрузка заметок и действия.

```jsx title="src/Cabinet.jsx: часть 1"
import { useEffect, useState } from "react";
import { api } from "./api";
import { useAuth } from "./auth";

export function Cabinet() {
  const { user, logout } = useAuth();
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    api("/api/notes")
      .then((response) => (response.ok ? response.json() : []))
      .then(setNotes);
  }, []);

  async function addNote(event) {
    event.preventDefault();
    const response = await api("/api/notes", "POST", { title });
    if (response.ok) {
      setNotes([...notes, await response.json()]);
      setTitle("");
    }
  }

  async function removeNote(id) {
    const response = await api("/api/notes/" + id, "DELETE");
    if (response.ok) setNotes(notes.filter((note) => note.id !== id));
  }
```

12. Вторая часть — разметка.

```jsx title="src/Cabinet.jsx: часть 2"
  return (
    <main>
      <h1>Личный кабинет</h1>
      <p>Аккаунт: {user.email}</p>
      <button onClick={logout}>Выйти</button>
      <form onSubmit={addNote}>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Новая заметка"
          required
        />
        <button type="submit">Добавить</button>
      </form>
      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            {note.title} <button onClick={() => removeNote(note.id)}>Удалить</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
```

13. Замените `src/App.jsx`.

```jsx title="src/App.jsx"
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthForm } from "./AuthForm";
import { AuthProvider } from "./auth";
import { Cabinet } from "./Cabinet";
import { RequireAuth } from "./RequireAuth";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/cabinet" replace />} />
          <Route path="/login" element={<AuthForm mode="login" />} />
          <Route path="/register" element={<AuthForm mode="register" />} />
          <Route
            path="/cabinet"
            element={
              <RequireAuth>
                <Cabinet />
              </RequireAuth>
            }
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
```

14. Замените `src/index.css`, чтобы форма и список выглядели аккуратно.

```css title="src/index.css"
body {
  max-width: 480px;
  margin: 40px auto;
  padding: 0 16px;
  font-family: system-ui, sans-serif;
}

input {
  display: block;
  width: 100%;
  box-sizing: border-box;
  margin: 8px 0;
  padding: 8px;
}

button {
  margin: 8px 0;
  padding: 8px 16px;
}

[role="alert"] {
  color: #b00020;
}
```

15. Проверьте в браузере: зарегистрируйтесь, попадёте в кабинет, добавьте и удалите заметку. Обновите страницу — вы всё ещё в системе. Откройте вкладку Application в DevTools, раздел Cookies для http://localhost:3000: у `refreshToken` стоит галочка HttpOnly. Нажмите «Выйти» — окажетесь на `/login`, а по адресу `/cabinet` без входа вас перекинет туда же.

:::note Запомни
Access-токен живёт только в памяти и исчезает при перезагрузке. Это не баг: при старте приложение вызывает `/api/auth/refresh`, и httpOnly cookie восстанавливает сессию.
:::

:::warning Осторожно
Открывайте клиент по адресу http://localhost:5173 — именно он прописан в CORS. Если открыть http://127.0.0.1:5173 или Vite выбрал другой порт, браузер заблокирует ответы сервера, а в консоли будет ошибка CORS.
:::

## Самопроверка

- [ ] Я могу зарегистрироваться и войти из браузера и попасть в личный кабинет.
- [ ] Я умею объяснить, где хранится access-токен, а где refresh-токен.
- [ ] Страница `/cabinet` открывается только вошедшим.
- [ ] После перезагрузки я остаюсь в системе, после выхода — нет.
