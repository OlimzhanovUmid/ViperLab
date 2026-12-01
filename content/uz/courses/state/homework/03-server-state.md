---
title: "Yuklash hookini oʻz qoʻlingiz bilan yozish: kesh, bekor qilish va yangilash"
difficulty: normal
estimate: 90
summary: "Holatlar, bekor qilish, kesh va taymer boʻyicha yangilashga ega usePosts hooki"
---

## Vazifa

`usePosts(userId)` yozing — darsdagi `useTodos`ning analogi, lekin JSONPlaceholder postlari uchun va yonida tayyor kodsiz. Manzil: `/posts?userId=…`, postda `id`, `title` va `body` maydonlari bor. Maqsad — keyingi darsda kutubxona oʻz zimmasiga oladigan qoʻlda bajariladigan ish hajmini his qilib olish.

## Nima qilish kerak

- [ ] `Post` turini belgilang va `fetchPosts(userId, signal)` funksiyali `api/posts.ts` modulini yarating.
- [ ] Uchta holatli hook yozing: yuklanmoqda, xato, maʼlumotlar.
- [ ] `AbortController` orqali bekor qilishni qoʻshing va uni sekin tarmoqda tekshiring.
- [ ] `Map`da kesh qoʻshing: oʻsha foydalanuvchini qayta tanlash soʻrov yubormasligi kerak.
- [ ] «Yangilash» tugmasini qoʻshing: soʻrov ketayotganda eski maʼlumotlar ekranda qoladi.
- [ ] Effektdagi `setInterval` orqali har 30 soniyada avtomatik yangilanishni qoʻshing.
- [ ] Hook ustidagi izohda unga TanStack Query darajasiga yetish uchun nima yetishmasligini sanab oʻting.

## Tayyorlik mezonlari

- [ ] Foydalanuvchilarni tez almashtirish hech qachon boshqaning roʻyxatini koʻrsatmaydi.
- [ ] Networkda allaqachon yuklangan foydalanuvchi uchun qayta soʻrovlar yoʻq.
- [ ] Xatoda xabar va qayta urinish tugmasi koʻrinadi.
- [ ] Yetishmaydigan imkoniyatlar roʻyxati kamida uch banddan iborat.

## Maslahatlar

:::tip Qayerdan boshlash kerak
3-darsdagi hookni nusxalang va soʻrov manzilini almashtiring. Soʻng darsni yoping va hookni yoddan yozing.
:::

:::note Eslab qoling
Effektning cleanup funksiyasi effektning har bir yangi ishga tushishidan oldin va komponent olib tashlanganda chaqiriladi. `controller.abort()` va `clearInterval` uchun eng yaxshi joy shu.
:::

## Qanday topshirish kerak

Loyihani GitHubdagi repozitoriyaga yuklang, Vercel, Netlify yoki StackBlitzda joylang va ilova bilan kodga havolalarni yuboring.
