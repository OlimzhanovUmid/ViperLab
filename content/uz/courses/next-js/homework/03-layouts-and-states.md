---
title: "Eslatmalar arxivi: oʻz maketi va holat sahifalari"
difficulty: normal
estimate: 75
summary: "Oʻz yuqori qismi, zaxira ekrani va 404 sahifasi bilan «Arxiv» boʻlimi, shuningdek butun sayt uchun umumiy 404 sahifasi."
---

## Vazifa

Darsda biz eslatmalar boʻlimini bezadik: yuqori qism, yuklash, 404 va xato oʻrnini bosuvchi sahifa. Xuddi shuni «Arxiv» boʻlimi uchun qiling — u yerga eski eslatmalar koʻchadi. Birga ilovada yoʻq manzillar uchun umumiy 404 sahifasini ham qoʻshing.

## Nima qilish kerak

- [ ] `app/notes/data.ts`ga ikki eslatmadan iborat `archivedNotes` massivini va `id` boʻyicha qidiruv uchun `getArchivedNote` funksiyasini qoʻshing
- [ ] Arxiv eslatmalari roʻyxati bilan `/archive` sahifasini yarating
- [ ] `app/archive/layout.tsx`ni yarating: `/notes`ga «Barcha eslatmalar» havolali «Arxiv» yuqori qismi
- [ ] `app/archive/loading.tsx`ni «Arxiv ochilmoqda…» matni bilan yarating
- [ ] `app/archive/[id]` papkasini va arxiv eslatmasi sahifasini yarating; `params`ni darsdagi soddalashtirilgan variantdagidek oʻqing
- [ ] `app/archive/not-found.tsx`ni «Arxivda bunday eslatma yoʻq» matni va arxivga havola bilan yarating
- [ ] `app/not-found.tsx`ni yarating — bosh sahifaga havolali umumiy 404 sahifasi

## Tayyorlik mezonlari

- [ ] «Arxiv» yuqori qismi `/archive`da va istalgan arxiv eslatmasi sahifasida bor, `/notes`da va bosh sahifada esa yoʻq
- [ ] Mavjud boʻlmagan eslatma manzili, masalan `/archive/99`, arxivning 404 sahifasini, `/qwerty` esa umumiy 404 sahifasini koʻrsatadi
- [ ] Eslatmalar roʻyxati va eslatma sahifalari avvalgiday ishlaydi, terminalda xato yoʻq

## Maslahatlar

:::tip Qayerdan boshlash kerak
Arxiv eslatmasi sahifasi `app/notes/[id]/page.tsx`ni deyarli takrorlaydi — faqat qidiruv funksiyasi bilan farq qiladi. Maʼlumotlarga yoʻl: `app/archive/page.tsx`dan — `../notes/data`, `app/archive/[id]/page.tsx`dan — `../../notes/data`.
:::

:::warning Tez-tez uchraydigan xato
`loading.tsx` va `not-found.tsx` oʻz papkasiga va barcha ichki papkalarga taʼsir qiladi: ularni `app/archive`ga bir marta qoʻying. Butun sayt uchun `not-found.tsx`ni esa `app` ildiziga qoʻyishadi.
:::

:::tip Qayerga qarash kerak
«Arxiv ochilmoqda…» matnini koʻrish uchun eslatma sahifasini darsdagidek ikki soniyaga sekinlashtiring. Yuqori qism bu payt oʻz joyida qolishi kerak.
:::

## Qanday topshirish kerak

Loyihani GitHubga push qiling va repozitoriyaga havolani hamda toʻrtta skrinshotni yuboring: `/archive`, arxiv eslatmasi, `/archive/99` va `/qwerty`.
