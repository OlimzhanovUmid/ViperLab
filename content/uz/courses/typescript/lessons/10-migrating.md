---
title: "JavaScript loyihasini TypeScriptga qadamma-qadam koʻchiramiz"
duration: 40
summary: "Loyihani bosqichma-bosqich koʻchirish rejasi, migratsiya uchun tsconfig opsiyalari, kodli tipik xatolar va ularni tuzatish."
tags: [typescript, migratsiya, javascript, tsconfig]
resources:
  - type: docs
    title: "tsconfig opsiyalari boʻyicha maʼlumotnoma"
    url: "https://www.typescriptlang.org/tsconfig/"
    lang: en
    note: "allowJs, checkJs, strict, include va exclude opsiyalari sahifalari — migratsiya uchun kerak boʻlgan hamma narsa."
  - type: docs
    title: "JavaScript dasturchilari uchun TypeScript"
    url: "https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html"
    lang: en
    note: "TypeScript sizning JavaScript kodingizga qanday munosabatda boʻlishi: nima xato hisoblanadi, nima yoʻq."
  - type: docs
    title: "Tur deklaratsiyalari"
    url: "https://www.typescriptlang.org/docs/handbook/2/type-declarations.html"
    lang: en
    note: ".d.ts fayllari va turlari yoʻq kutubxonalar uchun turlarni tasvirlash haqidagi boʻlimlar."
  - type: tutorial
    title: "Metanit saytidagi TypeScript boʻyicha qoʻllanma"
    url: "https://metanit.com/web/typescript/"
    lang: ru
    note: "Kompilyatsiya va JavaScript kodi bilan ishlash haqidagi boʻlimlar rus tilida."
---

Tasavvur qiling: sizda tayyor JavaScript loyihasi bor — ishlaydi, lekin har bir oʻzgarishda biror narsa ishdan chiqadi. Hammasini darhol koʻchirish shart emas: TypeScript `.ts` va `.js` fayllari yonma-yon yashaydigan loyihani tekshira oladi. Koʻchirish rejasini qadamlab, bu holat uchun `tsconfig` opsiyalarini va eng koʻp uchraydigan xatolarni koʻrib chiqamiz.

## Nazariya

### Koʻchirish rejasi

1. TypeScript va kutubxona turlarini oʻrnating: `npm install -D typescript @types/react @types/react-dom`. Tekshiruv skriptini qoʻshing.
2. `tsconfig`da `allowJs: true` opsiyasini yoqing: kompilyator `.js` fayllarini tushuna boshlaydi, `.ts` fayllari esa ularni import qila oladi.
3. Bogʻliqliksiz kichik fayllardan boshlang — utilitlar, formatterlar, konstantalar. Komponentlar va kirish nuqtasini oxiriga qoldiring.
4. Faylni `.ts` deb qayta nomlang, tekshiruvni ishga tushiring, xatolarni tuzating. Har safar bitta fayl — ilova doim ishlaydigan holatda qoladi.
5. `.js` fayllar qolmaganda, `allowJs`ni oʻchiring.

Qatʼiy rejimni darhol yoqish yaxshiroq. Agar xatolar juda koʻp boʻlsa, `noImplicitAny` va `strictNullChecks`dan boshlang, qolganlarini esa imkon qadar qoʻshing.

### Migratsiya uchun tsconfig opsiyalari

```json title="tsconfig.app.json"
{
  "compilerOptions": {
    "allowJs": true,
    "checkJs": true,
    "strict": true
  },
  "include": ["src"]
}
```

- `allowJs` — loyihada `.js` fayllariga ruxsat beradi.
- `checkJs` — ularni `.ts` kabi tekshiradi: xatolar qayta nomlashdan oldin koʻrinadi.
- `include` va `exclude` — qaysi papkalarni tekshirish. Testlar va yigʻish skriptlarini vaqtincha chiqarib tashlash mumkin.
- Faylning birinchi satridagi `// @ts-check` — `checkJs` bilan bir xil, lekin faqat bitta fayl uchun.

### Tipik xatolar

| Kod | Xabar | Nima qilish kerak |
| --- | --- | --- |
| TS7006 | Parameter 'n' implicitly has an 'any' type. | Parametrga tur qoʻshish |
| TS18048 | 'config' is possibly 'undefined'. | Boshlangʻich qiymat berish yoki ishlatishdan oldin tekshirish |
| TS18046 | 'error' is of type 'unknown'. | `catch`da turni toraytirish: `error instanceof Error` |
| TS7053 | Element implicitly has an 'any' type because expression of type 'string' can't be used to index type '{}'. | Obyektni `Record<string, …>` deb turlashtirish |
| TS7016 | Could not find a declaration file for module '…' | `@types/…`ni oʻrnating yoki oʻzingizning `.d.ts` faylingizni yozing |
| TS2307 | Cannot find module './Notes' or its corresponding type declarations. | Yoʻl va harf registrini tekshirish |

