---
title: "Obyektlar va interfeyslar: readonly, kengaytirish va interface bilan type farqi"
duration: 40
summary: "Eslatmani interfeys bilan tasvirlaymiz, readonly va ixtiyoriy xususiyatlarni, extends orqali kengaytirishni hamda type bilan interfeysning farqlarini koʻrib chiqamiz."
tags: [typescript, interfeyslar, obyektlar, type, readonly]
resources:
  - type: docs
    title: "Obyekt turlari"
    url: "https://www.typescriptlang.org/docs/handbook/2/objects.html"
    lang: en
    note: "Ixtiyoriy xususiyatlar, readonly va ortiqcha xususiyatlarni tekshirish haqidagi boʻlimlar."
  - type: docs
    title: "Kundalik turlar"
    url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"
    lang: en
    note: "Tur taxalluslari va ularning interfeyslardan farqlari haqidagi quyi boʻlim."
  - type: tutorial
    title: "Metanitda TypeScript boʻyicha qoʻllanma"
    url: "https://metanit.com/web/typescript/"
    lang: ru
    note: "Interfeyslar boʻlimi: rus tilida eʼlon qilish, kengaytirish va modifikatorlar."
---

Eslatma — satr ham, son ham emas, bir nechta maydoni bor obyekt. Uning tuzilmasini har bir funksiyada qaytadan tasvirlash noqulay, shuning uchun turga nom beriladi. Ikki usulni — interfeys va `type`ni — koʻrib chiqamiz, ularning farqini aniqlaymiz va turlarni alohida faylga ajratib chiqamiz.

## Nazariya

### Obyekt turi

```ts
function getBadge(note: { title: string; tags: string[] }): string {
  return note.tags.length > 0 ? "tegli" : "tegsiz";
}
```

Obyekt tuzilmasini toʻgʻridan-toʻgʻri parametrda yozish mumkin. Bir marta ishlatish uchun yaraydi, lekin ikkinchi funksiya yaratishingiz bilan nusxa koʻchirishga toʻgʻri keladi.

### Interfeys

```ts
export interface Note {
  readonly id: string;
  title: string;
  text: string;
  tags: string[];
  createdAt: number;
  updatedAt?: number;
}
```

Interfeys xususiyatlar va ularning turlarini sanab oʻtadi. Ikki modifikator ayniqsa foydali:

- `updatedAt?: number` — ixtiyoriy xususiyat. U boʻlmasligi mumkin, uning turi esa `number | undefined` deb oʻqiladi.
- `readonly id` — faqat oʻqish uchun xususiyat: kompilyator yangi qiymat tayinlashga ruxsat bermaydi.

```ts
const note: Note = {
  id: "n-1",
  title: "Xaridlar roʻyxati",
  text: "Non, sut",
  tags: ["uy"],
  createdAt: 1761523200000,
};

note.id = "n-2";
// error TS2588: Cannot assign to 'id' because it is a read-only property.

const broken: Note = { id: "n-2", title: "Tekstsiz", tags: [], createdAt: 1761523200000 };
// error TS2741: Property 'text' is missing in type '{ id: string; title: string; tags: string[]; createdAt: number; }' but required in type 'Note'.
```

Unutilib qolgan xususiyat va `readonly`ni oʻzgartirish — xatolar. TypeScript ortiqcha xususiyatlarni ham kuzatadi, lekin faqat obyekt literallarida:

```ts
const extra: Note = {
  id: "n-3",
  title: "Ortiqcha maydon",
  text: "Matn",
  tags: [],
  createdAt: 1761523200000,
  autor: "Dilnoza",
};
// error TS2353: Object literal may only specify known properties, and 'autor' does not exist in type 'Note'.
```

:::note Eslab qoling
`readonly` faqat tekshiruvda ishlaydi. Brauzerda obyekt oddiy boʻlib qoladi: uni muzlatish faqat `Object.freeze` qila oladi.
:::

### Interfeyslarni kengaytirish

```ts
export interface NoteDraft {
  title: string;
  text: string;
  tags: string[];
}

export interface Note extends NoteDraft {
  readonly id: string;
  readonly createdAt: number;
  updatedAt?: number;
}
```

`extends` interfeysga boshqa interfeysning maydonlarini qoʻshadi. Qoralama — foydalanuvchi shaklda kiritadigan narsa, eslatma — qoralama va unga qoʻshilgan identifikator hamda sana. Maydonlarni ikki marta yozishga toʻgʻri kelmaydi.

