---
title: "Kabinetning oʻz temasi: tokenlar va qorongʻi rejim almashtirgichi"
difficulty: normal
estimate: 60
summary: "Kabinet toʻliq sizning temangiz tokenlariga koʻchadi, qorongʻi rejim esa miltillamasdan yoqiladi va tanlovni eslab qoladi."
---

## Vazifa

3-darsda biz tema va almashtirgich qoʻshdik, lekin kabinetning bir qismi hali ham tasodifiy ranglarda yashaydi, yuklanishda esa sahifa bir lahza yorqin boʻlib chaqnaydi. Siz temani oxiriga yetkazasiz: barcha holatlar uchun oʻz soyalaringiz, ozoda qorongʻi rejim va birinchi kadrdan oldin ishlaydigan almashtirgich.

## Nima qilish kerak

- [ ] Bazaviy brend rangni tanlang va undan besh soya yasang (`100`, `300`, `500`, `700`, `900`); ularni `@theme` ga yozing.
- [ ] Ikki-uchta zaxira shrift bilan `--font-sans` ni belgilang va sarlavhalar bilan matn uni olganini tekshiring.
- [ ] `--radius-card` va `--shadow-card` ni qoʻshing, ularni barcha oq sirtlarga qoʻllang.
- [ ] Standart palitadan qolgan ranglarni (`emerald-*`, `amber-*`) oʻz tokenlaringizga almashtiring; ogohlantirishlar uchun `--color-warning-*` ni tasvirlang.
- [ ] Har bir sirt va har bir matnga `dark:` li juftlik qoʻshing, dialog va beydjlar ham dahil.
- [ ] Miltillashni olib tashlang: `localStorage` va tizim sozlamasiga tayangan holda birinchi renderdan oldin `src/main.tsx` da `<html>` ga `dark` klassini qoʻying.
- [ ] Kontrastni tekshiring: beydj va tugmalardagi matn ikkala temada ham yaxshi oʻqilishi kerak.

## Tayyorlik mezonlari

- [ ] Klasslarda `slate-*` neytrallaridan boshqa temaga kirmaydigan ranglar qolmadi
- [ ] Almashtirgich ishlaydi, tanlovni saqlaydi va qayta yuklashda miltillamaydi
- [ ] `@theme` dagi bitta qiymatni oʻzgartirish butun interfeysni qayta ranglaydi
- [ ] Qorongʻi temada barcha sirtlar, matn va beydjlar oʻqiladi

## Maslahatlar

:::tip Qayerdan boshlash kerak
Miltillashdan qochish uchun `useEffect` ni kutmang — u birinchi renderdan keyin ishga tushadi. Klassni `render` chaqiruvidan oldin `src/main.tsx` da `<html>` ga qoʻying: `localStorage` ni oʻqing, yozuv boʻlmasa — `matchMedia("(prefers-color-scheme: dark)")`.
:::

:::warning Ehtiyot boʻling
Qorongʻi fonda juda qorongʻi matn — koʻp uchraydigan xato. Temani tayyor deb hisoblashdan oldin har bir «matn — fon» juftligini ikkala temada ham koʻzingiz bilan solishtiring.
:::

## Qanday topshirish kerak

Loyihani joylang va sahifa bilan repozitoriyaga havolani yuboring. README ga tokenlar jadvalini qoʻshing: nomi, qiymati va qayerda ishlatilishi.
