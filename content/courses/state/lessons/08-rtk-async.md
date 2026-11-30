---
title: "Redux Toolkit и асинхронность: createAsyncThunk и RTK Query"
duration: 45
summary: "Загружаем задачи в Redux: сначала через createAsyncThunk, затем через RTK Query, и сравниваем объём ручной работы"
tags: [redux toolkit, createAsyncThunk, rtk query, асинхронность]
resources:
  - type: docs
    title: "createAsyncThunk: справочник"
    url: https://redux-toolkit.js.org/api/createAsyncThunk
    lang: en
    note: "Вводный раздел: какие действия генерирует thunk — pending, fulfilled и rejected."
  - type: docs
    title: "Redux Essentials: асинхронная логика и загрузка данных"
    url: https://redux.js.org/tutorials/essentials/part-5-async-logic
    lang: en
    note: "Разделы о загрузке данных и обработке трёх действий thunk на живом примере."
  - type: docs
    title: "RTK Query: обзор"
    url: https://redux-toolkit.js.org/rtk-query/overview
    lang: en
    note: "Введение и сравнение с React Query: что библиотека берёт на себя."
  - type: docs
    title: "RTK Query: учебник"
    url: https://redux-toolkit.js.org/tutorials/rtk-query
    lang: en
    note: "Разделы о создании сервиса API и об обновлении данных мутациями: это вторая половина практики урока."
---

Редьюсеры синхронны: получили действие — вернули новое состояние. А запрос к серверу идёт с задержкой и может упасть. В экосистеме Redux для этого есть два инструмента: `createAsyncThunk`, который даёт полный контроль, и RTK Query, который делает почти всё сам. В этом уроке попробуем оба на наших задачах.

## Теория

### createAsyncThunk

Thunk — асинхронная функция, которую отправляют через `dispatch`. Пока она работает, Toolkit сам отправляет три действия: `pending`, `fulfilled` и `rejected`. Слайс ловит их в `extraReducers` и меняет статус, данные или ошибку.

```ts title="Thunk и его отправка"
export const loadTodos = createAsyncThunk(
  "todos/load",
  async (userId: number, { signal }) => fetchTodos(userId, signal),
);

dispatch(loadTodos(1));
```

Плюсы: контроль над каждым шагом, данные лежат в сторе рядом с клиентским состоянием. Минусы: кэш, устаревание, повторы и отмену вы делаете сами — как в уроке 3.

### RTK Query

Это надстройка над Toolkit для серверного состояния — аналог TanStack Query внутри Redux. Вы описываете API через `createApi` и `fetchBaseQuery`, задаёте эндпоинты, а библиотека генерирует хуки `useGetTodosQuery` и `useToggleTodoMutation`, кэширует ответы по аргументам и сбрасывает устаревшее. Статус загрузки и ошибку писать не нужно: хуки возвращают их сами.

В конце практики щёлкните по задаче: уйдёт PATCH, а следом список перезагрузится по тегу — так `invalidatesTags` делает ту же работу, что `invalidateQueries` в уроке 5.

### Теги

Тег — метка на данных. Запрос помечает свои данные через `providesTags`, а мутация сбрасывает их через `invalidatesTags`. Это та же инвалидация, что в уроке 5, только декларативно.

### Что выбрать

| Нужно | Инструмент |
| --- | --- |
| Сложная обработка данных до попадания в стор | `createAsyncThunk` |
| Серверное состояние в Redux-приложении без ручного кэша | RTK Query |
| Уже есть TanStack Query | он и остаётся, второй кэш не нужен |

:::note Запомни
Серверные данные не обязаны жить в Redux. Если проект уже использует TanStack Query, RTK Query добавлять не нужно: два кэша одной сущности — источник рассинхронизации.
:::

## Практика

Часть 1 — thunk.

1. Создайте thunk в файле `src/store/todosThunk.ts`.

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
      throw new Error("Ошибка запроса: " + response.status);
    }
    return (await response.json()) as Todo[];
  },
);
```

2. Слайс задач ловит его действия в `extraReducers`.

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

3. Подключите редьюсер к стору.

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

4. Компонент отправляет thunk в эффекте.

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

  if (status === "loading") return <p>Загружаем…</p>;
  if (status === "error") return <p>Не удалось загрузить задачи</p>;
  return <TodoList todos={items} userId={userId} />;
}
```

5. В `App.tsx` удалите функцию `VisibleTodoList`, импортируйте `TodoBoard` и поставьте `<TodoBoard />` на её место. В DevTools появятся действия `todos/load/pending` и `todos/load/fulfilled`. Переключение пользователя снова загружает список с нуля: кэша из урока 4 у нас больше нет.

Часть 2 — RTK Query.

6. Опишите API: запрос и мутацию. Эндпоинты живут в одном объекте, а хуки генерируются из его ключей.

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

7. Подключите API к стору: редьюсер и middleware. Строку `todos: todosReducer` удалите, а файлы `todosThunk.ts` и `todosSlice.ts` удалите целиком.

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

8. Замените `TodoBoard` целиком: загрузка и изменение данных свелись к двум хукам.

```tsx title="src/components/TodoBoard.tsx"
import { useAppSelector } from "../store/hooks";
import { useGetTodosQuery, useToggleTodoMutation } from "../store/todosApi";

export function TodoBoard() {
  const userId = useAppSelector((state) => state.filters.userId);
  const { data, isFetching, isError, refetch } = useGetTodosQuery(userId);
  const [toggleTodo, { isLoading: isToggling }] = useToggleTodoMutation();

  if (isError) return <p>Ошибка. <button onClick={refetch}>Повторить</button></p>;

  return (
    <>
      {isFetching && <p>Обновляем…</p>}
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

9. Откройте Redux DevTools и найдите действия `todosApi/executeQuery` и `todosApi/executeMutation`. Переключите пользователей туда и обратно: RTK Query кэширует ответы так же, как TanStack Query в уроке 4.

## Самопроверка

- [ ] Я объясняю, какие три действия генерирует `createAsyncThunk`.
- [ ] Я подключаю RTK Query к стору: редьюсер и middleware.
- [ ] Я использую хуки `useGetTodosQuery` и `useToggleTodoMutation`.
- [ ] Я могу выбрать между thunk и RTK Query и объяснить выбор.
