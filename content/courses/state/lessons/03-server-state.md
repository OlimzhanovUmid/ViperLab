---
title: "Серверное состояние: почему fetch в useEffect — лишь начало"
duration: 40
summary: "Пишем хук загрузки данных своими руками и находим в нём гонки, лишние запросы, устаревание и повторные попытки"
tags: [react, useEffect, fetch, серверное состояние]
resources:
  - type: docs
    title: "TanStack Query: важные настройки по умолчанию"
    url: https://tanstack.com/query/latest/docs/framework/react/guides/important-defaults
    lang: en
    note: "Список того, что библиотека делает автоматически: повторы, обновление при фокусе, устаревание. Это план нашего урока."
  - type: docs
    title: "TanStack Query: запросы"
    url: https://tanstack.com/query/latest/docs/framework/react/guides/queries
    lang: en
    note: "Посмотрите, какие состояния и варианты поведения даёт хук запроса из коробки, и сравните с тем, что мы пишем руками."
  - type: docs
    title: "TanStack Query: примеры кэширования"
    url: https://tanstack.com/query/latest/docs/framework/react/guides/caching
    lang: en
    note: "Примеры со staleTime и запросом, который используют два компонента."
---

`fetch` внутри `useEffect` — то, с чего начинают все. Сработал эффект, пришёл ответ, вызвали `setState` — вроде работает. Работает, пока пользователь не начал щёлкать быстро, пока сеть не дрогнула и пока те же данные не понадобились второму компоненту. В этом уроке мы напишем хук загрузки по-настоящему и посчитаем, сколько стоит самодельный кэш.

## Теория

### Четыре проблемы знакомого кода

```tsx title="Знакомый кусочек"
useEffect(() => {
  fetch(url)
    .then((response) => response.json())
    .then((data) => setTodos(data));
}, [url]);
```

- Нет состояний: пользователь не видит ни загрузки, ни ошибки.
- Нет отмены: ответ устаревшего запроса может перезаписать свежий.
- Нет кэша: каждое монтирование компонента — новый запрос.
- Нет повторов: неудачный запрос не повторится, а данные никогда не обновятся.

### Гонка запросов

Пользователь нажал «Пользователь 1», а следом «Пользователь 2». Если ответ на первый запрос придёт позже второго, под заголовком «Пользователь 2» окажется чужой список. Побеждает не последний запрос, а самый быстрый ответ. Лечится отменой: перед новым запросом старый прерывается через `AbortController`, и его ответ просто игнорируется.

### Кэш и устаревание

Кэш — сохранённый ответ. Вернувшись к пользователю, чей список уже загружен, данные показывают мгновенно. У каждого элемента кэша есть свежесть: свежие данные показывают, не спрашивая сервер, устаревшие — показывают и тут же обновляют. Сколько считать данные свежими, решаете вы: для курсов валют и минуты много, для списка стран хватит часа. Наш хук поступает проще: пока вы не нажали «Обновить», данные считаются вечными.

### Повторы запросов

Повторы бывают трёх видов, и все три полезны:

- объединение: два компонента просят одно и то же — уходит один запрос;
- повторная попытка: сеть моргнула — запрос повторяется сам;
- обновление: при возврате на вкладку, при подключении к сети, по таймеру.

:::warning Осторожно
`useEffect` с `fetch` — нормальное решение для маленького проекта с одним-двумя запросами. Но каждый пункт из списка выше придётся написать и проверить самостоятельно. В следующем уроке это сделает библиотека.
:::

## Практика

Напишем хук `useTodos(userId)`: состояния, отмена, кэш и кнопка повтора.

1. Вынесите запрос в модуль `api` — он останется с нами до конца курса.

```ts title="src/api/todos.ts"
import type { Todo } from "../types";

export async function fetchTodos(
  userId: number,
  signal?: AbortSignal,
): Promise<Todo[]> {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/todos?userId=" + userId,
    { signal },
  );
  if (!response.ok) {
    throw new Error("Ошибка запроса: " + response.status);
  }
  return (await response.json()) as Todo[];
}
```

