---
title: "Route Handlers va cookie orqali tizimga kirish"
duration: 60
summary: "Route Handlers asosida ilova API yaratamiz, httpOnly cookie va imzolangan token bilan tizimga kirish qoʻshamiz va eslatma sahifalarini mehmonlardan yopamiz."
tags: [next, route-handlers, cookie, csrf]
resources:
  - type: docs
    title: "route.ts: Route Handlers"
    url: "https://nextjs.org/docs/app/api-reference/file-conventions/route"
    lang: en
    note: "HTTP Methods, Parameters va Request Body boʻlimlari: qaysi funksiyalarni eksport qilish va soʻrov tanasini qanday oʻqish kerak."
  - type: docs
    title: "cookies: qoʻllanma"
    url: "https://nextjs.org/docs/app/api-reference/functions/cookies"
    lang: en
    note: "Methods va Options jadvallari hamda Good to know boʻlimi: cookieni qanday oʻqish va uni qayerda oʻzgartirish mumkin."
  - type: docs
    title: "Autentifikatsiya: qoʻllanma"
    url: "https://nextjs.org/docs/app/guides/authentication"
    lang: en
    note: "Session Management va Route Handlers boʻlimlari: maxfiy kalit, cookie sozlamalari va handlerlarda huquqlarni tekshirish."
  - type: docs
    title: "CSRFdan himoya — OWASP"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html"
    lang: en
    note: "Origin headerini tekshirish, SameSite atributi va CSRF-tokenlar haqidagi boʻlimlar: nima uchun bitta cookie sozlamasi yetarli emas."
---

«Eslatmalar»ni hozir istalgan tashrif buyuruvchi oʻzgartirishi mumkin, JWT haqidagi kursdan esa bilasiz: maʼlumotlarni oʻzgartirishdan oldin ilova foydalanuvchini tan olishi kerak. Bu darsda maʼlumotlarni oʻzgartirishni ilova APIga — Route Handlersga — chiqaramiz, login va parol orqali tizimga kirish qoʻshamiz va sahifalarni mehmonlardan yopamiz.

## Nazariya

### Route Handler: sahifa emas, boshqacha javob beradigan manzil

Sahifa HTML qaytaradi. Route Handler — marshrut papkasidagi `route.ts` fayli — API javobini, koʻpincha JSON, qaytaradi. Undagi funksiyalar HTTP-metodi boʻyicha nomlanadi: `GET`, `POST`, `PUT`, `PATCH`, `DELETE`. `app/api/notes/route.ts` fayli `/api/notes` manzilida javob beradi.

```ts
import { notes } from "../../notes/data";

export async function GET() {
  return Response.json(notes);
}
```

`Response.json()` — veb-platformada JSON qaytarishning standart usuli; ikkinchi argument sifatida statusni uzatish mumkin, masalan `{ status: 401 }`. GET-handlerlar standart holatda keshlanmaydi, roʻyxat har doim yangi. Soʻrov tanasi `request.json()` metodi bilan oʻqiladi.

### Cookie va imzolangan token

Cookie — serverning brauzerdan saqlashni va shu saytga har bir soʻrovda birga yuborishni soʻraydigan yozuvi. JWT haqidagi kursda token `localStorage`da yotardi. Next.js uchun `httpOnly` bayrogʻi bilan cookie yaxshiroq:

| | `localStorage` | `httpOnly` bilan cookie |
| --- | --- | --- |
| Kim oʻqiydi | sahifaning istalgan skripti | faqat server |
| Serverga qanday yetib boradi | qoʻlda, header orqali | oʻzi, har bir soʻrov bilan |
| XSS orqali oʻgʻirlash | mumkin | yoʻq |

Tokenni maxfiy kalit bilan imzolaymiz. HMAC imzosi — maʼlumotlar va maxfiy kalitdan hisoblangan hash, kalitsiz uni qalbakilashtirib boʻlmaydi. Token maʼlumotlar va nuqta orqali ulangan ularning imzosidan iborat. Server imzoni qayta hisoblab solishtiradi: kimdir cookiedagi loginni almashtirsa — imzo mos kelmadi. Maxfiy kalit muhit oʻzgaruvchisidan olinadi: uni kodda saqlash mumkin emas. Haqiqiy loyihalarda tokenlarni kutubxona imzolaydi — masalan, Jose.

### CSRF: cookie chet kishi foydasiga ishlaganda

Brauzer sizning saytingizga qilinadigan har qanday soʻrovga cookieni oʻzi ilova qilgani uchun, chet sahifa uni tizimga kirgan foydalanuvchi nomidan soʻrov yuborishga majbur qilishi mumkin. Bu CSRF — saytlararo soʻrovni qalbakilashtirish. Himoya ikki qatlamdan iborat:

