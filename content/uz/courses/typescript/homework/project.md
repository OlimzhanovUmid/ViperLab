---
title: "Tegli eslatmalar: TypeScriptda yakuniy loyiha"
difficulty: hard
estimate: 300
summary: "Noldan turlashtirilgan React ilovasini yigʻasiz: eslatmalar, teglar, filtr, localStorageda saqlash va yuklanish holatlari."
---

## Vazifa

«Tegli eslatmalar» ilovasini noldan, dars kodlariga qaramasdan yigʻing. Unda turlashtirilgan maʼlumotlar, qoʻshish va tahrirlash formasi, teglar boʻyicha filtr, saralash va `localStorage`da saqlash boʻlishi kerak. Yuklash «kutmoqdamiz», «yuklanmoqda», «tayyor» va «xato» holatlari orqali oʻtadi, buzilgan maʼlumotlar esa ilovani ishdan chiqarmaydi.

## Nima qilish kerak

- [ ] Viteda `react-ts` andazasi boʻyicha loyiha yarating; `src/types.ts`da `Note`, `NoteDraft`, `SortOrder` va `NoteUpdate`ni `Partial<Pick<…>>` orqali tasvirlang.
- [ ] `status` belgi maydonli toʻrt variantdan iborat birlashma `LoadState`ni va predikat funksiya `isNote`ni tasvirlang.
- [ ] Saqlash joyini tasvirlang: `notes`, `filter`, `sortOrder` kalitli `interface StorageSchema` va `type StorageKey = keyof StorageSchema`.
- [ ] Umumiy `useLocalStorage<T>(key: StorageKey, initial: T, validate: (value: unknown) => value is T)` hookini yozing: u qiymatni oʻqiydi, tekshiradi va saqlaydi.
- [ ] Turlashtirilgan proplar va `children` bilan komponentlar yarating: forma, tahrirlashli kartochka, `Record<string, number>` hisoblagichli teglar buluti.
- [ ] Eslatmalarni yuklashni `fetchNotes(): Promise<Result<Note[]>>` soxta serveriga oʻrang va yuklanish holatlarini «Qayta urinish» tugmasi bilan koʻrsating.
- [ ] `npm run typecheck`da xatosiz natijaga erishing; kodda `any` ishlatish mumkin emas.

## Tayyorlik mezonlari

- [ ] Eslatmalar qoʻshiladi, tahrirlanadi, oʻchiriladi va sahifa qayta yuklanganda ham saqlanadi.
- [ ] Filtr va saralash ishlaydi va `localStorage`da saqlanadi.
- [ ] `localStorage`dagi buzilgan yozuv tekshiruv orqali olib tashlanadi, ilovani ishdan chiqarmaydi.
- [ ] Server xatosida xabar va «Qayta urinish» tugmasi koʻrinadi, muvaffaqiyatda — roʻyxat.
- [ ] `strict` yoqilgan, `npm run typecheck` xatosiz oʻtadi.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Turlar va `isNote`dan boshlang, soʻng hook, va faqat shundan keyin komponentlar. Hook `[value, setValue]` juftligini qaytaradi; ikkinchi elementning turi — `Dispatch<SetStateAction<T>>`, ikkala tur ham `react`dan `import type` orqali import qilinadi.
:::

:::warning Ehtiyot boʻling
`JSON.parse` `any` qaytaradi. Natijani `unknown` turli oʻzgaruvchiga qoʻying va hookga berishdan oldin `validate`dan oʻtkazing.
:::

## Qanday topshirish kerak

Loyihani joylang va sahifa va repozitoriy havolalarini, `npm run typecheck`ning toza chiqishi skrinshotini va ilovaning barcha holatlarini koʻrsatuvchi qisqa videoni yuboring.
