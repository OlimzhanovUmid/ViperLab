---
title: "Formalar va Server Actions: yangi eslatma"
duration: 45
summary: "«Yangi eslatma» formasini qoʻshamiz: «use server» direktivasi bilan server funksiyasi, useActionState orqali forma holati, tekshirish va yangilangan roʻyxatga oʻtish."
tags: [next, formlar, server-actions, use-server, tekshirish]
resources:
  - type: docs
    title: "Maʼlumotlarni oʻzgartirish: Server Functions"
    url: "https://nextjs.org/docs/app/getting-started/mutating-data"
    lang: en
    note: "Forms, Revalidate data va Redirect after a mutation boʻlimlari — aynan shularni darsda qilamiz, yana xavfsizlik haqidagi ogohlantirish ham bor."
  - type: docs
    title: "useActionState — react.dev"
    url: "https://react.dev/reference/react/useActionState"
    lang: en
    note: "state, action va isPending nimalarni qaytaradi va forma bilan misol qanday ishlaydi."
  - type: docs
    title: "revalidatePath: qoʻllanma"
    url: "https://nextjs.org/docs/app/api-reference/functions/revalidatePath"
    lang: en
    note: "Sahifa keshini uning manzili boʻyicha qanday tozalash."
  - type: docs
    title: "updateTag: qoʻllanma"
    url: "https://nextjs.org/docs/app/api-reference/functions/updateTag"
    lang: en
    note: "Funksiya nima qiladi va kesh qachon sahifa manzili boʻyicha emas, teg boʻyicha yangilanadi."
---

«Eslatmalar»da hozircha hamma narsa oʻqiladi, lekin hech narsa oʻzgarmaydi: eslatma qoʻshish mumkin emas. Reactda siz maʼlumotlarni `fetch` orqali serverga yuborgansiz va holatni oʻzingiz yangilagansiz. Next.jsda qisqaroq yoʻl bor: formani toʻgʻridan-toʻgʻri chaqiradigan server funksiyasi. «Yangi eslatma» formasini qoʻshamiz va maʼlumotlarni qanday tekshirish, roʻyxatni qanday yangilash va foydalanuvchini unga qanday qaytarishni koʻrib chiqamiz.

## Nazariya

### Server funksiyasi

Server Action — serverda bajariladigan `async`-funksiya boʻlib, uni toʻgʻridan-toʻgʻri formadan chaqirish mumkin. Uni `"use server"` direktivasi bilan belgilaydi. Agar direktivani fayl boshiga qoʻysangiz, shu fayl eksport qiladigan barcha funksiyalar server funksiyalariga aylanadi — aynan shunday qilamiz.

```ts title="app/notes/actions.ts"
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { notes } from "./data";
```

Keyin — forma holati turi va funksiyaning oʻzi.

```ts title="app/notes/actions.ts"
export type CreateNoteState = {
  error: string | null;
};

export async function createNote(
  state: CreateNoteState,
  formData: FormData
): Promise<CreateNoteState> {
  const title = String(formData.get("title") ?? "").trim();
  const text = String(formData.get("text") ?? "").trim();

  if (title.length < 3) {
    return { error: "Sarlavha uch belgidan qisqa boʻlmasligi kerak" };
  }

  if (!text) {
    return { error: "Eslatma matnini yozing" };
  }

  notes.push({ id: String(notes.length + 1), title, text });

  revalidatePath("/notes");
  redirect("/notes");
}
```

- `formData` — formaning mazmuni. `formData.get("title")` `name="title"` maydonining qiymatini qaytaradi, `trim()` esa chetlardagi probellarni olib tashlaydi.
- Birinchi ikki parametr — `useActionState` hooki uchun kelishuv: birinchi qiymat — formaning oldingi holati, ikkinchisi — yuborilgan forma maʼlumotlari.
- Funksiya xato bilan obyekt qaytaradi. U brauzerdagi formaning yangi holatiga aylanadi.

Next.js hujjatlarida bunday funksiyalarni Server Functions deb atashadi. Server Action — bu forma yuborish yoki maʼlumotlarni oʻzgartirish uchun ishlatiladigan funksiya.

### Holatli forma: useActionState

Reactning `useActionState` hooki formani server funksiyasi bilan bogʻlaydi va uchta qiymat qaytaradi: holat, `action` atributi uchun harakat va `isPending` bayrogʻi. Hook klient tomonda ishlaydi, shuning uchun forma fayli `"use client"` bilan boshlanadi. Server funksiyasini `"use server"` faylidan klient komponentiga import qiladi: bu 4-darsdagi chegaradan oʻtadigan yagona funksiya turi. Brauzer funksiya kodini emas, unga havolani oladi.

```tsx title="app/notes/note-form.tsx"
"use client";

import { useActionState } from "react";
import { createNote, type CreateNoteState } from "./actions";

const initialState: CreateNoteState = { error: null };

export function NoteForm() {
  const [state, formAction, isPending] = useActionState(createNote, initialState);

  return (
    <form action={formAction}>
      <label>
        Sarlavha
        <input type="text" name="title" required />
      </label>
      <label>
        Matn
        <textarea name="text" required />
      </label>
      {state.error && <p role="alert">{state.error}</p>}
      <button type="submit" disabled={isPending}>
        {isPending ? "Saqlanmoqda…" : "Saqlash"}
      </button>
    </form>
  );
}
```

`action={formAction}` odatiy `onSubmit` oʻrnini bosadi: formani React yuboradi va aynan u server javobini `state` ga qoʻyadi.

