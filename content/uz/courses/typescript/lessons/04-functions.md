---
title: "Funksiyalarni turlar bilan belgilash: parametrlar, natija va standart qiymatlar"
duration: 35
summary: "Parametrlar va qaytariladigan qiymat turlarini eʼlon qilamiz, ixtiyoriy parametrlar va callbacklarni koʻrib chiqamiz va teglar panelini yasaymiz."
tags: [typescript, funksiyalar, parametrlar, callbacklar]
resources:
  - type: docs
    title: "Funksiyalar haqida batafsil"
    url: "https://www.typescriptlang.org/docs/handbook/2/functions.html"
    lang: en
    note: "Parametr turlari, ixtiyoriy parametrlar va standart parametrlar haqidagi boʻlimlar."
  - type: docs
    title: "Kundalik turlar"
    url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"
    lang: en
    note: "Funksional turlar va callbacklarning kontekstual tipizatsiyasi haqidagi quyi boʻlim."
  - type: tutorial
    title: "Metanitda TypeScript boʻyicha qoʻllanma"
    url: "https://metanit.com/web/typescript/"
    lang: ru
    note: "Funksiyalar boʻlimi: rus tilida parametrlar, natija va standart parametrlar."
---

Funksiya — ilovaning asosiy qurilish bloki: u maʼlumotlarni qabul qiladi, ular bilan biror ish qiladi va natija qaytaradi. Parametrlar va qaytariladigan qiymat turlari uni shartnomaga aylantiradi: TypeScript har bir chaqiruvni tekshiradi va nima uzatishni maslahat beradi. Bugun teglar uchun funksiyalar yozamiz va ulardan panel yasaymiz.

## Nazariya

### Parametrlar va natija

```ts
function normalizeTag(tag: string): string {
  return tag.trim().toLowerCase().replace(/^#/, "");
}

normalizeTag("  #Uy "); // "uy"
normalizeTag(42);
normalizeTag();
```

Parametr nomidan keyin uning turi, qavslardan keyin esa natija turi keladi. Kompilyator har bir chaqiruvda ikkalasini ham tekshiradi:

```text
error TS2345: Argument of type 'number' is not assignable to parameter of type 'string'.
error TS2554: Expected 1 arguments, but got 0.
```

Natija turini TypeScript oʻzi aniqlay oladi, lekin boshqa fayllar foydalanadigan funksiyalar uchun uni ochiq yozadilar, chunki oʻquvchi funksiya tanasiga qaramasligi kerak. Funksiya hech narsa qaytarmasa, `void` qoʻyiladi.

### Ixtiyoriy parametrlar va standart qiymatlar

```ts
function formatDate(timestamp: number, withTime?: boolean): string {
  const date = new Date(timestamp);
  return withTime ? date.toLocaleString("ru-RU") : date.toLocaleDateString("ru-RU");
}

function sliceTags(tags: string[], limit = 3): string[] {
  return tags.slice(0, limit);
}
```

`?` belgisi parametrni ixtiyoriy qiladi. Standart qiymat — xuddi shu narsa, faqat qisqaroq: `limit` `number` turini `3` sonidan oladi. Ixtiyoriy parametrlar roʻyxat oxiriga qoʻyiladi, aks holda chaqiruvda `undefined` uzatishga toʻgʻri kelardi.

### Oʻq funksiyalar va callbacklar

```ts
const isLong = (tags: string[]): boolean => tags.length > 3;

const filtered = tags.filter((tag) => tag.startsWith("re"));
```

Callbackdagi `tag`da tur yoʻq va bu toʻgʻri: TypeScript satrlar massivining `filter` metodi satr bilan funksiya chaqirishini biladi. Bu kontekstual tipizatsiya deb ataladi va u Reactning barcha hodisalar ishlovchilarida ishlaydi.

### Funksiyalar qiymat sifatida

```ts
type Formatter = (tag: string) => string;

function formatAll(tags: string[], format: Formatter): string[] {
  return tags.map(format);
}

formatAll(["uy"], normalizeTag);
```

`Formatter` — satr qabul qilib satr qaytaradigan funksiya uchun tur taxallusi. Shu tarzda boshqa funksiya yoki komponentga uzatiladigan callbacklar tasvirlanadi.

:::note Eslab qoling
Kompilyator natija turini ham tekshiradi. Agar funksiya `number` deb eʼlon qilinsa, lekin `tags.length.toFixed(0)` qaytarsa, TS2322: Type 'string' is not assignable to type 'number' chiqadi.
:::

## Amaliyot

Teglar panelini yasaymiz: normalizatsiya funksiyasi, takrorlar hisoblagichi va eng mashhurlar roʻyxati.

1. `src/notes.ts` tarkibini almashtiring:

```ts title="src/notes.ts"
export function normalizeTag(tag: string): string {
  return tag.trim().toLowerCase().replace(/^#/, "");
}

export function countTags(tags: string[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const tag of tags) {
    const key = normalizeTag(tag);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}

export function topTags(tags: string[], limit: number = 3): string[] {
  const entries = [...countTags(tags).entries()];
  entries.sort((a, b) => b[1] - a[1]);
  return entries.slice(0, limit).map(([tag]) => tag);
}
```

`??` operatori hisoblagichda teg hali boʻlmasa, `0`ni qoʻyadi: `get` `number | undefined` qaytaradi. `sort` va `map`dagi parametr turlari avtomatik aniqlangan.

2. `src/App.tsx` tarkibini almashtiring:

```tsx title="src/App.tsx"
import { normalizeTag, topTags } from "./notes";

const rawTags = ["Uy", "#uy", "oʻqish", "OʻQISH", "reakt", "uy", "xaridlar"];

function App() {
  return (
    <main>
      <h1>Tegli eslatmalar</h1>
      <p>Barcha teglar: {rawTags.map(normalizeTag).join(", ")}</p>
      <p>Mashhurlar: {topTags(rawTags).map((tag) => `#${tag}`).join(", ")}</p>
      <p>Topdagi birinchisi: #{topTags(rawTags, 1)[0]}</p>
    </main>
  );
}

export default App;
```

3. `npm run typecheck`ni ishga tushiring va sahifani oching. Siz `Mashhurlar: #uy, #oʻqish, #reakt`ni koʻrasiz, uchinchi qatorda esa — `#uy`: `limit` parametri qayta belgilangan.
4. Kodni navbatma-navbat buzib koʻring:
   - `topTags(rawTags, "uch");` — TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
   - `normalizeTag();` — TS2554: Expected 1 arguments, but got 0.
   - `countTags` funksiyasining natija turini `string`ga almashtiring — TS2322: Type 'Map<string, number>' is not assignable to type 'string'.

## Oʻz-oʻzini tekshirish

- [ ] Men funksiyani parametr va natija turlari bilan eʼlon qilaman.
- [ ] Men ixtiyoriy parametr bilan standart parametr oʻrtasidagi farqni tushuntira olaman.
- [ ] Men `filter` va `map`dagi callbacklarga nima uchun tur yozilmasligini tushunaman.
- [ ] Mening sahifamda hisoblagichli teglar paneli ishlaydi.
