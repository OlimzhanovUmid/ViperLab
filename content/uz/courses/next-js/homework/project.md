---
title: "Oʻqish rejalashtiruvchisi: kursning yakuniy loyihasi"
difficulty: hard
estimate: 360
summary: "Oʻquvchi fanlar boʻyicha vazifalarni yuritadigan ilova: serverdan roʻyxatlar, dinamik sahifalar, formalar, API, cookie orqali kirish va deploy."
---

## Vazifa

Oʻtilgan hamma narsani birlashtirgan ilovani — «Oʻqish rejalashtiruvchisi»ni yigʻing. Foydalanuvchi login va parol orqali kiradi, fanlar boʻyicha vazifalarni koʻradi, yangilarini qoʻshadi va bajarilganlarni belgilaydi, har bir vazifaning oʻz sahifasi bor. Maʼlumotlarni «Eslatmalar»dagidek server xotirasida saqlang: maqsad — butun yoʻlni oʻzingiz, boʻsh papkadan ishlab turgan ilovaga havolagacha bosib oʻtish.

## Nima qilish kerak

- [ ] `study-planner` loyihasini va `app/tasks/data.ts`da maʼlumotlarni yarating: «sarlavha», «fan», «muddat» va «bajarilgan» maydonli fanlar va vazifalar; massiv umumiy — `globalThis` orqali
- [ ] `/tasks` boʻlimini qiling: serverdan roʻyxat, fan boʻyicha klient filtri, `loading.tsx`, `error.tsx`, `not-found.tsx`
- [ ] `/tasks/[id]` sahifasini qiling: `<Suspense>` ichida `params`ni kutish, vazifa nomi bilan `generateMetadata`, chet manzil uchun `notFound()`
- [ ] Server Actions asosidagi formalarni qoʻshing: «Yangi vazifa» va «Bajarilgan deb belgilash» — maʼlumotlarni tekshirish va saqlagandan keyin `redirect` bilan
- [ ] Tizimga kirishni qoʻshing: httpOnly cookie va imzolangan token bilan `/api/login`, `/login` sahifasi, boʻlim sahifalarini mehmonlardan himoya qilish
- [ ] Route Handlers qoʻshing: `GET /api/tasks` JSONni faqat kirganlarga qaytaradi, `Origin` tekshiruvi bilan `POST /api/tasks` maʼlumotlarni oʻzgartiradi, `/api/logout` cookieni oʻchiradi
- [ ] Ilovani bezang: `next/image` orqali muqova, `next/font` orqali shrift, sarlavha shabloni bilan `metadata`, maketda navigatsiya
- [ ] Loyihani `npm run build` buyrugʻi bilan yigʻing, Vercel yoki Node-hostingga deploy qiling, hosting sozlamalarida `AUTH_SECRET`ni belgilang va ishga tushirishni `README.md`da tasvirlang

## Tayyorlik mezonlari

- [ ] Mehmon `/tasks/1`ni ochganda `/login`ga tushadi, kirgandan keyin vazifani koʻradi, chiqqandan keyin — yana `/login`da
- [ ] Yangi vazifa roʻyxatda paydo boʻladi va oʻz manzili boʻyicha ochiladi; notoʻgʻri maʼlumotlar saqlanmaydi, forma ostida — xabar
- [ ] `/api/tasks` kirgan foydalanuvchiga JSON, mehmonga 401 statusini beradi
- [ ] Build xatosiz oʻtadi, ilova ommaviy manzilda ochilgan, unda kirish va vazifa qoʻshish ishlaydi
- [ ] Terminalda va brauzer konsolida xato yoʻq

## Maslahatlar

:::tip Qayerdan boshlash kerak
«Eslatmalar»ning nusxasidan boshlang: massiv, sarlavhalar va manzillarni almashtirish koʻp vaqt olmaydi, kirish, token imzosi va `Origin` tekshiruvi esa allaqachon darslar bilan sinab koʻrilgan. Muddatni `YYYY-MM-DD` formatida satr sifatida saqlang.
:::

:::warning Tez-tez uchraydigan xato
«Foydalanuvchi kirdimi» tekshiruvi har bir yopiq sahifada, har bir Route Handlerda va har bir Server Actionda kerak — tugmani yashirish yetarli emas. Va `redirect`ni `try/catch`ga qoʻymang.
:::

:::tip Qayerga qarash kerak
Haqiqiy kirish uchun kutubxonalar roʻyxati va `proxy.ts`dagi umumiy tekshiruv namunasi — 8-dars materiallaridagi «Autentifikatsiya» qoʻllanmasida. Deploy tartibi — 9-darsda.
:::

## Qanday topshirish kerak

Loyihani GitHubga push qiling va repozitoriyaga havolani, deploy qilingan ilova manzilini, demo-login bilan parolni hamda ekran yozuvini yuboring: kirish, vazifa qoʻshish, vazifa sahifasi va chiqish.
