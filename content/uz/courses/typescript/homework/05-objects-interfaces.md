---
title: "Interfeyslar asosida odatlar trekeri"
difficulty: normal
estimate: 75
summary: "Odat va uning statistikasini interfeyslar bilan tasvirlaysiz, filtr funksiya qoʻshasiz va roʻyxatni sahifaga chiqarasiz."
---

## Vazifa

Yangi sohada — odatlar trekerida obyektlarni tasvirlashni mashq qiling. `extends` orqali bogʻlangan ikkita interfeys, massiv va filtr funksiyasi uchun taxalluslar va turlashtirilgan proplarli komponent kerak. Shu bilan birga `readonly` va ixtiyoriy xususiyatlar qanday ishlashini tekshirasiz.

## Nima qilish kerak

- [ ] `src/types.ts` faylini `interface Habit` bilan yarating: `readonly id: string`, `name: string`, `description?: string`, `readonly createdAt: number`, `streak: number`.
- [ ] `completedToday: boolean` va `successRate: number` maydonli `interface HabitStats extends Habit` eʼlon qiling.
- [ ] `type HabitList = Habit[]` va `type HabitFilter = (habit: Habit) => boolean` taxalluslarini qoʻshing.
- [ ] `src/habits.ts` faylini toʻrtta odatdan iborat massiv va `filterHabits(list: HabitList, filter: HabitFilter): HabitList` funksiyasi bilan yarating.
- [ ] Yangi massiv qaytaradigan va dastlabki obyektlarni oʻzgartirmasdan `streak`ni bittaga oshiradigan `completeHabit(list: HabitList, id: string): HabitList` yozing.
- [ ] `{ habit: Habit; onDone: (id: string) => void }` proplarli `HabitCard` komponentini yarating va roʻyxatni `App.tsx`da chiqaring.
- [ ] TS2353, TS2741 va TS2588 xatolarini keltirib chiqaring, xabarlarni oʻqing va kodni tuzating.

## Tayyorlik mezonlari

- [ ] `npm run typecheck` xato chiqarmaydi.
- [ ] Turlar `types.ts`da joylashgan va `import type` orqali import qilinadi.
- [ ] Odatning `id` yoki `createdAt` maydonini oʻzgartirishga urinish kompilyator xatosini beradi.
- [ ] Sahifada odatlar roʻyxati; «Belgilash» tugmasi seriya hisoblagichini oshiradi.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Dastlabki obyektlarni oʻzgartirmasdan yangi seriya — bu `list.map((habit) => habit.id === id ? { ...habit, streak: habit.streak + 1 } : habit)`. Roʻyxat holatini `useState<HabitList>`da saqlang.
:::

:::note Eslab qoling
TS2353 faqat obyekt literal bilan yaratilganda paydo boʻladi. Agar oʻzgaruvchi uzatilsa, ortiqcha xususiyatlar tekshirilmaydi: shu tarzda TypeScript tor tur kutilayotgan joyga kengroq obyektlarni uzatishga ruxsat beradi.
:::

## Qanday topshirish kerak

Loyihani joylang va sahifa va repozitoriy havolalarini, shuningdek siz keltirib chiqargan uchta xato matnini yuboring.
