---
title: "MobX: observable, computed, action и observer"
duration: 40
summary: "Описываем состояние трекера в классе с makeAutoObservable и подключаем его к React через observer, autorun и reaction"
tags: [mobx, observer, computed, реактивность]
resources:
  - type: docs
    title: "MobX и React за десять минут"
    url: https://mobx.js.org/getting-started
    lang: en
    note: "Весь раздел: наблюдаемое состояние, вычисляемые значения, действия и компонент observer. Практика урока идёт по этим шагам."
  - type: docs
    title: "MobX: интеграция с React"
    url: https://mobx.js.org/react-integration
    lang: en
    note: "Раздел о том, как observer делает компонент реактивным и что он отслеживает при рендере."
  - type: docs
    title: "MobX: как устроена реактивность"
    url: https://mobx.js.org/understanding-reactivity
    lang: en
    note: "Разделы о реакциях на наблюдаемые данные и о вычисляемых значениях: что и когда пересчитывается."
---

Zustand и Redux просят вас самим решать, какую часть состояния выбрать и когда перерисоваться. MobX идёт с другой стороны: вы описываете состояние, а библиотека следит, кто что прочитал. Компонент перерисовывается ровно тогда, когда изменилось то, что он показал. В этом уроке мы перепишем состояние трекера в стиле MobX.

## Теория

### Четыре понятия

- `observable` — наблюдаемое состояние. Вызов `makeAutoObservable(this)` в конструкторе делает такими все поля класса.
- `computed` — вычисляемое значение, геттер. Пересчитывается, только когда изменились зависимости, и запоминает результат.
- `action` — метод, который меняет состояние. Менять наблюдаемое поле вне действия нельзя: по умолчанию MobX предупредит об этом в консоли.
- `observer` — обёртка из `mobx-react-lite`. Она подписывает компонент на всё, что тот прочитал во время рендера.

```ts title="Состояние в классе"
class CounterStore {
  count = 0;

  constructor() {
    makeAutoObservable(this);
  }

  get double() {
    return this.count * 2;
  }

  increase() {
    this.count += 1;
  }
}
```

### Реакции

`autorun` запускается сразу и при каждом изменении прочитанных данных. `reaction` следит за конкретным значением и запускает вторую функцию, только когда оно изменилось. Разница важна: `autorun` реагирует на всё, что успел прочитать, а `reaction` — только на то, что возвращает первая функция. Так состояние связывают с тем, что вне React: консолью, `localStorage`, анимацией.

```ts
autorun(() => console.log(store.filter));

reaction(
  () => store.filter,
  (filter) => localStorage.setItem("filter", filter),
);
```

### Асинхронность и runInAction

После `await` вы уже вне действия, и присваивать наблюдаемые поля напрямую нельзя. Обёртка `runInAction` открывает новое действие и снимает предупреждение.

### MobX и серверные данные

MobX управляет клиентским состоянием. Серверные данные тоже можно положить в стор, но загрузку, кэш и повторы придётся писать вручную. Поэтому часто встречается пара MobX и TanStack Query. Мы поступим так же: в сторе лежат фильтры, а загрузка задач написана руками.

Разберите `loadTodos` в практике. До `await` меняется `status` — это разрешено, код ещё выполняется внутри действия. После `await` изменения обёрнуты в `runInAction`. Когда всё заработает, нажмите фильтры и проследите в консоли: `autorun` печатает при каждом изменении, потому что читает и `filter`, и `visibleTodos`. А `reaction` пишет в `localStorage` молча — проверьте ключ `saved-filter` во вкладке Application.

:::tip Совет
Один экземпляр класса-стора на приложение. Создайте его там же, в файле стора, и экспортируйте — так делает документация MobX.
:::

## Практика

1. Установите пакеты.

```bash title="Терминал"
npm install mobx mobx-react-lite
```

2. Создайте стор: поля и вычисляемые значения.

```ts title="src/store/TodosStore.ts"
import { makeAutoObservable, runInAction } from "mobx";
import { fetchTodos } from "../api/todos";
import type { Filter, Todo } from "../types";

export class TodosStore {
  todos: Todo[] = [];
  status: "idle" | "loading" | "error" = "loading";
  filter: Filter = "all";
  userId = 1;

  constructor() {
    makeAutoObservable(this);
  }

  get visibleTodos(): Todo[] {
    if (this.filter === "active") {
      return this.todos.filter((todo) => !todo.completed);
    }
    if (this.filter === "done") {
      return this.todos.filter((todo) => todo.completed);
    }
    return this.todos;
  }

  get leftCount(): number {
    return this.todos.filter((todo) => !todo.completed).length;
  }
```

