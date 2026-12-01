---
title: "JavaScript loyihasini TypeScriptga koʻchiramiz"
difficulty: hard
estimate: 120
summary: "Tayyor JavaScript loyihasini ilova ishini buzmasdan qadamlab TypeScriptga koʻchirasiz va xatolarni hujjatlashtirasiz."
---

## Vazifa

Haqiqiy JavaScript loyihasini oling — oʻzingizning eski yoki istalgan oʻquv loyihangizni — va uni rivojlantirishni toʻxtatmasdan bosqichma-bosqich TypeScriptga koʻchiring. Asosiy natija: ilova avvalgidek ishlaydi va `npm run typecheck` qatʼiy rejimda oʻtadi. Shu bilan birga oʻzingizning migratsiya xatolari boʻyicha qoʻllanmangizni yigʻasiz.

## Nima qilish kerak

- [ ] Loyiha kutubxonalari uchun `typescript` va `@types/…`ni oʻrnating, `typecheck` skriptini qoʻshing.
- [ ] `tsconfig`da `"strict": true`, `"allowJs": true` va `"checkJs": true` opsiyalarini yoqing.
- [ ] Tekshiruvni ishga tushiring va xatolarni kodlar boʻyicha guruhlang.
- [ ] Kamida uchta faylni `.ts` deb qayta nomlang, utilitlar va bogʻliqliksiz modullardan boshlang; komponentlarni oxiriga qoldiring.
- [ ] Dars jadvalidan kamida toʻrt xil xatoni tuzating va har biri uchun yozib oling: kod, sabab, tuzatish.
- [ ] `any`dan foydalanmang: tur nomaʼlum boʻlgan joyda `unknown` qoʻying va turni toraytiring.
- [ ] `.js` fayllar qolmaganda `allowJs`ni oʻchiring va ilova ishlayotganiga ishonch hosil qiling.

## Tayyorlik mezonlari

- [ ] Ilova ishga tushadi va koʻchirishdan oldingidek ishlaydi.
- [ ] `tsconfig.json`da `strict` yoqilgan, `allowJs` oʻchirilgan.
- [ ] `npm run typecheck` xato chiqarmaydi, kodda `any` yoʻq.
- [ ] Hisobotda kamida toʻrtta xato kodlari va tuzatish usullari bilan tasvirlangan.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Oʻz loyihangiz boʻlmasa, oʻquv loyihasini oling: kalkulyator, ishlar roʻyxati, React yoki sof JavaScriptda yozilgan galereya. Avval bitta faylni tekshiring — uning birinchi satriga `// @ts-check` qoʻying — shunda `checkJs`ni yoqishdan oldin xatolarni koʻrasiz.
:::

:::warning Ehtiyot boʻling
`any` xatoni berkitadi, lekin tuzatmaydi. Ayniqsa tarmoqdan va `localStorage`dan keladigan maʼlumotlarga uni qoʻyish jozibali koʻrinadi — ilova keyin aynan shu yerda ishdan chiqadi.
:::

## Qanday topshirish kerak

Repozitoriy va sahifa havolalarini yuboring, izohda esa xatolar jadvalini bering: kod, u nima anglatardi va siz uni qanday tuzatdingiz.
