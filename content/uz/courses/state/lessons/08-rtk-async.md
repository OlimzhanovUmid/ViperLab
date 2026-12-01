---
title: "Redux Toolkit va asinxronlik: createAsyncThunk va RTK Query"
duration: 45
summary: "Vazifalarni Reduxga yuklaymiz: avval createAsyncThunk orqali, soʻng RTK Query orqali va qoʻlda bajariladigan ish hajmini solishtiramiz"
tags: [redux toolkit, createAsyncThunk, rtk query, asinxronlik]
resources:
  - type: docs
    title: "createAsyncThunk: qoʻllanma"
    url: https://redux-toolkit.js.org/api/createAsyncThunk
    lang: en
    note: "Kirish boʻlimi: thunk qanday actionlarni yaratadi — pending, fulfilled va rejected."
  - type: docs
    title: "Redux Essentials: asinxron mantiq va maʼlumotlarni yuklash"
    url: https://redux.js.org/tutorials/essentials/part-5-async-logic
    lang: en
    note: "Maʼlumotlarni yuklash va thunkning uchta actionini jonli misolda qayta ishlash boʻlimlari."
  - type: docs
    title: "RTK Query: umumiy koʻrinish"
    url: https://redux-toolkit.js.org/rtk-query/overview
    lang: en
    note: "Kirish va React Query bilan solishtirish: kutubxona nimalarni oʻz zimmasiga oladi."
  - type: docs
    title: "RTK Query: darslik"
    url: https://redux-toolkit.js.org/tutorials/rtk-query
    lang: en
    note: "API servisni yaratish va maʼlumotlarni mutatsiyalar bilan yangilash boʻlimlari: bu dars amaliyotining ikkinchi yarmi."
---

Reducerlar sinxron: action oldi — yangi holatni qaytardi. Serverga soʻrov esa kechikish bilan boradi va xato bilan tugashi mumkin. Redux ekotizimida buning uchun ikkita vosita bor: toʻliq nazorat beruvchi `createAsyncThunk` va deyarli hammasini oʻzi qiluvchi RTK Query. Bu darsda ikkalasini ham bizning vazifalarimizda sinab koʻramiz.

## Nazariya

### createAsyncThunk

Thunk — `dispatch` orqali yuboriladigan asinxron funksiya. U ishlayotganda Toolkit oʻzi uchta action yuboradi: `pending`, `fulfilled` va `rejected`. Slice ularni `extraReducers`da ushlaydi va status, maʼlumotlar yoki xatoni oʻzgartiradi.

```ts title="Thunk va uning dispatch qilinishi"
export const loadTodos = createAsyncThunk(
  "todos/load",
  async (userId: number, { signal }) => fetchTodos(userId, signal),
);

dispatch(loadTodos(1));
```

Afzalliklari: har bir qadam ustidan nazorat, maʼlumotlar storeda klient holati yonida yotadi. Kamchiliklari: kesh, eskirish, qaytalar va bekor qilishni oʻzingiz qilasiz — 3-darsdagi kabi.

### RTK Query

Bu Toolkit ustiga qurilgan, server holati uchun moʻljallangan qoʻshimcha qatlam — Redux ichidagi TanStack Query analogi. Siz APIni `createApi` va `fetchBaseQuery` orqali tasvirlaysiz, endpointlarni belgilaysiz, kutubxona esa `useGetTodosQuery` va `useToggleTodoMutation` hooklarini generatsiya qiladi, javoblarni argumentlar boʻyicha keshlaydi va eskiganlarini invalidatsiya qiladi. Yuklanish statusini va xatoni yozish shart emas: hooklar ularni oʻzi qaytaradi.

Amaliyot oxirida vazifani bosib koʻring: PATCH ketadi, soʻng roʻyxat teg boʻyicha qayta yuklanadi — `invalidatesTags` aynan 5-darsdagi `invalidateQueries` kabi ishni qiladi.

### Teglar

Teg — maʼlumotlarga qoʻyiladigan yorliq. Soʻrov oʻz maʼlumotlarini `providesTags` orqali belgilaydi, mutatsiya esa ularni `invalidatesTags` orqali invalidatsiya qiladi. Bu 5-darsdagi invalidatsiyaning oʻzi, faqat deklarativ usulda.

### Nima tanlash

| Kerak | Vosita |
| --- | --- |
| Storega tushishdan oldin maʼlumotlarni murakkab qayta ishlash | `createAsyncThunk` |
| Redux ilovasida qoʻlda keshsiz server holati | RTK Query |
| TanStack Query allaqachon bor | oʻsha qoladi, ikkinchi kesh kerak emas |

:::note Eslab qoling
Server maʼlumotlari Reduxda yashashi shart emas. Agar loyiha allaqachon TanStack Querydan foydalansa, RTK Query qoʻshish kerak emas: bir xil maʼlumotlarning ikkita keshi — maʼlumotlar nomuvofiqligining manbai.
:::

## Amaliyot

1-qism — thunk.

1. `src/store/todosThunk.ts` faylida thunk yarating.

```ts
import { createAsyncThunk } from "@reduxjs/toolkit";
import type { Todo } from "../types";

export const loadTodos = createAsyncThunk(
  "todos/load",
  async (userId: number, { signal }) => {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos?userId=" + userId,
      { signal },
    );
    if (!response.ok) {
      throw new Error("Soʻrov xatosi: " + response.status);
    }
    return (await response.json()) as Todo[];
  },
);
```

2. Vazifalar sliceʼi uning actionlarini `extraReducers`da ushlaydi.

