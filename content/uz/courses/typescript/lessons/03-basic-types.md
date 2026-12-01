---
title: "Primitiv turlar: satrlar, sonlar, massivlar, enum, any va unknown"
duration: 40
summary: "TypeScriptning bazaviy turlarini — string va massivlardan unknown va never turlarigacha — koʻrib chiqamiz va ular asosida eslatma kartochkasini yasaymiz."
tags: [typescript, turlar, massivlar, enum, unknown]
resources:
  - type: docs
    title: "TypeScript asoslari"
    url: "https://www.typescriptlang.org/docs/handbook/2/basic-types.html"
    lang: en
    note: "Turlarni avtomatik aniqlash va tur yozuvi nima uchun hamma joyda shart boʻlmaganligi haqidagi boʻlimlar."
  - type: docs
    title: "Kundalik turlar"
    url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"
    lang: en
    note: "Primitivlar, massivlar va enum haqidagi quyi boʻlimlar."
  - type: playground
    title: "TypeScript qumdoni"
    url: "https://www.typescriptlang.org/play/"
    lang: en
    note: "Eksperimentlar uchun joy: turli qiymatlar qoʻyib koʻring va kompilyator nimaga shikoyat qilishini kuzating."
  - type: tutorial
    title: "Metanitda TypeScript boʻyicha qoʻllanma"
    url: "https://metanit.com/web/typescript/"
    lang: ru
    note: "Maʼlumot turlari boʻlimi: rus tilida satrlar, sonlar, massivlar, kortejlar va enumlar."
---

Endi loyiha tayyor, eslatma maʼlumotlarini tasvirlashni boshlaymiz. Tur ikkita savolga javob beradi: oʻzgaruvchi qanday qiymatlarni qabul qila oladi va ular bilan nima qilish mumkin. TypeScriptning bazaviy turlarini — satr va sondan `unknown` va `never` turlarigacha — koʻrib chiqamiz va kompilyator qachon turni oʻzi topishini, qachon tur yozuvisiz oʻtmaydiganini koʻramiz.

## Nazariya

### Primitivlar

```ts
let title: string = "Xaridlar roʻyxati";
let createdAt: number = 1761523200000;
let isPinned: boolean = true;
```

Eng koʻp uchraydigan uchta tur kichik harflar bilan yoziladi: `string`, `number`, `boolean`. `number`ga ham butun, ham kasr sonlar sigʻadi — butun sonlar uchun alohida tur yoʻq.

### Massivlar va kortejlar

```ts
const tags: string[] = ["uy", "xaridlar"];
const views: number[] = [3, 10, 7];
const pair: [string, number] = ["uy", 2];
```

`string[]` yozuvi «satrlar massivi» deb oʻqiladi. Kortej — belgilangan uzunlikdagi massiv, har bir pozitsiyaning oʻz turi bor: `pair`da doim satr va son turadi. Uchinchi elementga murojaat qilib boʻlmaydi:

```text
error TS2493: Tuple type '[string, number]' of length '2' has no element at index '2'.
```

### enum

```ts
enum NoteStatus {
  Draft = "draft",
  Published = "published",
}

const status: NoteStatus = NoteStatus.Draft;
const wrong: NoteStatus = "draft";
```

`enum` — nomlangan variantlar toʻplami. Variantga nuqta orqali murojaat qilinadi: `NoteStatus.Draft`. `"draft"` satri va enum elementi kompilyator uchun turli narsalar, shuning uchun oxirgi qator xato beradi:

```text
error TS2322: Type '"draft"' is not assignable to type 'NoteStatus'.
```

Qiymatlar koʻrsatilmasa, elementlar tartib boʻyicha raqam oladi: `Up = 0`, `Down = 1`.

:::warning Ehtiyot boʻling
Yangi Vite shablonlarida `erasableSyntaxOnly` opsiyasi yoqilgan. Ularda ham `enum`, ham `const enum` taqiqlanadi: kompilyator TS1294 beradi, This syntax is not allowed when 'erasableSyntaxOnly' is enabled. Enum oʻrniga satr literallarining birlashmasi va xuddi shu qiymatlar bilan obyektdan foydalaning — u istalgan loyihada ishlaydi:

```ts
type NoteStatus = "draft" | "published";

const NoteStatusValues = {
  Draft: "draft",
  Published: "published",
} as const;

const status: NoteStatus = NoteStatusValues.Draft;
```
:::

### any va unknown

```ts
let loose: any = "reakt";
loose.toFixed(2); // xato yoʻq, lekin brauzerda TypeError boʻladi

let value: unknown = "reakt";
value.toUpperCase();
// error TS18046: 'value' is of type 'unknown'.
```

`any` tekshiruvni oʻchirib qoʻyadi: kompilyator bunday qiymat bilan qilgan har bir ishingizga ishonadi. Bu himoyadagi teshik, shuning uchun qatʼiy kodda uni deyarli ishlatmaydi. `unknown` samimiyroq: unga istalgan narsani qoʻyish mumkin, lekin siz uning turini isbotlamaguncha qiymatdan foydalana olmaysiz:

