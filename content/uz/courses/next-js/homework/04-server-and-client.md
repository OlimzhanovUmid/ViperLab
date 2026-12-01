---
title: "Tasodifiy eslatma: bosh sahifadagi klient komponenti"
difficulty: normal
estimate: 60
summary: "Bosh sahifada server roʻyxatidan tasodifiy eslatmani tanlaydigan va uni ochishni taklif qiladigan tugma paydo boʻladi."
---

## Vazifa

Darsda biz roʻyxat boʻyicha qidiruvni klient komponentiga chiqardik. Endi xuddi shuni oʻzingiz bosh sahifada qiling: «Tasodifiy eslatmani koʻrsatish» tugmasini qoʻshing. Maʼlumotlar serverdan keladi, tanlov brauzerda sodir boʻladi — aynan shu boʻlinishni qoʻlingiz bilan his qilish kerak.

## Nima qilish kerak

- [ ] `app/random-note.tsx` faylini yarating va birinchi qatorga `"use client"` qoʻying
- [ ] `notes` propini tasvirlang — `Note` turidagi massiv; turni `./notes/data`dan `import type` orqali ulang
- [ ] `note` holatini yarating: tanlangan eslatma yoki `null`
- [ ] «Tasodifiy eslatmani koʻrsatish» tugmasini qoʻshing; `onClick` handlerida eslatmani `Math.floor(Math.random() * notes.length)` orqali tanlang va holatga saqlang
- [ ] Eslatma tanlanganda uning sarlavhasini eslatma sahifasiga `Link` havolasi sifatida koʻrsating
- [ ] `app/page.tsx` bosh sahifasini server komponentiga aylantiring: `notes`ni maʼlumotlardan oʻqing va ularni yangi komponentga uzating
- [ ] `app/page.tsx`da hooklar ham, hodisa handlerlari ham yoʻqligiga ishonch hosil qiling

## Tayyorlik mezonlari

- [ ] Tugma bosilishidan oldin bosh sahifada eslatma sarlavhasi yoʻq, bosilgandan keyin u paydo boʻladi
- [ ] Har bir bosish sahifani qayta yuklamasdan ishlaydi, havola esa eslatma sahifasini ochadi
- [ ] `/notes`dagi roʻyxat va darsdagi qidiruv avvalgiday ishlaydi
- [ ] Terminalda va brauzer konsolida xato yoʻq

## Maslahatlar

:::tip Qayerdan boshlash kerak
Darsdagi `NotesSearch`ni andoza qilib oling. Holatni shunday eʼlon qiling: `const [note, setNote] = useState<Note | null>(null);`, manzilni esa shablon satr bilan yarating: `` `/notes/${note.id}` ``.
:::

:::warning Tez-tez uchraydigan xato
`Math.random()`ni faqat bosish handleri ichida chaqiring. Agar uni komponent render qilinayotganda chaqirsangiz, qiymat ham serverda, ham brauzerda hisoblanadi — va ular mos kelmasligi mumkin. Bizning loyihada Next.js bunday chaqiruvlarni kuzatadi va ularni aniq ishlashni talab qiladi.
:::

:::tip Qayerga qarash kerak
«Barcha eslatmalarni ochish» havolasini bosh sahifada qoldiring. Agar Next.js hookni server komponentida ishlatib boʻlmasligini aytsa, `"use client"` `random-note.tsx` faylida turishini, `page.tsx`da emasligini tekshiring.
:::

## Qanday topshirish kerak

Loyihani GitHubga push qiling va repozitoriyaga havolani hamda bosh sahifaning ikkita skrinshotini yuboring: tugma bosilishidan oldin va keyin.
