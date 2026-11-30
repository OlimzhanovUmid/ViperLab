---
title: "Redux Toolkit: configureStore, createSlice и DevTools"
duration: 40
summary: "Собираем стор на Redux Toolkit: слайс фильтров, Provider, типизированные хуки и путешествие во времени"
tags: [redux, redux toolkit, createSlice, клиентское состояние]
resources:
  - type: docs
    title: "Redux Toolkit: начало работы"
    url: https://redux-toolkit.js.org/introduction/getting-started
    lang: en
    note: "Разделы о создании стора и подключении его к React: это шаги практики урока."
  - type: docs
    title: "createSlice: справочник"
    url: https://redux-toolkit.js.org/api/createSlice
    lang: en
    note: "Что генерирует createSlice: редьюсер и создатели действий. Почему внутри редьюсеров можно менять state."
  - type: docs
    title: "Redux Toolkit и TypeScript"
    url: https://redux-toolkit.js.org/usage/usage-with-typescript
    lang: en
    note: "Раздел о типизации хуков useSelector и useDispatch: зачем нужны useAppSelector и useAppDispatch."
  - type: docs
    title: "configureStore: справочник"
    url: https://redux-toolkit.js.org/api/configureStore
    lang: en
    note: "Что configureStore настраивает автоматически: DevTools и middleware по умолчанию."
---

Redux — самая известная библиотека состояния. Раньше её ругали за горы шаблонного кода, но сегодня пишут не на «чистом» Redux, а на Redux Toolkit: он собирает стор одной функцией и убирает рутину. В этом уроке мы перенесём фильтры трекера в стор Redux и рассмотрим каждое действие в расширении Redux DevTools.

## Теория

### Три идеи Redux

1. Состояние — одно дерево обычных объектов, доступное только для чтения.
2. Чтобы что-то изменить, компонент отправляет действие: объект с полем `type`.
3. Чистая функция-редьюсер `(state, action) => newState` вычисляет следующее состояние.

Всё это уже было в `useReducer`. Разница в том, что хранилище одно на всё приложение, а компоненты общаются с ним через хуки.

### createSlice

Слайс объединяет состояние одной области и его редьюсеры. Toolkit сам генерирует создатели действий из названий функций: `setFilter` создаёт действие с типом `filters/setFilter`. Внутри редьюсеров состояние можно «изменять»: библиотека Immer под капотом создаёт новый объект, поэтому правило неизменяемости не нарушается.

### Стор, Provider и хуки

- `configureStore({ reducer: { filters: filtersReducer } })` — стор; ключ объекта станет веткой состояния.
- `<Provider store={store}>` — отдаёт стор React.
- `useSelector((state) => state.filters.filter)` — читает состояние.
- `useDispatch()` — отправляет действия.

Хуки `useAppSelector` и `useAppDispatch` запоминают типы вашего стора, чтобы не писать их в каждом компоненте.

### Селекторы и DevTools

Селектор — функция от состояния. Если он возвращает число или строку, компонент перерисуется только при изменении этого значения. Если селектор каждый раз создаёт новый массив, компонент будет перерисовываться при любом действии — тогда результат запоминают через `createSelector`.

Расширение Redux DevTools показывает список действий и состояние до и после каждого, а кнопки перемотки откатывают приложение на шаг назад. Нажмите «Сбросить» и найдите в истории действие `filters/reset`.

Селектор — функция, которая выбирает из дерева нужную ветку. Из небольшого файла слайса получаются сразу две вещи: редьюсер для стора и создатели действий для компонентов. Вложенность провайдеров не важна: оба лишь раздают хранилища по дереву, поэтому порядок `Provider` и `QueryClientProvider` можно поменять.

:::warning Осторожно
Менять состояние можно только внутри редьюсеров. Строка `state.filters.filter = "all"` в компоненте или селекторе сломает обновления.
:::

## Практика

1. Установите пакеты.

```bash title="Терминал"
npm install @reduxjs/toolkit react-redux
```

2. Создайте слайс фильтров.

