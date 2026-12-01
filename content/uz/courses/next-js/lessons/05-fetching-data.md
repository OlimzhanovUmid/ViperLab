---
title: "Serverda maʼlumot yuklash: async, kesh va Suspense"
duration: 45
summary: "Sahifalarga maʼlumotni kutishni oʻrgatamiz: asinxron komponentlar, Promise.all orqali parallel soʻrovlar, kesh va Suspense orqali oqimli uzatish."
tags: [next, maʼlumotlar, fetch, suspense, kesh]
resources:
  - type: docs
    title: "Maʼlumot yuklash"
    url: "https://nextjs.org/docs/app/getting-started/fetching-data"
    lang: en
    note: "Streaming, Sequential data fetching va Parallel data fetching boʻlimlari: sahifaning bir qismini qolganlaridan oldin qanday koʻrsatish."
  - type: docs
    title: "Keshlash"
    url: "https://nextjs.org/docs/app/getting-started/caching"
    lang: en
    note: "Usage va Streaming uncached data boʻlimlari: «use cache» direktivasi bilan keshni qanday yoqish va qachon uning oʻrniga Suspense kerak boʻladi."
  - type: docs
    title: "loading.tsx: qoʻllanma"
    url: "https://nextjs.org/docs/app/api-reference/file-conventions/loading"
    lang: en
    note: "loading.tsx qanday qilib Suspense chegarasiga aylanadi va u sahifa ichida yozilgan Suspense chegarasidan nimasi bilan farq qiladi."
---

Hozirgacha eslatmalar massivdan darhol oʻqilib kelingan va sahifani atayin sekinlashtirib kelgan edik. Haqiqiy ilovada maʼlumotlar kechikish bilan keladi: ularni maʼlumotlar bazasidan yoki tashqi APIdan soʻrab, javobini kutish kerak. Bu darsda sahifalarga foydalanuvchi boʻsh ekranga qaramasligi uchun maʼlumotni qanday kutishni oʻrgatamiz: soʻrovlarni parallel ishga tushiramiz va sahifani qismlarga boʻlib yuboramiz.

## Nazariya

### Asinxron komponentlar

App Routerdagi sahifa — server komponenti, shuning uchun u `async`-funksiya boʻlishi mumkin: uning ichida `await` va `fetch` ishlaydi. Misoldagi manzil shartli.

```tsx title="app/notes/page.tsx"
export default async function Page() {
  const response = await fetch("https://api.example.com/notes");
  const notes = await response.json();

  return (
    <ul>
      {notes.map((note) => (
        <li key={note.id}>{note.title}</li>
      ))}
    </ul>
  );
}
```

`fetch` javobni kutadi, `response.json()` esa javobni maʼlumotlarga aylantiradi. Serverda maʼlumotlar bazasi bilan toʻgʻridan-toʻgʻri ham ishlash mumkin: tokenlar va parollar serverda qoladi. Bu yerda `await` yetarli; TanStack Query kabi kutubxonalar klient komponentlarda asqotadi.

### Ketma-ket va parallel soʻrovlar

Ikkita `await` ketma-ket kelsa, navbatma-navbat bajariladi: ikkinchi soʻrov birinchisi tugaganda boshlanadi. Kutish vaqtlari qoʻshiladi. Bunday faqat ikkinchi soʻrovga birinchi soʻrov natijasi kerak boʻlganda qilinadi.

Agar soʻrovlar bir-biriga bogʻliq boʻlmasa, ularni bir vaqtda ishga tushiring:

```ts
const notesData = getNotes();
const countData = countNotes();

const [notes, count] = await Promise.all([notesData, countData]);
```

Soʻrov funksiya chaqirilgan paytda boshlanadi, `await` paytida emas. Ikkalasi darhol start oladi va sahifa faqat eng sekinini kutadi. Agar bitta soʻrov yiqilib qolishi mumkin boʻlsa va u qolganlarini uzib qoʻymasligi kerak boʻlsa, `Promise.allSettled` ga eʼtibor bering.