- cookie sozlamalarida `sameSite: "lax"` — brauzer havolalar orqali oʻtishlardan tashqari uni chet saytlardan keladigan soʻrovlarga ilova qilmaydi;
- nimanidir oʻzgartiradigan handlerlarda `Origin` headerini tekshirish: unda soʻrov kelgan sahifa manzili yoziladi. Chet manzil — 403 statusi bilan rad etish.

`Origin` headeri boʻlmasa, CSRF-token qutqaradi — sahifa formaga joylashtiradigan tasodifiy qiymat, server esa uni solishtiradi. Tafsilotlar — materiallardagi OWASP tezkor qoʻllanmasida.

### Cookieni serverda oʻqish

Server kodida cookieni `next/headers`dan async `cookies()` funksiyasi oʻqiydi:

```ts
const store = await cookies();
const token = store.get("session")?.value ?? "";
```

Cookieni faqat Server Action va Route Handlerda oʻzgartirish mumkin: ular javobni shakllantiradi, uning headerida brauzer cookieni saqlash buyrugʻini oladi. Amal qiluvchi tokeni boʻlmagan sahifa `redirect("/login")`ni chaqiradi, handler esa 401 qaytaradi.

:::note Eslab qoling
`cookies()` async: `const store = await cookies();`. Cookieni oʻrnatish va oʻchirish faqat Server Action yoki Route Handlerda mumkin.
:::

:::warning Ehtiyot boʻling
Route Handler — hammabop manzil: unga sahifani aylanib oʻtib soʻrov yuborish mumkin. Maʼlumotlar va huquqlarni tekshirish handler ichida boʻlishi kerak.
:::

## Amaliyot

Development server ishlab tursin. Darsdagi login va parol demonstratsion: `admin` va `school123`.

1. Eslatmalar massivini umumiy qiling. Next.js sahifalar va handlerlarni alohida yigʻadi, maʼlumotlar fayli esa ikki nusxada — har birida oʻz massivi bilan — yuklanishi mumkin. Umumiy massiv `globalThis`da saqlanadi. `app/notes/data.ts`da `notes` eʼlonini almashtiring:

```ts title="app/notes/data.ts"
const globalStore = globalThis as typeof globalThis & {
  notesStore?: Note[];
};

export const notes: Note[] = (globalStore.notesStore ??= [
  {
    id: "1",
    title: "Loyiha uchun gʻoyalar",
    text: "Vazifalar roʻyxati uchun ilova yaratish va uni informatika darsida koʻrsatish.",
  },
  {
    id: "2",
    title: "Oʻqituvchidan nima soʻrash kerak",
    text: "Eslatmalarni faylga qanday saqlash va serverlar haqida nima oʻqish.",
  },
  {
    id: "3",
    title: "Ekskursiyaga tayyorgarlik",
    text: "Orqa chanta, daftar, ikkita ruchka, zaryadlagich va soyabon.",
  },
]);
```

Fayl oxiriga eslatma yaratadigan funksiyani qoʻshing:

```ts title="app/notes/data.ts"
export function addNote(title: string, text: string): Note {
  const note: Note = { id: String(notes.length + 1), title, text };
  notes.push(note);
  return note;
}
```

2. Maxfiy kalit yarating. Loyiha ildizida bitta qatorli `.env.local` faylini yarating — imzo uchun tasodifiy uzunroq satr oʻylab toping yoki `openssl rand -base64 32` buyrugʻi bilan yarating:

```bash title=".env.local"
AUTH_SECRET=imzo-uchun-tasodifiy-satr
```

3. `app/auth.ts` faylini yarating — imzo, token va ikkita yordamchi funksiya:

