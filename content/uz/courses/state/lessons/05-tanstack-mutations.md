---
title: "TanStack Query: useMutation, kesh invalidatsiyasi va optimistik yangilanishlar"
duration: 45
summary: "Serverdagi maʼlumotlarni oʻzgartirishni oʻrganamiz: useMutation, eskirgan keshni invalidatsiya qilish va harakatlarga bir zumda javob beradigan interfeys"
tags: [tanstack query, useMutation, optimistik yangilanishlar, invalidatsiya]
resources:
  - type: docs
    title: "TanStack Query: mutatsiyalar"
    url: https://tanstack.com/query/latest/docs/framework/react/guides/mutations
    lang: en
    note: "Asoslar va yon taʼsirlar: useMutation qanday tuzilgan va onSuccess hamda onSettledda nima boʻladi."
  - type: docs
    title: "TanStack Query: kesh invalidatsiyasi"
    url: https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation
    lang: en
    note: "Soʻrovlar kalit bilan qanday moslashtiriladi va «todos» kaliti nima uchun barcha foydalanuvchilar roʻyxatlarini bekor qiladi."
  - type: docs
    title: "TanStack Query: optimistik yangilanishlar"
    url: https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates
    lang: en
    note: "Bitta vazifa misoli: darsning amaliyoti shu misolga qurilgan. onMutate, onError va onSettled tahlil qilingan."
  - type: docs
    title: "useMutation: qoʻllanma"
    url: https://tanstack.com/query/latest/docs/framework/react/reference/useMutation
    lang: en
    note: "Qaytariladigan maydonlar: mutate, isPending, isError, variables."
---

Maʼlumotlarni oʻqish — ishning yarmini tashkil qiladi. Foydalanuvchi vazifani bajarilgan deb belgilaydi yoki oʻchiradi va ekran serverga borib-qaytishdan keyin emas, darhol javob berishini kutadi. Bu darsda biz trekerga maʼlumotlarni oʻzgartirishni va harakatlarga bir zumda javob berishni oʻrgatamiz.

## Nazariya

### useMutation

`useQuery` oʻqiydi, `useMutation` oʻzgartiradi: POST, PUT, PATCH, DELETE. Mutatsiya oʻz-oʻzidan ishga tushmaydi — uni siz `mutate` orqali chaqirasiz. Hook amaliyot borishini koʻrsatish uchun `isPending` va `isError`ni qaytaradi.

### Kesh invalidatsiyasi

Oʻzgartirishdan soʻng keshdagi maʼlumotlar eskiradi. `invalidateQueries` soʻrovlarni eskirgan deb belgilaydi va hozir ekranda turganlarini qayta ishga tushiradi:

```tsx title="Eskirgan keshni invalidatsiya qilish"
import { useMutation, useQueryClient } from "@tanstack/react-query";

const queryClient = useQueryClient();

const { mutate } = useMutation({
  mutationFn: toggleTodo,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["todos"] });
  },
});
```

Kalit boshiga qarab solishtiriladi: `["todos"]` ham `["todos", 1]`, ham `["todos", 2]`ga taʼsir qiladi.

### Optimistik yangilanish

Interfeys server javobidan oldin yangilanadigan oʻzgarish optimistik deyiladi. Agar server muvaffaqiyat bilan javob bersa, hech narsa boʻlmaydi; agar xato bilan javob bersa — maʼlumotlar orqaga qaytariladi. Uchta qadam:

1. `onMutate`: uchib kelayotgan soʻrovlarni bekor qilamiz, avvalgi roʻyxatni eslab qolamiz va darhol keshga yangisini yozamiz.
2. `onError`: saqlanganini qaytaramiz.
3. `onSettled`: har qanday holatda keshni bekor qilamiz — server yangi maʼlumotlarni qaytaradi.

Uchib kelayotgan soʻrovlarni bekor qilish muhim: eski soʻrovning javobi allaqachon tuzatilgan roʻyxatni qayta yozib yuborardi. `mutate`ga uzatilgan argument callbacklarga ham keladi — shunday qilib qaysi vazifani orqaga qaytarishni bilamiz. Yondashuvda xato qilishdan qoʻrqish shart emas: invalidatsiya va optimistik yangilanish interfeysni qayta ishlamasdan oʻrin almashadi. Eng muhimi — interfeysni serverda mavjud boʻlmagan holatda qoldirmaslik.

### Nima tanlash

| Vaziyat | Yondashuv |
| --- | --- |
| Server oʻzi nima oʻzgarganini biladi: hisoblagichlar, boshqalarning roʻyxatlari | invalidatsiya |
| Natija darhol koʻrinadi: belgi, layk | optimistik yangilanish |
| Operatsiya kam uchraydigan va muhim | javobni kutish, `isPending`ni koʻrsatish |
| Server yangilangan obyektni qaytardi | uni `setQueryData` orqali keshga yozish |

