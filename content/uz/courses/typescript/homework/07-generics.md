---
title: "Umumiy roʻyxatlar: generiklar"
difficulty: normal
estimate: 90
summary: "Har qanday roʻyxatlar bilan ishlash uchun umumiy funksiyalar yozasiz va ularni eslatmalar, teglar va sonlarga qoʻllaysiz."
---

## Vazifa

Umumiy funksiyalar bir marta yoziladi va har qanday tur bilan ishlaydi. Roʻyxatlar uchun kichik kutubxona yozing — oxirgi element, maydonlarni tanlash, guruhlash — va uni eslatmalar va teglar bilan qoʻllang. Vazifa generik qachon haqiqatan kerak, qachon oddiy tur yetarli ekanligini koʻrsatadi.

## Nima qilish kerak

- [ ] `src/collections.ts` faylini `last<T>(items: T[]): T | undefined` va `unique<T>(items: T[]): T[]` funksiyalari bilan yarating.
- [ ] Bitta maydonning qiymatlarini yigʻadigan `pluck<T, K extends keyof T>(items: T[], key: K): T[K][]` funksiyasini qoʻshing.
- [ ] `groupBy<T, K extends string | number>(items: T[], keyOf: (item: T) => K): Map<K, T[]>` yozing.
- [ ] `status` belgi maydonli toʻrt variantdan iborat `type AsyncState<T>`ni tasvirlang: `idle`, `loading`, `data: T` maʼlumotli `done` va `error: string` bilan `failed`.
- [ ] `moveToFront<T extends { id: string }>(list: T[], id: string): T[]` yozing.
- [ ] `App.tsx`da eslatmalarni birinchi teg boʻyicha guruhlang, sarlavhalarni `pluck` orqali yigʻing va natijani koʻrsating.
- [ ] `pluck`ni mavjud boʻlmagan maydon bilan chaqiring va TS2344 xato matnini yozib oling.

## Tayyorlik mezonlari

- [ ] `npm run typecheck` xato chiqarmaydi.
- [ ] `collections.ts`da `Note` kabi aniq maʼlumot turlari yoʻq — faqat `T` va `K`.
- [ ] `pluck` va `groupBy`da `extends` cheklovi bor.
- [ ] Sahifada teglar boʻyicha eslatma guruhlari koʻrinadi.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Eslatmaning birinchi tegi boʻlmasligi mumkin: `note.tags[0] ?? "tegsiz"` deb yozing, unda guruh kaliti har doim satr boʻladi. `moveToFront` uchun elementni `find` orqali toping, roʻyxatni filtrlang va natijalarni birlashtiring.
:::

:::note Eslab qoling
`groupBy`dagi `K` turi `keyOf` qaytaradigan qiymatdan chiqariladi. Satr qaytarsangiz — `Map<string, T[]>`, son qaytarsangiz — `Map<number, T[]>` olasiz.
:::

## Qanday topshirish kerak

Loyihani joylang va sahifa va repozitoriy havolalarini, shuningdek `pluck(notes, "autor")` keltirib chiqaradigan xato matnini yuboring.
