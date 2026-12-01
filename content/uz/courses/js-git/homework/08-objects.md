---
title: "Personaj kartochkasi"
difficulty: normal
estimate: 60
summary: "Ichma-ich xususiyatlar va metodlarga ega obyekt: u oʻyin personajini tasvirlaydi va uning haqida hisobot chop etadi."
---

## Vazifa

Oʻyin personajini bitta obyekt bilan tasvirlang va unga bir nechta metod yozing. Siz xususiyatlar, ichma-ichlik, `this` va destrukturizatsiya bilan ishlashni mustahkamlaysiz — haqiqiy oʻyinlar va serverlardagi maʼlumotlar aynan shunday tashkil etiladi.

## Nima qilish kerak

- [ ] `index.html` va `script.js` fayllarini yarating, skriptni sahifaga ulang.
- [ ] `character` obyektini `name`, `level`, `health` xususiyatlari hamda `inventory` ichma-ich obyekti bilan eʼlon qiling, uning ichida `gold` maydoni boʻlsin.
- [ ] `skills` massivini va `x` hamda `y` koordinatalariga ega ichma-ich `position` obyektini qoʻshing.
- [ ] `introduce()` metodini yozing: u `this` orqali personajning tanishtiruv matnini qaytaradi.
- [ ] `levelUp()` metodini yozing: u `level` ni 1 ga, `health` ni 10 ga oshiradi.
- [ ] Destrukturizatsiya orqali `name` va `gold` ni oling, mavjud boʻlmagan `guild` xususiyati uchun standart holatdagi qiymatni belgilang.
- [ ] Qavslar yozuvi orqali yangi `title` xususiyatini qoʻshing va `position.x` ni `delete` orqali oʻchirib tashlang.
- [ ] Metodlarni ikki marta chaqiring va obyektni toʻliq chop eting.

## Tayyorlik mezonlari

- [ ] `levelUp()` ni ikki marta chaqirgandan soʻng daraja 2 ga, salomatlik esa 20 ga oshadi.
- [ ] `introduce()` `this` dan foydalanadi, `character` oʻzgaruvchisi nomidan emas.
- [ ] Konsolda destrukturizatsiyadan olingan qiymatlar, jumladan standart holatdagi qiymat chop etiladi.
- [ ] Yakuniy obyektda `x` xususiyati yoʻq, lekin `title` xususiyati bor.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Darsdagi `profile` obyektini oling va maydonlarni oʻyin uchun moslashtiring. Oltin ichma-ich obyektda yotadi, shuning uchun destrukturizatsiyani `character.inventory` ga qoʻllash kerak.
:::

:::note Eslab qoling
`const` orqali eʼlon qilingan obyektni oʻzgartirish mumkin: xususiyat qoʻshish va oʻchirish. `const` faqat oʻzgaruvchining oʻzini qayta tayinlashdan himoya qiladi.
:::

## Qanday topshirish kerak

`script.js` faylini va konsol skrinshotini yuboring.
