---
title: "Yakuniy loyiha: Vitedagi ilova — sozlamadan joylashgacha"
difficulty: normal
estimate: 210
summary: "Ochiq APIdan maʼlumotlar bilan React ilovasini build qilasiz va joylaysiz: alias, plagin, muhit oʻzgaruvchilari, proxy va GitHub Pagesga deploy."
---

## Vazifa

Siz oʻz ilovangizni butun kurs boʻylab oʻtkazasiz. U ochiq APIdan maʼlumotlarni koʻrsatadi — postlar roʻyxati, tasodifiy it fotosuratlari, ob-havo prognozi: gʻoya sizning tanlovingiz. Sozlamada oʻtilgan hamma narsa yigʻiladi: alias, plagin, ikki rejim uchun muhit oʻzgaruvchilari va proxy. Natija — ishlaydigan sayt va sozlamaning har bir qatorini tushuntira oladigan repozitoriy.

## Nima qilish kerak

- [ ] `react-ts` shablonida loyiha yarating va kalitsiz ochiq APIni tanlang.
- [ ] `@` aliasini sozlang va kodni `components`, `pages` va `lib` papkalariga tarqating.
- [ ] `plugins`ga yana bitta plagin qoʻshing — masalan, 06-darsdagi bundle tahlilchisini — va READMEda u nima qilishini tasvirlab bering.
- [ ] `.env`, `.env.development` va `.env.production` fayllarini shunday yaratingki, API manzili rejimlar boʻyicha farq qilsin.
- [ ] `server.proxy`ni sozlang: development rejimida soʻrovlar `/api` orqali tanlangan xizmatga ketadi.
- [ ] Ilovani ikki sahifaga boʻling, birini `lazy` orqali dinamik import bilan yuklang.
- [ ] `base`da repozitoriy nomini koʻrsating, loyihani build qiling va uni `npm run preview` orqali tekshiring.
- [ ] Saytni GitHub Actions orqali GitHub Pagesga joylang.

## Tayyorlik mezonlari

- [ ] `npm run dev` APIdan maʼlumotlarni koʻrsatadi, Networkdagi soʻrovlar esa `/api/...`ga ketadi.
- [ ] `npm run build` xatosiz oʻtadi, saytda ilova APIga `.env.production`dagi manzil orqali murojaat qiladi.
- [ ] Sayt GitHub Pagesda uslublar va maʼlumotlar bilan ochiladi.
- [ ] `vite.config.ts`da siz tushuntira olmaydigan bitta ham opsiya yoʻq.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Minimal ishlaydigan variantdan boshlang: bitta sahifa va bitta soʻrov. Soʻng har safar bitta sozlama qoʻshing va har biridan keyin loyiha hali ham ishga tushishini va build qilinishini tekshiring.
:::

:::tip Qayerdan koʻrish mumkin
03-dars — alias va sozlama, 04-dars — muhit oʻzgaruvchilari, 05-dars — proxy, 06-dars — `base` va joylash. `VITE_` prefiksli hamma narsani saytning istalgan tashrif buyuruvchisi koʻradi.
:::

## Qanday topshirish kerak

Kodni GitHubga yuklang. Repozitoriy va sayt havolalarini yuboring, READMEda esa qaysi sozlama opsiyalaridan foydalanganingizni va nima uchun ekanligini qisqa tasvirlang.
