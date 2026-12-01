---
title: "vite.config sozlaymiz: ikkinchi alias, funksiya va build papkasi"
difficulty: normal
estimate: 60
summary: "Loyihaning sozlamasini kengaytirasiz: sahifalar uchun alohida alias qoʻshasiz, sozlamani funksiya koʻrinishida qayta yozasiz va build papkasini oʻzgartirasiz."
---

## Vazifa

`vite.config.ts` bilan oddiy koddek ishlang. Siz ikkinchi alias qoʻshasiz, sozlamani rejimni koʻradigan funksiyaga aylantirasiz va faylning har bir qatori haqiqatan natijaga taʼsir qilishini amalda tekshirasiz. Yoʻl davomida hujjatda opsiyalarni topishni mashq qilasiz.

## Nima qilish kerak

- [ ] `resolve.alias`ga `src/pages` papkasi uchun `@pages` taxallusini qoʻshing va uni `tsconfig.app.json`da ham yozib qoʻying.
- [ ] `src/pages/HomePage.tsx` faylini yarating va uni `App.tsx`dan `@pages/HomePage` orqali import qiling.
- [ ] Sozlamani `defineConfig(({ mode }) => ({ ... }))` funksiya koʻrinishida qayta yozing.
- [ ] Funksiya ichida rejimni chiqaring: `console.log("Rejim:", mode)`.
- [ ] Hujjatda `build.sourcemap` opsiyasini toping, uni yoqing, loyihani build qiling va `dist`ga qaysi fayllar qoʻshilganini koʻring.
- [ ] `build.outDir`ni `"build"`ga oʻzgartiring va build yangi papkada paydo boʻlganiga ishonch hosil qiling.
- [ ] `outDir`ni `"dist"` qiymatiga qaytaring: keyingi darslarda build aynan shu yerda yotadi.

## Tayyorlik mezonlari

- [ ] `@pages/...` orqali import dev-serverda ishlaydi va `npm run build` tur xatolarisiz oʻtadi.
- [ ] `npm run dev`da terminalda «Rejim: development», `npm run build`da esa «Rejim: production» chiqadi.
- [ ] Siz oʻzingizning soʻzlaringiz bilan `defineConfig` va `@types/node` paketi nima uchun kerakligini tushuntira olasiz.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Ikkinchi alias birinchisidek beriladi: `resolve.alias` obyektida yana bitta qator va `tsconfig.app.json` faylining `paths` qismida yana bitta yozuv.
:::

:::tip Opsiyalarni qayerdan qidirish kerak
`build.sourcemap` opsiyasi Build Options sahifasida tasvirlangan. Sozlamaga faqat hujjatda topgan va tushungan narsalaringizni qoʻshing.
:::

## Qanday topshirish kerak

Yakuniy `vite.config.ts` faylini va dev hamda build bilan ikki marta ishga tushirilgan, chiqarilgan rejim koʻrinib turgan terminal skrinshotini yuboring.
