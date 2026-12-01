---
title: "Teglar katalogi: eslatma maʼlumotlari uchun turlar"
difficulty: easy
estimate: 45
summary: "Teglar, statistika va eslatma oʻlchamini bazaviy turlar bilan tasvirlaysiz va katalogni sahifaga chiqarasiz."
---

## Vazifa

Darsda biz bitta eslatmani tasvirladik. Bazaviy turlarni kichik katalogda mustahkamlang: teglar massivi, statistikali kortej, oʻlcham turi va boʻsh matnda xato tashlaydigan funksiya. Barchasini komponentda koʻrsatish kerak.

## Nima qilish kerak

- [ ] `src/catalog.ts` faylini 5–7 tegdan iborat `tags: string[]` massivi va `archived: boolean` bayrogʻi bilan yarating.
- [ ] `total: [string, number]` kortejini qoʻshing — yozuv va teglar soni.
- [ ] `NoteSize` turini — `"short" | "medium" | "long"` birlashmasini — va shu qiymatli `NoteSize` obyektini (`as const`) eʼlon qiling, darsdagidek.
- [ ] `getSize(text: string): NoteSize` yozing: 100 belgigacha — qisqa, 500 gacha — oʻrta, undan uzun — uzun.
- [ ] `Error` tashlaydigan `fail(message: string): never` va boʻsh matnda `fail`ni qaytaradigan `excerpt(text: string, maxLength: number = 80): string` yozing.
- [ ] `App.tsx`da turli uzunlikdagi uchta eslatma uchun teglar, statistika, oʻlcham va iqtibosni koʻrsating.
- [ ] TS2322, TS2493 va TS18046 xatolarini keltirib chiqaring, xabarlarni oʻqing va kodni tuzating.

## Tayyorlik mezonlari

- [ ] `npm run typecheck` xato chiqarmaydi, kodda `any` yoʻq.
- [ ] `catalog.ts`da massiv, kortej, `boolean` va satr literallari birlashmasi ishlatiladi.
- [ ] `fail` funksiyasining turi `never`.
- [ ] Sahifada teglar, kortej va har bir eslatmaning oʻlchami koʻrinadi.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Maʼlumotlarni tur yozuvli bitta obyektga yigʻing: `const catalog: { tags: string[]; total: [string, number]; archived: boolean }`. Oʻlchamni `text.length` boʻyicha `if` orqali hisoblang va `NoteSize` obyektining qiymatlaridan birini qaytaring.
:::

:::note Eslab qoling
`fail` `never` qaytaradi, shuning uchun uni har qanday natija turli funksiyadan qaytarish mumkin: kompilyator qiymat umuman boʻlmasligini biladi.
:::

## Qanday topshirish kerak

Loyihani Vercel, Netlify yoki GitHub Pagesda joylang. Sahifa havolasini, repozitoriy havolasini va siz keltirib chiqargan uchta xato matnini yuboring.