### type va uning interfeysdan farqi

```ts
type Tag = string;
type SortOrder = "new" | "old";
type NoteFilter = (note: Note) => boolean;
```

`type` (tur taxallusi) faqat obyektga emas, istalgan turga nom beradi: primitivga, birlashmaga, funksiyaga. Asosiy farqlar:

| | `interface` | `type` |
| --- | --- | --- |
| Nima tasvirlaydi | faqat obyektlar va sinflar | istalgan narsa |
| Kengaytirish | `extends`, vergul orqali bir nechtasini koʻrsatish mumkin | `&` orqali kesishish |
| Qoʻshimcha | bir xil nomli ikki interfeys birlashadi | nom takrorlansa — TS2300 Duplicate identifier xatosi |

Obyekt shakli uchun farq yoʻq. Bir qoidani tanlang va unga rioya qiling: bu kursda maʼlumotlarni interfeyslar bilan, birlashmalar va funksiyalarni esa `type` orqali tasvirlaymiz.

### Turlarni import qilish

```ts
import type { Note } from "./types";
```

Tur faqat tekshiruvda mavjud, JavaScriptda undan hech narsa qolmaydi. Shuning uchun turlar `type` belgisi bilan import qilinadi. Vite shablonida `verbatimModuleSyntax` yoqilgan va turni oddiy import qilish xato beradi:

```text
error TS1484: 'Note' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
```

:::tip Maslahat
Interfeys nomi ustiga kursorni olib boring va F12 tugmasini bosing (Taʼrifga oʻtish) — tahrirchi barcha maydonlar va ularning turlarini koʻrsatadi.
:::

## Amaliyot

Turlarni alohida faylga ajratib chiqamiz va eslatmalar roʻyxatini chiqaramiz.

1. `src/types.ts` faylini yarating:

```ts title="src/types.ts"
export interface NoteDraft {
  title: string;
  text: string;
  tags: string[];
}

export interface Note extends NoteDraft {
  readonly id: string;
  readonly createdAt: number;
  updatedAt?: number;
}
```

2. `src/notes.ts` tarkibini almashtiring:

```ts title="src/notes.ts"
import type { Note } from "./types";

export const notes: Note[] = [
  {
    id: "n-1",
    title: "TypeScriptni sozlash",
    text: "strictni yoqish va turlarni tuzatish",
    tags: ["oʻqish", "typescript"],
    createdAt: 1761523200000,
    updatedAt: 1761609600000,
  },
  {
    id: "n-2",
    title: "Mahsulotlarni sotib olish",
    text: "Non, sut, pishloq",
    tags: ["uy"],
    createdAt: 1762041600000,
  },
];

export function findNote(list: Note[], id: string): Note | undefined {
  return list.find((note) => note.id === id);
}
```

Eslatma topilmasligi mumkin, shuning uchun natija — `Note | undefined`. Birlashmalar haqida batafsil keyingi darsda.

3. `src/App.tsx` tarkibini almashtiring:

```tsx title="src/App.tsx"
import { notes } from "./notes";

function App() {
  return (
    <main>
      <h1>Tegli eslatmalar</h1>
      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            <strong>{note.title}</strong> — {note.tags.map((tag) => `#${tag}`).join(" ")}
            {note.updatedAt !== undefined && " (oʻzgartirilgan)"}
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;
```

`note.updatedAt !== undefined` tekshiruvi shart: usiz ixtiyoriy xususiyatga murojaat TS2532: Object is possibly 'undefined' xatosini beradi.

4. `npm run typecheck`ni ishga tushiring va sahifani oching: ikkita eslatma, birinchisida «oʻzgartirilgan» belgisi.
5. Kodni navbatma-navbat buzib koʻring: `import type`ni `import`ga almashtiring — TS1484; birinchi eslatmadan `createdAt`ni oʻchirib tashlang — TS2741; `autor` maydonini qoʻshing — TS2353.

## Oʻz-oʻzini tekshirish

- [ ] Men obyektni interfeys bilan tasvirlayman va `readonly` hamda ixtiyoriy xususiyatlardan foydalanaman.
- [ ] Men interfeysni `extends` orqali kengaytiraman va `type` bilan `interface` oʻrtasidagi farqlarni sanayman.
- [ ] Men turlarni `import type` orqali import qilaman va bu nima uchun kerakligini tushuntira olaman.
- [ ] Mening sahifamda turlar bilan yozilgan massivdan eslatmalar roʻyxati.