### Tekshirish

Maydonlardagi `required` atributi — brauzer tekshiruvi, u qulaylik uchun. Uni aylanib oʻtish oson: Server Actionga sahifangizni aylanib oʻtib, toʻgʻridan-toʻgʻri POST soʻrovi yuborish mumkin. Haqiqiy tekshirish — server funksiyasi ichida. Agar maʼlumotlar tekshiruvdan oʻtmasa, u xato qaytaradi va hech narsani oʻzgartirmaydi.

### revalidatePath va redirect

`revalidatePath("/notes")` `/notes` sahifasining keshini tozalaydi: keyingi soʻrov yangi roʻyxatni oladi. `next/navigation`dan `redirect("/notes")` foydalanuvchini roʻyxat sahifasiga oʻtkazadi. Agar kesh teg bilan belgilangan boʻlsa, yoʻl emas, teg yangilanadi: buning uchun `revalidateTag` va uning oʻrniga kelgan `updateTag` xizmat qiladi — tafsilotlar dars materiallaridagi shu funksiyalar sahifalarida.

:::tip Maslahat
`redirect` funksiyaning ishini maxsus xato tashlash orqali tugatadi va undan keyingi kod bajarilmaydi. Uni `try/catch`ga qoʻymang: `catch` bloki bu xatoni ushlab qoladi va oʻtish sodir boʻlmaydi.
:::

:::warning Ehtiyot boʻling
Server Action — hammabop manzil: istalgan kishi unga soʻrov yuborishi mumkin. Maʼlumotlar va foydalanuvchi huquqlarini har bir funksiya ichida tekshiring. Cookie orqali tizimga kirishni kursda keyinroq qoʻshamiz.
:::

## Amaliyot

1. `app/notes/actions.ts` faylini yarating:

```ts title="app/notes/actions.ts"
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { notes } from "./data";

export type CreateNoteState = {
  error: string | null;
};

export async function createNote(
  state: CreateNoteState,
  formData: FormData
): Promise<CreateNoteState> {
  const title = String(formData.get("title") ?? "").trim();
  const text = String(formData.get("text") ?? "").trim();

  if (title.length < 3) {
    return { error: "Sarlavha uch belgidan qisqa boʻlmasligi kerak" };
  }

  if (!text) {
    return { error: "Eslatma matnini yozing" };
  }

  notes.push({ id: String(notes.length + 1), title, text });

  revalidatePath("/notes");
  redirect("/notes");
}
```

Yangi eslatmaning raqami tartib bilan ketadi: uchta eslatmadan keyin toʻrtinchisi `"4"` `id` oladi.

2. Formani yarating — `app/notes/note-form.tsx` fayli:

```tsx title="app/notes/note-form.tsx"
"use client";

import { useActionState } from "react";
import { createNote, type CreateNoteState } from "./actions";

const initialState: CreateNoteState = { error: null };

export function NoteForm() {
  const [state, formAction, isPending] = useActionState(createNote, initialState);

  return (
    <form action={formAction}>
      <label>
        Sarlavha
        <input type="text" name="title" required />
      </label>
      <label>
        Matn
        <textarea name="text" required />
      </label>
      {state.error && <p role="alert">{state.error}</p>}
      <button type="submit" disabled={isPending}>
        {isPending ? "Saqlanmoqda…" : "Saqlash"}
      </button>
    </form>
  );
}
```

3. `app/notes/new` papkasini `page.tsx` fayli bilan yarating:

```tsx title="app/notes/new/page.tsx"
import { NoteForm } from "../note-form";

export default function NewNotePage() {
  return (
    <main>
      <h1>Yangi eslatma</h1>
      <NoteForm />
    </main>
  );
}
```

4. Yuqori qismga havola qoʻshing. `app/notes/layout.tsx`ni almashtiring:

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
        </nav>
      </header>
      {children}
    </>
  );
}
```

5. `/notes/new`ni oching, ikkala maydonni toʻldiring va «Saqlash» tugmasini bosing. Siz `/notes`da boʻlasiz va yangi eslatma roʻyxatda boʻladi. Uni oching: sahifa qolganlaridek ishlaydi.

6. Tekshirishni sinab koʻring. Formani «Re» sarlavhasi bilan yuboring: server funksiyasidan xabar chiqadi, tugma bir zumda «Saqlanmoqda…»ga aylanadi, eslatma esa qoʻshilmaydi.

7. Development serverni qayta ishga tushiring — yangi eslatma yoʻqoladi. Eslatmalar server xotirasida yashaydi, haqiqiy saqlash joyi API haqidagi darslarda paydo boʻladi.

:::task Mashq qiling
`createNote`ga uchinchi tekshiruv qoʻshing: 40 belgidan uzun sarlavha qabul qilinmaydi, xabar — «Sarlavha juda uzun». Tekshiruvni `notes.push` qatori oldiga qoʻying.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men Server Action nima ekanligini va `"use server"` direktivasi bilan kod qayerda bajarilishini tushuntiraman
- [ ] Men `useActionState` orqali forma yigʻaman va kutish holatini `isPending` orqali koʻrsataman
- [ ] Men forma maʼlumotlarini serverda tekshiraman va foydalanuvchiga xato xabarini qaytaraman
- [ ] Men maʼlumotlar oʻzgargandan keyin roʻyxatni `revalidatePath` orqali yangilayman va kerakli sahifaga `redirect` orqali oʻtaman
- [ ] Men «Yangi eslatma» formasini qoʻshdim va yangi eslatma roʻyxatda paydo boʻladi
