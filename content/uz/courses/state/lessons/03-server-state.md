---
title: "Server holati: fetchni useEffectda chaqirish — bu faqat boshlanish"
duration: 40
summary: "Maʼlumotlarni yuklash hookini oʻz qoʻlimiz bilan yozamiz va unda poygalarni, ortiqcha soʻrovlarni, eskirish va qayta urinishlarni topamiz"
tags: [react, useEffect, fetch, server holati]
resources:
  - type: docs
    title: "TanStack Query: muhim standart sozlamalar"
    url: https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults
    lang: en
    note: "Kutubxona avtomatik ravishda bajaradigan ishlar roʻyxati: qayta urinishlar, fokusda yangilash, eskirish. Bu bizning darsimiz rejasi."
  - type: docs
    title: "TanStack Query: soʻrovlar"
    url: https://tanstack.com/query/latest/docs/framework/react/guides/queries
    lang: en
    note: "Soʻrov hooki qoʻshimcha sozlamalarsiz qanday holatlar va xulq-atvor variantlarini berishiga qarang va uni biz qoʻlda yozganlarimiz bilan solishtiring."
  - type: docs
    title: "TanStack Query: keshlash misollari"
    url: https://tanstack.com/query/latest/docs/framework/react/guides/caching
    lang: en
    note: "staleTime va ikki komponent ishlatadigan soʻrov misollari."
---

`useEffect` ichidagi `fetch` — hamma shu yerdan boshlaydi. Effekt ishladi, javob keldi, `setState` chaqirildi — goʻyoki ishlayapti. Foydalanuvchi tez bosishni boshlamaguncha, tarmoq oʻzgamaguncha va xuddi shu maʼlumotlar ikkinchi komponentga kerak boʻlmaguncha ishlaydi. Bu darsda biz yuklash hookini haqiqatan yozamiz va oʻz qoʻli bilan yasalgan kesh qancha turishini hisoblab koʻramiz.

## Nazariya

### Tanish kodning toʻrtta muammosi

```tsx title="Tanish boʻlakcha"
useEffect(() => {
  fetch(url)
    .then((response) => response.json())
    .then((data) => setTodos(data));
}, [url]);
```

- Holatlar yoʻq: foydalanuvchi na yuklanishni, na xatoni koʻradi.
- Bekor qilish yoʻq: eskirgan soʻrovning javobi yangi javobni qayta yozib yuborishi mumkin.
- Kesh yoʻq: komponentning har bir mount boʻlishi — yangi soʻrov.
- Qayta urinishlar yoʻq: muvaffaqiyatsiz soʻrov qaytalanmaydi, maʼlumotlar esa hech qachon yangilanmaydi.

### Soʻrovlar poygasi

Foydalanuvchi «Foydalanuvchi 1»ni, undan soʻng «Foydalanuvchi 2»ni bosdi. Agar birinchi soʻrovning javobi ikkinchisidan keyin kelsa, «Foydalanuvchi 2» sarlavhasi ostida boshqaning roʻyxati koʻrinadi. Gʻolib boʻladigan eng soʻnggi soʻrov emas, balki eng tez kelgan javob. Muammo bekor qilish bilan hal qilinadi: yangi soʻrovdan oldin eski soʻrov `AbortController` orqali uziladi va uning javobi shunchaki eʼtiborga olinmaydi.

### Kesh va eskirish

Kesh — saqlangan javob. Roʻyxati allaqachon yuklangan foydalanuvchiga qaytganda maʼlumotlar bir zumda koʻrsatiladi. Keshning har bir elementida yangilik mavjud: yangi maʼlumotlar serverdan soʻramasdan koʻrsatiladi, eskirganlari koʻrsatiladi va darhol yangilanadi. Maʼlumotlarni qancha vaqt yangi deb hisoblashni siz hal qilasiz: valyuta kurslari uchun bir daqiqa ham koʻp, davlatlar roʻyxati uchun bir soat yetarli. Bizning hookimiz soddiyroq ish tutadi: siz «Yangilash»ni bosmaguncha maʼlumotlar abadiy deb hisoblanadi.

### Soʻrovlarning qaytalishi

Qaytalarning uch turi bor va uchalasi ham foydali:

- birlashtirish: ikki komponent bir xil narsani soʻraydi — bitta soʻrov ketadi;
- qayta urinish: tarmoq uzilib qoldi — soʻrov oʻzi qaytalanadi;
- yangilash: yorliqqa qaytganda, tarmoqqa ulanganda, taymer boʻyicha.

:::warning Ehtiyot boʻling
`fetch` bilan `useEffect` — bir-ikki soʻrovli kichik loyiha uchun normal yechim. Lekin yuqoridagi roʻyxatdagi har bir bandni oʻzingiz yozishingiz va tekshirishingiz kerak boʻladi. Keyingi darsda buni kutubxona bajaradi.
:::

## Amaliyot

`useTodos(userId)` hookini yozamiz: holatlar, bekor qilish, kesh va qayta urinish tugmasi.

