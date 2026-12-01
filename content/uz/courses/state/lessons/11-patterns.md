---
title: "Naqshlar: normalizatsiya, server bilan ishlaydigan shakllar, optimistik yangilanishlar"
duration: 40
summary: "Loyihadan loyihaga takrorlanadigan usullarni koʻrib chiqamiz: normalizatsiyalangan kesh, mutatsiyalar bilan shakllar va aniq invalidatsiya"
tags: [naqshlar, normalizatsiya, shakllar, invalidatsiya]
resources:
  - type: docs
    title: "TanStack Query: optimistik yangilanishlar"
    url: https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates
    lang: en
    note: "Bitta vazifa bilan misol va oxiridagi maslahat: optimistik yangilanish oʻzini oqlamaydigan va javobni kutish osonroq boʻlgan holatlar."
  - type: docs
    title: "Redux: hosil maʼlumotlar va selektorlar"
    url: https://redux.js.org/usage/deriving-data-selectors
    lang: en
    note: "Selektorlar natijalarini eslab qolish boʻlimlari: selektor massiv qaytarsa bu nima uchun kerak."
  - type: docs
    title: "Redux: holatni qanday tashkil qilish"
    url: https://redux.js.org/faq/organizing-state
    lang: en
    note: "Ichma-ich va bogʻliq maʼlumotlar haqidagi javob: nima uchun roʻyxatlar identifikator boʻyicha lugʻat shaklida saqlanadi."
  - type: docs
    title: "TanStack Query: kesh invalidatsiyasi"
    url: https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation
    lang: en
    note: "Soʻrov kalit bilan qanday moslashtiriladi: aniq va umumiy invalidatsiya oʻrtasidagi farq."
---

Vositalar oʻrganildi. Endi kutubxona tanlovi emas, loyihadan loyihaga takrorlanadigan usullar muhim. Bu darsda toʻrttasini koʻrib chiqamiz: roʻyxatlarni qulay qidirish uchun qanday saqlash, shakllarni qanday yuborish, oʻzgarishlarni qachon darhol koʻrsatish va keshni butun maydon boʻyicha emas, aniq yangilash.

## Nazariya

### Normalizatsiya

Vazifalar massivi chiqarish uchun qulay, qidirish uchun noqulay: bitta vazifani topish uchun roʻyxatni tekshirib chiqishga toʻgʻri keladi. Normalizatsiya — oʻsha maʼlumotlarni boshqacha saqlash: `byId` lugʻati va `ids` massivi. Qidirish bir zumda boʻladi, bitta vazifa esa bir nechta joyda takrorlanmaydi.

```ts title="Bitta maʼlumotning ikki shakli"
type TodoArray = Todo[]; // serverdan kelganidek

type TodosMap = {
  // saqlash uchun qulay koʻrinishda
  byId: Record<number, Todo>;
  ids: number[];
};
```

TanStack Queryda bu ishda `select` yordam beradi: u keshga tegmasdan chiqishdagi maʼlumotlarni oʻzgartiradi va faqat maʼlumotlar oʻzgarganda qayta hisoblanadi.

### Shakllar va server

Shakl holati — klient holati: kiritilgan matn faqat shaklning oʻziga kerak. Yuborish — mutatsiya. Sxema bir xil:

- `useState` ustidagi boshqariladigan maydonlar;
- `useMutation` shaklni yuboradi, `isPending` tugmani bloklaydi;
- muvaffaqiyatdan soʻng maydonlar tozalanadi, xatodan soʻng esa qayta termaslik uchun qoladi.

Soʻrov faqat shakl yuborilganda ketadi, har bir klavish bosilganda emas. Amaliyotda bu tugmadan koʻrinadi: maydonda faqat probellar turguncha u nofaol. Dars misollari TanStack Queryda, lekin normalizatsiya va shakllar bilan ishlash har qanday vositada bir xil.

### Optimistik yangilanishlar: qachon va qanday orqaga qaytarish bilan

Optimistik yangilanish action oddiy va uni bekor qilish oson boʻlganda oʻrinli: belgi, layk, roʻyxatdan oʻchirish. Agar operatsiya serverda hodisalar zanjirini ishga tushirsa — toʻlov, xat yuborish, — javobni kuting. `onError`dagi orqaga qaytarish har doim majburiy: aks holda interfeys foydalanuvchiga yolgʻon aytadi.

### Invalidatsiya: aniq yoki umumiy

| Nima oʻzgardi | Nimani invalidatsiya qilish |
| --- | --- |
| Bitta vazifa, ekranda faqat uning roʻyxati | `["todos", userId]` |
| Qoʻshish: hisoblagichlar va boshqa roʻyxatlar oʻzgargan boʻlishi mumkin | `["todos"]` |
| Server yangi obyekt qaytardi | soʻrov oʻrniga `setQueryData` |

:::tip Maslahat
`invalidateQueries` maʼlumotlarni oʻchirmaydi. Ular ekranda qoladi, eskirgan deb belgilanadi va kutubxona ularni fonda qayta soʻraydi.
:::

## Amaliyot

5-darsdan keyingi loyihaga qayting va yangi vazifa shaklini qoʻshamiz. Storega bogʻliq boʻlmaslik uchun `App`dagi foydalanuvchi tanlovi yana `useState`da turadi.

