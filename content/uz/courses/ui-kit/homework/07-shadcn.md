---
title: "shadcn/ui dagi kabinet: komponentlar va oʻz tema"
difficulty: normal
estimate: 90
summary: "shadcn/ui da brend tema, jadval va oʻz Badge va Button variantlari bilan kabinet yigʻasiz."
---

## Vazifa

7-darsda siz tugmani ajratib koʻrdingiz va tema rangini oʻzgartirdingiz. Endi shadcn/ui da butun kabinetni yigʻing va temani haqiqatan oʻzingiznikiga aylantiring: brend ranglar, oʻz beydj va tugma variantlaringiz. Vazifa komponent kodiga ega boʻlish qanday ekanligini koʻrsatadi.

## Nima qilish kerak

- [ ] Yetishmayotgan qismlarni `npx shadcn@latest add card input label table badge separator` buyrugʻi bilan qoʻshing.
- [ ] `src/index.css` da temani sozlang: `:root` da `--primary`, `--primary-foreground` va `--radius`, `.dark` da oʻylab tanlangan qiymatlar.
- [ ] Yuqori qismni `ghost` va `outline` variantli `Button` da yigʻing, tema almashtirgichini esa 3-darsdan oling.
- [ ] Profil kartasini `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent` da yasang.
- [ ] Uchta statistika kartasi — xuddi shu `Card` da, darslar jadvali — `Table` da.
- [ ] Holatlarni `Badge` orqali chiqaring, `badge.tsx` ga oʻz `success`, `warning`, `muted` variantlaringizni qoʻshing.
- [ ] `button.tsx` ga `brand` variantini qoʻshing va uni chiqish tugmasi uchun ishlating.

## Tayyorlik mezonlari

- [ ] Sahifa Tailwinddagi kabinetni takrorlaydi: yuqori qism, profil, statistika, jadval
- [ ] Bitta joyda `--primary` ni oʻzgartirish barcha aksentlarni qayta ranglaydi
- [ ] Oʻz `Badge` va `Button` variantlaringiz toʻliq tipizatsiyadan oʻtgan: TypeScript ularning nomlarini taklif qiladi
- [ ] `src/index.css` dan tashqari loyihada uslublari bor fayllar yoʻq

## Maslahatlar

:::tip Qayerdan boshlash kerak
Avval oʻzgaruvchilarni sozlang va shundangina sahifani yigʻing: shunda komponentlar darhol brend ranglarga tushadi. `Badge` ning yangi varianti — bu `badge.tsx` ichidagi `variants` obyektiga yana bitta qator.
:::

## Qanday topshirish kerak

Loyihani joylang va sahifa bilan repozitoriyaga havolani yuboring. Xabarda `badge.tsx` va `button.tsx` fayllarida aynan nimalarni oʻzgartirganingizni koʻrsating.
