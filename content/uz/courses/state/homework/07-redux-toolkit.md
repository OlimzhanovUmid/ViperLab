---
title: "Redux Toolkitda filtrlar va sevimlilar slicelari"
difficulty: normal
estimate: 90
summary: "Ikkita slice, turlari belgilangan hooklar va memoizatsiya qilingan selektorga ega Redux store"
---

## Vazifa

Postlar katalogining klient holatini Redux Toolkitga koʻchiring: foydalanuvchi va matn boʻyicha filtrlar va sevimli postlar roʻyxati. Ikkita slice, turlari belgilangan hooklar va sevimlilar soni uchun memoizatsiya qilingan selektor kerak.

## Nima qilish kerak

- [ ] `setUserId`, `setSearch` va `reset` actionli `filters` sliceʼini yarating.
- [ ] `toggle` va `clear` actionli `favorites` sliceʼini yarating.
- [ ] Storeni `configureStore` orqali yigʻing va `Provider`ni ulang.
- [ ] `useAppSelector` va `useAppDispatch` qoʻshing.
- [ ] TanStack Query keshidagi postlarga filtrlarni qoʻllaydigan `selectVisiblePosts` selektorini yozing.
- [ ] Sevimlilar hisoblagichini `createSelector`ga oʻrang va u ortiqcha qayta hisoblanmasligini tekshiring.
- [ ] Redux DevToolsni oching va orqaga oʻtkazish tugmasi bilan bitta actionni orqaga qaytaring.

## Tayyorlik mezonlari

- [ ] Storeda faqat klient holati yotadi, postlar `useQuery` orqali keladi.
- [ ] DevToolsda `filters/setUserId` va `favorites/toggle` turidagi actionlar koʻrinadi.
- [ ] Bitta actionni orqaga qaytarish avvalgi filtrni qaytaradi.
- [ ] TypeScript hooklarda turlarni majburiy oʻzgartirishni talab qilmaydi.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Loyiha tuzilishi 7-darsdagidek: `store/filtersSlice.ts`, `store/store.ts`, `store/hooks.ts`.
:::

:::note Eslab qoling
Har safar yangi massiv qaytaradigan selektor har qanday actionda qayta chizilishni keltirib chiqaradi. `createSelector` kirish maʼlumotlari oʻzgarmaguncha natijani eslab qoladi.
:::

## Qanday topshirish kerak

Loyihani GitHubga yuklang, joylang va havolalarni yuboring. Actionlar tarixi bilan Redux DevTools skrinshotini ilova qiling.
