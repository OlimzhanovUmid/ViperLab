---
title: "TanStack Query: useMutation, инвалидация кэша и оптимистичные обновления"
duration: 45
summary: "Учимся менять данные на сервере: useMutation, сброс устаревшего кэша и интерфейс, который отвечает на действия мгновенно"
tags: [tanstack query, useMutation, оптимистичные обновления, инвалидация]
resources:
  - type: docs
    title: "TanStack Query: мутации"
    url: https://tanstack.com/query/latest/docs/framework/react/guides/mutations
    lang: en
    note: "Основы и побочные эффекты: как устроен useMutation и что происходит в onSuccess и onSettled."
  - type: docs
    title: "TanStack Query: инвалидация кэша"
    url: https://tanstack.com/query/latest/docs/framework/react/guides/query-invalidation
    lang: en
    note: "Как запросы сопоставляются с ключом и почему ключ «todos» сбрасывает все списки пользователей."
  - type: docs
    title: "TanStack Query: оптимистичные обновления"
    url: https://tanstack.com/query/latest/docs/framework/react/guides/optimistic-updates
    lang: en
    note: "Пример с одной задачей: на нём построена практика урока. Разобраны onMutate, onError и onSettled."
  - type: docs
    title: "useMutation: справочник"
    url: https://tanstack.com/query/latest/docs/framework/react/reference/useMutation
    lang: en
    note: "Возвращаемые поля: mutate, isPending, isError, variables."
---

Читать данные — половина дела. Пользователь отмечает задачу выполненной или удаляет её и ждёт, что экран отреагирует сразу, а не после поездки на сервер. В этом уроке мы научим трекер менять данные и отвечать на действия мгновенно.

## Теория

### useMutation

`useQuery` читает, `useMutation` меняет: POST, PUT, PATCH, DELETE. Мутация не запускается сама — её вызываете вы через `mutate`. Хук возвращает `isPending` и `isError`, чтобы показать ход операции.

### Инвалидация кэша

После изменения данные в кэше устарели. `invalidateQueries` помечает запросы устаревшими и перезапускает те, что сейчас на экране:

```tsx title="Сброс устаревшего кэша"
import { useMutation, useQueryClient } from "@tanstack/react-query";

const queryClient = useQueryClient();

const { mutate } = useMutation({
  mutationFn: toggleTodo,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["todos"] });
  },
});
```

Ключ сравнивается по началу: `["todos"]` затронет и `["todos", 1]`, и `["todos", 2]`.

### Оптимистичное обновление

Оптимистичным называют изменение, при котором интерфейс обновляется до ответа сервера. Если сервер ответил успехом, ничего не происходит; если ошибкой — данные откатываются. Три шага:

1. `onMutate`: отменяем летящие запросы, запоминаем прежний список и сразу пишем в кэш новый.
2. `onError`: возвращаем сохранённое.
3. `onSettled`: в любом случае сбрасываем кэш — сервер вернёт свежие данные.

Отменить летящие запросы важно: ответ старого запроса перезаписал бы уже исправленный список. Аргумент, переданный в `mutate`, приходит и в колбэки — так мы узнаём, какую именно задачу откатывать. Ошибиться с подходом не страшно: инвалидация и оптимистичное обновление меняются местами без переделки интерфейса. Главное — не оставлять интерфейс в состоянии, которого нет на сервере.

### Что выбрать

| Ситуация | Подход |
| --- | --- |
| Сервер сам знает, что изменилось: счётчики, чужие списки | инвалидация |
| Результат виден сразу: галочка, лайк | оптимистичное обновление |
| Операция редкая и важная | ждать ответа, показывать `isPending` |
| Сервер вернул обновлённый объект | записать его в кэш через `setQueryData` |

:::warning Осторожно
JSONPlaceholder делает вид, что сохраняет: отвечает успехом, но следующий GET вернёт исходные данные. Поэтому после инвалидации галочка вернётся на место. Это не ошибка в коде: сервер остаётся источником истины, а настоящий сервер вернул бы уже изменённую задачу.
:::

## Практика

1. Добавьте в конец `src/api/todos.ts` две функции: изменение и удаление.

```ts title="src/api/todos.ts (добавьте в конец файла)"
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
    throw new Error("Не удалось обновить задачу");
  }
  return (await response.json()) as Todo;
}

export async function deleteTodo(todo: Todo): Promise<void> {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/todos/" + todo.id,
    { method: "DELETE" },
  );
  if (!response.ok) {
    throw new Error("Не удалось удалить задачу");
  }
}
```

2. Создайте хуки мутаций. Удаление — простой вариант: ждём ответа и сбрасываем кэш.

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

3. В тот же файл добавьте оптимистичное переключение.

```ts title="src/hooks/useTodoMutations.ts (продолжение)"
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

4. Создайте компонент задачи.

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
      <button onClick={() => remove.mutate(todo)}>Удалить</button>
    </li>
  );
}
```

5. Список задач переезжает в собственный файл. Функцию `TodoList` из `TodoViews.tsx` удалите.

```tsx title="src/components/TodoList.tsx"
import type { Todo } from "../types";
import { TodoItem } from "./TodoItem";

export function TodoList({ todos, userId }: { todos: Todo[]; userId: number }) {
  if (todos.length === 0) return <p>Нет задач</p>;

  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} userId={userId} />
      ))}
    </ul>
  );
}
```

6. Обновите `App`: список получает `userId`, а статистика больше не нужна.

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
      <h1>Задачи</h1>
      <UserPicker userId={userId} onChange={setUserId} />
      {query.isPending && <p>Загружаем…</p>}
      {query.isError && <p>Ошибка: {query.error.message}</p>}
      {query.isSuccess && <TodoList todos={query.data} userId={userId} />}
    </main>
  );
}
```

7. Откройте Network и щёлкните по задаче: за PATCH следует GET — это инвалидация. Включите в DevTools режим Offline и щёлкните снова: галочка переключится и вернётся, а в консоли появится ошибка. Это откат.

8. Чтобы увидеть оптимистичный результат «вживую», закомментируйте строку с `invalidateQueries` в `onSettled`: теперь кэш никто не перезаписывает, и галочка остаётся. На настоящем сервере эту строку убирать не нужно.

## Самопроверка

- [ ] Я запускаю мутацию через `mutate` и показываю `isPending`.
- [ ] Я объясняю, почему инвалидация по ключу `["todos"]` обновляет списки всех пользователей.
- [ ] Я сделал оптимистичное обновление и видел откат при ошибке.
- [ ] Я выбираю между инвалидацией и `setQueryData` по ситуации.
