---
title: "Sessiyalar nazorat ostida: qurilmalar limiti va hamma joydan chiqish"
difficulty: normal
estimate: 90
summary: "Foydalanuvchining faol sessiyalari sonini cheklab, barcha qurilmalardan birdan chiqishni qoʻshamiz."
---

## Vazifa

Hozir foydalanuvchida istalgancha refresh-token boʻlishi mumkin, chiqish esa faqat joriy qurilmadan mumkin. Sessiyalarni boshqarishni qiling: foydalanuvchiga koʻpi bilan uchta sessiya, barcha qurilmalardan chiqish va nechta sessiya faol ekanligini koʻrsatuvchi marshrut.

## Nima qilish kerak

- [ ] `Map` da `userId` va `expiresAt` yonida `createdAt` — kirish vaqtini ham saqlang.
- [ ] Kirishda shu foydalanuvchining muddati oʻtgan tokenlarini oʻchirib tashlang.
- [ ] Foydalanuvchida allaqachon uchta faol token boʻlsa — yangisini berishdan oldin eng eskisini oʻchirib tashlang.
- [ ] `auth` bilan `POST /api/auth/logout-all` qoʻshing: joriy foydalanuvchining barcha refresh-tokenlarini oʻchiradi.
- [ ] `auth` bilan `GET /api/auth/sessions` qoʻshing: faol sessiyalar sonini va har birining kirish vaqtini qaytaradi.
- [ ] Shaxsiy kabinetda «Barcha qurilmalardan chiqish» tugmasini qiling — bu bandni 8-darsdan keyin bajarish mumkin.
- [ ] Curl bilan tekshiring: toʻrtinchi kirish birinchi refresh-tokenni yaroqsiz qiladi.

## Tayyorlik mezonlari

- [ ] Toʻrtinchi kirish eng eski refresh-tokenni bekor qiladi, qolganlari esa ishlashda davom etadi.
- [ ] `logout-all` dan keyin foydalanuvchining barcha refresh-soʻrovlari 401 oladi.
- [ ] Boshqa foydalanuvchilarning sessiyalariga tegilmaydi.

## Maslahatlar

:::tip Qayerdan boshlash kerak
`refreshTokens` ni `for (const [token, session] of refreshTokens)` sikli bilan oʻting va yozuvlarni `refreshTokens.delete(token)` buyrugʻi bilan oʻchirib tashlang. Bunday oʻtish paytida yozuvlarni oʻchirish mumkin.
:::

:::tip Curl bilan bir nechta qurilma
Har bir «qurilma» cookieni alohida faylga saqlang: `cookies-1.txt`, `cookies-2.txt` va hokazo.
:::

## Qanday topshirish kerak

Loyihani GitHubdagi repozitoriyga joylang. READMEda limit mantiqini yozing va tekshirish uchun curl buyruqlarini keltiring. Havolani yuboring.
