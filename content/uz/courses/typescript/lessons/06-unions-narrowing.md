---
title: "Birlashmalar, literal turlar va toraytirish: union va Discriminated Unions"
duration: 40
summary: "Bir nechta variantli qiymatlarni tasvirlashni, typeof va instanceof orqali turni toraytirishni, belgi maydoni bilan birlashma yigʻishni va predikat funksiyalar yozishni oʻrganamiz."
tags: [typescript, union, narrowing, literal turlar, predikatlar]
resources:
  - type: docs
    title: "Turlarni toraytirish"
    url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html"
    lang: en
    note: "Butun boʻlim: typeof, null va undefined tekshiruvlari, instanceof, in operatori va belgi maydonli birlashmalar."
  - type: docs
    title: "Funksiyalar haqida batafsil"
    url: "https://www.typescriptlang.org/docs/handbook/2/functions.html"
    lang: en
    note: "Tur predikatlari — value is Note koʻrinishidagi signaturalar haqidagi quyi boʻlim."
  - type: tutorial
    title: "Metanit saytidagi TypeScript boʻyicha qoʻllanma"
    url: "https://metanit.com/web/typescript/"
    lang: ru
    note: "Birlashmalar va turlarni toraytirish haqidagi boʻlimlar rus tilida."
---

Qiymat har doim bitta turga ega boʻlmaydi: eslatma topilmasligi mumkin, oʻzgarish sanasi boʻlmaydi, `localStorage`dan olingan maʼlumotlar esa xohlagan narsa boʻlib chiqadi. Bunday holatlarni birlashmalar tasvirlaydi, toraytirish esa TypeScriptga oldimizda aynan oʻsha variant turganini — u bilan ishlash mumkin boʻlgan variantni — isbotlashga yordam beradi. Shu bilan birga ilovada yuklanish holatlarini ham kiritamiz.

## Nazariya

### Birlashmalar va literal turlar

```ts
type SortOrder = "new" | "old";
type Id = string | number;

let id: Id = "n-1";
id = 42;

id.toUpperCase();
// error TS2339: Property 'toUpperCase' does not exist on type 'string | number'.
```

Birlashma ruxsat etilgan turlarni `|` orqali sanab oʻtadi. Literal tur — bu «qandaydir satr» emas, aniq qiymat: `SortOrder`da ular ikkita va `"popular"` u yerga kirmaydi. Birlashma qiymati bilan faqat har bir aʼzoga ruxsat etilgan ishni qilish mumkin: sonning `toUpperCase` metodi yoʻq, shuning uchun tekshiruv oʻtmaydi.

### Toraytirish

Toraytirish (narrowing) — bu TypeScript shartlarni kuzatib borib, har bir shoxchada turni kerakli variantgacha toraytirishi.

```ts
function describeId(id: string | number): string {
  if (typeof id === "string") {
    return `satr: ${id.toUpperCase()}`; // bu yerda id — string
  }
  return `son: ${id.toFixed(0)}`; // bu yerda id — number
}
```

Turni `typeof` tekshiruvi, `null` va `undefined` bilan solishtirish, `instanceof` operatori, `"xususiyat" in obyekt` tekshiruvi va `Array.isArray` orqali toraytirish mumkin. Shu tarzda ixtiyoriy xususiyatga yetib boriladi:

```ts
function changedAt(note: Note): string {
  if (note.updatedAt === undefined) {
    return "oʻzgartirilmagan";
  }
  return new Date(note.updatedAt).toLocaleDateString("ru-RU");
}
```

### Discriminated Unions

```ts
export type LoadState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ready"; notes: Note[] }
  | { status: "failed"; error: string };
```

Bu umumiy belgi maydoniga ega birlashma. Variantlar `status` qiymati bilan farqlanadi va TypeScript aynan shu qiymat orqali yana qaysi maydonlar mavjudligini aniqlaydi:

```ts
function label(state: LoadState): string {
  switch (state.status) {
    case "ready":
      return `Yuklangan eslatmalar: ${state.notes.length}`;
    case "failed":
      return `Xato: ${state.error}`;
    default:
      return "Maʼlumotlar kutilmoqda";
  }
}
```

`ready` shoxchasida `state.error` yozib boʻlmaydi — TS2339 bu variantda faqat `notes` borligini eslatadi. Yangi variantni qayta ishlashni unutganingizda kompilyator xato chiqarishi uchun `default`da toʻliqlik tekshiruvi qoʻshiladi:

```ts
default: {
  const check: never = state;
  return check;
}
```

Agar `LoadState`da `switch`da yoʻq variant paydo boʻlsa, u `default`ga tushadi va `never` boʻla olmaydi:

```text
error TS2322: Type '{ status: "empty"; }' is not assignable to type 'never'.
```

### Predikat funksiyalar

Tashqaridan keladigan maʼlumotlar — server javobi, `localStorage` mazmuni — `unknown` sifatida keladi. Bitta `typeof` yetarli emas: bir nechta maydonni tekshirish kerak. Bunday kodni predikat turi qoʻyilgan alohida funksiyaga ajratadilar.