1. `src/api/todos.ts` fayli oxiriga vazifa yaratish funksiyasini qoʻshing.

```ts title="src/api/todos.ts (fayl oxiriga qoʻshing)"
export async function createTodo(userId: number, title: string): Promise<Todo> {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos", {
    method: "POST",
    headers: { "Content-type": "application/json; charset=UTF-8" },
    body: JSON.stringify({ userId, title, completed: false }),
  });
  if (!response.ok) {
    throw new Error("Vazifani qoʻshib boʻlmadi");
  }
  return (await response.json()) as Todo;
}
```

2. `useTodos` hookiga normalizatsiyalangan maʼlumotlarni berishni oʻrgating.

```ts title="src/hooks/useTodos.ts"
import { useQuery } from "@tanstack/react-query";
import { fetchTodos } from "../api/todos";
import type { Todo } from "../types";

export type TodosMap = {
  byId: Record<number, Todo>;
  ids: number[];
};

function toMap(todos: Todo[]): TodosMap {
  return todos.reduce<TodosMap>(
    (map, todo) => {
      map.byId[todo.id] = todo;
      map.ids.push(todo.id);
      return map;
    },
    { byId: {}, ids: [] },
  );
}

export function useTodos(userId: number) {
  return useQuery({
    queryKey: ["todos", userId],
    queryFn: ({ signal }) => fetchTodos(userId, signal),
    staleTime: 30_000,
    select: toMap,
  });
}
```

3. Vazifalar roʻyxati endi `ids` boʻyicha quriladi. `src/components/TodoList.tsx` faylini uning bilan almashtiring.

```tsx title="src/components/TodoList.tsx"
import type { TodosMap } from "../hooks/useTodos";
import type { Todo } from "../types";
import { TodoItem } from "./TodoItem";

export function TodoList({ todos, userId }: { todos: TodosMap; userId: number }) {
  const items: Todo[] = todos.ids.map((id) => todos.byId[id]);
  if (items.length === 0) return <p>Vazifalar yoʻq</p>;

  return (
    <ul>
      {items.map((todo) => (
        <TodoItem key={todo.id} todo={todo} userId={userId} />
      ))}
    </ul>
  );
}
```

4. Shakl yarating: holat, mutatsiya va server javobini keshga yozish.

```tsx title="src/components/NewTodoForm.tsx"
import { useState, type FormEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTodo } from "../api/todos";
import type { Todo } from "../types";

export function NewTodoForm({ userId }: { userId: number }) {
  const [title, setTitle] = useState("");
  const queryClient = useQueryClient();
  const queryKey = ["todos", userId];

  const { mutate, isPending, isError } = useMutation({
    mutationFn: (text: string) => createTodo(userId, text),
    onSuccess: (todo) => {
      queryClient.setQueryData<Todo[]>(queryKey, (old) =>
        old ? [todo, ...old] : [todo],
      );
      setTitle("");
    },
  });
```

5. Yuborish va razmetkani qoʻshib yozing.

```tsx title="src/components/NewTodoForm.tsx (davomi)"
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = title.trim();
    if (trimmed === "" || isPending) return;
    mutate(trimmed);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Yangi vazifa"
      />
      <button disabled={isPending || title.trim() === ""}>
        {isPending ? "Qoʻshilmoqda…" : "Qoʻshish"}
      </button>
      {isError && <p>Vazifani qoʻshib boʻlmadi. Yana bir bor urinib koʻring.</p>}
    </form>
  );
}
```

6. `App`ni yigʻing.

```tsx title="src/App.tsx"
import { useState } from "react";
import { NewTodoForm } from "./components/NewTodoForm";
import { TodoList } from "./components/TodoList";
import { UserPicker } from "./components/UserPicker";
import { useTodos } from "./hooks/useTodos";

export default function App() {
  const [userId, setUserId] = useState(1);
  const query = useTodos(userId);

  return (
    <main>
      <h1>Vazifalar</h1>
      <UserPicker userId={userId} onChange={setUserId} />
      <NewTodoForm userId={userId} />
      {query.isPending && <p>Yuklanmoqda…</p>}
      {query.isError && <p>Xato: {query.error.message}</p>}
      {query.isSuccess && <TodoList todos={query.data} userId={userId} />}
    </main>
  );
}
```

7. Vazifa qoʻshing: u qayta yuklanmasdan darhol roʻyxatda paydo boʻladi. `setQueryData`ga biz massiv qoʻydik, garchi hook lugʻat beradi: `select` faqat hookdan chiqayotgan narsani oʻzgartiradi, keshda esa massiv yotadi. JSONPlaceholder yangi vazifani saqlamaydi, shuning uchun keyingi fonda yangilanishdan soʻng u yoʻqoladi.

## Oʻz-oʻzini tekshirish

- [ ] Men normalizatsiya nima ekanligini va `select` nima uchun kerakligini tushuntiraman.
- [ ] Men shaklni `useMutation` orqali yuboraman va `isPending`da tugmani bloklayman.
- [ ] Men maʼlumotlarni qachon `setQueryData` orqali keshga yozishni, qachon esa invalidatsiya qilishni bilaman.
- [ ] Menda vazifa qoʻshish shakli ishlaydi.
