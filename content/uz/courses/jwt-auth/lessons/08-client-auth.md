---
title: "Klientda tizimga kirish: formalar, foydalanuvchi holati va himoyalangan marshrutlar"
duration: 45
summary: "Serverga Reactni ulaymiz: tizimga kirish va roʻyxatdan oʻtish formalari, xotiradagi token, foydalanuvchi konteksti, RequireAuth, tokenni avtomatik yangilash va chiqish."
tags: [react, formalar, kontekst, marshrutlar]
resources:
  - type: docs
    title: "CORS haqida MDN maqolasi"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS
    lang: en
    note: "Hisob maʼlumotlari bilan soʻrovlar boʻlimi: cookie uchun credentials va aniq origin nima uchun kerak."
  - type: docs
    title: "HTTP cookie haqida MDN maqolasi"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies
    lang: en
    note: "Brauzer cookieni qanday qilib oʻzi yuboradi va HttpOnly hamda SameSite atributlari nima qiladi."
  - type: docs
    title: "Auth0 hujjatlarida access-tokenlar"
    url: https://auth0.com/docs/secure/tokens/access-tokens
    lang: en
    note: "Access-token hayoti boʻlimi: u qachon amal qilishni toʻxtatadi va klient nima qiladi."
---

Server allaqachon roʻyxatdan oʻtkazishni, tizimga kiritishni va tokenni yangilashni biladi, lekin biz buni faqat curl bilan tekshirganmiz. Bu darsda Reactni ulaymiz: tizimga kirish va roʻyxatdan oʻtish formalari, eslatmalar bilan shaxsiy kabinet, himoyalangan marshrut va tokenni avtomatik yangilash.

## Nazariya

### Nima qayerda saqlanadi

Access-token `api.js` modulining oddiy oʻzgaruvchisida yotadi — xuddi shu ilova xotirasidir. Sahifa qayta yuklangandan keyin u yoʻqoladi va bu normal: ishga tushganda ilova oʻzi foydalanuvchiga sezdirmasdan yangisini soʻraydi. Refresh-tokenni brauzer oʻzi httpOnly cookieda saqlaydi — bizdan faqat har bir soʻrovda `credentials: "include"` ni koʻrsatish talab etiladi, aks holda cookie boshqa portga yuboriladigan soʻrovga biriktirilmaydi.

### Foydalanuvchi holati

`AuthContext` konteksti ikkita holatni saqlaydi. `user` — tizimga kirgan foydalanuvchi yoki `null`. `ready` — «biz serverdan kirmishmizmi deb allaqachon soʻradik»: u `false` boʻlguncha ilova kirish formasini miltillatish oʻrniga «Yuklanmoqda» deb koʻrsatadi.

### Himoyalangan marshrutlar

`<RequireAuth>` oʻrovchisi sahifani koʻrsatish kerakligini hal qiladi: tayyor emas — kutamiz, foydalanuvchi yoʻq — `/login` ga yoʻnaltiramiz, aks holda farzand elementni koʻrsatamiz.

### Tokenni yangilash

Barcha soʻrovlar `api()` funksiyasi orqali oʻtadi. U `Authorization` headerini qoʻshadi, 401 olgach esa `refreshSession()` ni chaqiradi: yangi access oldi — soʻrovni bir marta takrorlaydi, ololmadi — foydalanuvchini null ga qaytaradi va `RequireAuth` kirish sahifasiga olib ketadi.

### Chiqish

`logout` `POST /api/auth/logout` ni yuboradi — server refresh-tokenni bekor qiladi va cookieni oʻchiradi, — shundan soʻng `user` ni tozalaydi.

## Amaliyot

1. `notes-server` joylashgan papkada React-ilovasini yarating.

```bash title="Terminal"
npm create vite@latest notes-client -- --template react
cd notes-client
npm install
npm install react-router-dom
```

2. Ikkala loyihani ikki terminalda ishga tushiring: `notes-server` papkasida `npm run dev` va `notes-client` papkasida `npm run dev`. Klient http://localhost:5173 manzilida ochiladi.

3. Serverga klient manzilidan cookie qabul qilishga ruxsat bering — `cors()` bilan satrni almashtiring.

```js title="server.js"
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
```

Yulduzcha bu yerda mos kelmaydi: cookie uchun brauzer manbaning aniq manzilini va `credentials` ning ochiq ruxsatini talab qiladi.