```ts title="app/auth.ts"
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

function getSecret() {
  const secret = process.env.AUTH_SECRET;

  if (!secret) {
    throw new Error("AUTH_SECRET muhit oʻzgaruvchisi yoʻq");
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

`createToken` loginni kodlaydi va imzo qoʻshadi, `verifyToken` imzoni qayta hisoblab solishtiradi. `getSessionLogin` `session` cookienini oʻqib login yoki `null` qaytaradi, `isSameOrigin` esa `Origin`ni sayt manzili bilan solishtiradi.

4. `app/api/login/route.ts` faylini yarating:

```ts title="app/api/login/route.ts"
import { cookies } from "next/headers";
import { createToken, isSameOrigin } from "../../auth";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return Response.json({ error: "Chet saytdan soʻrov" }, { status: 403 });
  }

  const body = await request.json();
  const login = String(body.login ?? "");
  const password = String(body.password ?? "");

  if (login !== "admin" || password !== "school123") {
    return Response.json({ error: "Notoʻgʻri login yoki parol" }, { status: 401 });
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

`httpOnly` cookieni skriptlardan yashiradi, `secure` uni faqat HTTPS orqali yuborishga ruxsat beradi, `maxAge` soniyalarda yashash muddatini belgilaydi. Koddagi parol — faqat dars uchun: haqiqiy ilovada parol hashlari saqlanadi.

5. `app/login/page.tsx` sahifasini va `app/login/login-form.tsx` formasini yarating:

```tsx title="app/login/page.tsx"
import Link from "next/link";
import { LoginForm } from "./login-form";

export default function LoginPage() {
  return (
    <main>
      <h1>Tizimga kirish</h1>
      <p>Demo-kirish: login admin, parol school123.</p>
      <LoginForm />
      <Link href="/">Bosh sahifaga</Link>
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
      setError(data.error ?? "Tizimga kirish amalga oshmadi");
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
        Login
        <input type="text" name="login" required />
      </label>
      <label>
        Parol
        <input type="password" name="password" required />
      </label>
      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={pending}>
        {pending ? "Kiryapmiz…" : "Kirish"}
      </button>
    </form>
  );
}
```

`onSubmit` yuborishni ushlab oladi: `preventDefault()` qayta yuklashni bekor qiladi, `fetch` JSON yuboradi, `router.push` esa roʻyxat sahifasiga oʻtkazadi.

6. Yuqori qismga «Kirish» havolasini qoʻshing. `app/notes/layout.tsx`ni almashtiring:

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
          <Link href="/">Bosh sahifa</Link>
          <Link href="/notes">Barcha eslatmalar</Link>
          <Link href="/notes/new">Yangi eslatma</Link>
          <Link href="/login">Kirish</Link>
        </nav>
      </header>
      {children}
    </>
  );
}
```

7. Tizimga kirishni tekshiring: notoʻgʻri parol xabar chiqaradi, `admin` va `school123` `/notes`ga oʻtkazadi. Developer vositalarida (Chromeda Application, Firefoxda Storage), Cookies boʻlimida, HttpOnly belgisi bilan `session` bor.

8. `app/api/notes/route.ts` faylini yarating:

```ts title="app/api/notes/route.ts"
import { addNote, notes } from "../../notes/data";
import { getSessionLogin, isSameOrigin } from "../../auth";

export async function GET() {
  return Response.json(notes);
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return Response.json({ error: "Chet saytdan soʻrov" }, { status: 403 });
  }

  if (!(await getSessionLogin())) {
    return Response.json({ error: "Tizimga kirish kerak" }, { status: 401 });
  }

  const body = await request.json();
  const title = String(body.title ?? "").trim();
  const text = String(body.text ?? "").trim();

  if (title.length < 3 || !text) {
    return Response.json(
      { error: "Sarlavha — kamida uch belgi, matn majburiy" },
      { status: 400 }
    );
  }

  return Response.json(addNote(title, text), { status: 201 });
}
```

`/api/notes`ni oching — brauzer roʻyxatni JSON koʻrinishida koʻrsatadi. Amal qiluvchi cookiesiz `POST` 401 qaytaradi. `app/notes/actions.ts`dan `createNote` funksiyasini oʻchirib tashlang; agar faylda boshqa hech narsa qolmagan boʻlsa, butun faylni oʻchirib tashlang.

9. Formani `fetch` asosida qayta yozing. `app/notes/note-form.tsx`ni almashtiring:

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
      setError(data.error ?? "Saqlash amalga oshmadi");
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
        Sarlavha
        <input type="text" name="title" required />
      </label>
      <label>
        Matn
        <textarea name="text" required />
      </label>
      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={pending}>
        {pending ? "Saqlanmoqda…" : "Saqlash"}
      </button>
    </form>
  );
}
```

Tekshiring: saqlagandan keyin siz `/notes`dasiz va yangi eslatma bor.

10. Eslatma sahifasini mehmonlardan yoping. `app/notes/[id]/page.tsx`da uchta import va `NotePage` boshida tekshiruv qoʻshing:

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

Fayldagi qolgan qismi oʻzgarmaydi.

11. Incognito oynasida mehmon sifatida tekshiring: `/notes/1` `/login`ga oʻtkazadi, `/notes/new` esa yuborilgandan keyin «Tizimga kirish kerak» deb koʻrsatadi. Oddiy oynada hammasi avvalgiday ishlaydi.

## Oʻz-oʻzini tekshirish

- [ ] Men `GET` va `POST` funksiyalari bilan `route.ts` yarataman va soʻrov tanasini `request.json()` orqali oʻqiyman
- [ ] Men tizimga kirish tokeni nima uchun httpOnly cookieda saqlanishini va HMAC imzosi uni almashtirilishdan qanday himoya qilishini tushuntiraman
- [ ] Men CSRF nima ekanligini tushuntiraman va maʼlumotlarni oʻzgartiradigan handlerlarda `Origin` headerini tekshiraman
- [ ] Men `await cookies()` orqali cookieni oʻqiyman va mehmonni `redirect` orqali `/login`ga yuboraman
- [ ] Men foydalanuvchi kirmagan boʻlsa Route Handlerdan 401 qaytaraman
