---
title: "Maket (layout), yuklash, xatolar va 404 sahifasi"
duration: 45
summary: "«Eslatmalar»ga layout.tsx orqali umumiy yuqori qism, yuklash paytidagi zaxira ekran, oʻz 404 sahifasi va xatolar uchun vaqtincha sahifa qoʻshamiz."
tags: [next, layout, loading, error, not-found]
resources:
  - type: docs
    title: "Maketlar va sahifalar: ichki maketlar"
    url: "https://nextjs.org/docs/app/getting-started/layouts-and-pages"
    lang: en
    note: "Creating a layout va Nesting layouts boʻlimlari: maketlar bir-birini qanday oʻraydi."
  - type: docs
    title: "loading.tsx: qoʻllanma"
    url: "https://nextjs.org/docs/app/api-reference/file-conventions/loading"
    lang: en
    note: "Instant Loading States boʻlimi: loading.tsx qanday qilib Suspense chegarasiga aylanadi."
  - type: docs
    title: "not-found.tsx: qoʻllanma"
    url: "https://nextjs.org/docs/app/api-reference/file-conventions/not-found"
    lang: en
    note: "Birinchi ikki boʻlim: not-found.tsx qachon koʻrsatiladi va u notFound() bilan qanday bogʻliq."
  - type: docs
    title: "error.tsx: qoʻllanma"
    url: "https://nextjs.org/docs/app/api-reference/file-conventions/error"
    lang: en
    note: "Sahifa boshidagi misol va Props boʻlimi: error va retry nima uchun kerak."
---

Oʻtgan darsda «Eslatmalarda» sahifalar paydo boʻldi, lekin ularni hech narsa birlashtirmaydi: yuqori qismni har bir faylda alohida chizishga toʻgʻri keladi, notoʻgʻri manzil esa standart 404 sahifasini ochadi. Bu darsda har bir ilovaga kerak boʻlgan narsalarni qoʻshamiz: umumiy yuqori qism, yuklash paytidagi zaxira ekran, oʻz 404 sahifamiz va xato boʻlsa uchun vaqtincha sahifa. Bularning barchasi — marshrut papkasidagi maxsus fayllar.

## Nazariya

### Maket (layout): har bir sahifada uchraydigan narsa

Maket (layout) — bir nechta sahifada takrorlanadigan narsa: yuqori qism, menyu, pastki qism. `layout.tsx` fayli papkaga qoʻyiladi va shu papka hamda ichki papkalardagi barcha sahifalarni oʻraydi. Maket komponenti `children` propini oladi — joriy sahifaning mazmunini — va uni qayerda koʻrsatishni oʻzi hal qiladi.

Ildiz maket, `app/layout.tsx`, loyihada allaqachon mavjud. U majburiy va faqat u `<html>` va `<body>` teglarini saqlaydi. Eng soddalashtirilgan koʻrinishida u shunday:

```tsx title="app/layout.tsx"
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz">
      <body>{children}</body>
    </html>
  );
}
```

Bitta boʻlim uchun maket uning papkasiga qoʻyiladi: `app/notes/layout.tsx` roʻyxat sahifasiga va eslatma sahifalariga tegishli boʻladi. Maketlar ichma-ich joylashadi: ildiz maket eslatmalar maketini oʻraydi, u esa sahifani. Sahifalar orasida oʻtganda maket qayta chizilmaydi va holatini yoʻqotmaydi — faqat `children` oʻzgaradi.

### Yuklash: loading.tsx

Keyingi sahifaga vaqt kerak: server uni yigʻishi shart. `loading.tsx` fayli — shu vaqt uchun zaxira ekran. Next.js papkaning sahifasini oʻzi shu ekranga ega `<Suspense>` chegarasiga oʻraydi. Oʻtish darhol amalga oshadi: foydalanuvchi zaxira matnini koʻradi, tayyor sahifa esa uning oʻrnini egallaydi. Shu paytda maketdagi yuqori qism oʻz joyida qoladi.

Oʻtgan darsda biz bunday chegarani qoʻlda yozgan edik. `loading.tsx` xuddi shuni papka va ichki papkalardagi barcha sahifalar uchun qiladi.

### 404 sahifasi: not-found.tsx

`notFound()` funksiyasini eslatma boʻlmasa chaqiramiz. 404 sahifasi qanday koʻrinishini `not-found.tsx` fayli hal qiladi. Uni `app/notes` ga qoʻying — va shu boʻlim sahifalari oʻz 404 sahifasini oladi. Ildizdagi fayl, `app/not-found.tsx`, ilovada umuman yoʻq manzillar uchun, masalan `/qwerty` uchun koʻrsatiladi.

### Xato: error.tsx

Agar sahifa chizilishida biror narsa notoʻgʻri ketsa, `error.tsx` mazmuni koʻrsatiladi. Uchta qoida:

- fayl `"use client"` satri bilan boshlanadi — xato chegaralari faqat klient komponentlarda ishlaydi;
- `error` propi — tashlangan narsa, uning turi `unknown`;
- `retry` propi — funksiya: tugma bosilganda Next.js sahifa mazmunini qayta soʻraydi va chizadi.

Xato chegarasi faqat chizish xatolarini ushlaydi — bosish obrabotchisidagi xatoni u koʻrmaydi. Shu papkadagi `layout.tsx` dagi xatolar esa unga tegishli emas: maket undan yuqorida turadi.

:::definition Zaxira ekran
Asosiy mazmun tayyor boʻlmaguncha foydalanuvchi koʻradigan narsa: «Yuklanmoqda…» yozuvi, sahifa skeleti, kulrang plashkalar. Reactda buning uchun `fallback` propi bilan `<Suspense>` bor.
:::