```ts
function isNote(value: unknown): value is Note {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  return typeof candidate.id === "string" && typeof candidate.title === "string";
}
```

`value is Note` yozuvi shuni anglatadi: agar funksiya `true` qaytarsa, argumentni eslatma deb hisoblash mumkin. `Record<string, unknown>` obyektning kalitlari xohlagancha boʻlishi mumkinligini, qiymatlarni esa tekshirish kerakligini bildiradi.

:::warning Ehtiyot boʻling
`as` operatori hech narsani tekshirmaydi — u kompilyatordan sizga ishonishni talab qiladi. `JSON.parse(raw) as Note[]` yozuvi buzulgan maʼlumotlarni oʻtkazib yuboradi. Ularni `isNote` kabi funksiya bilan tekshiring.
:::

## Amaliyot

Saralash, yuklanish holatlari va eslatmalarni satrdan ajratib olishni qoʻshamiz — xuddi u serverdan kelgandek.

1. `src/types.ts` oxiriga qoʻshing:

```ts title="src/types.ts"
export type SortOrder = "new" | "old";

export type LoadState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ready"; notes: Note[] }
  | { status: "failed"; error: string };
```

2. `src/notes.ts` oxiriga maʼlumotli satr va predikat funksiyani qoʻshing. Faylning birinchi satrini `import type { Note, SortOrder } from "./types";` bilan almashtiring.

```ts title="src/notes.ts"
export const seed = `[
  { "id": "n-1", "title": "TypeScriptni sozlash", "text": "strict rejimini yoqish", "tags": ["oʻqish", "typescript"], "createdAt": 1761523200000 },
  { "id": "n-2", "title": "Mahsulotlar sotib olish", "text": "Non, sut, pishloq", "tags": ["uy"], "createdAt": 1762041600000 },
  { "id": 3, "title": "Buzilgan yozuv", "text": "Yozuvning id qiymati son", "tags": ["uy"], "createdAt": 1762137600000 }
]`;

export function isNote(value: unknown): value is Note {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.title === "string" &&
    typeof candidate.text === "string" &&
    typeof candidate.createdAt === "number" &&
    Array.isArray(candidate.tags) &&
    candidate.tags.every((tag) => typeof tag === "string")
  );
}
```

3. Shu yerga satrni ajratib olish va saralashni qoʻshing:

```ts title="src/notes.ts"
export function parseNotes(json: string): Note[] {
  const data: unknown = JSON.parse(json);
  if (!Array.isArray(data)) {
    throw new Error("Eslatmalar massivi kutilgan edi");
  }
  return data.filter(isNote);
}

export function sortNotes(list: Note[], order: SortOrder): Note[] {
  const sorted = [...list].sort((a, b) => a.createdAt - b.createdAt);
  return order === "new" ? sorted.reverse() : sorted;
}
```

4. `src/App.tsx` mazmunini almashtiring. Faylning birinchi yarmi:

```tsx title="src/App.tsx (1-qism)"
import type { LoadState } from "./types";
import { parseNotes, seed, sortNotes } from "./notes";

const state: LoadState = {
  status: "ready",
  notes: sortNotes(parseNotes(seed), "new"),
};

function renderNotes(state: LoadState) {
  switch (state.status) {
    case "idle":
      return <p>Eslatmalar hali yoʻq</p>;
    case "loading":
      return <p>Yuklanmoqda…</p>;
    case "failed":
      return <p>Xato: {state.error}</p>;
    case "ready":
      return (
        <ul>
          {state.notes.map((note) => (
            <li key={note.id}>{note.title}</li>
          ))}
        </ul>
      );
    default: {
      const check: never = state;
      return check;
    }
  }
}
```

Ikkinchi yarmi — komponentning oʻzi:

```tsx title="src/App.tsx (2-qism)"
export default function App() {
  return (
    <main>
      <h1>Tegli eslatmalar</h1>
      {renderNotes(state)}
    </main>
  );
}
```

5. `npm run typecheck`ni ishga tushiring va sahifani oching: ikkita eslatma, avval yengisi. `seed`dagi uchinchi yozuv saralanib tashlangan — uning `id`si son.
6. `LoadState`ga `| { status: "empty" }` variantini qoʻshing — nazariyadagi TS2322 paydo boʻladi. Uni yangi `case` bilan qayta ishlang va xatoni yoʻq qiling.

## Oʻz-oʻzini tekshirish

- [ ] Men birlashmalar va literal turlarni tasvirlayman va turni `typeof`, `instanceof` va `undefined` bilan solishtirish orqali toraytiraman.
- [ ] Men belgi maydonli birlashma qanday ishlashini va `never` orqali tekshiruv nima uchun kerakligini tushuntira olaman.
- [ ] Men JSONdagi maʼlumotlarni tekshirish uchun predikat funksiya yozdim.
- [ ] Mening sahifamda `seed` satridan olingan eslatmalar «avval yangilari» tartibida ketadi.
