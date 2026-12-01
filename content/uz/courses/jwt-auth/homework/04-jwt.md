---
title: "Token konstruktori: muddatlar, maydonlar va soxtalashtirish urinishlari"
difficulty: normal
estimate: 45
summary: "Turli maydonlar va muddatlar bilan tokenlar beruvchi va ularning qaysilari tekshiruvdan oʻtishi, qaysilari oʻtmasligini koʻrsatuvchi skript."
---

## Vazifa

Siz allaqachon tokenni imzolagan va tekshirgansiz. Endi kichik konstruktor yiging: skript tavsif boʻyicha tokenlar beradi va har birining tekshiruv natijasini chop etadi. Shunda amal qilish muddati va payload tarkibi server xulq-atvoriga qanday taʼsir qilishi aniqroq boʻladi.

## Nima qilish kerak

- [ ] `jwt-demo.js` faylini yangi `tokens.js` fayliga nusxalang, maxfiy kalitni `.env` faylidan oʻqing.
- [ ] `userId`, `role` maydonlari va `lifetime` muddati bilan token qaytaruvchi `issue(userId, role, lifetime)` funksiyasini yozing.
- [ ] Uchta token bering: foydalanuvchi uchun 1h, administrator uchun 5m va allaqachon muddati tugagan.
- [ ] `describe(token)` funksiyasini yozing: `jwt.verify` orqali u «rol bunday, buncha soniya amal qiladi» satrini yoki xato nomini qaytaradi.
- [ ] Bitta tokenni kodda satr sifatida saqlang, `.env` faylidagi maxfiy kalitni oʻzgartiring va skriptni qayta ishga tushiring: eski token xato berishi kerak.
- [ ] `password` maydonli token qoʻshing va `jwt.decode` orqali maydon maxfiy kalitsiz oʻqilishini koʻrsating.
- [ ] Tokenni qismlarga ajrating: header va payload uchun `split(".")` va `Buffer.from(part, "base64url")`.
- [ ] Fayl izohida `jwt.decode` ni kirish huquqini tekshirish uchun ishlatib boʻlmasligini ikki-uch jumla bilan tushuntiring.

## Tayyorlik mezonlari

- [ ] Skript bitta buyruq bilan ishga tushadi va har bir token boʻyicha natijani chop etadi.
- [ ] Amal qilayotgan token uchun u yana necha soniya ishlashi koʻrinib turadi.
- [ ] Muddati tugagan va begona tokenlar `TokenExpiredError` va `JsonWebTokenError` beradi.
- [ ] Kodda maxfiy kalitlar va parollar yoʻq — faqat muhit oʻzgaruvchisi va toʻqib chiqilgan oʻquv maʼlumotlari.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Qolgan muddat shunday hisoblanadi: `payload.exp - Math.floor(Date.now() / 1000)`.
:::

:::tip Muddatlar haqida
`expiresIn` opsiyasi `5m`, `1h`, `7d` kabi satrlarni qabul qiladi. Allaqachon muddati tugagan token uchun `exp` maydonini darsdagidek qoʻlda oʻtmishda qoʻying.
:::

## Qanday topshirish kerak

`tokens.js` faylini GitHubdagi repozitoriyga joylang — `.env` siz — va skript chiqishini ilova qiling. Havolani yuboring.
