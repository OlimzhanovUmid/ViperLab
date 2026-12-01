---
title: "Serverdan foydalanuvchilar: yuklash, xato, qayta urinish"
difficulty: normal
estimate: 75
summary: "JSONPlaceholder dan foydalanuvchilarni yuklaydigan, soʻrov holatini koʻrsatadigan va uni qayta yubora oladigan komponent."
---

## Vazifa

JSONPlaceholder oʻquv API sidan foydalanuvchilar roʻyxatini yuklab oladigan va soʻrovning barcha holatlarini — yuklanish, xato va natijani — koʻrsatadigan komponent yozing. Siz bekor qilish bayrogʻi bilan va soʻrovni qayta ishga tushiruvchi bogʻliqliklar bilan `useEffect` ni mashq qilasiz.

## Nima qilish kerak

- [ ] `https://jsonplaceholder.typicode.com/users` manziliga soʻrov yuboruvchi `UserList` komponentini yarating
- [ ] Holatlarni saqlang: `users`, `status` («loading», «success» yoki «error») va urinishlar hisoblagichi
- [ ] `useEffect` da `fetch` ni `async` va `await` orqali chaqiring, `response.ok` ni tekshiring, bekor qilish bayrogʻini qoʻshing
- [ ] Soʻrov davomida «Yuklanmoqda…» koʻrsating, undan keyin — `name` va `email` dan iborat roʻyxatni
- [ ] Xatoda xabar va urinishlar hisoblagichini oshiruvchi «Qayta urinish» tugmasini koʻrsating
- [ ] Yozuvlar soni selektini qoʻshing: 5, 10 yoki hammasi. Soʻrov manzili oʻzgaradi va soʻrov qayta yuboriladi
- [ ] Bogʻliqliklari boʻsh alohida effekt orqali `document.title` ni «Foydalanuvchilar» ga tenglang
- [ ] Internet oʻchirilganda «Qayta urinish» tugmasini tekshiring

## Tayyorlik mezonlari

- [ ] Soʻrov davom etayotganda sahifada yuklanish indikatori turibdi, boʻsh roʻyxat emas
- [ ] Yozuvlar sonini oʻzgartirish yangi soʻrovni ishga tushiradi
- [ ] Bekor qilish bayrogʻi har bir holat yangilanishidan oldin tekshiriladi
- [ ] Tarmoq xatolari va server javoblari jim yoʻqolmaydi: foydalanuvchi xabarni koʻradi
- [ ] Brauzer varagʻining sarlavhasi effekt hisobiga oʻzgaradi

## Maslahatlar

:::tip Qayerdan boshlash kerak
Darsdagi `Reviews.jsx` ni oling va manzilni almashtiring. Parametrli manzil: `https://jsonplaceholder.typicode.com/users?_limit=5`.
:::

:::tip Bayroq nima uchun kerak
Unsiz eski soʻrovning kech javobi yangi soʻrovning natijasini ustidan yozib yuborishi mumkin. `ignore` bayrogʻi har bir setter chaqiruvidan oldin tekshiriladi.
:::

## Qanday topshirish kerak

GitHub repozitoriysiga havolani va uch holatning skrinshotlarini yuboring: yuklanish, natija va xato.
