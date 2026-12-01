---
title: "Material UI dagi kabinet: butun sahifa"
difficulty: normal
estimate: 90
summary: "Material UI da profil, qidiruvli jadval va qorongʻi tema bilan toʻliq shaxsiy kabinet yigʻasiz."
---

## Vazifa

5-darsda siz yuqori qism, kartalar va qidiruv maydonini yigʻdingiz. Endi butun sahifani yigʻing — Tailwinddagidek: profil, statistika, qidiruvli darslar jadvali va qorongʻi tema. Vazifa Material UI da nimalar proplar orqali berilishini va qayerda `sx` yozishga toʻgʻri kelishini koʻrsatadi.

## Nima qilish kerak

- [ ] `cabinet-mui` loyihasini davom ettiring: temani toʻldiring — `palette.error`, `typography.h2` va `shape.borderRadius` ni didingizga koʻra.
- [ ] Profil kartasini `Card`, `CardHeader` va inisiallar bilan `Avatar` asosida yasang.
- [ ] Darslar jadvalini `Table`, `TableHead`, `TableRow`, `TableCell` da chiqaring, holatni esa `Chip` orqali koʻrsating.
- [ ] Qidiruv maydonidagi `TextField` ni jadval bilan bogʻlang: kiritilgan qator `useState` orqali darslarni nomi boʻyicha filtrlab tursin.
- [ ] Bloklarni adaptiv `direction={{ xs: "column", md: "row" }}` li `Stack` da joylashtiring va kenglikni `sx` orqali cheklang.
- [ ] Qorongʻi temani qoʻshing: `createTheme({ palette: { mode: "dark" } })` orqali ikkinchi temani yarating va tugma bilan almashtiring, tanlovni holatda saqlang.

## Tayyorlik mezonlari

- [ ] Sahifada yuqori qism, profil, uchta statistika kartasi va jadval bor — Tailwinddagi kabinetdagidek
- [ ] Qidiruv jadvalni qayta yuklashsiz darhol filtrlab turadi
- [ ] Barcha ranglar temadan olinadi: `sx` da oʻn oltilik kodlar yoʻq
- [ ] Telefonda bloklar ustun bilan ketadi, qorongʻi tema tugma bilan almashtiriladi

## Maslahatlar

:::tip Qayerdan boshlash kerak
Filtrlashni bitta qatorda qiling: `lessons.filter((lesson) => lesson.title.toLowerCase().includes(query.toLowerCase()))`. Qorongʻi tema uchun `App` da `mode` holatini saqlang va `ThemeProvider` ga kerakli `mode` bilan yaratilgan temani uzating.
:::

## Qanday topshirish kerak

Loyihani joylang va sahifa bilan repozitoriyaga havolani yuboring. Xabaringizda qaysi ikki joyni `sx` orqali uslublantirishga toʻgʻri kelganini va ularni tema bilan hal qilib boʻlmaganligining sababini yozing.
