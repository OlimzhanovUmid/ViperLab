---
title: "Yakuniy loyiha: kinolar katalogi"
difficulty: hard
estimate: 360
summary: "Qidiruv, filtrlar, film sahifasi, qoʻshish formasi va serverdan sharhlar yuklash bilan koʻp sahifali «Kinolar katalogi» ilovasi."
---

## Vazifa

Bir nechta ekran, qidiruv, filtrlar va tafsilotlar sahifasi bilan kinolar katalogini yasang. Loyiha kursda oʻtgan hamma narsani — komponentlardan marshrutlash va maʼlumotlarni yuklashgacha — birlashtiradi va sizning portfelingizda joy oladi.

## Nima qilish kerak

- [ ] Vite da loyiha yarating, 12 film haqidagi maʼlumotlarni `src/data/movies.js` ga chiqaring
- [ ] Interfeysni komponentlarga ajrating — kartalar, roʻyxat, forma, sahifalar; stillarn CSS modullarda yozing
- [ ] Asosiy sahifada qidiruv, janr boʻyicha filtr va reyting, yil va nom boʻyicha saralash qiling
- [ ] React Router ni ulang: asosiy sahifa, `movies/:id` film sahifasi, «Sevimlilar» va 404
- [ ] Film sahifasida tavsif va «Sevimlilarga» tugmasini chiqaring, sevimlilar sahifasida — oʻchirish bilan roʻyxat
- [ ] `input`, `select`, `textarea` va maʼlumotlarni tekshirish bilan film qoʻshish formasini yasang
- [ ] «Sharhlar» blokini qoʻshing: `useEffect` da JSONPlaceholder ga soʻrov, bekor qilish bayrogʻi, yuklanish indikatori, xato va «Qayta urinish» tugmasi bilan
- [ ] Soʻrovni `useFetch` hookiga chiqaring, filmlar va sevimlilarni esa `App` da saqlang va proplar orqali uzating

## Tayyorlik mezonlari

- [ ] Oʻtishlar qayta yuklanmasdan ishlaydi, film sahifasiga toʻgʻridan-toʻgʻri havola ochiladi
- [ ] Qidiruv, filtr va saralash birga ishlaydi, natija boʻsh boʻlsa xabar bor
- [ ] Forma notoʻgʻri maʼlumotlarni qabul qilmaydi, xatolar maydonlar yonida koʻrsatiladi
- [ ] Server mavjud boʻlmaganda ilova ishdan chiqmaydi: xabar va «Qayta urinish» bor
- [ ] Qoʻshilgan film darhol katalogda paydo boʻladi, loyiha `npm install` va `npm run dev` orqali ishga tushadi

## Maslahatlar

:::tip Qayerdan boshlash kerak
Qaysi holat qayerda yashashini yozib chiqaring: filmlar, sevimlilar, soʻrov, janr, saralash. Shulardan hisoblanadigan hamma narsa holatga kirmaydi.
:::

:::tip Ish tartibi
Darslar ketma-ketligi boʻyicha boring: filtrlar bilan katalog, forma va umumiy holat, marshrutlar, serverdan sharhlar. Har bir bosqichdan keyin commit qiling.
:::

## Qanday topshirish kerak

Loyihani `npm run build` komandasi bilan yigʻing, `dist` papkasini GitHub Pages yoki boshqa statik hostingda joylang. Repozitoriya va sayt havolalarini, shuningdek ekranlarning skrinshotlarini yuboring.
