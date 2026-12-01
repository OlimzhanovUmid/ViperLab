---
title: "Generiklar: umumiy funksiyalar, turlar va extends cheklovi"
duration: 40
summary: "Har qanday tur bilan ishlaydigan funksiyalar yozamiz, tur parametrini chiqaramiz, uni extends orqali cheklaymiz va Result kabi umumiy turlar eʼlon qilamiz."
tags: [typescript, generiklar, extends, generik]
resources:
  - type: docs
    title: "Generiklar"
    url: "https://www.typescriptlang.org/docs/handbook/2/generics.html"
    lang: en
    note: "Hello World of Generics, Working with Generic Type Variables va Generic Types boʻlimlari."
  - type: docs
    title: "keyof operatori"
    url: "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html"
    lang: en
    note: "Obyekt kalitlarining birlashmasini qanday olish mumkin — K extends keyof T koʻrinishidagi cheklovlar uchun asqotadi."
  - type: playground
    title: "TypeScript qum qutisi"
    url: "https://www.typescriptlang.org/play/"
    lang: en
    note: "Qum qutisida turli argumentlar bilan TypeScript T oʻrniga qaysi tur qoʻyishini tekshiring."
  - type: tutorial
    title: "Metanit saytidagi TypeScript boʻyicha qoʻllanma"
    url: "https://metanit.com/web/typescript/"
    lang: ru
    note: "Generiklar boʻlimi: umumiy funksiyalar va cheklovlar rus tilida."
---

Sizda allaqachon identifikator boʻyicha eslatma qidiruvchi `findNote` bor. Agar teg yoki foydalanuvchini `id` boʻyicha qidirish kerak boʻlsa, funksiyani nusxalab, turlarni oʻzgartirishga toʻgʻri keladi. Generiklar buni hal qiladi: funksiya bir marta yoziladi, tur esa chaqiruvda qoʻyiladi. Shu bilan birga cheklovlar va umumiy turlar bilan tanishamiz.

## Nazariya

### Ikkita oʻrniga bitta funksiya

```ts
function firstTag(tags: string[]): string | undefined {
  return tags[0];
}

function firstNumber(numbers: number[]): number | undefined {
  return numbers[0];
}
```

Tanalar bir xil, faqat turlari farq qiladi. Yangi tur uchun kodni nusxalash — yomon gʻoya.

### Umumiy funksiya

```ts
function first<T>(items: T[]): T | undefined {
  return items[0];
}

const tag = first(["uy", "oʻqish"]);     // string | undefined
const count = first([3, 10]);            // number | undefined
const title = first<string>(["a", "b"]); // tur aniq koʻrsatilgan
```

`T` — tur parametri, chaqiruvda oʻrniga haqiqiy tur qoʻyiladigan joy. TypeScript uni argument boʻyicha chiqaradi: satrlar massivini uzatdik — `T` `string` boʻldi. Burchak qavslarda turni qoʻlda koʻrsatish mumkin, lekin odatda bu kerak emas.

### extends cheklovi

Kompilyator `T` haqida hech narsa bilmaydi, shuning uchun uning xususiyatlariga murojaat qilish mumkin emas:

```ts
function findById<T>(items: T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}
// error TS2339: Property 'id' does not exist on type 'T'.
```

`extends` cheklovi shart qoʻyadi: `T` — `id: string` boʻlgan har qanday tur boʻlishi mumkin.

```ts
function findById<T extends { id: string }>(items: T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}

const note = findById(notes, "n-1"); // Note | undefined
const tag = findById<string>(["uy"], "t-1");
// error TS2344: Type 'string' does not satisfy the constraint '{ id: string; }'.
```

### Umumiy turlar

```ts
type Result<T> = { ok: true; value: T } | { ok: false; error: string };

const found: Result<Note> = { ok: true, value: notes[0] };
const failure: Result<Note> = { ok: false, error: "Topilmadi" };
```

