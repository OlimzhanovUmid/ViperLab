---
title: "Reminderlar: ikkinchi maʼlumotlar manbai"
difficulty: normal
estimate: 75
summary: "Bosh sahifada ikkita hisoblagich parallel yuklanadi, roʻyxat sahifasida esa reminderlar eslatmalardan keyin keladi."
---

## Vazifa

Darsda eslatmalar async yuklanishni, «Boshqa eslatmalar» bloki esa qolganlaridan keyin kelishni oʻrgandi. Ikkinchi maʼlumotlar manbai — reminderlarni — qoʻshing va ikkala usulni oʻzingiz qoʻllang: bosh sahifada `Promise.all`, roʻyxat sahifasida `<Suspense>`.

## Nima qilish kerak

- [ ] `app/notes/data.ts`ga `id` va `text` maydonli `Reminder` turini, uchta reminderdan iborat massivni va ikki soniya kechikishli async `getReminders()` funksiyasini qoʻshing — `getNotes()` andozasi boʻyicha
- [ ] `app/page.tsx` bosh sahifasini async qiling va unda eslatmalar soni bilan reminderlar sonini yuklang
- [ ] Ikkala soʻrovni `Promise.all` orqali parallel ishga tushiring va sarlavha ostida ikkita sonni koʻrsating
- [ ] `app/notes/reminders.tsx` server komponentini yarating: u `getReminders()`ni kutadi va reminderlar roʻyxatini chizadi
- [ ] Uni `/notes`da eslatmalar roʻyxati ostida, «Reminderlar yuklanmoqda…» zaxira matni bilan `<Suspense>` ichida koʻrsating
- [ ] Tartibni tekshiring: eslatmalar va qidiruv darhol koʻrinadi, reminderlar ikki soniyadan keyin paydo boʻladi

## Tayyorlik mezonlari

- [ ] Bosh sahifada ikkita son koʻrsatilgan va ular eslatmalar va reminderlar soniga mos keladi
- [ ] `/notes`da eslatmalar roʻyxati reminderlar blokidan oldin paydo boʻladi, yuqori qism miltillamaydi
- [ ] Bosh sahifa kodida soʻrovlar ketma-ket ikki `await` bilan emas, `Promise.all` orqali ishga tushirilgan
- [ ] Terminalda va brauzer konsolida xato yoʻq

## Maslahatlar

:::tip Qayerdan boshlash kerak
`getNotes()`ni andoza qilib oling. Bosh sahifa uchun alohida `async`-hisoblagich komponentini yarating va unda maʼlumotlarni `const [notes, reminders] = await Promise.all([getNotes(), getReminders()]);` qatori bilan yuklang — shunda komponent faqat eng sekin soʻrovni kutadi.
:::

:::warning Tez-tez uchraydigan xato
`await`li komponent `<Suspense>` chegarasi ichida boʻlishi kerak. `/notes` uchun uni `loading.tsx` beradi, bosh sahifada esa `<Suspense>`ni oʻzingiz yozishga toʻgʻri keladi — aks holda Next.js chegarani talab qiladi.
:::

:::tip Qayerga qarash kerak
Farqga eʼtibor bering: `Promise.all` eng sekin soʻrovni kutadi va hamma narsani darhol koʻrsatadi, `<Suspense>` esa sekin yuklanayotganda tezkorni darhol chiqarib yuboradi.
:::

## Qanday topshirish kerak

Loyihani GitHubga push qiling va repozitoriyaga havolani, bosh sahifa skrinshotini va reminderlar eslatmalardan keyin paydo boʻlishini koʻrsatuvchi qisqa ekran yozuvini yuboring.
