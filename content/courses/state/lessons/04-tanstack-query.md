---
title: "TanStack Query: установка, QueryClientProvider и useQuery"
duration: 35
summary: "Подключаем TanStack Query и заменяем самодельный хук на useQuery: ключи, staleTime, состояния загрузки и ошибки"
tags: [tanstack query, useQuery, кэш, серверное состояние]
resources:
  - type: docs
    title: "TanStack Query: установка"
    url: https://tanstack.com/query/latest/docs/framework/react/installation
    lang: en
    note: "Раздел про React: какие пакеты ставить и как подключить провайдер."
  - type: docs
    title: "TanStack Query: быстрый старт"
    url: https://tanstack.com/query/latest/docs/framework/react/quick-start
    lang: en
    note: "Весь раздел: минимальное приложение с провайдером и запросом."
  - type: docs
    title: "TanStack Query: ключи запросов"
    url: https://tanstack.com/query/latest/docs/framework/react/guides/query-keys
    lang: en
    note: "Первые два раздела: как устроен ключ и почему в нём должно быть всё, от чего зависит запрос."
  - type: docs
    title: "useQuery: справочник"
    url: https://tanstack.com/query/latest/docs/framework/react/reference/useQuery
    lang: en
    note: "Список возвращаемых полей: data, error, isPending, isError, isSuccess, isFetching."
---

В прошлом уроке мы написали хук загрузки руками и убедились: работы много. Подключим TanStack Query — он делает то же самое и больше: кэш, отмена, повторы, обновление при возврате на вкладку. Наша задача — правильно описать запрос и показать его состояния на экране.

## Теория

### Из чего состоит библиотека

- `QueryClient` — хранилище кэша. Один на всё приложение.
- `QueryClientProvider` — кладёт клиент в Context, чтобы хуки могли им пользоваться.
- `useQuery` — подписывается на один кусок кэша и запускает запрос, если данных нет или они устарели.

Библиотека ничего не знает про ваш сервер: что и как запросить, описываете вы. Она отвечает за хранение ответов, обновление и подписки компонентов. Поэтому первый шаг всегда одинаков — провайдер в `main.tsx`, — а меняются только хуки с ключами и настройками. Сравните с уроком 3: там кэш, отмену и счётчик попыток мы писали руками, здесь они уже есть. Всю практику останется лишь описывать запросы и показывать их состояния.

### queryKey — адрес в кэше

Ключ — массив, который отличает одни данные от других: `["todos", userId]`. По ключу библиотека находит кэш, объединяет одинаковые запросы в один и позже сбрасывает устаревшее. Правило одно: всё, от чего зависит запрос, должно быть в ключе. Забыли `userId` — список первого пользователя покажется второму.

### staleTime — сколько данные считаются свежими

По умолчанию кэш устаревает сразу после получения. `staleTime: 30_000` говорит: тридцать секунд данные можно показывать без запроса. Устаревшие данные тоже показываются сразу, но параллельно уходит фоновый запрос — пользователь не смотрит на пустой экран.

### Состояния запроса

`isPending` — данных ещё нет, идёт первая загрузка. `isError` — запрос не удался, описание лежит в `error.message`. `isSuccess` — данные лежат в `data`.

```tsx title="Три состояния"
const query = useQuery({
  queryKey: ["todos", userId],
  queryFn: ({ signal }) => fetchTodos(userId, signal),
  staleTime: 30_000,
});

if (query.isPending) return <p>Загружаем…</p>;
if (query.isError) return <p>Ошибка: {query.error.message}</p>;
return <TodoList todos={query.data} />;
```

:::note Запомни
`isPending`, `isError` и `isSuccess` исключают друг друга — достаточно трёх условий подряд. А `isFetching` может быть верен одновременно с `isSuccess`: данные уже показаны, а фоновое обновление ещё идёт.
:::

## Практика

1. Установите пакет.

```bash title="Терминал"
npm install @tanstack/react-query
```

2. Подключите провайдер. Клиент создаётся один раз, вне компонента.

```tsx title="src/main.tsx"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
);
```

3. Хук загрузки стал короче. Сигнал передаётся в `fetch`, чтобы библиотека могла отменить запрос.

```ts title="src/hooks/useTodos.ts"
import { useQuery } from "@tanstack/react-query";
import { fetchTodos } from "../api/todos";

export function useTodos(userId: number) {
  return useQuery({
    queryKey: ["todos", userId],
    queryFn: ({ signal }) => fetchTodos(userId, signal),
    staleTime: 30_000,
  });
}
```

4. Создайте компонент статистики. Он использует тот же хук, а значит тот же ключ.

```tsx title="src/components/TodoStats.tsx"
import { useTodos } from "../hooks/useTodos";

export function TodoStats({ userId }: { userId: number }) {
  const query = useTodos(userId);
  const doneCount = query.data?.filter((todo) => todo.completed).length ?? 0;

  return <p>Выполнено: {doneCount}</p>;
}
```

5. Соберите `App`.

```tsx title="src/App.tsx"
import { useState } from "react";
import { TodoList } from "./components/TodoViews";
import { TodoStats } from "./components/TodoStats";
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
      {query.isSuccess && (
        <>
          <TodoStats userId={userId} />
          <TodoList todos={query.data} />
        </>
      )}
    </main>
  );
}
```

6. Откройте вкладку Network в DevTools. Запрос к задачам первого пользователя должен быть один, хотя хук вызывают два компонента. Переключите 1, затем 2 и вернитесь к 1 в течение тридцати секунд: на возвращении нового запроса не будет.

7. Не нравится, что список исчезает при смене пользователя? Добавьте в `useQuery` строку `placeholderData: keepPreviousData`, импортировав `keepPreviousData` из `@tanstack/react-query`. Прежний список останется на экране, пока идёт запрос.

## Самопроверка

- [ ] Я объясняю, зачем нужен `queryKey` и что будет, если забыть в нём зависимость.
- [ ] Я знаю, как `staleTime` влияет на число запросов.
- [ ] Я показываю загрузку и ошибку через `isPending` и `isError`.
- [ ] Я видел в Network, что два компонента с одним ключом шлют один запрос.
