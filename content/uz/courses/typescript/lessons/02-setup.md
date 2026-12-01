---
title: "TypeScriptni ulaymiz: Vite, React va qatʼiy rejimli loyiha"
duration: 35
summary: "react-ts shabloni boʻyicha loyiha yaratamiz, tsconfig.json hamda .ts va .tsx fayllarini koʻrib chiqamiz va tsc buyrugʻi bilan tur tekshiruvini ishga tushiramiz."
tags: [typescript, vite, react, tsconfig, strict]
resources:
  - type: docs
    title: "tsconfig opsiyalari boʻyicha maʼlumotnoma"
    url: "https://www.typescriptlang.org/tsconfig/"
    lang: en
    note: "strict, allowJs va noEmit opsiyalari sahifalari: har biri nimani yoqadi va nimaga taʼsir qiladi."
  - type: docs
    title: "TypeScriptda modullar"
    url: "https://www.typescriptlang.org/docs/handbook/2/modules.html"
    lang: en
    note: ".ts fayllari orasida funksiya va turlarni qanday import va eksport qilish."
  - type: docs
    title: "TypeScript asoslari"
    url: "https://www.typescriptlang.org/docs/handbook/2/basic-types.html"
    lang: en
    note: "Tur yozuvlari yigʻishda oʻchirilishi va kompilyator nimani tekshirishi haqidagi birinchi boʻlim."
  - type: tutorial
    title: "Metanitda TypeScript boʻyicha qoʻllanma"
    url: "https://metanit.com/web/typescript/"
    lang: ru
    note: "Oʻrnatish va sozlash boʻlimlari: tsconfig.json fayli va rus tilidagi kompilyatsiya."
---

TypeScript oʻz-oʻzidan ishlamaydi: kompilyatorga konfiguratsiyadagi qoidalar kerak, yigʻuvchiga esa `.ts` fayllar bilan nima qilishni tushunish kerak. `react-ts` Vite shabloni bu ishni oʻz zimmasiga oladi va turlar allaqachon tekshiriladigan loyihani beradi. Unda nima yotishini, qatʼiy rejimda nimalar yoqilganini koʻrib chiqamiz va turlar bilan yozilgan birinchi funksiyani ulaymiz.

## Nazariya

### Loyihani yaratamiz

```bash title="Terminal"
npm create vite@latest notes-app -- --template react-ts
cd notes-app
npm install
npm run dev
```

Oxirgi buyruq ishlab chiqish serverini ishga tushiradi, sahifa `http://localhost:5173` manzilida ochiladi. Bu loyiha kurs oxirigacha biz bilan qoladi: unda «Tegli eslatmalar» ilovasi oʻsib boradi.

### Loyihada nima bor

- `src/main.tsx` — kirish nuqtasi, Reactni sahifaga mount qiladi.
- `src/App.tsx` — ildiz komponent.
- `src/vite-env.d.ts` — eʼlonlar fayli: `/// <reference types="vite/client" />` qatori rasmlar, uslublar va muhit oʻzgaruvchilarini import qilish uchun turlarni ulaydi.
- `tsconfig.json` — kompilyator sozlamalari.

`.ts` fayllarda sof TypeScript turadi, `.tsx` fayllarda esa JSX bilan kod, yaʼni komponentlar. Loyihada `.js` kengaytmasi endi ishlatilmaydi.

### tsconfig.json va qatʼiy rejim

Yangi shablonlarda konfiguratsiya uchta: `tsconfig.json` `tsconfig.app.json` (`src` katalogidagi kod) va `tsconfig.node.json` (Vite konfiguratsiyasi) fayllariga ishora qiladi. Eski shablonlarda barcha opsiyalar bitta `tsconfig.json` faylida yotadi. Qanday boʻlmasin, bizni quyidagi qatorlar qiziqtiradi:

```json title="tsconfig.app.json"
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2023", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "noEmit": true,
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true
  }
}
```

- `target` va `lib` — kod qaysi JavaScript versiyasi va qaysi ichki turlar bilan ishlashini bildiradi. `lib` ichidagi `DOM` `document`, `localStorage` va hodisalar uchun turlarni beradi.
- `jsx: react-jsx` — `import React` yozmasdan JSX yozish imkonini beradi.
- `noEmit` — faqat tekshirish, hech narsa yigʻmaslik: yigʻish bilan Vite shugʻullanadi.
- `strict: true` — qatʼiy rejim, uning haqida pastda.

