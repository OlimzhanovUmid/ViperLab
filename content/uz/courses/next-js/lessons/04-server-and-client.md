---
title: "Server va klient komponentlari"
duration: 45
summary: "Qaysi kod serverda, qaysi brauzerda bajarilishini va «use client» direktivasi nima uchun kerakligini tushunib olamiz, soʻng serverdagi eslatmalar roʻyxatiga jonli qidiruv qoʻshamiz."
tags: [next, server-components, client-components, use-client]
resources:
  - type: docs
    title: "Server va klient komponentlari"
    url: "https://nextjs.org/docs/app/getting-started/server-and-client-components"
    lang: en
    note: "When to use Server and Client Components va Passing Data from Server to Client Components boʻlimlari — aynan bizning mavzuimiz."
  - type: docs
    title: "«use client»: qoʻllanma"
    url: "https://nextjs.org/docs/app/api-reference/directives/use-client"
    lang: en
    note: "Direktiva chegarani qanday chizishi va uning orqali klientga nima uzatib boʻlmasligi."
  - type: docs
    title: "Server komponentlari — react.dev"
    url: "https://react.dev/reference/rsc/server-components"
    lang: en
    note: "Server komponentlari nima qilishi va ularda nima uchun holat yoʻqligi haqida qisqacha."
---

Uch dars davomida yigʻgan eslatmalar roʻyxatini server chizadi: u komponentlarni HTMLga aylantirib brauzerga yuboradi. Lekin kiritish sari roʻyxatni toraytiradigan qidiruv maydonini qoʻshing — va serverning bu ishda ishi yoʻq: klavishalar bosilishi brauzerda sodir boʻladi. Bu darsda qaysi kod qayerda bajarilishini, server bilan brauzer orasida chegarani qanday chizishni va uning orqali nima uzatish mumkinligini tushunib olamiz, soʻng «Eslatmalar»ga jonli qidiruv qoʻshamiz.

## Nazariya

### Kod bajariladigan ikki joy

Vite asosidagi ilovada butun kodingiz brauzerda bajarilardi. Next.jsda kod ikki joyda bajariladi.

Server komponentlari (Server Components) — `app` papkasidagi barcha komponentlar standart holatda shular. Ularni server bajaradi, brauzer esa tayyor HTML oladi. Shuning uchun server komponenti `async`-funksiya boʻlishi mumkin va maʼlumotlar bazasini yoki tokenlarni oʻqiy oladi: bu kod brauzerga tushmaydi.

Klient komponentlari (Client Components) — faylida birinchi qatorga `"use client"` direktivasi yozilgan komponentlar. Birinchi soʻrovda ularni ham tayyor HTML yuborish uchun server chizadi. Soʻng brauzer ularni yana bir bor ishga tushiradi: obrabotchiklarni ulaydi va holat yaratadi. Bu ishga tushirish gidratatsiya deb ataladi. Undan soʻng klient komponenti React kursidagi tanish komponentlaringiz kabi ishlaydi.

### Klientsiz qachon qilish mumkin emas

Agar koda quyidagi toʻrt narsadan kamida bittasi boʻlsa, klient komponenti kerak:

- holat — `useState`;
- effektlar — `useEffect`;
- hodisalar obrabotchiklari — `onClick`, `onChange`;
- brauzer APIlari — `localStorage`, `window`.

Agar bulardan hech biri boʻlmasa, komponentni server komponenti qilib qoldiring: brauzerga kamroq JavaScript ketadi va sahifa tezroq ochiladi.

### «use client» direktivasi

Faylning birinchi qatori — `"use client"`, importlardan yuqorida.

```tsx title="app/notes/counter.tsx"
"use client";

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>Bosildi: {count}</button>
  );
}
```

Direktiva chegara chizadi: faylning oʻzi va u import qiladigan modullar brauzer uchun koda aylanadi. Yuqorida qolgan qismi esa faqat serverda bajariladi. Amaliyotdan soʻng «Eslatmalarda» chegara shunday koʻrinadi:

```txt title="Chegara qayerdan oʻtadi"
NotesPage — server        app/notes/page.tsx
└── NotesSearch — klient  app/notes/notes-search.tsx
    └── maydon va roʻyxat — klient
```

### Chegara orqali nima oʻtadi

Server maʼlumotlarni klient komponentiga props orqali uzatadi. Server va brauzer — ikki xil kompyuter: proplar tarmoqdan oʻtadi, tarmoq orqali esa faqat maʼlumot yuborish mumkin. Shuning uchun proplar seriyalanishi mumkin boʻlishi kerak — yaʼni ularni matnga aylantirib, qayta yigʻish mumkin boʻlishi kerak. Bular satrlar, sonlar, mantiqiy (boolean) qiymatlar, `null`, massivlar va ulardan tashkil topgan oddiy obyektlar.

`data.ts` dagi eslatmalar massivi mos keladi: bular satrlardan iborat obyektlar. Funksiya — yoʻq, uning matn koʻrinishi yoʻq. Agar server komponentiga funksiya kerak boʻlsa, uni serverda chaqiring, klientga esa tayyor natijani — satr yoki sonni — uzating. Teskari yoʻl, klientdan serverga, props orqali ishlamaydi. Klient serverdan maʼlumotlarni oʻzgartirishni qanday soʻraydiganini 6-darsda koʻrib chiqamiz.