2. Первая версия хука — состояния загрузки и ошибки.

```ts title="src/hooks/useTodos.ts"
import { useEffect, useState } from "react";
import { fetchTodos } from "../api/todos";
import type { Todo } from "../types";

export function useTodos(userId: number) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setIsLoading(true);
    setError(null);
    fetchTodos(userId)
      .then((data) => setTodos(data))
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "Что-то пошло не так");
      })
      .finally(() => setIsLoading(false));
  }, [userId]);

  return { todos, isLoading, error };
}
```

3. Поймайте гонку: включите в DevTools замедление сети Slow 3G и быстро нажмите «Пользователь 1», затем «Пользователь 2».

4. Замените файл целиком: добавляем кэш, отмену и счётчик попыток.

```ts title="src/hooks/useTodos.ts"
import { useCallback, useEffect, useState } from "react";
import { fetchTodos } from "../api/todos";
import type { Todo } from "../types";

const cache = new Map<number, Todo[]>();

export function useTodos(userId: number) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const cached = cache.get(userId);
    if (cached !== undefined) {
      setTodos(cached);
      setIsLoading(false);
    } else {
      setTodos([]);
      setIsLoading(true);
    }
    setError(null);
```

5. Допишите вторую половину эффекта и возврат хука.

```ts title="src/hooks/useTodos.ts (продолжение)"
    const controller = new AbortController();
    fetchTodos(userId, controller.signal)
      .then((data) => {
        cache.set(userId, data);
        setTodos(data);
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : "Что-то пошло не так");
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [userId, attempt]);

  const refetch = useCallback(() => setAttempt((count) => count + 1), []);

  return { todos, isLoading, error, refetch };
}
```

6. Добавьте выбор пользователя.

```tsx title="src/components/UserPicker.tsx"
const USERS = [1, 2, 3];

export function UserPicker({
  userId,
  onChange,
}: {
  userId: number;
  onChange: (next: number) => void;
}) {
  return (
    <div>
      {USERS.map((id) => (
        <button key={id} disabled={id === userId} onClick={() => onChange(id)}>
          Пользователь {id}
        </button>
      ))}
    </div>
  );
}
```

7. Соберите `App`.

```tsx title="src/App.tsx"
import { useState } from "react";
import { TodoList } from "./components/TodoViews";
import { UserPicker } from "./components/UserPicker";
import { useTodos } from "./hooks/useTodos";

export default function App() {
  const [userId, setUserId] = useState(1);
  const { todos, isLoading, error, refetch } = useTodos(userId);

  return (
    <main>
      <h1>Задачи пользователя {userId}</h1>
      <UserPicker userId={userId} onChange={setUserId} />
      {isLoading && <p>Загружаем…</p>}
      {error && (
        <p>
          {error} <button onClick={refetch}>Повторить</button>
        </p>
      )}
      {!isLoading && !error && <TodoList todos={todos} />}
    </main>
  );
}
```

8. Проверьте себя. Переключите пользователей туда и обратно: второй раз список появляется без запроса. Включите Slow 3G и быстро нажмите 1 и 2 — список всегда соответствует заголовку. Отключите сеть и нажмите «Повторить».

Наш хук умеет четыре вещи. Повторы при ошибке, обновление при фокусе окна и объединение одинаковых запросов остались за кадром. В следующем уроке библиотека даст их из коробки.

## Самопроверка

- [ ] Я называю четыре проблемы `fetch` в `useEffect`.
- [ ] Я объясняю, что такое гонка запросов, и отменяю запрос через `AbortController`.
- [ ] Я сделал кэш и видел в Network, что повторный запрос не уходит.
- [ ] Я могу перечислить, чего моему хуку не хватает до библиотеки.