```ts
if (typeof value === "string") {
  value.toUpperCase(); // tekshiruv ichida value — satr
}
```

### never

```ts
function fail(message: string): never {
  throw new Error(message);
}
```

`never` funksiya hech qachon qiymat qaytarmasligini bildiradi: u istisno tashlaydi yoki cheksiz tsiklga tushadi. Kompilyator bunday chaqiruvdan keyingi kodga yetib boʻlmasligini biladi.

### Turlarni avtomatik aniqlash

```ts
const tag = "uy"; // string
const limit = 5;   // number
const title = `Eslatma ${tag}`; // string
```

Tur yozuvini hamma joyda yozish shart emas: TypeScript turni qiymatdan oʻzi aniqlaydi. U faqat taxmin qilib boʻlmaydigan joylarda kerak: funksiya parametrlarida, hozircha boʻsh boʻlgan oʻzgaruvchida, tashqaridan keladigan maʼlumotlarda.

## Amaliyot

Eslatma kartochkasini yasaymiz: uning turini toʻgʻridan-toʻgʻri tur yozuvida tasvirlaymiz va sahifaga chiqaramiz.

1. `src/notes.ts` tarkibini almashtiring:

```ts title="src/notes.ts"
export type NoteStatus = "draft" | "published";

export const NoteStatus = {
  Draft: "draft",
  Published: "published",
} as const;

export const note: {
  id: string;
  title: string;
  text: string;
  tags: string[];
  isPinned: boolean;
  createdAt: number;
  status: NoteStatus;
} = {
  id: "n-1",
  title: "Xaridlar roʻyxati",
  text: "Non, sut, pishloq",
  tags: ["uy", "xaridlar"],
  isPinned: true,
  createdAt: 1761523200000,
  status: NoteStatus.Published,
};
```

`NoteStatus` turi va xuddi shu nomli obyekt bir-biri bilan zid kelmaydi: birinchisi maʼlumotlarni tasvirlaydi, ikkinchisi qiymatlarni saqlaydi, shuning uchun quyidagi kod ham `enum`, ham satrlar birlashmasi bilan ishlaydi.

2. Shu faylga kortej va ikkita funksiya qoʻshing:

```ts title="src/notes.ts"
export const tagCount: [string, number] = ["uy", 1];

export function describeStatus(status: NoteStatus): string {
  switch (status) {
    case NoteStatus.Draft:
      return "qoralama";
    case NoteStatus.Published:
      return "nashr etilgan";
  }
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString("ru-RU");
}
```

3. `src/App.tsx` tarkibini almashtiring:

```tsx title="src/App.tsx"
import { describeStatus, formatDate, note, tagCount } from "./notes";

function App() {
  return (
    <main>
      <h1>Tegli eslatmalar</h1>
      <article>
        <h2>{note.title}</h2>
        <p>{note.text}</p>
        <p>Teglar: {note.tags.map((tag) => `#${tag}`).join(", ")}</p>
        <p>
          {describeStatus(note.status)}, {formatDate(note.createdAt)},
          {note.isPinned ? " qadalgan" : " qalinmagan"}
        </p>
        <p>#{tagCount[0]} tegi {tagCount[1]} marta uchraydi</p>
      </article>
    </main>
  );
}

export default App;
```

`describeStatus`da natija turi qoʻlda yozilgan, `map`dagi `tag` parametrining turini esa TypeScript oʻzi aniqladi.

4. `npm run typecheck`ni ishga tushiring va sahifani oching: sarlavha, teglar, sana va status boʻlgan kartochka.
5. Kodni navbatma-navbat buzib koʻring va xatolarni oʻqing:
   - `note.isPinned = "ha";` — TS2322: Type 'string' is not assignable to type 'boolean'.
   - `tagCount[2];` — nazariyadagi TS2493.
   - `const data: unknown = note;` va `data.title;` — TS18046: 'data' is of type 'unknown'.

Hammasini eski holatga qaytaring.

Obyekt turini toʻgʻridan-toʻgʻri tur yozuvida yozishga toʻgʻri keldi — bu uzun va takrorlash noqulay. 05-darsda uni interfeysga ajratib chiqamiz.

## Oʻz-oʻzini tekshirish

- [ ] Men bazaviy turlarni sanayman va `any` bilan `unknown` orasidagi farqni tushuntira olaman.
- [ ] Men kortej nima ekanini va u massivdan nimasi bilan farq qilishini tushuntirib bera olaman.
- [ ] Men qachon tur yozuvi kerakligini, qachon esa TypeScript turni oʻzi aniqlashini tushunaman.
- [ ] Mening sahifamda teglar va status boʻlgan eslatma kartochkasi koʻrsatiladi.
