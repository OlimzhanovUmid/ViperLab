---
title: "Yakuniy loyiha: vazifalar roʻyxati yoki viktorina"
difficulty: hard
estimate: 240
summary: "Sof JavaScriptda yozilgan interaktiv ilova: maʼlumotlar localStorage ichida saqlanadi, tarix Gitda yuritiladi va loyiha GitHub Pagesda joylanadi."
---

## Vazifa

Oʻrgangan hamma narsangizni bitta tanlangan loyihaga yigʻing: «Vazifalar roʻyxati» yoki «Viktorina». Ilova brauzerda toʻliq ishlashi, qayta yuklangandan keyin oʻz maʼlumotlarini eslab qolishi va GitHub Pagesda joylangan boʻlishi kerak.

## Nima qilish kerak

- [ ] Mavzuni tanlang. «Vazifalar roʻyxati»: vazifalarni qoʻshish, oʻchirish va belgilash, holat boʻyicha filtrlar. «Viktorina»: javob variantlari bilan savollar, hisob, oxirida natija.
- [ ] Maʼlumotlarni obyektlar massivida saqlang, sahifani esa bitta `render()` funksiyasi bilan qaytadan chizing — alohida elementlarni qoʻlda oʻzgartirmasdan.
- [ ] Barcha amallarni `addEventListener` orqali qayta ishlang, roʻyxat ichidagi bosishlarni — delegatsiya orqali.
- [ ] Har bir oʻzgarishda maʼlumotlarni `localStorage` ga saqlang va sahifa ochilganda ularni yuklab oling.
- [ ] Sahifani bezang: stillar `style.css` da, klasslar `classList` orqali oʻzgaradi, razmetka telefonda ham nechik koʻrinadi.
- [ ] Loyihani Gitda birinchi kundan boshlab yuriting: tushunarli xabarli kamida sakkizta commit, kamida bitta alohida branch va bitta merge qilingan pull request.
- [ ] Tavsif, skrinshot va sayt havolasini oʻz ichiga olgan `README.md` faylini qoʻshing.
- [ ] Loyihani GitHub Pagesda joylang va havolani brauzerda inkognito rejimida tekshiring.

## Tayyorlik mezonlari

- [ ] Barcha funksiyalar ishlaydi: elementlar qoʻshiladi, oʻchiriladi va belgilanadi, viktorinada hisob yuritiladi.
- [ ] Sahifa qayta yuklangandan keyin maʼlumotlar saqlanib qoladi.
- [ ] Gitdagi tarix real ishlanma qadamlarini aks ettiradi, merge qilingan branch bor.
- [ ] Sayt ommaviy havola orqali ochiladi, konsolda xato yoʻq.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Saqlash uchun `localStorage.setItem("tasks", JSON.stringify(tasks))` dan, oʻqish uchun — `JSON.parse(localStorage.getItem("tasks"))` dan foydalaning. Agar maʼlumotlar hali boʻlmasa, ikkinchi chaqiruv `null` qaytaradi — standart holatdagi massivni nazarda tuting.
:::

:::note Eslab qoling
Har bir qadamdan keyin kichik commitlar qiling: «Formani qoʻshyapman», «Filtrlash imkoniyatini qoʻshyapman». Shunda tarix sizning yoʻlingizni koʻrsatadi, orqaga qaytish esa oson boʻladi.
:::

## Qanday topshirish kerak

GitHub repozitoriysi havolasini va joylangan sayt havolasini yuboring.
