---
title: "Maʼlumotlarni tekshirish va faylda saqlash bilan roʻyxatdan oʻtish"
difficulty: normal
estimate: 90
summary: "Roʻyxatdan oʻtishni yaxshilaymiz: emailni tekshiramiz, ism qoʻshamiz, foydalanuvchilarni JSON faylda saqlaymiz va tashqariga ortiqcha narsa bermaymiz."
---

## Vazifa

Darsda foydalanuvchilar har safar qayta ishga tushirilganda yoʻqolardi, maʼlumotlarni tekshirish esa minimal edi. Roʻyxatdan oʻtishni ishonchliroq qiling: foydalanuvchilarni JSON faylda saqlang, emailni shablon boʻyicha tekshiring, ism qoʻshing va tashqariga ortiqcha hech narsa oʻtmasligini kuzatib boring.

## Nima qilish kerak

- [ ] Foydalanuvchiga `name` maydonini qoʻshing va roʻyxatdan oʻtishda uni talab qiling.
- [ ] Emailni muntazam ifoda bilan tekshiring va u notoʻgʻri boʻlsa tushunarli xabar bilan 400 qaytaring.
- [ ] Tekshirish va saqlashdan oldin emailni kichik harflarga oʻtkazing.
- [ ] 8 belgidan qisqa parolni rad eting.
- [ ] Ishga tushishda `users.json` faylidan `users` massivini oʻqing va har bir roʻyxatdan oʻtishdan keyin uni yozing.
- [ ] `users.json` ni `.gitignore` ga qoʻshing.
- [ ] `register` va `login` javoblarida `id`, `email` va `name` ni qaytaring, lekin hech qachon `passwordHash` ni emas.
- [ ] Notoʻgʻri parol bilan kirish 401 berishini va bunday email mavjudligini ochib bermasligini tekshiring.

## Tayyorlik mezonlari

- [ ] Server qayta ishga tushirilgandan keyin oldin yaratilgan akkaunt bilan kirish ishlaydi.
- [ ] `users.json` faylida ochiq matn koʻrinishidagi parollar yoʻq.
- [ ] Notoʻgʻri email va qisqa parol xabar bilan 400 beradi.
- [ ] API javoblarida `passwordHash` yoʻq.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Fayl uchun ishga tushishda `fs.readFileSync` va oʻzgarishlardan keyin `fs.writeFileSync(path, JSON.stringify(users, null, 2))` yetarli. Oʻqishni `try...catch` ga oʻrang: birinchi ishga tushirishda fayl hali mavjud emas.
:::

:::tip Email shabloni
Sodda variant: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`. U mukammal emas, lekin ochiq-oydin notoʻgʻri maʼlumotlardan himoya qiladi.
:::

## Qanday topshirish kerak

Loyihani GitHubdagi repozitoriyga joylang — `users.json` va `.env` siz. READMEda qaysi tekshiruvlarni qoʻshganingizni yozing. Havolani yuboring.
