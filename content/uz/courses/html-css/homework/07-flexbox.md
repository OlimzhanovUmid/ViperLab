---
title: "Portfolio saytning yuqori qismi va koʻnikmalar qatori"
difficulty: normal
estimate: 60
summary: "Flexbox orqali saytning yuqori qismini joylashtirasiz va telefonda qayta quriladigan moslashuvchan koʻnikmalar kartalari qatorini yigʻasiz."
---

## Vazifa

Portfolio saytning yuqori qismida tartib oʻrnating va `about.html` sahifasida «Nima qila olaman» boʻlimini yigʻing: sayt nomi va menyudan iborat yuqori qism bitta qatorda, pastda — toʻrtta koʻnikma kartasidan iborat qator. Keng ekranda kartalar bitta qatorda turadi, telefonda — ikkitadan yoki bittadan.

## Nima qilish kerak

- [ ] `.site-header` uchun Flexboxni yoqing: `display: flex` va `justify-content: space-between`
- [ ] `align-items: center` yordamida sayt nomi va menyuni vertikal boʻyicha tekislang
- [ ] Menyuni qatorda joylashtiring: `.menu` uchun `display: flex` va `gap`
- [ ] Yuqori qismda elementlarning yangi qatorga oʻtishiga ruxsat bering (`flex-wrap: wrap`), shunda telefonda menyu sayt nomi ostiga oʻtadi
- [ ] `about.html`ga toʻrtta kartadan iborat `.skills` roʻyxatini qoʻshing: koʻnikma sarlavhasi va bitta abzas
- [ ] Kartalarni `display: flex`, `gap` va `flex-wrap: wrap` orqali joylashtiring
- [ ] Kartalarga `flex: 1 1 200px` bering, shunda tor ekranda qayta quriladi
- [ ] Sahifalarni oyna kengligi 360 px va 1200 px da tekshiring

## Tayyorlik mezonlari

- [ ] Oyna kengligi 320 px dan boshlab menyu sayt nomi bilan ustma-ust tushmaydi
- [ ] Bitta qatordagi koʻnikma kartalari bir xil balandlikda
- [ ] Kartalar orasidagi masofalar bir xil, ortiqcha `margin`larsiz
- [ ] Kartalarning pikseldagi belgilangan kengligi yoʻq, `flex`dagi minimal kenglikdan tashqari

## Maslahatlar

:::tip Qayerdan boshlash kerak
Dars amaliyotidagi `.site-header` va `.menu` qoidalarini nusxalang va `about.html`da ularning ostida `<section class="about">` boʻlimini `<ul class="skills">` roʻyxati bilan qoʻshing.
:::

:::note Kartalar har xil balandlikda chiqdi
Konteynerda `align-items: flex-start` yoʻqligini tekshiring: standart holatda flex-elementlar koʻndalang oʻq boʻyicha choʻziladi.
:::

:::warning Boʻshliqlarni yangi qatorlar bilan qoʻshmang
Elementlar orasidagi masofa `gap` yoki `margin` orqali belgilanadi, boʻsh `<br>` va `<p>&nbsp;</p>` bilan emas.
:::

## Qanday topshirish kerak

Hozircha sahifalarni oʻqituvchiga koʻrsatish kifoya. Git haqidagi kursga yetganingizda portfolio saytni GitHub Pagesga joylang va havolani yuboring.
