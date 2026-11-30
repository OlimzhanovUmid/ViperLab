---
title: "Zustand: стор, селекторы, действия и persist"
duration: 35
summary: "Выносим фильтры и настройки интерфейса в стор Zustand и сравниваем его с Context"
tags: [zustand, селекторы, persist, клиентское состояние]
resources:
  - type: docs
    title: "Документация Zustand"
    url: https://zustand.docs.pmnd.rs/
    lang: en
    note: "Начните с раздела о первом сторе и раздела про TypeScript: создание стора и типизация состояния с действиями."
  - type: docs
    title: "Zustand: README с полной документацией"
    url: https://github.com/pmndrs/zustand/blob/main/README.md
    lang: en
    note: "Найдите по оглавлению выбор нескольких полей через useShallow, middleware persist и сравнение с другими библиотеками."
  - type: docs
    title: "Документация Zustand на pmndrs"
    url: https://pmndrs.github.io/zustand/
    lang: en
    note: "Раздел с руководствами: когда стор оправдан и когда достаточно хуков React."
---

Context из урока 2 заставил нас дробить провайдеры и помнить про `useMemo`. Zustand решает ту же задачу без провайдера: стор — это обычный хук с функцией `set`. Компонент перерисовывается, только когда изменилась та часть состояния, которую он выбрал. В этом уроке мы вынесем в Zustand фильтры и настройки интерфейса трекера.

## Теория

### Стор — это хук

```ts title="Минимальный стор"
import { create } from "zustand";

const useCounterStore = create((set) => ({
  count: 0,
  increase: () => set((state) => ({ count: state.count + 1 })),
}));
```

`create` возвращает хук. В функции лежат начальное состояние и действия. `set` объединяет переданный объект с текущим состоянием, поэтому spread писать не нужно.

### Селекторы

Компонент выбирает часть состояния функцией-селектором: `useCounterStore((state) => state.count)`. Изменился `count` — перерисовались только те, кто его читает. Выбрать несколько полей одним объектом нельзя: на каждом рендере получается новый объект, и компонент перерисовывается бесконечно. Для этого есть `useShallow`.

```tsx title="Выбор нескольких полей"
import { useShallow } from "zustand/react/shallow";

const { filter, userId } = useFiltersStore(
  useShallow((state) => ({ filter: state.filter, userId: state.userId })),
);
```

### Действия

Действие — функция в сторе. Она может менять несколько полей сразу: выбор пользователя сбрасывает фильтр.

### persist

`persist` сохраняет стор в `localStorage` и восстанавливает его при загрузке страницы. Для настроек интерфейса это то, что нужно.

### Zustand или Context

| Вопрос | Context | Zustand |
| --- | --- | --- |
| Провайдер | нужен | не нужен |
| Подписка на часть состояния | через несколько контекстов | селекторы |
| Действия рядом с состоянием | нет, редьюсер отдельно | да |
| Сохранение в localStorage | вручную | `persist` |
| Вызов вне React | нет | да, через `getState()` |

Функция `useTheme` в практике покажет, как стор уживается с обычными хуками React. Вне React стор тоже работает: `useCounterStore.getState()` вернёт текущее состояние, а `setState` его поменяет — это удобно в обработчиках вне компонентов. Переключите фильтр и посмотрите в React DevTools: `ThemeToggle` не перерисовывается, потому что читает другой стор. Что именно сохранил `persist`, видно во вкладке Application.

:::note Запомни
Zustand не заменяет TanStack Query. В стор кладут клиентское состояние: фильтры, тему, открытые панели. Серверные данные остаются в кэше запросов.
:::

## Практика

1. Установите пакет.

```bash title="Терминал"
npm install zustand
```

2. Создайте стор фильтров: состояние и действия в одном объекте.

```ts title="src/store/useFiltersStore.ts"
import { create } from "zustand";
import type { Filter } from "../types";

type FiltersState = {
  filter: Filter;
  userId: number;
  setFilter: (filter: Filter) => void;
  setUserId: (userId: number) => void;
};

export const useFiltersStore = create<FiltersState>((set) => ({
  filter: "all",
  userId: 1,
  setFilter: (filter) => set({ filter }),
  setUserId: (userId) => set({ userId, filter: "all" }),
}));
```

3. Создайте стор настроек интерфейса с `persist`.

