---
title: "Seriallar trekeri: filtrlar, saralash va qidiruv"
difficulty: normal
estimate: 60
summary: "Status boʻyicha filtr, saralash, qidiruv va koʻrsatilgan yozuvlar hisoblagichi bilan seriallar roʻyxati."
---

## Vazifa

Seriallar trekerini yasang: kartalar roʻyxatini status boʻyicha filtrlash, saralash va nomi boʻyicha qidirish mumkin. Uchala parametr ham holatda saqlanadi, yakuniy roʻyxat esa render qilish paytida hisoblanadi — kinolar katalogidagi kabi.

## Nima qilish kerak

- [ ] `src/data/series.js` faylini sakkizta serialdan iborat massiv bilan yarating: `id`, `title`, `year`, `status`, `rating`
- [ ] Uchta statusdan foydalaning: «koʻryapman», «yakunlangan», «tashlangan»
- [ ] `SeriesCard` komponentini yasang va roʻyxatni `id` kaliti bilan `map` orqali chiqaring
- [ ] «Barchasi», «Koʻryapman», «Yakunlangan», «Tashlangan» tugmalarini qoʻshing — status boʻyicha filtr
- [ ] Saralash selektini qoʻshing: reyting boʻyicha, yil boʻyicha, nom boʻyicha
- [ ] Nomi boʻyicha qidiruvni va hech narsa topilmasa chiqadigan xabarni qoʻshing
- [ ] Roʻyxat ostida «N ta koʻrsatildi, jami M» deb chiqaring
- [ ] Status, saralash va qidiruv bir vaqtda qoʻllanishini tekshiring

## Tayyorlik mezonlari

- [ ] Roʻyxatning har bir elementida noyob va barqaror `key` bor
- [ ] Saralash maʼlumotlarning asl massivini oʻzgartirmaydi
- [ ] Holatda faqat foydalanuvchining tanlovi bor: status, saralash usuli va soʻrov
- [ ] Boʻsh natija haqidagi xabar boʻsh setka oʻrniga koʻrsatiladi
- [ ] Hisoblagich barcha filtrlarni birga hisobga oladi

## Maslahatlar

:::tip Qayerdan boshlash kerak
Roʻyxat mantiqini darsdan oling, janr oʻrniga statusni qoʻying: `status === "barchasi" || item.status === status`.
:::

:::tip Yil boʻyicha saralash
`[...visible].sort((a, b) => b.year - a.year)` yangi seriallarni birinchi koʻrsatadi.
:::

## Qanday topshirish kerak

Loyihani GitHub ga push qiling va repozitoriya havolasini hamda filtr va qidiruv yoqilgan skrinshotni yuboring.