1. Soʻrovni `api` moduliga chiqaring — u kurs oxirigacha biz bilan qoladi.

```ts title="src/api/todos.ts"
import type { Todo } from "../types";

export async function fetchTodos(
  userId: number,
  signal?: AbortSignal,
): Promise<Todo[]> {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/todos?userId=" + userId,
    { signal },
  );
  if (!response.ok) {
    throw new Error("Soʻrov xatosi: " + response.status);
  }
  return (await response.json()) as Todo[];
}
```

2. Hookning birinchi versiyasi — yuklanmoqda va xato holatlari.

```ts title="src/hooks/useTodos.ts"
import { useEffect, useState } from "react";
import { fetchTodos } from "../api/todos";
import type { Todo } from "../types";

export function useTodos(userId: number) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setIsLoading(true);
    setError(null);
    fetchTodos(userId)
      .then((data) => setTodos(data))
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "Nimadir notoʻgʻri ketdi");
      })
      .finally(() => setIsLoading(false));
  }, [userId]);

  return { todos, isLoading, error };
}
```

3. Poygani ushlang: DevToolsda Slow 3G tarmoqni sekinlashtirish rejimini yoqing va «Foydalanuvchi 1»ni, soʻng «Foydalanuvchi 2»ni tez bosing.

4. Faylni butunlay almashtiring: kesh, bekor qilish va urinishlar hisoblagichini qoʻshamiz.

```ts title="src/hooks/useTodos.ts"
import { useCallback, useEffect, useState } from "react";
import { fetchTodos } from "../api/todos";
import type { Todo } from "../types";

const cache = new Map<number, Todo[]>();

export function useTodos(userId: number) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const cached = cache.get(userId);
    if (cached !== undefined) {
      setTodos(cached);
      setIsLoading(false);
    } else {
      setTodos([]);
      setIsLoading(true);
    }
    setError(null);
```

5. Effektning ikkinchi yarmi va hookning qiymat qaytarish qismini davom ettirib yozing.

```ts title="src/hooks/useTodos.ts (davomi)"
    const controller = new AbortController();
    fetchTodos(userId, controller.signal)
      .then((data) => {
        cache.set(userId, data);
        setTodos(data);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : "Nimadir notoʻgʻri ketdi");
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [userId, attempt]);

  const refetch = useCallback(() => setAttempt((count) => count + 1), []);

  return { todos, isLoading, error, refetch };
}
```

6. Foydalanuvchi tanlovini qoʻshing.

```tsx title="src/components/UserPicker.tsx"
const USERS = [1, 2, 3];

export function UserPicker({
  userId,
  onChange,
}: {
  userId: number;
  onChange: (next: number) => void;
}) {
  return (
    <div>
      {USERS.map((id) => (
        <button key={id} disabled={id === userId} onClick={() => onChange(id)}>
          Foydalanuvchi {id}
        </button>
      ))}
    </div>
  );
}
```

7. `App`ni yigʻing.

```tsx title="src/App.tsx"
import { useState } from "react";
import { TodoList } from "./components/TodoViews";
import { UserPicker } from "./components/UserPicker";
import { useTodos } from "./hooks/useTodos";

export default function App() {
  const [userId, setUserId] = useState(1);
  const { todos, isLoading, error, refetch } = useTodos(userId);

  return (
    <main>
      <h1>{userId}-foydalanuvchining vazifalari</h1>
      <UserPicker userId={userId} onChange={setUserId} />
      {isLoading && <p>Yuklanmoqda…</p>}
      {error && (
        <p>
          {error} <button onClick={refetch}>Qayta urinish</button>
        </p>
      )}
      {!isLoading && !error && <TodoList todos={todos} />}
    </main>
  );
}
```

8. Oʻzingizni tekshiring. Foydalanuvchilarni u yon-bu yonga almashtiring: ikkinchi marta roʻyxat soʻrovsiz paydo boʻladi. Slow 3Gni yoqing va 1 va 2ni tez bosing — roʻyxat har doim sarlavhaga mos keladi. Tarmoqni oʻchiring va «Qayta urinish»ni bosing.

Bizning hookimiz toʻrtta ishni biladi. Xato boʻlganda qayta urinishlar, oyna fokusida yangilash va bir xil soʻrovlarni birlashtirish esa kadrdan tashqarida qoldi. Keyingi darsda kutubxona ularni tayyor koʻrinishda beradi.

## Oʻz-oʻzini tekshirish

- [ ] Men `useEffect` ichidagi `fetch`ning toʻrtta muammosini ayta olaman.
- [ ] Men soʻrovlar poygasi nima ekanligini tushuntiraman va soʻrovni `AbortController` orqali bekor qilaman.
- [ ] Men kesh yaratdim va Networkda qayta soʻrov ketmasligini koʻrdim.
- [ ] Men hookimga kutubxona darajasiga yetish uchun nima yetishmasligini sanab bera olaman.
