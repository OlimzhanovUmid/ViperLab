---
title: "Паттерны: нормализация, формы с сервером, оптимистичные обновления"
duration: 40
summary: "Разбираем приёмы, которые повторяются из проекта в проект: нормализованный кэш, формы с мутациями и точная инвалидация"
tags: [паттерны, нормализация, формы, инвалидация]
resources:
  - type: docs
    title: "TanStack Query: оптимистичные обновления"
    url: https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates
    lang: en
    note: "Пример с одной задачей и совет в конце: когда оптимистичное обновление себя не окупает и проще дождаться ответа."
  - type: docs
    title: "Redux: производные данные и селекторы"
    url: https://redux.js.org/usage/deriving-data-selectors
    lang: en
    note: "Разделы о запоминании результатов селекторов: зачем это нужно, если селектор возвращает массив."
  - type: docs
    title: "Redux: как организовать состояние"
    url: https://redux.js.org/faq/organizing-state
    lang: en
    note: "Ответ о вложенных и связанных данных: почему списки хранят как словари по идентификатору."
  - type: docs
    title: "TanStack Query: инвалидация кэша"
    url: https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation
    lang: en
    note: "Как запрос сопоставляется с ключом: разница между точечной и общей инвалидацией."
---

Инструменты изучены. Теперь важен не выбор библиотеки, а приёмы, которые повторяются из проекта в проект. В этом уроке разберём четыре: как хранить списки, чтобы удобно искать, как отправлять формы, когда показывать изменения сразу и как обновлять кэш точно, а не по площади.

## Теория

### Нормализация

Массив задач удобен для вывода и неудобен для поиска: чтобы найти одну задачу, приходится перебирать список. Нормализация — хранить те же данные иначе: словарь `byId` и массив `ids`. Поиск становится мгновенным, а одна и та же задача не дублируется в нескольких местах.

```ts title="Две формы одних данных"
type TodoArray = Todo[]; // как пришло с сервера

type TodosMap = {
  // как удобно хранить
  byId: Record<number, Todo>;
  ids: number[];
};
```

В TanStack Query помогает `select`: он преобразует данные на выходе, не трогая кэш, и пересчитывается, только когда данные изменились.

### Формы и сервер

Состояние формы — клиентское: введённый текст нужен только самой форме. Отправка — мутация. Схема одна и та же:

- контролируемые поля на `useState`;
- `useMutation` отправляет форму, `isPending` блокирует кнопку;
- после успеха поля очищаются, после ошибки остаются, чтобы не перепечатывать.

Запрос уходит только при отправке формы, а не на каждое нажатие клавиши. В практике это видно по кнопке: она неактивна, пока в поле только пробелы. Примеры урока — на TanStack Query, но нормализация и работа с формами одинаковы в любом инструменте.

### Оптимистичные обновления: когда и с каким откатом

Оптимистичное обновление уместно, когда действие простое и его легко отменить: галочка, лайк, удаление из списка. Если операция запускает цепочку событий на сервере — оплату, отправку письма, — дождитесь ответа. Откат в `onError` обязателен всегда: иначе интерфейс соврёт пользователю.

### Инвалидация: точная или общая

| Что изменилось | Что сбрасывать |
| --- | --- |
| Одна задача, на экране только её список | `["todos", userId]` |
| Добавление: могли измениться счётчики и другие списки | `["todos"]` |
| Сервер вернул новый объект | `setQueryData` вместо запроса |

:::tip Совет
`invalidateQueries` не удаляет данные. Они остаются на экране, помечаются устаревшими, и библиотека перезапрашивает их в фоне.
:::

## Практика

Вернитесь к проекту после урока 5 и добавим форму новой задачи. Чтобы не зависеть от стора, выбор пользователя в `App` снова держится на `useState`.

1. Добавьте в конец `src/api/todos.ts` функцию создания задачи.

```ts title="src/api/todos.ts (добавьте в конец файла)"
export async function createTodo(userId: number, title: string): Promise<Todo> {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos", {
    method: "POST",
    headers: { "Content-type": "application/json; charset=UTF-8" },
    body: JSON.stringify({ userId, title, completed: false }),
  });
  if (!response.ok) {
    throw new Error("Не удалось добавить задачу");
  }
  return (await response.json()) as Todo;
}
```

2. Научите хук `useTodos` отдавать нормализованные данные.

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

3. Список задач теперь строится по `ids`. Замените им файл `src/components/TodoList.tsx`.

```tsx title="src/components/TodoList.tsx"
import type { TodosMap } from "../hooks/useTodos";
import type { Todo } from "../types";
import { TodoItem } from "./TodoItem";

export function TodoList({ todos, userId }: { todos: TodosMap; userId: number }) {
  const items: Todo[] = todos.ids.map((id) => todos.byId[id]);
  if (items.length === 0) return <p>Нет задач</p>;

  return (
    <ul>
      {items.map((todo) => (
        <TodoItem key={todo.id} todo={todo} userId={userId} />
      ))}
    </ul>
  );
}
```

4. Создайте форму: состояние, мутация и запись ответа сервера в кэш.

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

5. Допишите отправку и разметку.

```tsx title="src/components/NewTodoForm.tsx (продолжение)"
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
        placeholder="Новая задача"
      />
      <button disabled={isPending || title.trim() === ""}>
        {isPending ? "Добавляем…" : "Добавить"}
      </button>
      {isError && <p>Не удалось добавить задачу. Попробуйте ещё раз.</p>}
    </form>
  );
}
```

6. Соберите `App`.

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
      <h1>Задачи</h1>
      <UserPicker userId={userId} onChange={setUserId} />
      <NewTodoForm userId={userId} />
      {query.isPending && <p>Загружаем…</p>}
      {query.isError && <p>Ошибка: {query.error.message}</p>}
      {query.isSuccess && <TodoList todos={query.data} userId={userId} />}
    </main>
  );
}
```

7. Добавьте задачу: она появится в списке сразу, без перезагрузки. В `setQueryData` мы положили массив, хотя хук отдаёт словарь: `select` меняет только то, что выходит из хука, а в кэше лежит массив. JSONPlaceholder не сохранит новую задачу, поэтому после следующего фонового обновления она исчезнет.

## Самопроверка

- [ ] Я объясняю, что такое нормализация и зачем нужен `select`.
- [ ] Я отправляю форму через `useMutation` и блокирую кнопку на `isPending`.
- [ ] Я знаю, когда данные пишут в кэш через `setQueryData`, а когда инвалидируют.
- [ ] У меня работает форма добавления задачи.
