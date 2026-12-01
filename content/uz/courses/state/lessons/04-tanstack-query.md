---
title: "TanStack Query: oʻrnatish, QueryClientProvider va useQuery"
duration: 35
summary: "TanStack Queryni ulaymiz va oʻz qoʻlimiz bilan yozilgan hookni useQueryga almashtiramiz: kalitlar, staleTime, yuklanmoqda va xato holatlari"
tags: [tanstack query, useQuery, kesh, server holati]
resources:
  - type: docs
    title: "TanStack Query: oʻrnatish"
    url: https://tanstack.com/query/latest/docs/framework/react/installation
    lang: en
    note: "React haqidagi boʻlim: qanday paketlarni oʻrnatish va provayderni qanday ulash."
  - type: docs
    title: "TanStack Query: tez boshlash"
    url: https://tanstack.com/query/latest/docs/framework/react/quick-start
    lang: en
    note: "Butun boʻlim: provayder va soʻrov bilan minimal ilova."
  - type: docs
    title: "TanStack Query: soʻrov kalitlari"
    url: https://tanstack.com/query/latest/docs/framework/react/guides/query-keys
    lang: en
    note: "Dastlabki ikki boʻlim: kalit qanday tuzilgan va unda soʻrov bogʻliq boʻlgan hamma narsa nima uchun boʻlishi kerak."
  - type: docs
    title: "useQuery: qoʻllanma"
    url: https://tanstack.com/query/latest/docs/framework/react/reference/useQuery
    lang: en
    note: "Qaytariladigan maydonlar roʻyxati: data, error, isPending, isError, isSuccess, isFetching."
---

Oʻtgan darsda biz yuklash hookini qoʻlda yozdik va ish koʻpligiga ishonch hosil qildik. TanStack Queryni ulaymiz — u xuddi shu ishni va undan ham koʻpini bajaradi: kesh, bekor qilish, qayta urinishlar, yorliqqa qaytganda yangilash. Bizning vazifamiz — soʻrovni toʻgʻri tasvirlash va uning holatlarini ekranda koʻrsatish.

## Nazariya

### Kutubxona nimalardan iborat

- `QueryClient` — kesh uchun store (ombor). Butun ilova uchun bitta dona.
- `QueryClientProvider` — klientni Contextga qoʻyadi, hooklar undan foydalana olishi uchun.
- `useQuery` — keshning bitta boʻlagiga obuna boʻladi va maʼlumotlar yoʻq boʻlsa yoki eskirgan boʻlsa soʻrovni ishga tushiradi.

Kutubxona sizning serveringiz haqida hech narsa bilmaydi: nima va qanday soʻrashni siz tasvirlaysiz. U javoblarni saqlash, yangilash va komponentlar obunasiga javob beradi. Shuning uchun birinchi qadam har doim bir xil — `main.tsx`da provayder, — oʻzgaradigan faqat kalitlar va sozlamalarga ega hooklar. 3-dars bilan solishtiring: u yerda kesh, bekor qilish va urinishlar hisoblagichini biz qoʻlda yozgan edik, bu yerda ular allaqachon mavjud. Amaliyot davomida faqat soʻrovlarni tasvirlash va ularning holatlarini koʻrsatish qoladi.

### queryKey — keshdagi manzil

Kalit — bir maʼlumotlarni boshqalaridan ajratib turadigan massiv: `["todos", userId]`. Kalit boʻyicha kutubxona keshni topadi, bir xil soʻrovlarni bittaga birlashtiradi va keyin eskirganlarini bekor qiladi. Qoida bitta: soʻrov bogʻliq boʻlgan hamma narsa kalitda boʻlishi kerak. `userId`ni unutsangiz — birinchi foydalanuvchining roʻyxati ikkinchi foydalanuvchiga koʻrinadi.

### staleTime — maʼlumotlar qancha vaqt yangi deb hisoblanadi

Standart holatda kesh olingandan soʻng darhol eskiradi. `staleTime: 30_000` degani: oʻttiz soniya maʼlumotlarni soʻrovsiz koʻrsatish mumkin. Eskirgan maʼlumotlar ham darhol koʻrsatiladi, lekin parallel ravishda fonda soʻrov ketadi — foydalanuvchi boʻsh ekranga qaramaydi.

### Soʻrov holatlari