:::tip Maslahat
Har bir fayldan keyin `npm run typecheck`ni ishga tushiring. Xatolarni yuqoridan pastga tuzatish qulay: bitta tur yozuvi koʻpincha bogʻliq koddagi oʻnlab xabarni yoʻq qiladi.
:::

### Turlari yoʻq kutubxona

Agar paketda turlar boʻlmasa, bitta satrdan iborat `src/types/lib.d.ts` faylini yarating:

```ts
declare module "left-pad";
```

Bu modulni import qilish xato boʻlishni toʻxtaydi. Lekin bunday satr modulga `any` turini beradi, shuning uchun darhol unda real funksiyalarni tasvirlash yaxshiroq.

:::warning Ehtiyot boʻling
`any` xatoni berkitadi, lekin tuzatmaydi. Migratsiyada bu ayniqsa xavfli: xato brauzerda qaytadi. Tur nomaʼlum boʻlgan joyda `unknown` qoʻying va turni toraytiring.
:::

## Amaliyot

Kichik faylni reja boʻyicha koʻchiramiz: `.js` uchun tekshiruvni yoqamiz, xatolarni tuzatamiz va faylni qayta nomlaymiz.

1. `src/utils/plural.js` faylini yarating — oddiy JavaScript:

```js title="src/utils/plural.js"
export function plural(count, one, few, many) {
  const abs = Math.abs(count) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return many;
  if (last > 1 && last < 5) return few;
  if (last === 1) return one;
  return many;
}

export function formatCount(count) {
  return `${count} ${plural(count, "eslatma", "eslatma", "eslatmalar")}`;
}
```

2. `"include": ["src"]` koʻrsatilgan `tsconfig`da `compilerOptions`ga `"allowJs": true` va `"checkJs": true` satrlarini qoʻshing.
3. `npm run typecheck`ni ishga tushiring:

```text
src/utils/plural.js(1,24): error TS7006: Parameter 'count' implicitly has an 'any' type.
src/utils/plural.js(1,31): error TS7006: Parameter 'one' implicitly has an 'any' type.
...
```

Kompilyator allaqachon JavaScript faylini tekshiryapti va beshta tursiz parametr topdi.

4. Turlarni JSDoc izohlarida qoʻshing — buni qayta nomlashdan oldin qiladilar, shunda xatolar birinchi boʻlib yoʻqoladi:

```js title="src/utils/plural.js"
/**
 * @param {number} count
 * @param {string} one
 * @param {string} few
 * @param {string} many
 * @returns {string}
 */
export function plural(count, one, few, many) {
  const abs = Math.abs(count) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return many;
  if (last > 1 && last < 5) return few;
  if (last === 1) return one;
  return many;
}

/**
 * @param {number} count
 * @returns {string}
 */
export function formatCount(count) {
  return `${count} ${plural(count, "eslatma", "eslatma", "eslatmalar")}`;
}
```

Tekshiruvni yana ishga tushiring — xatolar yoʻq, fayl hali JavaScript boʻlib qolmoqda.

5. Faylni `plural.ts` deb qayta nomlang va izohlarni tur yozuvlari bilan almashtiring:

```ts title="src/utils/plural.ts"
export function plural(count: number, one: string, few: string, many: string): string {
  const abs = Math.abs(count) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return many;
  if (last > 1 && last < 5) return few;
  if (last === 1) return one;
  return many;
}

export function formatCount(count: number): string {
  return `${count} ${plural(count, "eslatma", "eslatma", "eslatmalar")}`;
}
```

6. `allowJs` va `checkJs`ni oʻchiring: loyihada JavaScript fayllari qolmadi. `npm run typecheck`ni ishga tushiring.
7. Funksiyani `src/components/NotesApp.tsx`da ulang: `import { formatCount } from "../utils/plural";` importini qoʻshing va panel sarlavhasini `<Panel title={formatCount(visible.length)}>` bilan almashtiring.
8. Sahifani oching va turli shakllarni koʻrish uchun eslatma qoʻshing yoki oʻchiring: «1 eslatma», «2 eslatma», «5 eslatmalar».

## Oʻz-oʻzini tekshirish

- [ ] Men loyihani JavaScriptdan TypeScriptga koʻchirish qadamlarini ayta olaman.
- [ ] Men `allowJs` va `checkJs` nima uchun kerakligini tushuntira olaman.
- [ ] Men migratsiyadagi tipik xatolarni kodi boʻyicha taniman va ularni qanday tuzatishni bilaman.
- [ ] Mening loyihamda JavaScriptdan koʻchirilgan funksiya ishlaydi.