Tur parametri turlarda ham boʻladi. Siz bunday turlardan allaqachon foydalangansiz: `string[]` — bu `Array<string>`, `Map<string, number>` — satrli kalitli va sonli qiymatli lugʻat, `useState<Note[]>` — eslatmalar massivli hook.

### Bir nechta tur parametri

```ts
function countBy<T, K extends string | number>(
  items: T[],
  keyOf: (item: T) => K,
): Map<K, number> {
  const counts = new Map<K, number>();
  for (const item of items) {
    const key = keyOf(item);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}

const byLength = countBy(["uy", "oʻqish"], (tag) => tag.length); // Map<number, number>
```

Bu yerda ikkita parametr bor: `T` — nima hisoblanayotgani, `K` — qaysi kalit boʻyicha. `K` uchun cheklov qoʻyilgan: `Map`da kalit faqat satr yoki son boʻlishi mumkin.

:::tip Maslahat
Generik kerak boʻladi, agar parametrning turi natija turi bilan bogʻliq boʻlsa yoki funksiya har xil turlar bilan ishlashi kerak boʻlsa. Agar tur aniq yozilishi mumkin boʻlsa — aniq yozing: generik uchun generik faqat oʻqishni qiyinlashtiradi.
:::

## Amaliyot

Uchta umumiy funksiya yozamiz va ular asosida tushunarli natija bilan eslatma oʻchirishni yigʻamiz.

1. `src/notes.ts` oxiriga qoʻshing:

```ts title="src/notes.ts"
export function unique<T>(items: T[]): T[] {
  return [...new Set(items)];
}

export function findById<T extends { id: string }>(items: T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}

export type Result<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

export function removeNote(list: Note[], id: string): Result<Note[]> {
  if (findById(list, id) === undefined) {
    return { ok: false, error: `${id} raqamli eslatma topilmadi` };
  }
  return { ok: true, value: list.filter((note) => note.id !== id) };
}

export function allTags(list: Note[]): string[] {
  return unique(list.flatMap((note) => note.tags));
}
```

05-darsdagi `findNote` funksiyasini oʻchiring — uning oʻrnini `findById` egalladi.

2. `src/App.tsx` mazmunini almashtiring:

```tsx title="src/App.tsx"
import { allTags, notes, removeNote } from "./notes";

const firstTry = removeNote(notes, "n-2");
const secondTry = removeNote(notes, "n-99");

export default function App() {
  return (
    <main>
      <h1>Tegli eslatmalar</h1>
      <p>Teglar: {allTags(notes).map((tag) => `#${tag}`).join(", ")}</p>
      <p>{firstTry.ok ? `Qolgan eslatmalar: ${firstTry.value.length}` : firstTry.error}</p>
      <p>{secondTry.ok ? "Ish boldi" : secondTry.error}</p>
    </main>
  );
}
```

`ok` belgi maydoni hisobiga TypeScript tushunadi: chap shoxchada `value`, oʻngda — `error` bor.

3. `npm run typecheck`ni ishga tushiring va sahifani oching: `Qolgan eslatmalar: 1` va `n-99 raqamli eslatma topilmadi`.
4. `allTags`dagi `unique` va `removeNote`dagi `findById` ustiga kursorni olib boring: redaktor `T` oʻrniga qaysi tur qoʻyilganini koʻrsatadi.
5. Kodni buzing: `findById(["uy"], "t-1")` deb chaqiring — TS2345: Argument of type 'string[]' is not assignable to parameter of type '{ id: string; }[]'.

## Oʻz-oʻzini tekshirish

- [ ] Men tur parametri nima ekanligini va TypeScript uni chaqiruvda qanday chiqarishini tushuntira olaman.
- [ ] Men `extends` orqali cheklov yozaman va u nima uchun kerakligini tushunaman.
- [ ] Men `Result<T>` kabi umumiy tur eʼlon qilaman.
- [ ] Mening sahifamda `unique`, `findById` va `removeNote` ishlaydi.