4. `src/api.js` faylini yarating — serverga barcha soʻrovlar. Birinchi qism: server manzili, token uchun joy va asosiy yuborish.

```js title="src/api.js: 1-qism"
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

5. Ikkinchi qism: tizimga kirish, roʻyxatdan oʻtish va sessiyani tiklash.

```js title="src/api.js: 2-qism"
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

6. Uchinchi qism: chiqish va avtomatik yangilash bilan asosiy `api` funksiyasi.

```js title="src/api.js: 3-qism"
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

7. `src/auth.jsx` faylini yarating — foydalanuvchi konteksti.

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

8. `src/RequireAuth.jsx` faylini yarating.

```jsx title="src/RequireAuth.jsx"
import { Navigate } from "react-router-dom";
import { useAuth } from "./auth";

export function RequireAuth({ children }) {
  const { user, ready } = useAuth();
  if (!ready) return <p>Yuklanmoqda...</p>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}
```

9. `src/AuthForm.jsx` faylini yarating — tizimga kirish va roʻyxatdan oʻtish uchun umumiy forma. Birinchi qism: holat va yuborish.

```jsx title="src/AuthForm.jsx: 1-qism"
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
      setError("Server bilan bogʻlana olmadi");
    }
  }
```

10. Ikkinchi qism — razmetka.

```jsx title="src/AuthForm.jsx: 2-qism"
  return (
    <form onSubmit={handleSubmit}>
      <h1>{isRegister ? "Roʻyxatdan oʻtish" : "Tizimga kirish"}</h1>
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
        placeholder="Parol"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        required
        minLength={8}
      />
      <button type="submit">{isRegister ? "Akkaunt yaratish" : "Kirish"}</button>
      <Link to={isRegister ? "/login" : "/register"}>
        {isRegister ? "Akkaunt allaqachon bormi" : "Akkaunt yoʻqmi"}
      </Link>
    </form>
  );
}
```

11. `src/Cabinet.jsx` faylini yarating — shaxsiy kabinet. Birinchi qism: eslatmalarni yuklash va amallar.

```jsx title="src/Cabinet.jsx: 1-qism"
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

12. Ikkinchi qism — razmetka.

```jsx title="src/Cabinet.jsx: 2-qism"
  return (
    <main>
      <h1>Shaxsiy kabinet</h1>
      <p>Akkaunt: {user.email}</p>
      <button onClick={logout}>Chiqish</button>
      <form onSubmit={addNote}>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Yangi eslatma"
          required
        />
        <button type="submit">Qoʻshish</button>
      </form>
      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            {note.title} <button onClick={() => removeNote(note.id)}>Oʻchirish</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
```

13. `src/App.jsx` faylini almashtiring.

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

14. Forma va roʻyxat chiroyli koʻrinishi uchun `src/index.css` faylini almashtiring.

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

15. Brauzerda tekshiring: roʻyxatdan oʻting — kabinetga tushasiz, eslatma qoʻshing va oʻchiring. Sahifani qayta yuklang — siz hali ham tizimdasiz. DevToolsdagi Application varagʻini, http://localhost:3000 uchun Cookies boʻlimini oching: `refreshToken` da HttpOnly katakchasi belgilangan. «Chiqish» tugmasini bosing — `/login` da boʻlasiz, kirishsiz `/cabinet` manziliga oʻtsangiz ham sizni oʻsha yerga olib ketadi.

:::note Eslab qoling
Access-token faqat xotirada yashaydi va qayta yuklashda yoʻqoladi. Bu xato emas: ishga tushganda ilova `/api/auth/refresh` ni chaqiradi va httpOnly cookie sessiyani tiklaydi.
:::

:::warning Ehtiyot boʻling
Klientni http://localhost:5173 manzilida oching — aynan shu manzil CORSda yozilgan. Agar http://127.0.0.1:5173 ni ochsangiz yoki Vite boshqa portni tanlagan boʻlsa, brauzer server javoblarini bloklaydi va konsolda CORS xatosi koʻrsatiladi.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men brauzerdan roʻyxatdan oʻtib, tizimga kira olaman va shaxsiy kabinetga kira olaman.
- [ ] Men access-token qayerda, refresh-token qayerda saqlanishini tushuntira olaman.
- [ ] `/cabinet` sahifasi faqat tizimga kirganlar uchun ochiladi.
- [ ] Qayta yuklashdan keyin men tizimda qolaman, chiqishdan keyin — yoʻq.
