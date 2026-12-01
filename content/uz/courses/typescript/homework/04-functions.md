---
title: "Oson oʻqiladigan eslatma: turlashtirilgan funksiyalar"
difficulty: normal
estimate: 60
summary: "Eslatmani formatlash — iqtibos, oʻqish vaqti va sana — uchun funksiyalar yozasiz va ulardan kartochka yigʻasiz."
---

## Vazifa

Eslatmaning uzun matnini roʻyxatda koʻrsatish noqulay. Eslatmani koʻrsatishga tayyorlaydigan — matnni qisqartiradigan, oʻqish vaqtini hisoblaydigan va sanani formatlaydigan — parametr va natija turlari boʻlgan funksiyalar toʻplamini yozing. Bunday utilitlar har qanday haqiqiy loyihada bor.

## Nima qilish kerak

- [ ] `src/format.ts` faylini `excerpt(text: string, maxLength: number = 80): string` funksiyasi bilan yarating: uzun matn qisqaradi va koʻp nuqta oladi, boʻsh matn — «Tavsif yoʻq» yozuvi.
- [ ] `readingTime(text: string, wordsPerMinute: number = 200): number` funksiyasini qoʻshing — oʻqish daqiqalari, birdan kam emas.
- [ ] Ixtiyoriy ikkinchi parametrli `formatDate(timestamp: number, withTime?: boolean): string` yozing.
- [ ] `type Formatter = (text: string) => string` va ularni navbat bilan qoʻllaydigan `applyAll(text: string, formatters: Formatter[]): string` funksiyasini tasvirlang.
- [ ] `isLong` strelka funksiyasi bilan matn 500 belgidan uzunligini tekshiring va `boolean` qaytaring.
- [ ] `App.tsx`da eslatma kartochkasini koʻrsating: iqtibos, oʻqish vaqti va sana.
- [ ] Funksiyalarni notoʻgʻri argumentlar bilan chaqiring va TS2345 va TS2554 xatolarini yozib oling.

## Tayyorlik mezonlari

- [ ] `npm run typecheck` xato chiqarmaydi.
- [ ] Har bir funksiyada parametr va natija turlari eʼlon qilingan, ikkitasida — standart holatdagi yoki ixtiyoriy parametr.
- [ ] Kodda strelka funksiya va boshqa funksiyani parametr sifatida qabul qiluvchi funksiya bor.
- [ ] Sahifada iqtibos, oʻqish vaqti va sana bilan kartochka koʻrsatiladi.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Soʻzlarni `text.split(/\s+/).filter((word) => word !== "").length` orqali, daqiqalarni `Math.ceil` va `Math.max` orqali hisoblang. Sanani `toLocaleDateString("ru-RU")`, sana va vaqtni `toLocaleString("ru-RU")` formatlaydi.
:::

:::note Eslab qoling
Ixtiyoriy parametrning funksiya ichidagi turi `string | undefined`. Standart holatdagi parametr qulayroq: unda tur `number` boʻlib qoladi va tekshiruv kerak boʻlmaydi.
:::

## Qanday topshirish kerak

Loyihani joylang va sahifa va repozitoriy havolalarini yuboring, topshirish izohida esa — ikkita xato matnini va kompilyatorga nima maʼq kelmasligini tushuntirib bering.
