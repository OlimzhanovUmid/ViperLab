---
title: "Holat xaritasi: lokal, klient va server holati"
duration: 30
summary: "React ilovasidagi uch xil holatni ajratishni va har biri uchun toʻgʻri joyni topishni oʻrgatadi"
tags: [react, holat, useState, server maʼlumotlari]
resources:
  - type: docs
    title: "Redux: holatni qanday tashkil etish"
    url: https://redux.js.org/faq/organizing-state
    lang: en
    note: "Reduxda butun holatni saqlash kerakmi degan birinchi savoldan boshlang va interfeys holati haqidagi maslahatgacha oʻqing."
  - type: docs
    title: "TanStack Query Redux va MobX oʻrnini bosa oladimi"
    url: https://tanstack.com/query/latest/docs/framework/react/guides/does-this-replace-client-state
    lang: en
    note: "Kursning asosiy savoliga qisqa javob: server va klient holati nima uchun turli vazifalardir."
  - type: tool
    title: "JSONPlaceholder: soxta REST API"
    url: https://jsonplaceholder.typicode.com/
    lang: en
    note: "/todos roʻyxatini oching va vazifa maydonlariga qarang: userId, id, title, completed. Butun kurs shu maʼlumotlar asosida qurilgan."
---

Interfeys — maʼlumotlardan iborat funksiya: holat oʻzgardi — va React ekranni qayta chizdi. Xatolar kodda emas, undan oldin boshlanadi: maʼlumotlar oʻz oʻrniga emas, boshqa joyga qoʻyiladi, soʻng esa buni qahramonlarcha tuzatishadi. Bu darsda biz holat xaritasini chizamiz va har bir turdagi maʼlumotning oʻz xonasi boʻlgan vazifa trekerini yigʻamiz.

## Nazariya

### Holat deb nimga aytiladi

Holat — ilova ishlab turganda oʻzgarishi mumkin boʻlgan maʼlumotlar: kiritish maydonidagi matn, ochiq yorliq, serverdagi vazifalar roʻyxati. React oʻzgarishdan xabardor boʻladi va interfeysni qaytadan chizadi. Holat omborda (store) saqlanadi: bu ombor `useState` hooki, kontekst yoki kutubxonaning oʻzi taqdim etgan store boʻlishi mumkin.

### Lokal holat

Bu bitta komponent ichidagi `useState`. Bu maʼlumotlar boshqa hech kimga kerak emas: maydondagi matn, «maslahat ochiq» holati.

```tsx title="src/components/NewTodoForm.tsx"
import { useState } from "react";

export function NewTodoForm() {
  const [title, setTitle] = useState("");

  return (
    <input
      value={title}
      onChange={(event) => setTitle(event.target.value)}
      placeholder="Yangi vazifa"
    />
  );
}
```

Qoida oddiy: lokal holatdan boshlang va uni faqat boshqa komponentga kerak boʻlganda yuqoriga koʻtaring.

### Klient holati

Bunday maʼlumotlar brauzerda foydalanuvchi harakatlari natijasida paydo boʻladi va ilovaning bir nechta qismiga kerak boʻladi: vazifalar filtri, dizayn mavzusi, yon panel ochiqmi. Serverda ular yoʻq. Ular uchun Context, Zustand, Redux Toolkit va MobX oʻylab topilgan.

### Server holati

Bu tarmoq orqali keladigan maʼlumotlar: vazifalar roʻyxati, foydalanuvchi profili. Ularning uchta xususiyati bor:

- ilova ularga egalik qilmaydi — ularni faqat serverga soʻrov oʻzgartira oladi;
- ular eskiradi — boshqa bir kishi ayni shu paytda vazifani oʻchirgan boʻlishi mumkin;
- soʻrov uzoq davom etadi, qaytalanishi va muvaffaqiyatsiz tugashi mumkin.

Server holati — aslida kesh. Uni yangilash, xato boʻlganda qayta soʻrash va ikki soʻrov javoblarini aralashtirib yubormaslik kerak. Buni TanStack Query va RTK Query bajaradi.

### Tipik xatolar

1. Server maʼlumotlarini global storega yigʻadi va yuklanishni qoʻlda yozadilar — natijada barcha baglar bilan birga oʻz qoʻli bilan yasalgan kesh hosil boʻladi.
2. Butun holatni bitta umumiy obyektga koʻtaradilar — va har bir tugma bosish ilovani qayta chizadi.
3. Hosil maʼlumotlarni saqlaydilar: «qolgan vazifalar» sonini `useState`ga qoʻyadi va qayta hisoblashni unutadilar.
4. Filtrlarni server maʼlumotlari bilan birga bitta obyekt ichida saqlaydilar — va qayta soʻrov ularni bosh holatga qaytaradi.

