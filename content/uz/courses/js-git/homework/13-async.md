---
title: "Serverdan postlar lentasi"
difficulty: normal
estimate: 90
summary: "Ommaviy JSONPlaceholder APIsidan postlarni yuklaydigan, ularni muallif boʻyicha filtrlab turadigan va tarmoq xatolariga chidaydigan sahifa."
---

## Vazifa

Internetdan haqiqiy maʼlumotlarni yuklab oling va ularni sahifada koʻrsating. Siz `fetch`, `async` va `await`, xatolarni qayta ishlash hamda obyektlar massivlari bilan ishlashni mustahkamlaysiz.

## Nima qilish kerak

- [ ] «Yuklash» tugmasi, holat satri va boʻsh roʻyxat bilan `index.html`, `style.css` va `script.js` fayllarini yarating.
- [ ] Bosilganda `https://jsonplaceholder.typicode.com/posts` manzilini `fetch` orqali yuklab oling va javobni JSONga aylantiring.
- [ ] Har bir post — `userId`, `id`, `title` va `body` maydonlariga ega obyekt. Birinchi 20 postni kartochkalar koʻrinishida chiqaring.
- [ ] 1 dan 10 gacha son kiritiladigan maydon va «Muallifni koʻrsatish» tugmasini qoʻshing: `filter` orqali kerakli `userId` dagi postlarni qoldiring.
- [ ] Yuklanish indikatorini qoʻshing: soʻrov davom etayotganda tugma bloklangan, holatda esa «Yuklanmoqda» deb yozilgan boʻladi.
- [ ] Soʻrovni `try`, `catch` va `finally` ga oʻrang, `response.ok` ni tekshiring.
- [ ] Xato boʻlganda holatda tushunarli matn koʻrsating, roʻyxatni esa boʻsh qoldiring.
- [ ] Indikatorni koʻrishga ulgʻurish uchun `setTimeout` bilan Promise orqali sunʼiy kechikish qoʻshing.

## Tayyorlik mezonlari

- [ ] Bosilgandan soʻng sarlavha va matnli 20 ta kartochka paydo boʻladi.
- [ ] Muallif boʻyicha filtr faqat uning postlarini koʻrsatadi.
- [ ] Internetni oʻchirib tugmani bossangiz, xato xabari chiqadi, sahifa esa buzilmaydi.
- [ ] Tugma soʻrov davomida bloklanadi va undan keyin qayta ochiladi.

## Maslahatlar

:::tip Qayerdan boshlash kerak
13-darsdagi «Foydalanuvchilar» loyihasini oling va manzilni `/posts` ga almashtiring. Birinchi 20 elementni `slice(0, 20)` metodi orqali olish mumkin.
:::

:::warning Ehtiyot boʻling
`fetch` 404 javobini xato deb hisoblamaydi — Promise muvaffaqiyatli bajariladi. Shuning uchun `response.ok` ni tekshiring va xatoni `throw` orqali qoʻlda yarating.
:::

## Qanday topshirish kerak

Loyihaning uchta faylini arxiv sifatida, sahifa skrinshotini va xato xabari skrinshotini yuboring.