`isPending` — maʼlumotlar hali yoʻq, birinchi yuklanish davom etmoqda. `isError` — soʻrov muvaffaqiyatsiz tugadi, tavsifi `error.message`da yotadi. `isSuccess` — maʼlumotlar `data`da yotadi.

```tsx title="Uchta holat"
const query = useQuery({
  queryKey: ["todos", userId],
  queryFn: ({ signal }) => fetchTodos(userId, signal),
  staleTime: 30_000,
});

if (query.isPending) return <p>Yuklanmoqda…</p>;
if (query.isError) return <p>Xato: {query.error.message}</p>;
return <TodoList todos={query.data} />;
```

:::note Eslab qoling
`isPending`, `isError` va `isSuccess` bir-birini istisno qiladi — ketma-ket uchta shart yetarli. `isFetching` esa `isSuccess` bilan bir vaqtda toʻgʻri boʻlishi mumkin: maʼlumotlar allaqachon koʻrsatilgan, fonda yangilash esa hali davom etmoqda.
:::

## Amaliyot

1. Paketni oʻrnating.

```bash title="Terminal"
npm install @tanstack/react-query
```

2. Provayderni ulang. Klient bir marta, komponent tashqarisida yaratiladi.

```tsx title="src/main.tsx"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
);
```

3. Yuklash hooki qisqarroq boʻldi. Signal `fetch`ga uzatiladi, shunda kutubxona soʻrovni bekor qila oladi.

```ts title="src/hooks/useTodos.ts"
import { useQuery } from "@tanstack/react-query";
import { fetchTodos } from "../api/todos";

export function useTodos(userId: number) {
  return useQuery({
    queryKey: ["todos", userId],
    queryFn: ({ signal }) => fetchTodos(userId, signal),
    staleTime: 30_000,
  });
}
```

4. Statistika komponentini yarating. U xuddi shu hookdan foydalanadi, demak xuddi shu kalitdan.

```tsx title="src/components/TodoStats.tsx"
import { useTodos } from "../hooks/useTodos";

export function TodoStats({ userId }: { userId: number }) {
  const query = useTodos(userId);
  const doneCount = query.data?.filter((todo) => todo.completed).length ?? 0;

  return <p>Bajarildi: {doneCount}</p>;
}
```

5. `App`ni yigʻing.

```tsx title="src/App.tsx"
import { useState } from "react";
import { TodoList } from "./components/TodoViews";
import { TodoStats } from "./components/TodoStats";
import { UserPicker } from "./components/UserPicker";
import { useTodos } from "./hooks/useTodos";

export default function App() {
  const [userId, setUserId] = useState(1);
  const query = useTodos(userId);

  return (
    <main>
      <h1>Vazifalar</h1>
      <UserPicker userId={userId} onChange={setUserId} />
      {query.isPending && <p>Yuklanmoqda…</p>}
      {query.isError && <p>Xato: {query.error.message}</p>}
      {query.isSuccess && (
        <>
          <TodoStats userId={userId} />
          <TodoList todos={query.data} />
        </>
      )}
    </main>
  );
}
```

6. DevToolsda Network yorligʻini oching. Birinchi foydalanuvchining vazifalariga soʻrov bitta boʻlishi kerak, garchi hookni ikki komponent chaqirsa ham. 1ga, soʻng 2ga oʻtiring va oʻttiz soniya ichida 1ga qayting: qaytganda yangi soʻrov boʻlmaydi.

7. Foydalanuvchi almashtirilganda roʻyxat yoʻqolishidan noroziysizmi? `keepPreviousData`ni `@tanstack/react-query`dan import qilib, `useQuery`ga `placeholderData: keepPreviousData` qatorini qoʻshing. Soʻrov davom etguncha avvalgi roʻyxat ekranda qoladi.

## Oʻz-oʻzini tekshirish

- [ ] Men `queryKey` nima uchun kerakligini va unda bogʻliqlikni unutish nima oqibatga olib kelishini tushuntiraman.
- [ ] Men `staleTime` soʻrovlar soniga qanday taʼsir qilishini bilaman.
- [ ] Men yuklanmoqda va xato holatlarini `isPending` va `isError` orqali koʻrsataman.
- [ ] Men Networkda bitta kalitli ikki komponent bitta soʻrov yuborishini koʻrdim.