3. Допишите действия и создайте экземпляр.

```ts title="src/store/TodosStore.ts (продолжение)"
  setFilter(filter: Filter) {
    this.filter = filter;
  }

  setUserId(userId: number) {
    this.userId = userId;
    void this.loadTodos();
  }

  async loadTodos() {
    this.status = "loading";
    try {
      const todos = await fetchTodos(this.userId);
      runInAction(() => {
        this.todos = todos;
        this.status = "idle";
      });
    } catch {
      runInAction(() => {
        this.status = "error";
      });
    }
  }
}

export const todosStore = new TodosStore();
```

4. Опишите реакции: одна пишет в консоль, вторая сохраняет фильтр.

```ts title="src/store/reactions.ts"
import { autorun, reaction } from "mobx";
import { todosStore } from "./TodosStore";

autorun(() => {
  const count = todosStore.visibleTodos.length;
  console.log("Фильтр:", todosStore.filter, "видимых задач:", count);
});

reaction(
  () => todosStore.filter,
  (filter) => localStorage.setItem("saved-filter", filter),
);

const savedFilter = localStorage.getItem("saved-filter");
if (savedFilter === "active" || savedFilter === "done" || savedFilter === "all") {
  todosStore.setFilter(savedFilter);
}
```

5. Подключите реакции в `main.tsx`: добавьте `import "./store/reactions";` рядом с остальными импортами.

6. Создайте компоненты. `observer` превратит их в подписчиков стора.

```tsx title="src/components/Controls.tsx"
import { observer } from "mobx-react-lite";
import { todosStore } from "../store/TodosStore";
import type { Filter } from "../types";

const FILTERS: Filter[] = ["all", "active", "done"];

export const FilterBar = observer(function FilterBar() {
  return (
    <div>
      {FILTERS.map((item) => (
        <button
          key={item}
          disabled={item === todosStore.filter}
          onClick={() => todosStore.setFilter(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
});
```

7. В тот же файл добавьте выбор пользователя.

```tsx title="src/components/Controls.tsx (продолжение)"
const USERS = [1, 2, 3];

export const UserPicker = observer(function UserPicker() {
  return (
    <div>
      {USERS.map((id) => (
        <button
          key={id}
          disabled={id === todosStore.userId}
          onClick={() => todosStore.setUserId(id)}
        >
          Пользователь {id}
        </button>
      ))}
    </div>
  );
});
```

8. И список задач, который читает вычисляемые значения.

```tsx title="src/components/Controls.tsx (продолжение)"
export const TodoBoard = observer(function TodoBoard() {
  const { status, visibleTodos, leftCount } = todosStore;
  if (status === "loading") return <p>Загружаем…</p>;
  if (status === "error") return <p>Не удалось загрузить задачи</p>;

  return (
    <>
      <p>Осталось: {leftCount}</p>
      <ul>
        {visibleTodos.map((todo) => (
          <li key={todo.id}>
            {todo.completed ? "[x]" : "[ ]"} {todo.title}
          </li>
        ))}
      </ul>
    </>
  );
});
```

9. Соберите `App`.

```tsx title="src/App.tsx"
import { useEffect } from "react";
import { FilterBar, TodoBoard, UserPicker } from "./components/Controls";
import { todosStore } from "./store/TodosStore";

export default function App() {
  useEffect(() => {
    void todosStore.loadTodos();
  }, []);

  return (
    <main>
      <h1>Задачи</h1>
      <FilterBar />
      <UserPicker />
      <TodoBoard />
    </main>
  );
}
```

10. Откройте консоль и понажимайте фильтры: `autorun` печатает при каждом изменении. Перезагрузите страницу — фильтр сохранился, его вернула `reaction`.

## Самопроверка

- [ ] Я объясняю, что делают `makeAutoObservable`, `computed` и `action`.
- [ ] Я оборачиваю компоненты в `observer` и вижу, как они обновляются.
- [ ] Я знаю, зачем нужен `runInAction` после `await`.
- [ ] Я написал `autorun` и `reaction` и видел их работу в консоли.