```ts title="src/store/todosSlice.ts"
import { createSlice } from "@reduxjs/toolkit";
import { loadTodos } from "./todosThunk";
import type { Todo } from "../types";

type TodosState = {
  items: Todo[];
  status: "idle" | "loading" | "error";
};

const initialState: TodosState = { items: [], status: "idle" };

const todosSlice = createSlice({
  name: "todos",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(loadTodos.pending, (state) => {
        state.status = "loading";
      })
      .addCase(loadTodos.fulfilled, (state, action) => {
        state.status = "idle";
        state.items = action.payload;
      })
      .addCase(loadTodos.rejected, (state) => {
        state.status = "error";
      });
  },
});

export default todosSlice.reducer;
```

3. Reducerni storega ulang.

```ts title="src/store/store.ts"
import { configureStore } from "@reduxjs/toolkit";
import filtersReducer from "./filtersSlice";
import todosReducer from "./todosSlice";

export const store = configureStore({
  reducer: {
    filters: filtersReducer,
    todos: todosReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

4. Komponent thunkni effekt ichida dispatch qiladi.

```tsx title="src/components/TodoBoard.tsx"
import { useEffect } from "react";
import { TodoList } from "./TodoList";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { loadTodos } from "../store/todosThunk";

export function TodoBoard() {
  const dispatch = useAppDispatch();
  const userId = useAppSelector((state) => state.filters.userId);
  const { items, status } = useAppSelector((state) => state.todos);

  useEffect(() => {
    void dispatch(loadTodos(userId));
  }, [dispatch, userId]);

  if (status === "loading") return <p>Yuklanmoqda…</p>;
  if (status === "error") return <p>Vazifalarni yuklab boʻlmadi</p>;
  return <TodoList todos={items} userId={userId} />;
}
```

5. `App.tsx`da `VisibleTodoList` funksiyasini oʻchirib tashlang, `TodoBoard`ni import qiling va uning oʻrniga `<TodoBoard />` qoʻying. DevToolsda `todos/load/pending` va `todos/load/fulfilled` actionlari paydo boʻladi. Foydalanuvchini almashtirish roʻyxatni yana noldan yuklaydi: 4-darsdagi kesh endi bizda yoʻq.

2-qism — RTK Query.

6. APIni tasvirlang: soʻrov va mutatsiya. Endpointlar bitta obyektda yashaydi, hooklar esa uning kalitlaridan generatsiya qilinadi.

```ts title="src/store/todosApi.ts"
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Todo } from "../types";

export const todosApi = createApi({
  reducerPath: "todosApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://jsonplaceholder.typicode.com/" }),
  tagTypes: ["Todo"],
  endpoints: (builder) => ({
    getTodos: builder.query<Todo[], number>({
      query: (userId) => "todos?userId=" + userId,
      providesTags: (result) =>
        result
          ? result.map((todo) => ({ type: "Todo" as const, id: todo.id }))
          : [{ type: "Todo" as const }],
    }),
    toggleTodo: builder.mutation<Todo, Todo>({
      query: (todo) => ({
        url: "todos/" + todo.id,
        method: "PATCH",
        body: { completed: !todo.completed },
      }),
      invalidatesTags: (_result, _error, todo) => [{ type: "Todo", id: todo.id }],
    }),
  }),
});

export const { useGetTodosQuery, useToggleTodoMutation } = todosApi;
```

7. APIni storega ulang: reducer va middleware. `todos: todosReducer` qatorini oʻchirib tashlang, `todosThunk.ts` va `todosSlice.ts` fayllarini esa butunlay oʻchiring.

```ts title="src/store/store.ts"
import { configureStore } from "@reduxjs/toolkit";
import filtersReducer from "./filtersSlice";
import { todosApi } from "./todosApi";

export const store = configureStore({
  reducer: {
    filters: filtersReducer,
    [todosApi.reducerPath]: todosApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(todosApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

8. `TodoBoard`ni butunlay almashtiring: maʼlumotlarni yuklash va oʻzgartirish ikkita hookka qisqardi.

```tsx title="src/components/TodoBoard.tsx"
import { useAppSelector } from "../store/hooks";
import { useGetTodosQuery, useToggleTodoMutation } from "../store/todosApi";

export function TodoBoard() {
  const userId = useAppSelector((state) => state.filters.userId);
  const { data, isFetching, isError, refetch } = useGetTodosQuery(userId);
  const [toggleTodo, { isLoading: isToggling }] = useToggleTodoMutation();

  if (isError) return <p>Xato. <button onClick={refetch}>Qayta urinish</button></p>;

  return (
    <>
      {isFetching && <p>Yangilanmoqda…</p>}
      {data?.map((todo) => (
        <li key={todo.id}>
          <label>
            <input
              type="checkbox"
              checked={todo.completed}
              disabled={isToggling}
              onChange={() => void toggleTodo(todo)}
            />
            {todo.title}
          </label>
        </li>
      ))}
    </>
  );
}
```

9. Redux DevToolsni oching va `todosApi/executeQuery` bilan `todosApi/executeMutation` actionlarini toping. Foydalanuvchilarni bir-biriga almashtirib koʻring: RTK Query javoblarni 4-darsdagi TanStack Query kabi keshlaydi.

## Oʻz-oʻzini tekshirish

- [ ] Men `createAsyncThunk` qanday uchta action yaratishini tushuntiraman.
- [ ] Men RTK Queryni storega ulayman: reducer va middleware.
- [ ] Men `useGetTodosQuery` va `useToggleTodoMutation` hooklaridan foydalanaman.
- [ ] Men thunk va RTK Query oʻrtasida tanlash qilolaman va tanlovimni tushuntira olaman.
