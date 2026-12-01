---
title: "Maktab loyihasi uchun mini-dizayn-tizim"
difficulty: hard
estimate: 360
summary: "Tailwind va shadcn/ui da oʻz mini-dizayn-tizimingizni yigʻasiz: tokenlar va qorongʻi rejimli tema, komponentlar toʻplami va hammasi barcha holatlarda koʻrsatilgan vitrina sahifa."
---

## Vazifa

Siz utilit klasslardan komponentlar toʻplamigacha boʻlgan yoʻl bosib oʻtdingiz. Endi oʻz mini-dizayn-tizimingizni yigʻasiz: tokenlar va qorongʻi rejimli Tailwind tema, shadcn/ui da besh-oltita qayta ishlatiladigan komponent va bularning barchasi barcha holatlarda koʻrsatilgan vitrina sahifa. Bunday tizim — maktab loyihasida va portfolioda faxr bilan koʻrsatish mumkin boʻlgan narsa.

## Nima qilish kerak

- [ ] Maktab loyihasi mavzusini tanlang (dars jadvali, maktab yangiliklari, qiziqish klublari) va unga kerak boʻlgan besh-oltita interfeys elementini tasvirlang.
- [ ] Temani `@theme` da tasvirlang: besh soyalik brend palitra, shriftlar, radiuslar, soyalar va `success`, `warning`, `danger` maʼno tokenlari.
- [ ] Almashtirgich va tanlovni eslab qolish bilan qorongʻi rejim yasang; barcha «matn — fon» juftliklarining kontrastini tekshiring.
- [ ] shadcn/ui ni CLI orqali oʻrnating va bazani qoʻshing: `button`, `card`, `input`, `label`, `dialog`, `table`.
- [ ] shadcn/ui ustiga besh-oltita oʻz komponentingizni yozing — masalan `AppButton`, `StatCard`, `StatusBadge`, `SearchField`, `ConfirmDialog` — har biri alohida faylda.
- [ ] Vitrina sahifani yigʻing: har bir komponent barcha holatlarda (oddiy, hover, focus, disabled, xato) yorqin va qorongʻi temada.
- [ ] README yozing: tokenlar roʻyxati, har bir komponentdan qanday foydalanish, nima uchun shunday qarorlar tanlangan.
- [ ] Vitrinani joylang va uni klaviatura bilan va telefonda tekshiring.

## Tayyorlik mezonlari

- [ ] Barcha ranglar, radiuslar va soyalar tokenlardan olinadi; klasslarda tasodifiy qiymatlar yoʻq
- [ ] Besh-oltita komponent vitrinada kamida ikki marta turli holatlarda qayta ishlatiladi
- [ ] Qorongʻi rejim qayta yuklashsiz almashtiriladi va saqlanadi
- [ ] Dialog va forma klaviatura bilan boshqariladi, maydonlarda bogʻlangan yorliqlar va xatolar bor
- [ ] Vitrina joylangan, README tizimdan qanday foydalanishni tushuntiradi

## Maslahatlar

:::tip Qayerdan boshlash kerak
Tokenlardan boshlang: ularni sahifani yigʻishdan oldin yozib qoʻying. Soʻng shadcn/ui oʻzgaruvchilarini (`--primary`, `--radius`) sizning tokenlaringizga murojaat qiladigan qilib sozlang — yagona haqiqat manbai hosil boʻladi.
:::

:::warning Ehtiyot boʻling
«Har ehtimolga qarshi» deb tizimga ortiqcha komponentlarni nusxalamang. Haqiqiy ishlatiladigan besh-oltita oʻylangan element yigirmta xom elementdan qimmatroq.
:::

## Qanday topshirish kerak

Joylangan vitrina va repozitoriyaga havolani yuboring. Xabarda oʻz komponentlaringizni har birini bitta gap bilan sanab oʻting.
