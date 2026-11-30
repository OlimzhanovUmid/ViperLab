---
title: "Как выбрать: TanStack Query, Zustand, Redux Toolkit или MobX"
duration: 30
summary: "Сравниваем четыре инструмента, разбираем, когда библиотека не нужна, и соединяем TanStack Query со стором в одном приложении"
tags: [архитектура, выбор библиотеки, tanstack query, zustand]
resources:
  - type: docs
    title: "TanStack Query: сравнение с SWR, Apollo, RTK Query и React Router"
    url: https://tanstack.com/query/latest/docs/framework/react/comparison
    lang: en
    note: "Таблица возможностей: что умеет каждый инструмент для серверных данных."
  - type: docs
    title: "Заменяет ли TanStack Query Redux и MobX"
    url: https://tanstack.com/query/latest/docs/framework/react/guides/does-this-replace-client-state
    lang: en
    note: "Главный аргумент урока: кэш серверных данных и клиентское состояние — разные задачи."
  - type: docs
    title: "Суть MobX"
    url: https://mobx.js.org/the-gist-of-mobx
    lang: en
    note: "Три принципа MobX: состояние, производные значения и действия. Пригодятся в сравнении подходов."
  - type: docs
    title: "Почему Redux Toolkit — это современный Redux"
    url: https://redux-toolkit.js.org/introduction/why-rtk-is-redux-today
    lang: en
    note: "Заключение и список того, что входит в Toolkit: круг задач, для которых предназначен Redux."
---

Вы познакомились с четырьмя инструментами и, возможно, спрашиваете себя: какой правильный? Никакой. Каждый решает свою задачу и берёт свою плату. В этом уроке мы сравним их по делу и соберём трекер, в котором серверное и клиентское состояние живут в разных местах.

## Теория

### Сначала разделите состояние

Первый вопрос не «какая библиотека», а «где живут данные». Серверное состояние — в кэше запросов. Клиентское — в компоненте, если нужно там одному, иначе в сторе. Инструменты выбирают только после ответа.

### Сравнение

| | TanStack Query | Zustand | Redux Toolkit | MobX |
| --- | --- | --- | --- | --- |
| Для чего | серверное состояние | клиентское | клиентское | клиентское |
| Код для старта | немного | очень мало | несколько файлов | средне |
| Подписка на часть состояния | по ключу запроса | селекторы | селекторы | автоматическая |
| DevTools | есть | через middleware | лучшие в классе | есть |
| Асинхронность | основа библиотеки | вручную | thunk или RTK Query | вручную |

Когда что выбирать:

- данные приходят с сервера — TanStack Query почти всегда;
- маленький или средний проект без жёстких правил — Zustand;
- большая команда и единые правила для всех — Redux Toolkit;
- нравятся классы и «магическая» реактивность — MobX.

### Когда библиотека не нужна

- Одно значение в одном компоненте — `useState`.
- Несколько связанных значений со сложной логикой изменений — `useReducer`.
- Тема или язык для всего приложения с редкими обновлениями — Context.
- Один статичный запрос, который никто не обновляет, — хватит `fetch` в `useEffect`.

### Можно ли сочетать

Да, и часто нужно: TanStack Query для сервера плюс Zustand, Redux Toolkit или MobX для клиента. Нельзя — держать два инструмента для одного и того же: например, хранить список задач и в кэше запросов, и в сторе.

:::note Запомни
Серверные данные могут попасть в стор как снимок — например, для офлайн-режима. Но тогда у снимка должен быть один владелец и правило обновления. По умолчанию владелец серверных данных — кэш запросов.
:::

## Практика

Вернитесь к проекту после урока 6: в нём уже есть Zustand и TanStack Query. Добавим зависимый запрос — профиль пользователя, который грузится, только если панель профиля открыта.

1. Добавьте в стор фильтров поле `isProfileOpen` и действие `toggleProfile`.

```ts title="src/store/useFiltersStore.ts"
import { create } from "zustand";
import type { Filter } from "../types";

type FiltersState = {
  filter: Filter;
  userId: number;
  isProfileOpen: boolean;
  setFilter: (filter: Filter) => void;
  setUserId: (userId: number) => void;
  toggleProfile: () => void;
};

export const useFiltersStore = create<FiltersState>((set) => ({
  filter: "all",
  userId: 1,
  isProfileOpen: false,
  setFilter: (filter) => set({ filter }),
  setUserId: (userId) => set({ userId, filter: "all" }),
  toggleProfile: () => set((state) => ({ isProfileOpen: !state.isProfileOpen })),
}));
```

2. Вынесите запрос профиля в модуль `api`.

```ts title="src/api/users.ts"
export type User = {
  id: number;
  name: string;
  email: string;
};

export async function fetchUser(
  userId: number,
  signal?: AbortSignal,
): Promise<User> {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users/" + userId,
    { signal },
  );
  if (!response.ok) {
    throw new Error("Не удалось загрузить пользователя");
  }
  return (await response.json()) as User;
}
```

3. Хук `useUser` принимает флаг `enabled`: пока он ложный, запрос не уходит.

```ts title="src/hooks/useUser.ts"
import { useQuery } from "@tanstack/react-query";
import { fetchUser } from "../api/users";

export function useUser(userId: number, enabled: boolean) {
  return useQuery({
    queryKey: ["user", userId],
    queryFn: ({ signal }) => fetchUser(userId, signal),
    enabled,
    staleTime: 60_000,
  });
}
```

4. Создайте компоненты профиля. Клиентское состояние говорит, грузить ли серверное.

```tsx title="src/components/Profile.tsx"
import { useUser } from "../hooks/useUser";
import { useFiltersStore } from "../store/useFiltersStore";

export function ProfileToggle() {
  const toggleProfile = useFiltersStore((state) => state.toggleProfile);
  return <button onClick={toggleProfile}>Профиль</button>;
}

export function Profile() {
  const userId = useFiltersStore((state) => state.userId);
  const isProfileOpen = useFiltersStore((state) => state.isProfileOpen);
  const query = useUser(userId, isProfileOpen);

  if (!isProfileOpen) return null;
  if (query.isPending) return <p>Загружаем профиль…</p>;
  if (query.isError) return <p>Ошибка: {query.error.message}</p>;
  return <p>{query.data.name}</p>;
}
```

5. В `App.tsx` импортируйте `ProfileToggle` и `Profile`, а внутри `main` расставьте их так:

```tsx title="src/App.tsx (внутрь main)"
<h1>Задачи</h1>
<ProfileToggle />
<FilterBar />
<UserPicker />
<Profile />
```

6. Откройте Network: пока вы не нажали «Профиль», запроса к `/users` нет. Нажмите — уйдёт один запрос, повторные клики его не повторяют.

7. Заполните карту состояний проекта по образцу — она пригодится в итоговом проекте.

| Данные | Вид | Где живут |
| --- | --- | --- |
| Список задач пользователя | серверное | кэш TanStack Query |
| Имя пользователя | серверное | кэш TanStack Query |
| Фильтр «активные» | клиентское | Zustand |
| Тема оформления | клиентское | Zustand и `persist` |
| Фокус в поле ввода | локальное | DOM |

## Самопроверка

- [ ] Я делю состояние на серверное и клиентское до выбора библиотеки.
- [ ] Я могу назвать случай, когда хватит `useState`, `useReducer` или Context.
- [ ] Я соединил TanStack Query со стором и знаю, что в стор класть нельзя.
- [ ] Я написал карту состояний для своего проекта.
