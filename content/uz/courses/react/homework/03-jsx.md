---
title: "JSX yordamida kino kartasi"
difficulty: easy
estimate: 45
summary: "Obyektdagi maʼlumotlar, shartli yozuvlar, hisoblanadigan qiymatlar va fragment bilan statik kino sahifasi."
---

## Vazifa

Darsda biz JSX yordamida bitta kino kartasini chiqardik. Endi bunday sahifani mustaqil, boshqa maʼlumotlar va shartlar bilan yasaysiz. Bu komponentlarga oʻtishdan oldin figurali qavslarni, atributlarni, `&&`, ternar operatorni va fragmentlarni mustahkamlaydi.

## Nima qilish kerak

- [ ] Vite da loyiha yarating va 2-darsdagi kabi shablon qoliplarini oʻchiring
- [ ] `App.jsx` da `title`, `year`, `genre`, `rating`, `duration` va `hasTrailer` maydonlari bilan `movie` obyektini tavsiflang
- [ ] Nomini, janrini, yilini va reytingini figurali qavslar ichida chiqaring
- [ ] Atributlarni `className` orqali belgilang: kartada `card` klassi, maʼlumotlar qatorida — `meta` klassi boʻlsin
- [ ] 2020-yildan keyin chiqqan kinolar uchun «Yangilik», qolganlari uchun «Klassika» yozuvini chiqaring — ternar operator orqali
- [ ] «Treyleri koʻrish» tugmasini faqat `hasTrailer` qiymati `true` boʻlganda chiqaring — `&&` orqali
- [ ] `return` dan oldin davomiylikni soat va daqiqada hisoblang va «2 soat 28 daqiqa» qatorini chiqaring
- [ ] Komponentdan sarlavha va kartani qaytaring, ortiqcha `div` yaratmasdan, — fragment orqali

## Tayyorlik mezonlari

- [ ] Sahifa dev-serverda ochiladi, konsolda xatlar yoʻq
- [ ] Barcha atributlar JSX qoidalari boʻyicha yozilgan: `className`, yopiq teglar, bitta ildiz element yoki fragment
- [ ] Obyektdagi reyting, yil yoki davomiylik oʻzgarganda yozuvlar razmetkaga tuzatish kiritmasdan oʻzgaradi
- [ ] Kodda `document` orqali DOM ga murojaat yoʻq

## Maslahatlar

:::tip Qayerdan boshlash kerak
Darsdagi tayyor `App.jsx` ni nusxalang va maʼlumotlarni almashtiring. Soatlar: `Math.floor(movie.duration / 60)`, daqiqalar: `movie.duration % 60`.
:::

:::warning Koʻp uchraydigan xato
`{movie.hasTrailer && ...}` ishlaydi, `{movie.duration && ...}` esa davomiylik nolga teng boʻlganda `0` ni chiqaradi. `&&` dan chap tomonda haqiqiy mantiqiy qiymat qoʻying: `{movie.duration > 0 && ...}`.
:::

## Qanday topshirish kerak

Loyihani GitHub dagi repozitoriyaga push qiling va repozitoriya havolasini hamda sahifa skrinshotini yuboring.