```ts title="src/store/filtersSlice.ts"
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Filter } from "../types";

type FiltersState = {
  filter: Filter;
  userId: number;
};

const initialState: FiltersState = { filter: "all", userId: 1 };

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<Filter>) {
      state.filter = action.payload;
    },
    setUserId(state, action: PayloadAction<number>) {
      state.userId = action.payload;
      state.filter = "all";
    },
    reset() {
      return initialState;
    },
  },
});

export const { setFilter, setUserId, reset } = filtersSlice.actions;
export default filtersSlice.reducer;
```

3. Соберите стор и опишите его типы.

```ts title="src/store/store.ts"
import { configureStore } from "@reduxjs/toolkit";
import filtersReducer from "./filtersSlice";

export const store = configureStore({
  reducer: {
    filters: filtersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

4. Добавьте типизированные хуки.

```ts title="src/store/hooks.ts"
import { useDispatch, useSelector } from "react-redux";
import type { TypedUseSelectorHook } from "react-redux";
import type { AppDispatch, RootState } from "./store";

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export const useAppDispatch: () => AppDispatch = useDispatch;
```

5. Подключите `Provider` в `main.tsx`. Он оборачивает и `QueryClientProvider`: серверные данные остаются в TanStack Query.

```tsx title="src/main.tsx"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { store } from "./store/store";
import "./index.css";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </Provider>
  </StrictMode>,
);
```

6. Компоненты читают состояние селекторами и отправляют действия.

```tsx title="src/components/Controls.tsx"
import { reset, setFilter, setUserId } from "../store/filtersSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import type { Filter } from "../types";

const FILTERS: Filter[] = ["all", "active", "done"];

export function FilterBar() {
  const dispatch = useAppDispatch();
  const filter = useAppSelector((state) => state.filters.filter);

  return (
    <div>
      {FILTERS.map((item) => (
        <button
          key={item}
          disabled={item === filter}
          onClick={() => dispatch(setFilter(item))}
        >
          {item}
        </button>
      ))}
      <button onClick={() => dispatch(reset())}>Сбросить</button>
    </div>
  );
}
```

7. В тот же файл добавьте выбор пользователя.

```tsx title="src/components/Controls.tsx (продолжение)"
const USERS = [1, 2, 3];

export function UserPicker() {
  const dispatch = useAppDispatch();
  const userId = useAppSelector((state) => state.filters.userId);

  return (
    <div>
      {USERS.map((id) => (
        <button
          key={id}
          disabled={id === userId}
          onClick={() => dispatch(setUserId(id))}
        >
          Пользователь {id}
        </button>
      ))}
    </div>
  );
}
```

8. Соберите `App`. Хук `useTodos` и функция `filterTodos` остались с прошлых уроков.

```tsx title="src/App.tsx"
import { FilterBar, UserPicker } from "./components/Controls";
import { TodoList } from "./components/TodoList";
import { useTodos } from "./hooks/useTodos";
import { filterTodos } from "./lib/filterTodos";
import { useAppSelector } from "./store/hooks";

function VisibleTodoList() {
  const filter = useAppSelector((state) => state.filters.filter);
  const userId = useAppSelector((state) => state.filters.userId);
  const query = useTodos(userId);

  if (query.isPending) return <p>Загружаем…</p>;
  if (query.isError) return <p>Ошибка: {query.error.message}</p>;
  return <TodoList todos={filterTodos(query.data, filter)} userId={userId} />;
}

export default function App() {
  return (
    <main>
      <h1>Задачи</h1>
      <FilterBar />
      <UserPicker />
      <VisibleTodoList />
    </main>
  );
}
```

9. Установите расширение Redux DevTools, откройте его вкладку и понажимайте фильтры. Каждое действие появляется в списке, а ползунок внизу отматывает состояние назад.

## Самопроверка

- [ ] Я объясняю три идеи Redux: одно состояние, действия, редьюсер.
- [ ] Я создаю слайс и знаю, откуда берутся `setFilter` и тип действия.
- [ ] Я подключаю `Provider` и типизированные хуки.
- [ ] Я видел историю действий в Redux DevTools и отматывал состояние назад.