Qatʼiy rejim bir vaqtda bir nechta tekshiruvni yoqadi. Ikkita asosiysi: `noImplicitAny` — tursiz funksiya parametri xato hisoblanadi, jimlikdan `any` olmaydi; `strictNullChecks` — `null` va `undefined` oʻz-oʻzidan hech qanday turga kirmaydi, ularni aniq koʻrsatib hisobga olishadi.

`noUnusedLocals` va `noUnusedParameters` opsiyalari ishlatilmaydigan oʻzgaruvchi va parametrlarni xatoga aylantiradi:

```text
src/App.tsx(10,11): error TS6133: 'count' is declared but its value is never read.
```

### Turlarni tsc buyrugʻi bilan tekshiramiz

```bash title="Terminal"
npx tsc --noEmit
```

Xatolar boʻlmasa, buyruq hech narsa chop etmaydi. Boʻlsa — «fayl, satr, kod, tavsif» roʻyxatini chiqaradi. Tekshiruvni `package.json` ichida skript qilib olish qulay:

```json title="package.json"
{
  "name": "notes-app",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "typecheck": "tsc -b"
  }
}
```

`tsc -b` — uchta konfiguratsiyali shablon uchun: unda oddiy `tsc --noEmit` boʻsh fayllar roʻyxatini tekshiradi va xatolar boʻlsa ham jim turadi. Agar sizda `tsconfig.json` bitta boʻlsa, `"typecheck": "tsc --noEmit"` deb yozing. Ishga tushirish — `npm run typecheck`.

:::note Eslab qoling
Vite ishlab chiqish serveri turlarni tekshirmaydi: u tur yozuvlarini olib tashlaydi va sahifani koʻrsatadi. Shuning uchun `npm run dev` tur xatolari boʻlsa ham ishlaydi. Tahrirchidagi chiziqlarga eʼtibor bering va har bir oʻzgarishdan soʻng `npm run typecheck` buyrugʻini ishga tushiring.
:::

:::tip Maslahat
Shablonda `verbatimModuleSyntax` opsiyasi yoqilgan: agar faqat turni (interfeys yoki taxallus) import qilsangiz, `import type { … }` deb yozing. Batafsil 05-darsda koʻrib chiqamiz.
:::

## Amaliyot

1. Nazariyadagi buyruqlar bilan loyihani yarating va `notes-app` papkasini tahrirchida oching.
2. Oxirgi qatorida ataylab xato boʻlgan `src/notes.ts` faylini yarating:

```ts title="src/notes.ts"
export const tags: string[] = ["TypeScript", "React", "Eslatmalar"];

export function formatTag(tag: string): string {
  return `#${tag.trim().toLowerCase()}`;
}

tags.push(2026);
```

3. `src/App.tsx` tarkibini butunlay almashtiring: eski importlar endi kerak emas, ishlatilmaydigan oʻzgaruvchilar esa bu shablonda xato hisoblanadi.

```tsx title="src/App.tsx"
import { formatTag, tags } from "./notes";

function App() {
  return (
    <main>
      <h1>Tegli eslatmalar</h1>
      <p>Teglar: {tags.map(formatTag).join(" ")}</p>
    </main>
  );
}

export default App;
```

4. `npm run typecheck`ni ishga tushiring va xabarni oʻqing:

```text
src/notes.ts(6,11): error TS2345: Argument of type 'number' is not assignable to parameter of type 'string'.
```

`notes.ts` fayli, 6-satr, 11-ustun — u yerda `2026` soni turibdi, satrlar massivining `push` metodi esa satr kutadi.

5. Qatorni `tags.push("Vite");` bilan tuzating va tekshiruvni yana ishga tushiring. Boʻsh chiqish — xatolar yoʻq.
6. `http://localhost:5173` manzilini oching (server toʻxtatilgan boʻlsa — `npm run dev`). Sahifada: `Teglar: #typescript #react #eslatmalar #vite`.

## Oʻz-oʻzini tekshirish

- [ ] Men `react-ts` shabloni boʻyicha Vite loyihasini yaratdim va `.ts` bilan `.tsx` oʻrtasidagi farqni bilaman.
- [ ] Men `strict: true` nimani yoqishini va `npm run dev` nima uchun tur tekshiruvini almashtirmasligini tushuntira olaman.
- [ ] Men `npm run typecheck`ni ishga tushiraman va uning chiqishini oʻqiy olaman.
- [ ] Mening sahifamda turlar bilan yozilgan fayldan teglar roʻyxati chiqadi.
