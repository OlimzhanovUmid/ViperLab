---
title: "Statusli vazifalar: birlashmalar va toraytirish"
difficulty: normal
estimate: 75
summary: "Vazifalarning statuslari va filtrlarini birlashmalar bilan tasvirlaysiz, predikat funksiyali parser yozasiz va roʻyxatni sahifada koʻrsatasiz."
---

## Vazifa

Vazifalar roʻyxati — birlashmalar uchun qulay maydoncha: vazifaning uch variantdan iborat statusi bor, muddat boʻlmasligi mumkin, filtr esa uch xil boʻladi. Barchasini turlar bilan tasvirlang va kompilyator hech bir variant qayta ishlanmasdan qolmasligini kuzatib borishiga erishing.

## Nima qilish kerak

- [ ] `src/types.ts` faylini `type TaskStatus = "todo" | "doing" | "done"` va `type Task = { id: string; title: string; status: TaskStatus; due: string | null }` bilan yarating.
- [ ] Filtrni tasvirlang: `type Filter = { kind: "all" } | { kind: "status"; status: TaskStatus } | { kind: "search"; query: string }`.
- [ ] `filter.kind` boʻyicha `switch` va `never` orqali toʻliqlik tekshiruvi bilan `matches(task: Task, filter: Filter): boolean` yozing.
- [ ] `deadlineLabel(due: string | null): string` qoʻshing: `null` uchun — «Muddatsiz», aks holda formatlangan sana.
- [ ] `isTask(value: unknown): value is Task` va `parseTasks(json: string): Task[]` yozing.
- [ ] `App.tsx`da JSON satridan vazifalarni, buzilgan yozuvlarni olib tashlab, chiqaring va har biri uchun muddat yozuvini koʻrsating.
- [ ] `Filter`ga `switch`da qayta ishlanmaydigan toʻrtinchi variant qoʻshing va TS2322 paydo boʻlishiga ishonch hosil qiling.

## Tayyorlik mezonlari

- [ ] `npm run typecheck` xato chiqarmaydi.
- [ ] `matches`da filtrning barcha variantlari qayta ishlangan, `never` orqali tekshiruv oʻz joyida.
- [ ] JSONdagi buzilgan yozuv sahifaga tushmaydi va ilovani ishdan chiqarmaydi.
- [ ] Sahifada statuslari va muddatlari bilan vazifalar roʻyxati.

## Maslahatlar

:::tip Qayerdan boshlash kerak
`isTask`da avval obyekt boʻlmagan hamma narsani olib tashlang: `typeof value !== "object" || value === null`. Soʻng qiymatni `Record<string, unknown>` turiga keltiring va maydonlar turini, statusni esa uchta qiymatning har biri bilan solishtirish orqali tekshiring.
:::

:::warning Ehtiyot boʻling
`JSON.parse(json) as Task[]` deb yozmang: tur keltirish maʼlumotlarni tekshirmaydi. Yagona ishonchli yoʻl — predikat funksiya.
:::

## Qanday topshirish kerak

Loyihani joylang va sahifa va repozitoriy havolalarini, shuningdek yangi variant qayta ishlanmaganda paydo boʻlgan TS2322 xato matnini yuboring.
