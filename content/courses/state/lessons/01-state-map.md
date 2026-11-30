---
title: "Карта состояний: локальное, клиентское и серверное"
duration: 30
summary: "Учит различать три вида состояния в React-приложении и находить для каждого правильное место"
tags: [react, состояние, useState, серверные данные]
resources:
  - type: docs
    title: "Redux: как организовать состояние"
    url: https://redux.js.org/faq/organizing-state
    lang: en
    note: "Начните с первого вопроса о том, нужно ли держать в Redux всё состояние, и дочитайте до совета про состояние интерфейса."
  - type: docs
    title: "Заменяет ли TanStack Query Redux и MobX"
    url: https://tanstack.com/query/latest/docs/framework/react/guides/does-this-replace-client-state
    lang: en
    note: "Короткий ответ на главный вопрос курса: почему серверное и клиентское состояние — разные задачи."
  - type: tool
    title: "JSONPlaceholder: фейковый REST API"
    url: https://jsonplaceholder.typicode.com/
    lang: en
    note: "Откройте список /todos и посмотрите поля задачи: userId, id, title, completed. На этих данных построен весь курс."
---

Интерфейс — это функция от данных: поменялось состояние, и React перерисовал экран. Ошибки начинаются не в коде, а раньше: данные кладут не туда, где им место, а потом героически это исправляют. В этом уроке мы нарисуем карту состояний и соберём трекер задач, в котором у каждого вида данных будет своя комната.

## Теория

### Что называют состоянием

Состояние — это данные, которые могут измениться, пока работает приложение: текст в поле ввода, открытая вкладка, список задач с сервера. React узнаёт об изменении и рисует интерфейс заново. Хранится состояние в хранилище: им бывает хук `useState`, контекст или стор библиотеки.

### Локальное состояние

Это `useState` внутри одного компонента. Больше эти данные никому не нужны: текст в поле, состояние «подсказка открыта».

```tsx title="src/components/NewTodoForm.tsx"
import { useState } from "react";

export function NewTodoForm() {
  const [title, setTitle] = useState("");

  return (
    <input
      value={title}
      onChange={(event) => setTitle(event.target.value)}
      placeholder="Новая задача"
    />
  );
}
```

Правило простое: начинайте с локального состояния и поднимайте его наверх, только когда оно понадобилось другому компоненту.

### Клиентское состояние

Такие данные рождаются в браузере от действий пользователя и нужны нескольким частям приложения: фильтр задач, тема оформления, открыта ли боковая панель. На сервере их нет. Для них придуманы Context, Zustand, Redux Toolkit и MobX.

### Серверное состояние

Это данные, которые приходят по сети: список задач, профиль пользователя. У них три особенности:

- приложение ими не владеет — изменить может только запрос к серверу;
- они устаревают — другой человек мог удалить задачу прямо сейчас;
- запрос идёт долго, может повториться и может упасть.

Серверное состояние — это по сути кэш. Его нужно обновлять, перезапрашивать при ошибке и не путать ответы двух запросов. Этим занимаются TanStack Query и RTK Query.

### Типичные ошибки

1. Серверные данные складывают в глобальный стор и пишут загрузку вручную — получается самодельный кэш со всеми багами.
2. Всё состояние поднимают в один общий объект — и каждое нажатие клавиши перерисовывает приложение.
3. Сохраняют производные данные: «осталось задач» кладут в `useState` и забывают пересчитать.
4. Фильтры хранят внутри объекта с серверными данными — и повторный запрос их сбрасывает.

:::note Запомни
Задайте три вопроса. Это пришло с сервера? Значит, серверное состояние. Это создал пользователь, и это нужно нескольким компонентам? Клиентское. Нужно одному компоненту? Оставьте локальным.
:::

## Практика

Соберём трекер: список задач придёт с JSONPlaceholder, фильтр будет клиентским состоянием, а счётчик — производным значением.

1. Создайте проект и запустите его.

```bash title="Терминал"
npm create vite@latest state-demo -- --template react-ts
cd state-demo
npm install
npm run dev
```

2. Опишите типы — они понадобятся во всех уроках.

```ts title="src/types.ts"
export type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

export type Filter = "all" | "active" | "done";
```

3. Напишите хук для серверных данных. Он намеренно упрощён: всерьёз загрузкой займёмся в уроке 3.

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

4. Добавьте компонент фильтра.

```tsx title="src/components/TodoViews.tsx"
import type { Filter, Todo } from "../types";

const FILTERS: Filter[] = ["all", "active", "done"];
const FILTER_LABELS: Record<Filter, string> = {
  all: "Все",
  active: "Активные",
  done: "Готовые",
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

5. В тот же файл добавьте список задач.

```tsx title="src/components/TodoViews.tsx (продолжение)"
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

6. Соберите `App`. Фильтр — клиентское состояние приложения, а `visibleTodos` и `leftCount` — производные значения, их не хранят.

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
      <h1>Задачи</h1>
      <FilterBar filter={filter} onChange={setFilter} />
      <p>Осталось: {leftCount}</p>
      {isLoading ? <p>Загружаем…</p> : <TodoList todos={visibleTodos} />}
    </main>
  );
}
```

7. Откройте страницу, которую напечатала команда `npm run dev`. Должны появиться десять задач. Кнопки переключают фильтр, а счётчик считает активные задачи по всему списку, а не только по видимым.

## Самопроверка

- [ ] Я могу объяснить, чем серверное состояние отличается от клиентского.
- [ ] Я называю три признака серверного состояния и привожу пример каждого.
- [ ] Я не сохраняю производные данные в `useState`.
- [ ] У меня работает трекер с фильтром и счётчиком.
