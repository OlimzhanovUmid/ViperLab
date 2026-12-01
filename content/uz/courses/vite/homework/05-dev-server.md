---
title: "Dev-server: oʻz porti va itlar fotosuratlari APIsiga proxy"
difficulty: normal
estimate: 60
summary: "Port va ochiq APIga proxy sozlaysiz, «Itni koʻrsatish» tugmasini yasaysiz va issiq yangilanish bilan tajriba oʻtkazasiz."
---

## Vazifa

Siz dev-serverni aniq vazifaga moslaysiz: `3000` portni qatʼiy belgilaysiz va ochiq Dog CEO APIsiga soʻrovlarni proxy orqali oʻtkazasiz. Tugma bosilganda sahifa tasodifiy it fotosuratini koʻrsatadi. Bosishlar hisoblagichi esa issiq yangilanish qachon holatni saqlashini, qachon sahifa qayta yuklanishini koʻrishga yordam beradi.

## Nima qilish kerak

- [ ] `3000` portni va `strictPort: true`ni oʻrnating, loyihani `http://localhost:3000` manzilida ishga tushiring.
- [ ] Proxy sozlang: `/dogs` prefiksli soʻrovlar `https://dog.ceo/api`ga ketadi, prefiks esa `rewrite` orqali olib tashlanadi.
- [ ] «Itni koʻrsatish» tugmasi bilan `DogCard` komponentini yarating: bosilganda u `/dogs/breeds/image/random` manziliga soʻrov yuboradi va javobning `message` maydonidagi rasmni koʻrsatadi.
- [ ] `useState` asosida bosishlar hisoblagichini qoʻshing va bir necha marta bosing.
- [ ] Komponent faylida tugma matnini oʻzgartiring va matn yangilanganmi, hisoblagich saqlanganmi — tekshiring.
- [ ] `src/main.tsx`ga izoh qoʻshing va sahifa va hisoblagichga nima boʻlganini koʻring.
- [ ] Xulosani yozing: qaysi fayllar «issiq» yangilanadi, qaysilari toʻliq qayta yuklashni keltirib chiqaradi.

## Tayyorlik mezonlari

- [ ] Networkda soʻrov `/dogs/breeds/image/random` manziliga ketadi, fotosurat esa sahifada paydo boʻladi.
- [ ] `DogCard`ni tuzatgandan keyin hisoblagich qayta oʻrnatilmaydi, `main.tsx`ni tuzatgandan keyin esa sahifa qayta yuklanadi.
- [ ] Agar `3000` port boshqa ilova tomonidan band qilingan boʻlsa, Vite boshqa port tanlamasdan xato beradi.

## Maslahatlar

:::tip Qayerdan boshlash kerak
API javobi shunday koʻrinadi: `{ "message": "https://images.dog.ceo/…", "status": "success" }`. Fotosurat manzili `message` maydonida yotadi. `/dogs` prefiksi darsdagidek `rewrite` orqali olib tashlanadi.
:::

:::tip Agar fotosurat paydo boʻlmasa
Networkni oching va soʻrov manzili bilan javob kodini koʻring. `404` koʻpincha `/dogs` prefiksi olib tashlanmaganini yoki toʻliq olib tashlanmaganini anglatadi.
:::

## Qanday topshirish kerak

`server` sozlamalari bilan `vite.config.ts` fragmentini, `DogCard` komponentining kodini va oxirgi banddagi xulosani — hisoblagich qanday ishlagani haqida uch-toʻrt qator — yuboring.
