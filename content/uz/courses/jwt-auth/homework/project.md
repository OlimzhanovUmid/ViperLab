---
title: "Tizimga kirish va shaxsiy kabinet: JWT bilan server va React-klient"
difficulty: hard
estimate: 420
summary: "Toʻliq funksional ilova: roʻyxatdan oʻtish, tizimga kirish, refresh-tokenlar va himoyalangan API bilan Express-server, hamda formalar va shaxsiy kabinet bilan React-klient."
---

## Vazifa

Oʻtilgan hamma narsani bitta loyihaga yiging. Express asosidagi server foydalanuvchilarni roʻyxatdan oʻtkazadi, JWT beradi, tokenlarni yangilaydi va bekor qiladi, maʼlumotlarni himoya qiladi. React-klient tizimga kirish va roʻyxatdan oʻtish formalari koʻrsatadi, tokenni xotirada saqlaydi, marshrutlarni himoya qiladi va chiqishni biladi. Maʼlumotlar mavzusini oʻzingiz tanlang: vazifalar, istaklar, toʻplam — darslardagi eslatmalardan tashqari istalgan narsa.

## Nima qilish kerak

- [ ] Server: maʼlumotlarni tekshirish bilan roʻyxatdan oʻtish, foydalanuvchilar xotirada yoki JSON faylda.
- [ ] Server: bcrypt bilan tizimga kirish, qisqa access-token va httpOnly cookiedagi refresh-token.
- [ ] Server: `auth` middleware, token bekor qilinish bilan refresh va logout marshrutlari, kirish uchun soʻrovlar limiti.
- [ ] Server: oʻz maʼlumotlaringiz uchun himoyalangan marshrutlar — roʻyxat, yaratish, oʻzgartirish, oʻchirish.
- [ ] Server: maxfiy kalitlar faqat `.env` faylda, CORS faqat klient manzili uchun.
- [ ] Klient: xato xabarlari bilan tizimga kirish va roʻyxatdan oʻtish formalari.
- [ ] Klient: foydalanuvchi konteksti, `RequireAuth`, tokenni avtomatik yangilash, chiqish.
- [ ] Klient: maʼlumotlar ustida uch va undan ortiq amal bilan shaxsiy kabinet.

## Tayyorlik mezonlari

- [ ] Yangi foydalanuvchi roʻyxatdan oʻtadi, shaxsiy kabinetga tushadi va faqat oʻz maʼlumotlarini koʻradi.
- [ ] Sahifa qayta yuklangandan keyin foydalanuvchi tizimda qoladi, chiqishdan keyin — yoʻq.
- [ ] Tokensiz yoki begona token bilan himoyalangan marshrutlar 401 yoki 403 javob beradi.
- [ ] Klient kodida maxfiy kalitlar yoʻq, parollar faqat xesh koʻrinishida saqlanadi.
- [ ] README server va klientni qadam-baqadam ishga tushirishni tasvirlaydi.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Avval serverni 9-dars oxiridagi holatga yetkazing va uni curl bilan tekshiring. Faqat shundan keyin klientni ulang: shunday qilib xatolarni topish osonroq.
:::

:::tip Agar biror narsa ishlamasa
DevToolsdagi Network varagʻini oching va soʻrov statusini va `Authorization` headerini koʻring. «Token muddati tugagan» bilan 401 — muddat muammosi, CORS xatosi — manba sozlamasi muammosi.
:::

## Qanday topshirish kerak

Ikkala loyihani `server` va `client` papkalari va README fayli bilan bitta repozitoriyga joylang. Qisqa video yozing yoki skrinshotlar oling: roʻyxatdan oʻtish, shaxsiy kabinet, sahifani qayta yuklash, chiqish. Havola va materiallarni yuboring.
