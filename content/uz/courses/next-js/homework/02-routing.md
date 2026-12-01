---
title: "Eslatma kategoriyalari: yana bir ichki marshrut"
difficulty: normal
estimate: 60
summary: "«Kategoriyalar» boʻlimi: kategoriyalar roʻyxati va bitta kategoriyaning eslatmalari sahifasi."
---

## Vazifa

Darsda har bir eslatma oʻz manzilini oldi. Endi eslatmalarni kategoriyalarga ajratamiz: `/categories` sahifasini va bitta kategoriyaning eslatmalari yotgan ichki `/categories/[name]` sahifasini qilamiz. Shunday qilib siz darsdagi yoʻlni — papkadan dinamik segmentgacha — boshqa maʼlumotlar bilan oʻzingiz bosib oʻtasiz.

## Nima qilish kerak

- [ ] `Note` turiga `category` maydonini qoʻshing va har bir eslatmada toʻldiring, masalan `ideas`, `school`, `lists`
- [ ] `app/notes/data.ts`ga «lotin identifikatori, oʻzbekcha nom» juftliklaridan iborat `categories` massivini va bitta kategoriyaning eslatmalarini qaytaruvchi funksiyani qoʻshing
- [ ] `/categories` sahifasini yarating: kategoriyalar roʻyxati, har biri — oʻz sahifasiga `Link` havolasi
- [ ] `app/categories/[name]` papkasini va unda `page.tsx` faylini yarating
- [ ] Kategoriya eslatmalari sahifasini 2-dars andozasi boʻyicha yarating: tashqi komponent `<Suspense>` bilan, ichkisi — `async` va `params`ni kutadi
- [ ] Bunday nomli kategoriya boʻlmasa, `notFound()`ni chaqiring
- [ ] Bosh sahifaga «Kategoriyalar» havolasini qoʻshing

## Tayyorlik mezonlari

- [ ] `/categories` uchta kategoriyadan iborat roʻyxatni ochadi
- [ ] `/categories/ideas` faqat `ideas` kategoriyasining eslatmalarini koʻrsatadi va har biri oʻz sahifasiga olib boradi
- [ ] `/categories/unknown` 404 sahifasini koʻrsatadi
- [ ] Toʻgʻridan-toʻgʻri manzil va havola orqali oʻtish bir xil ishlaydi, terminalda xato yoʻq

## Maslahatlar

:::tip Qayerdan boshlash kerak
`categories` — `{ id, title }` koʻrinishidagi obyektlar massivi, qidiruv funksiyasi esa — `notes.filter((note) => note.category === id)` boʻlsin.
:::

:::warning Tez-tez uchraydigan xato
Manzillarda lotin yozuvidan foydalaning: `/categories/ideas`. Oʻzbekcha nomni («Gʻoyalar») maʼlumotlarda saqlang va sahifada koʻrsating.
:::

:::tip Qayerga qarash kerak
`[name]` papkasida `params` propi `{ name }`ni beradi. Eslatma maʼlumotlari `app/notes/data.ts`da yotadi: yangi sahifadan ularga yoʻl — `../../notes/data`.
:::

## Qanday topshirish kerak

Loyihani GitHubga push qiling va repozitoriyaga havolani hamda `/categories` va `/categories/ideas` sahifalarining skrinshotlarini yuboring.
