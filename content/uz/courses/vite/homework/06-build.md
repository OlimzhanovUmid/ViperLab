---
title: "Build va joylash: lazy sahifalar va GitHub Pages"
difficulty: normal
estimate: 90
summary: "Ilovani lazy yuklanadigan sahifalarga boʻlasiz, buildni tahlil qilasiz va uni toʻgʻri base bilan GitHub Pagesga joylaysiz."
---

## Vazifa

Oʻquv loyihasini joylashgacha yetkazing. Siz sahifalardan birini alohida chunkga chiqarasiz, tahlilchi bilan build nimalardan iboratligini koʻrasiz va saytni GitHub Pagesga shunday joylaysizki, u `https://sizning-loginingiz.github.io/repozitoriy-nomi/` koʻrinishidagi manzilda ochilsin — uslublar, maʼlumotlar bilan va oq ekransiz.

## Nima qilish kerak

- [ ] Loyihaga `public` papkasidan oʻzining rasmi bilan «Galereya» yoki «Kontaktlar» sahifasini qoʻshing.
- [ ] Sahifani `lazy` va `Suspense` orqali ulang, shunda u buildning alohida fayliga tushadi.
- [ ] `rollup-plugin-visualizer`ni oʻrnating, loyihani build qiling va `stats.html`ni oching.
- [ ] Hisobotda eng katta modulni toping va u nima uchun bunday ekanligini bitta gap bilan yozing.
- [ ] GitHubda repozitoriy yarating va unga loyihani yuklang.
- [ ] `base`da repozitoriy nomini koʻrsating, GitHub Pages uchun workflow qoʻshing va sozlamalarda Source → GitHub Actions ni yoqing.
- [ ] Actions varagʻida yashil belgilarni kuting va havola orqali saytni oching.

## Tayyorlik mezonlari

- [ ] `dist/assets`da lazy sahifa uchun alohida fayl bor, `npm run preview`da esa u faqat oʻtishda yuklanadi.
- [ ] GitHub Pagesdagi sayt uslublar, rasm va maʼlumotlar bilan ochiladi.
- [ ] `stats.html`da oʻz manba kodingizdan kamida ikkita modulni koʻrsata olasiz.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Kichik narsadan boshlang: loyihani darsdagidek oʻzgartirishsiz build qiling va joylang. Sayt ochilishiga ishonch hosil qiling va shundangina keyin yangi sahifa qoʻshing.
:::

:::tip Agar sahifa oq boʻlsa
Brauzer konsolini oching. `assets`dagi fayllardagi `404` xatolari deyarli har doim notoʻgʻri `base`ni anglatadi: uni repozitoriy nomi bilan solishtiring.
:::

## Qanday topshirish kerak

Joylangan sayt havolasini, repozitoriy havolasini va eng katta modul belgilangan `stats.html` skrinshotini yuboring.
