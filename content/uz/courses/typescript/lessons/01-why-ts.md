---
title: "Nima uchun TypeScript: xatolarni ishga tushirishdan oldin ushlaymiz"
duration: 25
summary: "JavaScript brauzerdagi xatogacha qayerda jim turishini, TypeScript esa muammoni qanday darhol ajratib koʻrsatishini koʻramiz va kompilyator xabarlarini oʻqishni oʻrganamiz."
tags: [typescript, javascript, turlar, xatolar]
resources:
  - type: docs
    title: "JavaScript dasturchilari uchun TypeScript"
    url: "https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html"
    lang: en
    note: "JavaScriptni biladiganlar uchun qisqa sharh: TypeScript nima qoʻshadi va u JavaScript bilan qanday bogʻlangan."
  - type: docs
    title: "TypeScript qoʻllanmasiga kirish"
    url: "https://www.typescriptlang.org/docs/handbook/intro.html"
    lang: en
    note: "Turlarning foydasi va kompilyator xatolarini qanday oʻqish haqidagi birinchi boʻlimlar."
  - type: playground
    title: "TypeScript qumdoni"
    url: "https://www.typescriptlang.org/play/"
    lang: en
    note: "Dars amaliyoti uchun onlayn tahrirchi: xatolar toʻgʻridan-toʻgʻri kodda ajratib koʻrsatiladi."
  - type: tutorial
    title: "Metanitda TypeScript boʻyicha qoʻllanma"
    url: "https://metanit.com/web/typescript/"
    lang: ru
    note: "Rus tilidagi kirish: TypeScript nima, uning afzalliklari va JavaScriptdan farqlari."
---

`Cannot read properties of undefined` kabi xatolar odatda brauzer konsolida topiladi — sahifa allaqachon ochilgan va biror narsa buzilgan paytda. JavaScript ular haqida oldindan ogohlantirmaydi: muammo faqat bajarilish paytida maʼlum boʻladi. TypeScript tilga turlarni qoʻshadi: siz kod qaysi maʼlumotlar bilan ishlashini tasvirlaysiz, kompilyator esa bu tasvirni ishga tushirishdan oldin tekshiradi. Buning qanday koʻrinishini va xatolar haqidagi xabarlarni qanday oʻqishni koʻrib chiqamiz.

## Nazariya

### Konsolda kutayotgan xato

```js title="tags.js"
function addTag(tags, tag) {
  tags.push(tag.trim().toLowerCase());
}

addTag(["reakt"], 42);
```

Sintaksis toʻgʻri, shuning uchun tahrirchi hech narsani ajratib koʻrsatmaydi. Xato faqat bajarilishda ochilib qoladi: `Uncaught TypeError: tag.trim is not a function`. Agar kodning son tushadigan shoxi kam ishga tushsa, nuqson foydalanuvchilargacha yashab qoladi.

### Xuddi shu funksiya turlar bilan

```ts title="tags.ts"
function addTag(tags: string[], tag: string): void {
  tags.push(tag.trim().toLowerCase());
}

addTag(["reakt"], 42);
```

`tag: string` yozuvi — tur yozuvi: parametr albatta satr, `tags` esa satrlar massivi boʻlishi shart. Endi muammo ishga tushirishdan oldin koʻrinadi:

```text
tags.ts(5,19): error TS2345: Argument of type 'number' is not assignable to parameter of type 'string'.
```

### Tur tekshiruvi nima

:::definition Atama
**Statik tur tekshiruvi** ishga tushirishdan oldin, dastur matni boʻyicha amalga oshiriladi. **Dinamik** tekshiruv — bajarilish vaqtida. JavaScript turlarni dinamik tekshiradi va faqat boshqa iloj boʻlmagan joyda. TypeScript — statik.
:::

Brauzerda TypeScript bajarilmaydi: yigʻuvchi tur yozuvlarini oʻchirib tashlaydi va oddiy JavaScript oladi. Barcha foyda — kod yozish bosqichida.

### TypeScript nima tekshiradi va nima tekshirmaydi

Kompilyator funksiyaga satr oʻrniga son uzatilganini, obyektda bunday xususiyat yoʻqligini, oʻzgaruvchi boʻsh boʻlib qolishi mumkinligini payqaydi. Lekin u kodda yoʻq narsalarni bilmaydi: server nimani yuborgani, foydalanuvchi nimani kiritgani, `localStorage` ichida nima yotishi. Bunday maʼlumotlarni qoʻlda tekshirish kerak — buni 06 va 09-darslar koʻrib chiqadi.

### Xato xabarini qanday oʻqish

Yuqoridagi misoldan bir qatorni olib, qismlarga ajratamiz:

- `tags.ts(5,19)` — muammo joylashgan fayl, satr va ustun.
- `error TS2345` — xato kodi, uning yordamida izoh qidirish qulay.
- `Argument of type 'number'` — siz nimani uzatdingiz.
- `is not assignable to parameter of type 'string'` — sizdan noma kutilgan.

:::tip Maslahat
Tahrirchida oʻzgaruvchi ustiga kursorni olib boring: qalqib chiquvchi koʻrsatmada TypeScript oʻzi chiqargan turni koʻrsatadi. U siz kutgandan boshqacha boʻlsa — demak, xato yaqin bir joyda.
:::

## Amaliyot

Onlayn qumdonda ishlaymiz — Vite loyihasini keyingi darsda yaratamiz.

1. Materiallardagi havola orqali qumdonni oching va kodni qoʻying:

```ts title="Qumdon"
function formatTag(tag: string): string {
  return `#${tag.trim().toLowerCase()}`;
}

const tags: string[] = ["  TypeScript ", "React", "Eslatmalar"];
const formatted = tags.map(formatTag);

console.log(formatted.join(" "));
```

2. Run tugmasini bosing. Loglar panelida `#typescript #react #eslatmalar` chiqadi.
3. Oxiriga `formatTag(42);` qatorini qoʻshing. Kod ajratib koʻrsatiladi, qalqib chiquvchi koʻrsatmada TS2345 boʻladi — nazariyadagi xuddi shu xato. Xabardagi ustun `42` sonini koʻrsatadi.
4. Buzilgan qatorni `tags.push(7);` bilan almashtiring. Yana TS2345: `push` metodi satr kutadi.
5. Uni `tags.toUpperCase();` bilan almashtiring. Endi TS2339: Property 'toUpperCase' does not exist on type 'string[]'. Satrlar massivida bunday metod yoʻq — u alohida satrda mavjud.
6. Ortiqcha qatorni oʻchirib tashlang va yana ishga tushiring: chiqish qaytdi.

## Oʻz-oʻzini tekshirish

- [ ] Men statik tekshiruv bajarilish vaqtidagi xatodan nimasi bilan farq qilishini tushuntira olaman.
- [ ] Men xato xabarini oʻqiyman: fayl, satr, ustun, kod va tavsif.
- [ ] Men qumdonnda `formatTag`ni ishga tushirdim va oʻzim uchta TypeScript xatosini keltirib chiqardim.