```ts title="src/store/useUiStore.ts"
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type UiState = {
  theme: "light" | "dark";
  toggleTheme: () => void;
};

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      theme: "light",
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
    }),
    {
      name: "ui-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
```

4. Компонент фильтра читает из стора ровно два поля: значение и действие.

```tsx title="src/components/Controls.tsx"
import { useShallow } from "zustand/react/shallow";
import { useFiltersStore } from "../store/useFiltersStore";
import { useUiStore } from "../store/useUiStore";
import type { Filter } from "../types";

const FILTERS: Filter[] = ["all", "active", "done"];

export function FilterBar() {
  const filter = useFiltersStore((state) => state.filter);
  const setFilter = useFiltersStore((state) => state.setFilter);

  return (
    <div>
      {FILTERS.map((item) => (
        <button key={item} disabled={item === filter} onClick={() => setFilter(item)}>
          {item}
        </button>
      ))}
    </div>
  );
}
```

5. В тот же файл добавьте выбор пользователя и переключатель темы. `UserPicker` берёт два поля сразу — здесь нужен `useShallow`.

```tsx title="src/components/Controls.tsx (продолжение)"
const USERS = [1, 2, 3];

export function UserPicker() {
  const { userId, setUserId } = useFiltersStore(
    useShallow((state) => ({ userId: state.userId, setUserId: state.setUserId })),
  );

  return (
    <div>
      {USERS.map((id) => (
        <button key={id} disabled={id === userId} onClick={() => setUserId(id)}>
          Пользователь {id}
        </button>
      ))}
    </div>
  );
}

export function ThemeToggle() {
  const theme = useUiStore((state) => state.theme);
  const toggleTheme = useUiStore((state) => state.toggleTheme);

  return (
    <button onClick={toggleTheme}>
      {theme === "light" ? "Включить тёмную тему" : "Включить светлую тему"}
    </button>
  );
}
```

6. Фильтрация списка — чистая функция, её удобно тестировать отдельно.

```ts title="src/lib/filterTodos.ts"
import type { Filter, Todo } from "../types";

export function filterTodos(todos: Todo[], filter: Filter): Todo[] {
  if (filter === "active") {
    return todos.filter((todo) => !todo.completed);
  }
  if (filter === "done") {
    return todos.filter((todo) => todo.completed);
  }
  return todos;
}
```

7. Хук темы применяет настройку к странице.

```ts title="src/hooks/useTheme.ts"
import { useEffect } from "react";
import { useUiStore } from "../store/useUiStore";

export function useTheme() {
  const theme = useUiStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
}
```

8. Соберите `App`. Список задач остался с урока 5.

```tsx title="src/App.tsx"
import { FilterBar, ThemeToggle, UserPicker } from "./components/Controls";
import { TodoList } from "./components/TodoList";
import { useTodos } from "./hooks/useTodos";
import { useTheme } from "./hooks/useTheme";
import { filterTodos } from "./lib/filterTodos";
import { useFiltersStore } from "./store/useFiltersStore";

export default function App() {
  useTheme();
  const filter = useFiltersStore((state) => state.filter);
  const userId = useFiltersStore((state) => state.userId);
  const query = useTodos(userId);

  return (
    <main>
      <ThemeToggle />
      <h1>Задачи</h1>
      <FilterBar />
      <UserPicker />
      {query.isPending && <p>Загружаем…</p>}
      {query.isError && <p>Ошибка: {query.error.message}</p>}
      {query.isSuccess && (
        <TodoList todos={filterTodos(query.data, filter)} userId={userId} />
      )}
    </main>
  );
}
```

9. В конец `src/index.css` добавьте правило: тёмная тема меняет цвета системных элементов.

```css title="src/index.css (добавьте в конец файла)"
:root[data-theme="dark"] {
  color-scheme: dark;
}
```

10. Переключите тему и перезагрузите страницу — тема сохранится. Во вкладке Application в DevTools найдите хранилище localStorage: там появился ключ `ui-storage`.

## Самопроверка

- [ ] Я создаю стор и типизирую его состояние с действиями.
- [ ] Я выбираю несколько полей через `useShallow` и знаю, зачем это нужно.
- [ ] Я подключаю `persist` и вижу данные в `localStorage`.
- [ ] Я не кладу в стор серверные данные.
