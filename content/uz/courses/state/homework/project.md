---
title: "Yakuniy loyiha: server maʼlumotlari keshda, klient holati storeda boʻlgan vazifalar trekeri"
difficulty: hard
estimate: 360
summary: "JSONPlaceholderda vazifalar trekeri: server maʼlumotlari TanStack Queryda, klient maʼlumotlari Zustand yoki Redux Toolkitda, oʻzgarishlar darhol koʻrsatiladi va xatoda orqaga qaytariladi"
---

## Vazifa

Vazifalar trekerini yigʻing: roʻyxat JSONPlaceholderdan keladi, filtrlar va sozlamalar storeda yashaydi, belgilar va oʻchirishlar esa darhol koʻrsatiladi va xatoda orqaga qaytariladi. Loyiha kursning asosiy koʻnikmasini — server va klient holatini ajratishni — tekshiradi.

## Nima qilish kerak

- [ ] TanStack Query va tanlovga koʻra bitta storeni ulang: Zustand yoki Redux Toolkit. Tanlovni READMEda asoslang.
- [ ] Vazifalarni (`/todos?userId=…`) va foydalanuvchi nomini (`/users/:id`) faqat TanStack Query orqali yuklang.
- [ ] Storeda filtr, qidiruv va tanlangan foydalanuvchini saqlang; «bajarilganlarni koʻrsatish» sozlamasini tashriflar orasida saqlab qoʻying.
- [ ] Bajarilganlik belgisini orqaga qaytarish bilan optimistik qiling.
- [ ] Yangi vazifa shaklini va `["todos"]` kaliti boʻyicha invalidatsiyali oʻchirishni qoʻshing.
- [ ] Yuklanishni, qayta urinish tugmali xatoni koʻrsating va READMEda holatlar xaritasini tasvirlang.

## Tayyorlik mezonlari

- [ ] Storeda serverdan kelgan bitta ham obyekt yoʻq.
- [ ] Tarmoqsiz belgi oʻz joyiga qaytadi va xato koʻrinadi.
- [ ] «Bajarilganlarni koʻrsatish» sozlamasi qayta yuklashni boshdan kechiradi.
- [ ] READMEda holatlar xaritasi va store tanlovining asosi bor.

## Maslahatlar

:::tip Qayerdan boshlash kerak
10-darsdagi karkasni oling va imkoniyatlarni bittadan qoʻshing: belgi, shakl, oʻchirish.
:::

:::warning Ehtiyot boʻling
JSONPlaceholder oʻzgarishlarni saqlamaydi: invalidatsiyadan soʻng maʼlumotlar boshlangʻich holatga qaytadi. Offline rejimidagi orqaga qaytarishni koʻrsating.
:::

:::note Eslab qoling
Vazifalar roʻyxati ham keshda, ham storeda yotmasligi kerak. Agar nusxa kerak boʻlsa — sizga `select` kerak.
:::

## Qanday topshirish kerak

Loyihani GitHub va Vercelda yoki StackBlitzda joylang, havolalarni yuboring. 2–3 daqiqalik video yozib oling: yuklash, filtrlar, optimistik belgi, xatodagi orqaga qaytarish.
