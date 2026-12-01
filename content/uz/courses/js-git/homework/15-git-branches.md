---
title: "Yangi funksiyali branch"
difficulty: normal
estimate: 60
summary: "Vazifalar roʻyxatining yangi funksiyasi: alohida branchda yaratiladi va hal qilingan konflikt orqali main ga merge qilinadi."
---

## Vazifa

Haqiqiy vazifada branchlar bilan mashq qiling: vazifalar roʻyxatiga kichik yaxshilanishni alohida branchda qiling, soʻng uni konflikt orqali `main` ga merge qiling. Jamoalarda ish aynan shunday tashkil etiladi.

## Nima qilish kerak

- [ ] `main` da saqlanmagan oʻzgarishlar yoʻqligiga ishonch hosil qiling: `git status` toza.
- [ ] `git switch -c` buyrugʻi bilan `feature-clear-done` branchini yarating va unga oʻting.
- [ ] «Bajarilganlarni tozalash» tugmasini va uning ishlovchisini qoʻshing, tushunarli xabarli ikki-uchta kichik commit qiling.
- [ ] `main` ga qayting va tugmani tegizmasdan faylning oʻsha satrini oʻzgartiring — masalan, sahifa pastidagi yozuvni. Commit qiling.
- [ ] `git merge feature-clear-done` ni bajaring, konflikt oling va markerlar bilan faylni oching.
- [ ] Markerlarni oʻchirib, ikkala oʻzgarishni ham qoldiring, soʻng `git add` va `git commit` ni bajaring.
- [ ] Birlashtirilgan branchni oʻchirib tashlang va tarixni `git log --oneline --graph` buyrugʻi bilan koʻrsating.
- [ ] Sahifani oching va tugma ham, yozuv ham ishlashini tekshiring.

## Tayyorlik mezonlari

- [ ] Tarixda merge koʻrinadi: branch ajralib, `main` ga qoʻshiladi.
- [ ] Merge tugagach fayllarda `<<<<<<<` va `>>>>>>>` markerlari qolmagan.
- [ ] `git status` toza, branch oʻchirilgan.
- [ ] Barcha commitlar mazmunli nomlangan: nima oʻzgargani tushunarli.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Konflikt albatta sodir boʻlishi uchun ikkala branchda ham bitta satrni oʻzgartiring — masalan, `h1` sarlavha matnini. Konfliktni oson hal qilish uchun kichik oʻzgarishdan boshlang.
:::

:::warning Ehtiyot boʻling
Konfliktda chalgʻib qolsangiz — `git merge --abort` ni bajaring, fayllar merge boshlanishidan oldingi holatga qaytadi.
:::

## Qanday topshirish kerak

`git log --oneline --graph` dan olingan tarix skrinshotini va konflikt xabari chiqqan terminal skrinshotini yuboring.
