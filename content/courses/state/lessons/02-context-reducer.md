---
title: "Без библиотек: useReducer и Context"
duration: 35
summary: "Переносим фильтры и выбор пользователя в Context с useReducer и честно смотрим, где этот подход начинает болеть"
tags: [react, контекст, useReducer, клиентское состояние]
resources:
  - type: docs
    title: "Redux Essentials: обзор и концепции"
    url: https://redux.js.org/tutorials/essentials/part-1-overview-concepts
    lang: en
    note: "Разделы о действиях, редьюсерах и хранилище: те же идеи, на которых построен useReducer. Пригодятся в уроках про Redux."
  - type: docs
    title: "Redux: как организовать состояние"
    url: https://redux.js.org/faq/organizing-state
    lang: en
    note: "Вопрос о том, как хранить вложенные и связанные данные: почему состояние делают плоским словарём."
  - type: docs
    title: "Почему Redux Toolkit — это современный Redux"
    url: https://redux-toolkit.js.org/introduction/why-rtk-is-redux-today
    lang: en
    note: "Первые разделы: какие проблемы ручной настройки решает Toolkit. Те же трудности ждут самодельный Context."
---

Когда клиентское состояние нужно трём-пяти компонентам, передавать его пропсами надоедает. В React для этого есть встроенные средства: `useReducer` собирает все изменения в одном месте, а Context раздаёт результат по дереву. Библиотеки не нужны. В этом уроке мы перенесём фильтры трекера в Context и честно посмотрим, где такой подход удобен, а где начинается боль.

## Теория

### useReducer: все изменения в одном месте

`useState` хорош, когда состояние — одно значение. Если связанных полей несколько, логика изменений расползается по компонентам. `useReducer` собирает её в чистую функцию `(state, action) => newState`. Компонент лишь отправляет действие — «установи фильтр», — а редьюсер решает, как меняется состояние.

Что это даёт:

- логика изменений лежит в одном файле, её легко прочитать и протестировать;
- тип `Action` перечисляет всё, что вообще может произойти;
- TypeScript проверит, что редьюсер не забыл ни одно действие.

### Context: почтовый ящик для состояния

`createContext` создаёт канал, `Provider` кладёт в него значение, а `useContext` достаёт значение в любом компоненте под провайдером. Пропсы больше не нужно передавать через каждый этаж.

### Когда этого достаточно

- состояний немного, и все относятся к одной области: тема, язык, открытая панель;
- обновления редкие, а компонентов-потребителей меньше десяти;
- не нужна история действий.

### Где начинается боль

1. Context не умеет подписывать на часть состояния: изменился один фильтр — перерисуются все, кто вызвал `useContext`. Приходится дробить на несколько контекстов.
2. Асинхронность пишется руками: загрузка, ошибка и отмена запроса остаются в компонентах.
3. Провайдер создаёт новый объект `value` на каждом рендере, если не вспомнить про `useMemo`.
4. Нет истории действий и перемотки: отлаживаем через `console.log`.
5. Каждый тест оборачивает компонент в провайдер.

:::tip Совет
Разделите контекст состояния и контекст `dispatch`. Функция `dispatch` не меняется между рендерами, поэтому компоненты, которые только отправляют действия, лишний раз не перерисуются.
:::

## Практика

Вынесем фильтр, поиск и выбор пользователя из `App` в Context.

1. Научите хук `useTodos` принимать `userId` — теперь список зависит от клиентского состояния.

```ts title="src/hooks/useTodos.ts"
import { useEffect, useState } from "react";
import type { Todo } from "../types";

export function useTodos(userId: number) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?userId=" + userId)
      .then((response) => response.json() as Promise<Todo[]>)
      .then((data) => setTodos(data))
      .finally(() => setIsLoading(false));
  }, [userId]);

  return { todos, isLoading };
}
```

2. Создайте состояние клиента: типы, действия и редьюсер.

```tsx title="src/state/clientState.tsx"
import { createContext, useContext, useReducer } from "react";
import type { Dispatch, ReactNode } from "react";
import type { Filter } from "../types";

export type ClientState = {
  filter: Filter;
  userId: number;
  search: string;
};

export type ClientAction =
  | { type: "filter/set"; payload: Filter }
  | { type: "user/set"; payload: number }
  | { type: "search/set"; payload: string };

const initialState: ClientState = { filter: "all", userId: 1, search: "" };

function clientReducer(state: ClientState, action: ClientAction): ClientState {
  switch (action.type) {
    case "filter/set":
      return { ...state, filter: action.payload };
    case "user/set":
      return { ...state, userId: action.payload };
    case "search/set":
      return { ...state, search: action.payload };
  }
}
```

