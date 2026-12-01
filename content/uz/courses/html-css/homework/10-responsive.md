---
title: "Moslashuvchan «Hafta jadvali» sahifasi"
difficulty: normal
estimate: 90
summary: "Darslar jadvali sahifasi: telefonda roʻyxat sifatida oʻqiladi, keng ekranda esa ustunli layoutga aylanadi."
---

## Vazifa

Mobile-first yondashuvini mashq qilish: avval telefon uchun yigʻish, soʻng katta ekranlar uchun qoʻshish. Siz darslar jadvali sahifasini qilasiz — u har qanday kenglikda qulay boʻlib qolishi, shriftlar esa silliq oʻzgarishi kerak.

## Nima qilish kerak

- [ ] `schedule.html` sahifasini yarating: sarlavha, kirish abzasi va har birida ikki-uch dars bor toʻrtta kun bloki.
- [ ] `head`da viewport qatori borligiga ishonch hosil qiling.
- [ ] Mazmunni 100% kenglikdagi va maksimal kengligi 960 piksel boʻlgan konteynerga oʻrang, uni markazga tekislang.
- [ ] Shrift oʻlchamlarini `rem`ga oʻtkazing, asosiy sarlavhaga esa `clamp` orqali oʻlcham bering.
- [ ] Kunlarni bitta ustunda yigʻing — bu telefon uchun asosiy koʻrinish.
- [ ] `@media (min-width: 600px)` orqali kunlarni ikkita ustunga joylashtiring, 900 pikseldan boshlab esa — toʻrttaga.
- [ ] 768 pikseldan boshlab konteynerning ichki boʻshligʻini 32 pikselgacha oshiring.
- [ ] Natijani moslashuvchan dizayn rejimida 360, 600, 768, 1024 va 1440 piksel kengliklarda tekshiring.

## Tayyorlik mezonlari

- [ ] 360 piksel kenglikda gorizontal scroll yoʻq, matn ekrandan chiqib ketmaydi.
- [ ] Layout belgilangan nuqtalarda oʻzgaradi: bitta, ikkita va toʻrtta ustun.
- [ ] Sarlavha silliq oʻzgaradi va har qanday sharoitda belgilangan chegaralar ichida qoladi.
- [ ] Asosiy stillar telefonda koʻrinishni tasvirlaydi, media soʻrovlari esa ularni faqat toʻldiradi.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Sahifa 360 piksel kenglikdagi oynada yaxshi koʻrinishiga erishing va shundan keyingina kengroq ochib koʻring. Har bir media soʻrovini `min-width` bilan yozing va asosiy qoidalardan keyin qoʻying.
:::

## Qanday topshirish kerak

Loyiha papkasining arxivini va jadvalning 360 va 1024 piksel kenglikdagi skrinshotlarini yuboring.
