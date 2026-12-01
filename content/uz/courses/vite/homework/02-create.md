---
title: "Ikkinchi loyiha: yaratamiz, ishga tushiramiz va build qilamiz"
difficulty: easy
estimate: 45
summary: "npm create vite dan build qilingan saytni preview qilishgacha boʻlgan yoʻlni mustaqil oʻtasiz va shablonni oʻzingiz haqingizda qisqa sahifaga aylantirasiz."
---

## Vazifa

Loyiha yaratish avtomatizm darajasiga yetishi uchun butun yoʻlni yana bir marta — darsdagi maslahatlarsiz oʻting: `npm create vite@latest`dan build qilingan saytni lokal koʻrishgacha. Yoʻl davomida boshlangʻich shablonni oʻzingiz haqingizda qisqa sahifaga aylantiring va uchala buyruq — `dev`, `build` va `preview` — kutilganidek ishlashiga ishonch hosil qiling.

## Nima qilish kerak

- [ ] `npm create vite@latest about-me -- --template react-ts` buyrugʻi bilan `about-me` loyihasini yarating.
- [ ] Bogʻliqliklarni oʻrnating va dev-serverni ishga tushiring.
- [ ] `src/App.tsx` mazmunini almashtiring: ismingiz bilan sarlavha va oʻzingiz haqingizda uchta faktdan iborat roʻyxat.
- [ ] `src/App.css`dagi orqa fon rangini oʻzgartiring va sahifa qayta yuklanishsiz yangilanganiga ishonch hosil qiling.
- [ ] Dev-serverni toʻxtating, `npm run build`ni bajaring va `dist` papkasini oching.
- [ ] `npm run preview`ni ishga tushiring va sahifani developmentdagi holat bilan solishtiring.
- [ ] `package.json`dan `build` skriptini toping va uning buyrugʻini ikki qadamga boʻling: har biri nima qiladi?

## Tayyorlik mezonlari

- [ ] `npm run build` buyrugʻi xatosiz tugaydi.
- [ ] `dist` papkasida `index.html` va `.js` hamda `.css` fayllari bilan `assets` papkasi bor.
- [ ] `npm run preview`dan olingan manzilda oʻzingiz haqingizdagi sahifangiz ochiladi.
- [ ] Siz `preview` `dev`dan nimasi bilan farq qilishini tushuntira olasiz.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Oʻquv loyihalari yotgan papkada terminalni oching, mavjud loyiha ichida emas. Agar generator qoʻshimcha savollar bersa, Enter tugmasini bosing: standart holatdagi qiymatlar mos keladi.
:::

:::tip Biror narsa notoʻgʻri ketsa
`npm install`ni unutish «vite moduli topilmadi» xatosiga olib keladi. Loyiha yaratilgandan keyin esa `cd about-me` buyrugʻi bilan uning papkasiga oʻtishni unutmang.
:::

## Qanday topshirish kerak

Loyihani GitHubdagi repozitoriyga yuklang — `node_modules` papkasi unga tushmaydi, u allaqachon `.gitignore`ga yozilgan. Repozitoriy havolasini va `npm run preview`dan olingan sahifa skrinshotini yuboring.