:::note Eslab qoling
Bitta papkaning maxsus fayllari har doim bir xil tartibda, tashqaridan ichkariga qarab ichma-ich joylashadi: `layout.tsx`, `error.tsx`, `loading.tsx`, `not-found.tsx`, `page.tsx`. Shuning uchun yuqori qism yuklash paytida yoʻqolmaydi, 404 sahifasi esa oʻsha chegaraning ichiga qoʻyiladi.
:::

## Amaliyot

Eslatmalar boʻlimini haqiqiy ilova koʻrinishiga yetkazamiz: yuqori qism, yuklash, 404 va xato uchun vaqtincha sahifa.

1. Sahifalarning tilini koʻrsating. `app/layout.tsx` faylini oching va `<html>` ochuvchi tegida `en` ni `uz` ga almashtiring. Fayldagi qolgan qismiga tegmang.
2. Boʻlim yuqori qismsini qoʻshing — `app/notes/layout.tsx` fayli:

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
          <Link href="/">Asosiy sahifa</Link>
          <Link href="/notes">Barcha eslatmalar</Link>
        </nav>
      </header>
      {children}
    </>
  );
}
```

`/notes` va istalgan eslatmani oching: ikkala sahifada ham yuqori qism bor.

3. Zaxira ekran yarating — `app/notes/loading.tsx` fayli:

```tsx title="app/notes/loading.tsx"
export default function Loading() {
  return <p>Eslatmalar yuklanmoqda…</p>;
}
```

4. Eslatma sahifasini soddalashtiring: qoʻlda yozilgan oʻralish endi shart emas. Faylining mazmunini butunlay almashtiring:

```tsx title="app/notes/[id]/page.tsx"
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNote } from "../data";

type NotePageProps = {
  params: Promise<{ id: string }>;
};

export default async function NotePage({ params }: NotePageProps) {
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

5. Yuklashni koʻrinadigan qiling. Maʼlumotlarimiz darhol keladi, shuning uchun eslatma sahifasini atayin sekinlashtiramiz: `await params` qatoridan soʻng ikki soniyalik kutishni qoʻshing.

```tsx title="app/notes/[id]/page.tsx"
  const { id } = await params;
  await new Promise((resolve) => setTimeout(resolve, 2000));
  const note = getNote(id);
```

Roʻyxatdan eslatmaga oʻting: ikki soniya «Eslatmalar yuklanmoqda…» koʻrinadi, soʻng eslatma paydo boʻladi. 5-darsda maʼlumotlar haqiqiy boʻlganda bu qatorni olib tashlaymiz.

6. Oʻz 404 sahifangizni yarating — `app/notes/not-found.tsx` fayli:

```tsx title="app/notes/not-found.tsx"
import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>Eslatma topilmadi</h1>
      <p>Balki uni oʻchirishgan yoki manzilda xatolik bor.</p>
      <Link href="/notes">Eslatmalar roʻyxatiga</Link>
    </main>
  );
}
```

`/notes/99` ni oching: standart sahifa oʻrnida — sizning sahifangiz.

7. Xato uchun vaqtincha sahifa yarating — `app/notes/error.tsx` fayli:

```tsx title="app/notes/error.tsx"
"use client";

import { useEffect } from "react";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div>
      <h2>Biror narsa notoʻgʻri ketdi</h2>
      <button onClick={() => retry()}>Yana urinib koʻrish</button>
    </div>
  );
}
```

`useEffect` xatoni konsolga chiqaradi: dasturchi uchun u kerak, foydalanuvchi uchun — emas.

8. Vaqtincha sahifani amalda tekshiring. Eslatma sahifasini buzib koʻring: uning `page.tsx` faylida `return` dan oldin `throw` bilan qator qoʻshing.

```tsx title="app/notes/[id]/page.tsx"
  if (!note) {
    notFound();
  }

  throw new Error("Buzildi");
```

Istalgan eslatmani oching: ikki soniya zaxira ekran ushlab turadi, soʻng xato uchun vaqtincha sahifa paydo boʻladi. Agar sahifa ustida xabar chiqsa, uni yoping — ostida sizning vaqtincha sahifangiz. «Yana urinib koʻrish» ni bosing: xato qaytadi, chunki `throw` hali ham koda bor. Bu qatorni oʻchirib tashlang va tugmani yana bosing — eslatma ochiladi. Vaqtincha sahifa ketmadimi — sahifani yangilang.

9. Umumiy 404 sahifasini yarating — `app/not-found.tsx` fayli:

```tsx title="app/not-found.tsx"
import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>Sahifa topilmadi</h1>
      <p>Manzilni tekshiring yoki asosiy sahifadan boshlang.</p>
      <Link href="/">Asosiy sahifaga</Link>
    </main>
  );
}
```

`/qwerty` ni oching: aynan shu sahifa koʻrsatiladi.

:::tip Maslahat
Agar `page.tsx` ni soddalashtirgandan soʻng Next.js yana `<Suspense>` chegarasini soʻrasa, `loading.tsx` ni tekshiring: u `app/notes` yoki `app/notes/[id]` da yotishi kerak.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men `layout.tsx` orqali boʻlim uchun umumiy yuqori qism qoʻshaman va `children` ga nima kelishini tushuntiraman
- [ ] Men `loading.tsx` orqali yuklash paytida zaxira ekran koʻrsataman
- [ ] Men `not-found.tsx` orqali 404 sahifasini tayyorlayman va ildizdagi `not-found.tsx` nimasi bilan farq qilishini bilaman
- [ ] Men `error` va `retry` proplari bilan `error.tsx` yozaman va tugma orqali sahifani qayta ishga tushiraman
- [ ] Men maxsus fayllarning `layout.tsx` dan `page.tsx` gacha ichma-ich joylashish tartibini ayta olaman
