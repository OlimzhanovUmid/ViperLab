---
title: "Jamoa sahifasi"
difficulty: normal
estimate: 75
summary: "Massivdan createElement orqali yaratilgan va klasslar bilan bezatilgan jamoa aʼzolari kartochkalari."
---

## Vazifa

Jamoa sahifasini yigʻing va uni JavaScriptdan toʻldiring: aʼzolar kartochkalari HTMLda qoʻlda yozilmasdan, kod orqali massivdan yaratilishi kerak. Siz elementlarni qidirish, teglar yaratish va oʻchirish, atributlar va `classList` bilan ishlashni mashq qilasiz.

## Nima qilish kerak

- [ ] `index.html`, `style.css` va `script.js` fayllarini yarating. Razmetkada sarlavha, boʻsh `ul` roʻyxati va hisoblagich-abzasni qoldiring.
- [ ] Ichma-ich massivlardan iborat `members` massivini eʼlon qiling: ism, rol va tarmoqdagi login.
- [ ] Siklda har bir aʼzo uchun `li` elementini `card` klassi bilan yarating, ichida — ism yozilgan sarlavha va ikkita abzas boʻlsin.
- [ ] Ismning birinchi harfini alohida `span` elementida `avatar` klassi bilan chiqaring.
- [ ] `setAttribute` orqali har bir kartochkaga «Jamoa aʼzosi» matnli `title` atributini qoʻshing.
- [ ] Birinchi kartochkaga `lead` klassini qoʻshing, oxirgi kartochkani `remove()` orqali olib tashlang.
- [ ] Hisoblagich-abzasga `textContent` orqali «Jamoada N kishi bor» matnini chiqaring.
- [ ] Agar massiv boʻsh boʻlsa, `hidden` atributini olib tashlab, «Hozir hech kim yoʻq» abzasini koʻrsating.

## Tayyorlik mezonlari

- [ ] HTMLda bitta ham kartochka yoʻq: barchasi skript orqali yaratilgan.
- [ ] Sahifada hisoblagich va kartochkalar koʻrinadi, birinchisining koʻrinishi boshqacha.
- [ ] Oʻchirgandan soʻng roʻyxatda bitta kartochka kam boʻladi, hisoblagich buni hisobga oladi.
- [ ] Stilizatsiya CSSda klasslar orqali bajarilgan, `style` atributi orqali emas.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Darsdagi `createTask` funksiyasini oling va uning namunasida `createCard(member)` funksiyasini yarating. Ismning birinchi harfini `member[0].slice(0, 1)` ifodasi orqali olish mumkin.
:::

## Qanday topshirish kerak

Loyihaning uchta faylini arxiv sifatida va brauzerdagi sahifa skrinshotini yuboring.