### Kesh

Next.jsda `fetch` standart holatda keshlanmaydi: har bir soʻrov manbaaga boradi va maʼlumotlar har doim yangi boʻladi. Bunday soʻrov javob tayyor boʻlguncha render qilishni toʻxtatadi, shuning uchun uni oʻz ichiga olgan komponent `<Suspense>` ga oʻraladi.

Agar maʼlumotlar kam oʻzgarsa, javobni keshda saqlashga arziydi. Bizning loyihada yaratish paytida Cache Components rejimi yoqilgan va kesh `"use cache"` direktivasi bilan yoqiladi:

```ts title="app/notes/data.ts"
import { cacheLife } from "next/cache";

export async function getNotes() {
  "use cache";
  cacheLife("hours");

  return notes;
}
```

`cacheLife` natija qancha vaqt yangi hisoblanishini belgilaydi. Amaliyotda keshni yoqmaymiz: eslatmalarni foydalanuvchi qoʻsha boshlaydi va har bir oʻzgarishdan keyin keshni tozalashga toʻgʻri kelardi.

Eski qoʻllanmalarda va Cache Components boʻlmagan loyihalarda siz toʻgʻridan-toʻgʻri `fetch` ichidagi sozlamalarni uchratasiz: `cache: "no-store"` — keshlamaslik, va `next: { revalidate: 3600 }` — soatiga bir marta yangilash. Ularni bizning loyihaga koʻchirish shart emas: bu yerda kesh direktiva bilan sozlanadi, qoidalar esa tez-tez oʻzgaradi, shuning uchun dars materiallaridagi Caching sahifasi bilan solishtiring.

:::warning Ehtiyot boʻling
Kesh saqlangan natijani qaytaradi. Foydalanuvchi eslatma qoʻshdi, sahifa esa roʻyxatni keshdan oladi — yangi eslatma u yerda boʻlmaydi. Foydalanuvchilar oʻzgartiradigan maʼlumotlarni faqat keshni tozalash bilan birga keshlash mumkin. Bu haqda — keyingi darsda.
:::

### Oqimli uzatish

Odatda server barcha maʼlumotlarni kutib, sahifani butunlay yuboradi. Oqimli uzatishda (streaming) u avval tayyor boʻlganini, qolganini esa tayyor boʻlgani sari yuboradi. Chegara ikki xil: `loading.tsx` — butun sahifa uchun zaxira ekran, `<Suspense>` — uning bir qismi uchun.

Ikkinchisi mosroq: `<Suspense>` tashqarisidagi narsani foydalanuvchi darhol koʻradi. `loading.tsx` ni allaqachon ishlatyapmiz, endi maʼlumotlarga yaqinroqlashamiz.

:::tip Maslahat
Sahifa keragidan uzoq kutyaptimi? Ketma-ket kelgan `await` larni qidirib koʻring. Soʻrovlar bir-biriga bogʻliq boʻlmagan joyda `Promise.all` yoki har bir blok uchun alohida `<Suspense>` kerak.
:::

## Amaliyot

Eslatmalar massivda qoladi, lekin ularni haqiqiy maʼlumot kabi oʻqiymiz: asinxron va kutish bilan.

1. `app/notes/data.ts` faylini oching. Fayl oxirida `getNote` funksiyasini oʻchirib tashlang va uning oʻrniga quyidagi kodni qoʻying:

```ts title="app/notes/data.ts"
function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getNotes(): Promise<Note[]> {
  await wait(300);
  return notes;
}

export async function getNote(id: string): Promise<Note | undefined> {
  await wait(300);
  return notes.find((note) => note.id === id);
}

export async function getOtherNotes(id: string): Promise<Note[]> {
  await wait(2000);
  return notes.filter((note) => note.id !== id);
}
```

`wait` sekin omborni taqlid qiladi: roʻyxat va eslatma 300 msda oʻqiladi, «boshqa eslatmalar» — ikki soniyada.

