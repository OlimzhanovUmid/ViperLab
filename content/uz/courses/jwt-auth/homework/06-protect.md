---
title: "Administrator rollari: requireRole middleware va admin marshrutlar"
difficulty: normal
estimate: 75
summary: "Rollar va huquqlarni tekshiruvchi middleware qoʻshamiz: administrator foydalanuvchilar roʻyxatini koʻradi, qolganlar 403 oladi."
---

## Vazifa

Biz kim kelganini tekshira olamiz, lekin hali unga nima mumkin ekanligini hal qilmaganmiz. Rollarni qoʻshing: `admin` roli bilan foydalanuvchi foydalanuvchilar roʻyxatiga kirish huquqiga ega boʻladi, qolganlar 403 javobi oladi. Shu bilan birga tekshirilgan token maʼlumotlariga tayangan middleware yozishni mashq qilasiz.

## Nima qilish kerak

- [ ] Roʻyxatdan oʻtishda `role` maydoniga `"user"` qiymatini yozing.
- [ ] Maʼlumotlarda rolni qoʻlda oʻzgartirib, bitta foydalanuvchini administrator qiling.
- [ ] Access-token payloadiga `role` maydonini qoʻshing.
- [ ] `requireRole(role)` ni yozing — rollar mos kelmaganda 403 javob beruvchi middleware qaytaruvchi funksiya.
- [ ] `auth` va `requireRole("admin")` bilan `GET /api/admin/users` qoʻshing: xeshsiz `id`, `email` va `name` ni qaytaring.
- [ ] `DELETE /api/admin/users/:id` qoʻshing: administrator foydalanuvchini va uning barcha refresh-tokenlarini oʻchiradi.
- [ ] Curl bilan tekshiring: oddiy foydalanuvchi 403 oladi, tokensiz soʻrov — 401.
- [ ] Izohda rol oʻzgartirilgandan keyin foydalanuvchi nima uchun qayta kirishi kerakligini tushuntiring.

## Tayyorlik mezonlari

- [ ] Oddiy foydalanuvchi va mehmon mos ravishda 403 va 401 oladi.
- [ ] Foydalanuvchilar roʻyxatida `passwordHash` yoʻq.
- [ ] Rol soʻrovdan emas, tekshirilgan tokendan (`req.user`) olinadi.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Middleware qaytaruvchi funksiya: `const requireRole = (role) => (req, res, next) => {...}`. U `auth` dan keyin turadi, shuning uchun `req.user` allaqachon toʻldirilgan.
:::

:::tip Nima uchun 403
Server oldinda kim turganini biladi, shuning uchun 401 mos kelmaydi. Bu foydalanuvchiga bu harakat ruxsat etilmagan — bu aynan 403 Forbidden holati.
:::

## Qanday topshirish kerak

Loyihani GitHubdagi repozitoriyga joylang. READMEda uch holat uchun curl buyruqlarini keltiring: administrator, oddiy foydalanuvchi, mehmon. Havolani yuboring.
