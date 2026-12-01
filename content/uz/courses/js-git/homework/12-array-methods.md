---
title: "Filtrlar bilan katalog"
difficulty: normal
estimate: 90
summary: "Mahsulotlar roʻyxati: toifa boʻyicha filtrlanadi, narx boʻyicha saralanadi va oʻrtacha narxi hisoblanadi."
---

## Vazifa

Obyektlar massividan katalog yarating va uni bitta ham `for` siklisiz sozlang — faqat `forEach`, `map`, `filter`, `find`, `reduce` va `sort` bilan. Roʻyxatli haqiqiy interfeyslarning aksariyati aynan shunday yoziladi.

## Nima qilish kerak

- [ ] `index.html`, `style.css` va `script.js` fayllarini yarating. `name`, `price` va `category` maydonlariga ega sakkizta obyektdan iborat `products` massivini eʼlon qiling.
- [ ] `render(visible)` funksiyasini yozing: u `forEach` orqali mahsulot kartochkalarini yaratadi.
- [ ] «Hammasi», «Kitoblar», «Filmlar», «Musiqa» tugmalarini yarating: bosilganda `filter` orqali bitta toifadagi mahsulotlarni koʻrsating.
- [ ] «Avval arzonlari» tugmasini qoʻshing: taqqoslash funksiyasi bilan `sort` orqali u massivning nusxasini saralaydi va roʻyxatni qaytadan chizadi.
- [ ] Qidiruv maydoniga nom kiriting: `filter` orqali faqat mos keladigan mahsulotlarni koʻrsating.
- [ ] `find` orqali «Quloqchinlar» mahsulotini toping va uning narxini konsolda chiqaring.
- [ ] `reduce` orqali koʻrsatilayotgan mahsulotlarning oʻrtacha narxini hisoblang va uni roʻyxat ostida chiqaring.
- [ ] `map` orqali «Nomi — 500 soʻm» koʻrinishidagi satrlar massivini yigʻing va uni konsolda chiqaring.

## Tayyorlik mezonlari

- [ ] Kodda bitta ham `for` sikli yoʻq — faqat massiv metodlari.
- [ ] Toifa boʻyicha filtr va qidiruv birga ishlaydi.
- [ ] Saralash dastlabki `products` massivini buzmaydi — konsolda tekshiring.
- [ ] Oʻrtacha narx qoʻlda hisoblangan natijaga mos keladi.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Joriy roʻyxat bilan `visible` oʻzgaruvchisini saqlang va uni zanjir koʻrinishida yigʻing: `products.filter(...).sort(...)`. `filter` natijasi — yangi massiv, uni xavfsiz saralash mumkin.
:::

## Qanday topshirish kerak

Loyihaning uchta faylini arxiv sifatida va filtr yoqilgan sahifa skrinshotini yuboring.