2. Roʻyxatga kutishni oʻrgating. `app/notes/page.tsx` mazmunini almashtiring:

```tsx title="app/notes/page.tsx"
import { getNotes } from "./data";
import { NotesSearch } from "./notes-search";

export default async function NotesPage() {
  const notes = await getNotes();

  return (
    <main>
      <h1>Barcha eslatmalar</h1>
      <NotesSearch notes={notes} />
    </main>
  );
}
```

`/notes` ni oching: bir lahzaga `loading.tsx` dagi zaxira ekran koʻrinadi, soʻng roʻyxat. Zaxira ekran — bu aynan kutishli sahifaga kerak boʻlgan `<Suspense>` chegarasi.

3. Eslatma sahifasiga «Boshqa eslatmalar» blokini qoʻshing. `app/notes/[id]/page.tsx` mazmunini almashtiring:

```tsx title="app/notes/[id]/page.tsx"
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNote, getOtherNotes } from "../data";

type NotePageProps = {
  params: Promise<{ id: string }>;
};

export default async function NotePage({ params }: NotePageProps) {
  const { id } = await params;

  return (
    <main>
      <Suspense fallback={<p>Eslatma ochilmoqda…</p>}>
        <NoteView id={id} />
      </Suspense>
      <Suspense fallback={<p>Boshqa eslatmalar yuklanmoqda…</p>}>
        <OtherNotes id={id} />
      </Suspense>
    </main>
  );
}
```

4. Oʻsha faylda pastroqda eslatmaning oʻzining komponentini qoʻshing:

```tsx title="app/notes/[id]/page.tsx"
async function NoteView({ id }: { id: string }) {
  const note = await getNote(id);

  if (!note) {
    notFound();
  }

  return (
    <>
      <h1>{note.title}</h1>
      <p>{note.text}</p>
      <Link href="/notes">Eslatmalarga qaytish</Link>
    </>
  );
}
```

5. Va boshqa eslatmalar roʻyxati komponentini:

```tsx title="app/notes/[id]/page.tsx"
async function OtherNotes({ id }: { id: string }) {
  const other = await getOtherNotes(id);

  return (
    <aside>
      <h2>Boshqa eslatmalar</h2>
      <ul>
        {other.map((note) => (
          <li key={note.id}>
            <Link href={`/notes/${note.id}`}>{note.title}</Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
```

6. Roʻyxatdan eslatmani oching. Sarlavha va matn deyarli darhol paydo boʻladi, «Boshqa eslatmalar» esa ikki soniyadan soʻng, «Boshqa eslatmalar yuklanmoqda…» qatori oʻrnida keladi. Shu paytda yuqori qism miltillamaydi. Aynan shu — oqimli uzatish: server sekin blokni kutmay tayyor boʻlganini yubordi. Ikkala komponentdagi soʻrovlar bir vaqtda boshlanadi, yaʼni parallel ketadi.

:::task Mashq qiling
`NoteView` va `OtherNotes` ni bitta umumiy `<Suspense>` orqasida bitta komponentga birlashtiring, maʼlumotlarni esa `const [note, other] = await Promise.all([getNote(id), getOtherNotes(id)]);` qatori bilan yuklang. Eslatma endi faqat boshqa eslatmalar bilan birga — ikki soniyadan soʻng paydo boʻladi. Ikkala komponentni qaytaring.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men sahifani `async` qilaman va maʼlumotni `await` orqali kutaman
- [ ] Men ketma-ket yuklash parallel yuklashdan nimasi bilan farq qilishini tushuntiraman va mustaqil soʻrovlarni `Promise.all` orqali ishga tushiraman
- [ ] Men bilamanki, `fetch` standart holatda keshlanmaydi, va Cache Components bilan loyihada keshni yoqish usulini ayta olaman
- [ ] Men `<Suspense>` yordamida sahifaning bir qismini qolganlaridan oldin koʻrsataman
- [ ] Men matn darhol, «Boshqa eslatmalar» esa keyinroq paydo boʻladigan eslatma sahifasini yigʻdim