:::warning Ehtiyot boʻling
JSONPlaceholder saqlayotgandek koʻrinish beradi: muvaffaqiyat bilan javob beradi, lekin keyingi GET boshlangʻich maʼlumotlarni qaytaradi. Shuning uchun invalidatsiyadan soʻng belgi oʻz oʻrniga qaytadi. Bu koddagi xato emas: server haqiqat manbai boʻlib qoladi, haqiqiy server esa allaqachon oʻzgartirilgan vazifani qaytarardi.
:::

## Amaliyot

1. `src/api/todos.ts` fayl oxiriga ikkita funksiya qoʻshing: oʻzgartirish va oʻchirish.

```ts title="src/api/todos.ts (fayl oxiriga qoʻshing)"
export async function toggleTodo(todo: Todo): Promise<Todo> {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/todos/" + todo.id,
    {
      method: "PATCH",
      headers: { "Content-type": "application/json; charset=UTF-8" },
      body: JSON.stringify({ completed: !todo.completed }),
    },
  );
  if (!response.ok) {
    throw new Error("Vazifani yangilab boʻlmadi");
  }
  return (await response.json()) as Todo;
}

export async function deleteTodo(todo: Todo): Promise<void> {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/todos/" + todo.id,
    { method: "DELETE" },
  );
  if (!response.ok) {
    throw new Error("Vazifani oʻchirib boʻlmadi");
  }
}
```

2. Mutatsiya hooklarini yarating. Oʻchirish — oddiy variant: javobni kutamiz va keshni bekor qilamiz.

```ts title="src/hooks/useTodoMutations.ts"
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTodo, toggleTodo } from "../api/todos";
import type { Todo } from "../types";

export function useDeleteTodo() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });
}
```

3. Shu faylga optimistik almashtirishni qoʻshing.

```ts title="src/hooks/useTodoMutations.ts (davomi)"
export function useToggleTodo(userId: number) {
  const queryClient = useQueryClient();
  const queryKey = ["todos", userId];

  return useMutation({
    mutationFn: toggleTodo,
    onMutate: async (updated) => {
      await queryClient.cancelQueries({ queryKey });
      const previousTodos = queryClient.getQueryData<Todo[]>(queryKey);
      queryClient.setQueryData<Todo[]>(queryKey, (old) =>
        old?.map((item) =>
          item.id === updated.id ? { ...item, completed: !item.completed } : item,
        ),
      );
      return { previousTodos };
    },
    onError: (_error, _updated, context) => {
      queryClient.setQueryData(queryKey, context?.previousTodos);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });
}
```

4. Vazifa komponentini yarating.

```tsx title="src/components/TodoItem.tsx"
import { useDeleteTodo, useToggleTodo } from "../hooks/useTodoMutations";
import type { Todo } from "../types";

export function TodoItem({ todo, userId }: { todo: Todo; userId: number }) {
  const toggle = useToggleTodo(userId);
  const remove = useDeleteTodo();

  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggle.mutate(todo)}
        />
        {todo.title}
      </label>
      <button onClick={() => remove.mutate(todo)}>Oʻchirish</button>
    </li>
  );
}
```

5. Vazifalar roʻyxati oʻz alohida fayliga koʻchadi. `TodoViews.tsx`dagi `TodoList` funksiyasini oʻchirib tashlang.

```tsx title="src/components/TodoList.tsx"
import type { Todo } from "../types";
import { TodoItem } from "./TodoItem";

export function TodoList({ todos, userId }: { todos: Todo[]; userId: number }) {
  if (todos.length === 0) return <p>Vazifalar yoʻq</p>;

  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} userId={userId} />
      ))}
    </ul>
  );
}
```

6. `App`ni yangilang: roʻyxat `userId` oladi, statistika esa endi kerak emas.

```tsx title="src/App.tsx"
import { useState } from "react";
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
      {query.isPending && <p>Yuklanmoqda…</p>}
      {query.isError && <p>Xato: {query.error.message}</p>}
      {query.isSuccess && <TodoList todos={query.data} userId={userId} />}
    </main>
  );
}
```

7. Networkni oching va vazifani bosing: PATCHdan soʻng GET keladi — bu invalidatsiya. DevToolsda Offline rejimini yoqing va yana bosing: belgi almashadi va orqaga qaytadi, konsolda esa xato paydo boʻladi. Bu maʼlumotlarni orqaga qaytarish (rollback).

8. Optimistik natijani «jonli» koʻrish uchun `onSettled`dagi `invalidateQueries` qatorini izohlab qoʻying: endi keshni hech kim qayta yozmaydi va belgi qoladi. Haqiqiy serverda bu qatorni olib tashlash shart emas.

## Oʻz-oʻzini tekshirish

- [ ] Men mutatsiyani `mutate` orqali ishga tushiraman va `isPending`ni koʻrsataman.
- [ ] Men `["todos"]` kaliti boʻyicha invalidatsiya nima uchun barcha foydalanuvchilar roʻyxatlarini yangilashini tushuntiraman.
- [ ] Men optimistik yangilanish qildim va xato boʻlganda orqaga qaytarishni koʻrdim.
- [ ] Men vaziyatga qarab invalidatsiya va `setQueryData` orasida tanlov qilaman.