3. В тот же файл добавьте два контекста и провайдер.

```tsx title="src/state/clientState.tsx (продолжение)"
const StateContext = createContext<ClientState | null>(null);
const DispatchContext = createContext<Dispatch<ClientAction> | null>(null);

export function ClientStateProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(clientReducer, initialState);

  return (
    <StateContext.Provider value={state}>
      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>
    </StateContext.Provider>
  );
}
```

4. И два хука с проверкой: их нельзя вызывать вне провайдера.

```tsx title="src/state/clientState.tsx (продолжение)"
export function useClientState(): ClientState {
  const state = useContext(StateContext);
  if (state === null) {
    throw new Error("useClientState вызван вне ClientStateProvider");
  }
  return state;
}

export function useClientDispatch(): Dispatch<ClientAction> {
  const dispatch = useContext(DispatchContext);
  if (dispatch === null) {
    throw new Error("useClientDispatch вызван вне ClientStateProvider");
  }
  return dispatch;
}
```

5. Создайте компоненты. Каждый берёт из контекста своё, но подписка всё равно идёт на весь объект.

```tsx title="src/components/Dashboard.tsx"
import { useTodos } from "../hooks/useTodos";
import { useClientDispatch, useClientState } from "../state/clientState";
import type { Filter } from "../types";

const FILTERS: Filter[] = ["all", "active", "done"];

export function FilterBar() {
  const dispatch = useClientDispatch();
  const { filter } = useClientState();

  return (
    <div>
      {FILTERS.map((item) => (
        <button
          key={item}
          disabled={item === filter}
          onClick={() => dispatch({ type: "filter/set", payload: item })}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
```

6. В тот же файл добавьте поле поиска.

```tsx title="src/components/Dashboard.tsx (продолжение)"
export function SearchBox() {
  const dispatch = useClientDispatch();
  const { search } = useClientState();

  return (
    <input
      value={search}
      onChange={(event) =>
        dispatch({ type: "search/set", payload: event.target.value })
      }
      placeholder="Поиск по названию"
    />
  );
}
```

Теперь выбор пользователя.

```tsx title="src/components/Dashboard.tsx (продолжение)"
const USERS = [1, 2, 3];

export function UserPicker() {
  const dispatch = useClientDispatch();
  const { userId } = useClientState();

  return (
    <div>
      {USERS.map((id) => (
        <button
          key={id}
          disabled={id === userId}
          onClick={() => dispatch({ type: "user/set", payload: id })}
        >
          Пользователь {id}
        </button>
      ))}
    </div>
  );
}
```

7. И список, который применяет фильтр и поиск к серверным данным.

```tsx title="src/components/Dashboard.tsx (продолжение)"
export function TodoBoard() {
  const { filter, search, userId } = useClientState();
  const { todos, isLoading } = useTodos(userId);

  if (isLoading) return <p>Загружаем…</p>;

  const query = search.toLowerCase();
  const visibleTodos = todos.filter((todo) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "active" && !todo.completed) ||
      (filter === "done" && todo.completed);
    return matchesFilter && todo.title.toLowerCase().includes(query);
  });

  return (
    <ul>
      {visibleTodos.map((todo) => (
        <li key={todo.id}>
          {todo.completed ? "[x]" : "[ ]"} {todo.title}
        </li>
      ))}
    </ul>
  );
}
```

8. Оберните приложение в провайдер.

```tsx title="src/App.tsx"
import { FilterBar, SearchBox, TodoBoard, UserPicker } from "./components/Dashboard";
import { ClientStateProvider } from "./state/clientState";

export default function App() {
  return (
    <ClientStateProvider>
      <main>
        <h1>Задачи</h1>
        <FilterBar />
        <SearchBox />
        <UserPicker />
        <TodoBoard />
      </main>
    </ClientStateProvider>
  );
}
```

9. Добавьте первой строкой в каждую функцию компонента `console.log("render")`, откройте консоль и понажимайте кнопки. Печатают все четыре компонента — это подписка на всё состояние. Уберите логи.

## Самопроверка

- [ ] Я могу объяснить, что делает редьюсер и зачем нужно поле `type`.
- [ ] Я собрал приложение, в котором фильтры лежат в Context.
- [ ] Я видел, что все потребители контекста перерисовываются при любом изменении.
- [ ] Я называю три проблемы, из-за которых ставят Zustand или Redux Toolkit.