:::tip Maslahat
Klient komponentlarini daraxtda imkon qadar pastroqda tuting. Sahifa server komponenti boʻlib qoladi va maʼlumotlarni oʻqiydi, `"use client"` esa faqat kichik interaktiv qismga tegadi.
:::

:::warning Ehtiyot boʻling
Klient komponentining butun kodi brauzerga tushadi — uni dasturchi vositalarida oʻqish mumkin. Unda parollar, tokenlar va maʼlumotlar bazasi manzillarini yozmang: ularning joyi serverda.
:::

## Amaliyot

Roʻyxat sahifasiga sarlavha boʻyicha qidiruv qoʻshamiz: maydon va roʻyxat klient komponentlari boʻladi, eslatmalarni oʻqiydigan sahifa esa server komponenti boʻlib qoladi.

1. `app/notes/notes-search.tsx` faylini yarating:

```tsx title="app/notes/notes-search.tsx"
"use client";

import { useState } from "react";
import Link from "next/link";
import type { Note } from "./data";

export function NotesSearch({ notes }: { notes: Note[] }) {
  const [query, setQuery] = useState("");

  const visible = notes.filter((note) =>
    note.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <ul>
        {visible.map((note) => (
          <li key={note.id}><Link href={`/notes/${note.id}`}>{note.title}</Link></li>
        ))}
      </ul>
      {visible.length === 0 && <p>Hech narsa topilmadi</p>}
    </>
  );
}
```

`query` — holat: foydalanuvchi kiritgan narsa. `visible` roʻyxati har safar render qilishda undan hisoblanadi, shuning uchun unga alohida holat kerak emas. `import type` satri faqat `Note` turini ulaydi: maʼlumotlar faylining oʻzi brauzerga tushmaydi.

2. `app/notes/page.tsx` mazmunini almashtiring:

```tsx title="app/notes/page.tsx"
import { notes } from "./data";
import { NotesSearch } from "./notes-search";

export default function NotesPage() {
  return (
    <main>
      <h1>Barcha eslatmalar</h1>
      <NotesSearch notes={notes} />
    </main>
  );
}
```

Sahifa server komponenti boʻlib qoldi: unda na hooklar, na obrabotchiklar bor. U eslatmalarni oʻqiydi va prop orqali klient komponentiga uzatadi.

3. `http://localhost:3000/notes` manzilini oching va sarlavhadagi soʻzning bir qismini, masalan «gʻoya», kiriting. Roʻyxat har bir klavisha bosilishida torayadi, sahifa manzili esa oʻzgarmaydi va qayta yuklash boʻlmaydi.

4. Kod qayerda bajarilishini tekshiring. Har bir funksiyaning boshiga bittadan chaqiruv qoʻshing:

```tsx title="app/notes/page.tsx"
export default function NotesPage() {
  console.log("Roʻyxat sahifasi chizilmoqda");
```

```tsx title="app/notes/notes-search.tsx"
export function NotesSearch({ notes }: { notes: Note[] }) {
  console.log("Qidiruv chizilmoqda");
```

`/notes` ni qaytadan oching. Sahifa xabari `npm run dev` ishlayotgan terminalda paydo boʻladi; brauzer konsolida uning yoʻq. Qidiruv xabari esa brauzer konsolida bor: gidratatsiyadan soʻng klient komponentini brauzer chizadi. Ikkala chaqiruvni oʻchirib tashlang.

5. Chegarani tekshiring. `app/notes/page.tsx` da funksiyani ortiqcha prop sifatida uzating — komponent qatorini `<NotesSearch notes={notes} format={String} />` ga almashtiring va saqlang. Next.js funksiyani klient komponentiga toʻgʻridan-toʻgʻri uzatib boʻlmasligini xabar qiladi va yechimni — `"use server"` direktivasini — maslahat beradi. U haqda 6-darsda gaplashamiz, hozircha qatorni avvalgi holatiga qaytaring.

:::task Mashq qiling
Maydon yonida «Tozalash» tugmasini qoʻshing: `onClick` obrabotchisi `setQuery("")` ni chaqiradi. Bu qidiruv klient komponentida yashashi kerakligining yana bir sababi.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men server komponenti klient komponentidan nimasi bilan farq qilishini va har biri qayerda bajarilishini tushuntiraman
- [ ] Men komponentga `"use client"` kerakligining belgilarini ayta olaman: holat, effektlar, hodisalar obrabotchiklari, brauzer APIlari
- [ ] Men `"use client"` direktivasini faylning birinchi qatori qilib qoʻyaman va klient komponentlarini daraxtda pastroqda saqlayman
- [ ] Men server maʼlumotlarini seriyalanuvchi proplar orqali klientga uzataman va funksiyani nima uchun bunday uzatib boʻlmasligini tushuntiraman
- [ ] Men eslatmalar roʻyxati boʻyicha qidiruv yigʻdim va `console.log` orqali kod qayerda bajarilishini tekshirdim
