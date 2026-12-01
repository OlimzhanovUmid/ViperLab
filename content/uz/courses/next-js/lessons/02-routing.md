---
title: "App Routerdagi marshrutlar: papkalar, page.tsx va Link"
duration: 40
summary: "Eslatmalar roʻyxati sahifasi va eslatma sahifasini yaratamiz: ichki papkalar, [id] dinamik segmenti, params ni oʻqish va Link orqali oʻtishlar."
tags: [next, marshrutlar, params, link]
resources:
  - type: docs
    title: "Maketlar va sahifalar"
    url: "https://nextjs.org/docs/app/getting-started/layouts-and-pages"
    lang: en
    note: "Creating a nested route, Creating a dynamic segment va Linking between pages boʻlimlari — aynan darsda qilayotgan ishimiz."
  - type: docs
    title: "Oʻtishlar va navigatsiya"
    url: "https://nextjs.org/docs/app/getting-started/linking-and-navigating"
    lang: en
    note: "Link orqali oʻtish qanday ishlaydi: serverda nima sodir boʻladi va sahifa nima uchun qayta yuklanmaydi."
  - type: docs
    title: "page.tsx: qoʻllanma"
    url: "https://nextjs.org/docs/app/api-reference/file-conventions/page"
    lang: en
    note: "params haqidagi boʻlim: misollar jadvali va params — bu Promise degan qoida."
  - type: docs
    title: "Keshlash"
    url: "https://nextjs.org/docs/app/getting-started/caching"
    lang: en
    note: "Working with runtime APIs boʻlimi yetarli: params ga kirish nima uchun Suspense chegarasi orqasiga qoʻyiladi."
---

React Routerda siz marshrutlarni koda roʻyxat qilib yozgansiz. Next.jsda esa marshrut papkaga aylanadi: `app/notes` papkasini `page.tsx` fayli bilan yaratdingizmi — `/notes` manzili paydo boʻldi. Bu darsda biz «Eslatmalar»ga eslatmalar roʻyxati va bitta eslatma sahifasini qoʻshamiz, `/notes/1` kabi manzildan raqamni oʻqishni oʻrganamiz.

## Nazariya

### Papka — bu manzil

Qoidalar qisqa:

1. `app` ichidagi papka — manzilning bir qismi: `app/notes` `/notes` uchun javob beradi, `app/notes/new` — `/notes/new` uchun.
2. Sahifani standart (default) eksportli `page.tsx` fayli yaratadi. Fayl boʻlmasa, manzil ochilmaydi.
3. `page.tsx` yonida boshqa fayllar — maʼlumotlar, komponentlar — saqlash mumkin. Ular sahifaga aylanmaydi: brauzerga faqat `page.tsx` qaytargan narsa ketadi.

### Ichki manzillar

Eslatma sahifasi — ichki manzil: `/notes/1`. Ichki manzilni ichki papka beradi. Dars oxiriga kelib eslatmalar boʻlimi shunday koʻrinadi:

```txt title="Papkalar tuzilmasi"
app/
├── page.tsx
└── notes/
    ├── data.ts
    ├── page.tsx
    └── [id]/
        └── page.tsx
```

Bu yerda `app/page.tsx` — asosiy sahifa, `app/notes/page.tsx` — `/notes` manzilidagi roʻyxat, `app/notes/[id]/page.tsx` esa darhol barcha eslatma sahifalari: `/notes/1`, `/notes/2` va hokazo.

### Dinamik segment

Kvadrat qavslar ichidagi papka — dinamik segment. U manzilning istalgan qismiga mos keladi, uning qiymati esa `params` propi orqali sahifaga keladi. `/notes/1` uchun uning ichida qiymati `"1"` boʻlgan `id` yotadi, `/notes/25` uchun — `"25"`. Qiymat har doim satr, manzilda raqam boʻlsa ham. Dinamik papkalar bir nechta boʻlsa, masalan `app/shop/[category]/[item]`, `params` da ikkita kalit boʻladi.

Server komponentlarda `params` — bu Promise, shuning uchun uni kutishadi:

```tsx
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
}
```

### Eslatma sahifasi nima uchun ikki komponentdan iborat

Next.js sahifani oldindan tayyorlashga harakat qiladi: soʻrovga bogʻliq boʻlmagan qismi darhol berish mumkin boʻlgan statik tayyorlovga tushadi. `[id]` dagi manzil qismi esa faqat soʻrov kelganda maʼlum boʻladi. Shuning uchun `params` ni oʻqiydigan kod `<Suspense>` chegarasi orqasiga qoʻyiladi: u kutayotganda `fallback` propidagi zaxira ekran koʻrsatiladi.

Biz yaratgan loyihada bu qoida majburiy: unda Cache Components rejimi yoqilgan va `<Suspense>` chegarasisiz `params` ga kirish «Wrap in or move into Suspense» maslahatli xabarga, build paytida esa xatoga olib keladi. Buning qanday ishlashi dars materiallaridagi Caching sahifasida yozilgan.

### Sahifalar — server komponentlar

`app` papkasidagi komponentlar standart holatda server komponentlaridir: Next.js ularni serverda bajaradi. Shuning uchun sahifa `async`-funksiya boʻlishi mumkin. Serverda yana nima qilish mumkin, nima mumkin emas — buni 4-darsda koʻrib chiqamiz.

### Link orqali oʻtishlar

Sahifalar orasida `next/link` modulidagi `Link` komponenti orqali oʻtiladi. HTMLda u oddiy `<a>` ga aylanadi, lekin sahifa qayta yuklanmaydi: keyingi sahifani Next.js havola brauzer oynasiga tushishi bilanoq oldindan yuklay boshlaydi.

```tsx
import Link from "next/link";

<Link href="/notes/1">Birinchi eslatma</Link>
```