:::note Eslab qoling
Uchta savol bering. Bu serverdan keldimi? Demak, server holati. Buni foydalanuvchi yaratdimi va u bir nechta komponentga kerakmi? Klient holati. Bitta komponentga kerakmi? Lokal holat sifatida qoldiring.
:::

## Amaliyot

Trekerni yigʻamiz: vazifalar roʻyxati JSONPlaceholderdan keladi, filtr klient holati boʻladi, hisoblagich esa hosil qiymat boʻladi.

1. Loyihani yarating va ishga tushiring.

```bash title="Terminal"
npm create vite@latest state-demo -- --template react-ts
cd state-demo
npm install
npm run dev
```

2. Turlarni tasvirlab bering — ular barcha darslarda kerak boʻladi.

```ts title="src/types.ts"
export type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

export type Filter = "all" | "active" | "done";
```

3. Server maʼlumotlari uchun hook yozing. U ataylab soddalashtirilgan: yuklanish bilan jiddiy ravishda 3-darsda shugʻullanamiz.

```ts title="src/hooks/useTodos.ts"
import { useEffect, useState } from "react";
import type { Todo } from "../types";

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=10")
      .then((response) => response.json() as Promise<Todo[]>)
      .then((data) => setTodos(data))
      .finally(() => setIsLoading(false));
  }, []);

  return { todos, isLoading };
}
```

4. Filtr komponentini qoʻshing.

```tsx title="src/components/TodoViews.tsx"
import type { Filter, Todo } from "../types";

const FILTERS: Filter[] = ["all", "active", "done"];
const FILTER_LABELS: Record<Filter, string> = {
  all: "Hammasi",
  active: "Faol",
  done: "Tugallangan",
};

export function FilterBar({
  filter,
  onChange,
}: {
  filter: Filter;
  onChange: (next: Filter) => void;
}) {
  return (
    <div>
      {FILTERS.map((item) => (
        <button key={item} disabled={item === filter} onClick={() => onChange(item)}>
          {FILTER_LABELS[item]}
        </button>
      ))}
    </div>
  );
}
```

5. Shu faylga vazifalar roʻyxatini qoʻshing.

```tsx title="src/components/TodoViews.tsx (davomi)"
export function TodoList({ todos }: { todos: Todo[] }) {
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          {todo.completed ? "[x]" : "[ ]"} {todo.title}
        </li>
      ))}
    </ul>
  );
}
```

6. `App`ni yigʻing. Filtr — ilovaning klient holati, `visibleTodos` va `leftCount` esa hosil qiymatlar, ularni saqlamaydi.

```tsx title="src/App.tsx"
import { useState } from "react";
import { FilterBar, TodoList } from "./components/TodoViews";
import { useTodos } from "./hooks/useTodos";
import type { Filter } from "./types";

export default function App() {
  const { todos, isLoading } = useTodos();
  const [filter, setFilter] = useState<Filter>("all");

  const visibleTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "done") return todo.completed;
    return true;
  });
  const leftCount = todos.filter((todo) => !todo.completed).length;

  return (
    <main>
      <h1>Vazifalar</h1>
      <FilterBar filter={filter} onChange={setFilter} />
      <p>Qoldi: {leftCount}</p>
      {isLoading ? <p>Yuklanmoqda…</p> : <TodoList todos={visibleTodos} />}
    </main>
  );
}
```

7. `npm run dev` buyrugʻi chop etgan manzildagi sahifani oching. Oʻnta vazifa koʻrinishi kerak. Tugmalar filtrni almashtiradi, hisoblagich esa faol vazifalarni faqat koʻrinadiganlar boʻyicha emas, butun roʻyxat boʻyicha sanaydi.

## Oʻz-oʻzini tekshirish

- [ ] Men server holati klient holatidan nimasi bilan farq qilishini tushuntira olaman.
- [ ] Men server holatining uchta belgisini ayta olaman va har biri uchun misol keltiraman.
- [ ] Men hosil maʼlumotlarni `useState`da saqlamayman.
- [ ] Menda filtr va hisoblagich bilan ishlaydigan treker bor.