`Link` ichiga `<a>` qoʻyish shart emas — matn toʻgʻridan-toʻgʻri uning ichiga yoziladi. Har bir eslatma uchun manzil pastdagi amaliyotdagi kabi shablon satr bilan yigʻiladi.

Agar manzilda hech narsa boʻlmasa, `next/navigation` modulidagi `notFound()` chaqiriladi — foydalanuvchi 404 sahifasini koʻradi. Oʻz 404 sahifamizni keyingi darsda tayyorlaymiz.

:::note Eslab qoling
`params` — bu Promise. Server komponentida `const { id } = await params;` deb yozing va bu kodni `<Suspense>` chegarasi orqasida tuting.
:::

:::tip Maslahat
Fayl nomi — freymvork bilan kelishuv: sahifa aynan `page.tsx` deb ataladi, kichik harf bilan. Agar manzil ochilmasa, birinchi navbatda fayl nomini tekshirib solishtiring.
:::

## Amaliyot

«Eslatmalar»ga roʻyxat va eslatma sahifasini qoʻshamiz. Development serveri ishlab tursin: agar toʻxtatgan boʻlsangiz, `notes` papkasidan `npm run dev` buyrugʻi bilan ishga tushiring.

1. `app/notes/data.ts` faylini maʼlumotlar bilan yarating. Hozircha eslatmalar massivda saqlanadi — haqiqiy maʼlumot yuklashni 5-darsda koʻrib chiqamiz.

```ts title="app/notes/data.ts"
export type Note = {
  id: string;
  title: string;
  text: string;
};

export const notes: Note[] = [
  {
    id: "1",
    title: "Loyiha uchun gʻoyalar",
    text: "Vazifalar roʻyxati uchun ilova yasab, uni informatika darsida koʻrsatish.",
  },
  {
    id: "2",
    title: "Oʻqituvchidan nima soʻrash",
    text: "Eslatmalarni faylga qanday saqlash va serverlar haqida nima oʻqish.",
  },
  {
    id: "3",
    title: "Ekskursiyaga tayyorgarlik",
    text: "Orqa chanta, daftar, ikkita ruchka, zaryadlagich va soyabon.",
  },
];

export function getNote(id: string): Note | undefined {
  return notes.find((note) => note.id === id);
}
```

2. `app/notes/page.tsx` faylini yarating — eslatmalar roʻyxati.

```tsx title="app/notes/page.tsx"
import Link from "next/link";
import { notes } from "./data";

export default function NotesPage() {
  return (
    <main>
      <h1>Barcha eslatmalar</h1>
      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            <Link href={`/notes/${note.id}`}>{note.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
```

3. `http://localhost:3000/notes` manzilini oching: sahifada uchta eslatma bor, har biri — havola.
4. `app/notes/[id]` papkasini, unda esa `page.tsx` faylini yarating. Tashqi qismdan boshlang:

```tsx title="app/notes/[id]/page.tsx"
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNote } from "../data";

type NotePageProps = {
  params: Promise<{ id: string }>;
};

export default function NotePage({ params }: NotePageProps) {
  return (
    <Suspense fallback={<p>Eslatma ochilmoqda…</p>}>
      <NoteContent params={params} />
    </Suspense>
  );
}
```

`NotePage` `params` ni oladi va ichki komponentga uzatadi, `<Suspense>` esa u kutayotganda zaxira matnini koʻrsatadi.

5. Oʻsha faylda pastroqda ichki komponentni qoʻshing:

```tsx title="app/notes/[id]/page.tsx"
async function NoteContent({ params }: NotePageProps) {
  const { id } = await params;
  const note = getNote(id);

  if (!note) {
    notFound();
  }

  return (
    <main>
      <h1>{note.title}</h1>
      <p>{note.text}</p>
      <Link href="/notes">Eslatmalarga qaytish</Link>
    </main>
  );
}
```

`getNote` eslatmani `id` boʻyicha qidiradi. Topilsa — uni chizamiz, topilmasa — `notFound()` chaqiramiz.

6. Asosiy sahifaga havola qoʻshing. `app/page.tsx` faylini oching va uni quyidagi koʻrinishga keltiring:

```tsx title="app/page.tsx"
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Eslatmalar</h1>
      <p>Shaxsiy eslatmalar: roʻyxatlar, gʻoyalar va eslab qolish kerak boʻlgan narsalar.</p>
      <Link href="/notes">Barcha eslatmalarni ochish</Link>
    </main>
  );
}
```

7. Brauzerda tekshiring. Asosiy sahifadagi «Barcha eslatmalarni ochish» havolasi `/notes` ga olib boradi. Roʻyxatda har bir eslatma oʻz sahifasini ochadi, pastda — «Eslatmalarga qaytish». `/notes/3` manzili toʻgʻridan-toʻgʻri ham ochiladi, uni brauzer qatoriga qoʻysangiz. `/notes/99` esa 404 sahifasini koʻrsatadi: bunday eslatma yoʻq.

:::task Mashq qiling
`data.ts` ga `id` si `"4"` boʻlgan toʻrtinchi eslatmani qoʻshing. U roʻyxatda paydo boʻladi, uning sahifasi esa `/notes/4` manzilida ochiladi — yangi fayl yaratish shart emas.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men sahifa yarataman: `app` ichida papka va unda `page.tsx` fayli
- [ ] Men papka nomidagi kvadrat qavslar nima uchun kerakligini tushuntiraman
- [ ] Men server komponentida `params` ni oʻqiyman va bu kodni `<Suspense>` chegarasi orqasiga qoʻyaman
- [ ] Men sahifalar orasida `Link` orqali oʻtaman
- [ ] Men manzilda hech narsa boʻlmasa `notFound()` chaqiraman
