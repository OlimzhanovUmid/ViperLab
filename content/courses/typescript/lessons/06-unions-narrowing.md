---
title: "Объединения, литеральные типы и сужение: union и Discriminated Unions"
duration: 40
summary: "Учимся описывать значения с несколькими вариантами, сужать тип через typeof и instanceof, собирать объединения с полем-признаком и писать функции-предикаты."
tags: [typescript, union, narrowing, литеральные типы, предикаты]
resources:
  - type: docs
    title: "Сужение типов"
    url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html"
    lang: en
    note: "Весь раздел: typeof, проверки на null и undefined, instanceof, оператор in и объединения с полем-признаком."
  - type: docs
    title: "Подробнее о функциях"
    url: "https://www.typescriptlang.org/docs/handbook/2/functions.html"
    lang: en
    note: "Подраздел о предикатах типов — сигнатурах вида value is Note."
  - type: tutorial
    title: "Руководство по TypeScript на Metanit"
    url: "https://metanit.com/web/typescript/"
    lang: ru
    note: "Разделы об объединениях и сужении типов на русском."
---

Значение не всегда имеет один тип: заметка может не найтись, дата изменения отсутствует, а данные из `localStorage` оказываются чем угодно. Объединения описывают такие случаи, а сужение помогает TypeScript доказать, что перед нами именно тот вариант, с которым можно работать. Заодно введём в приложении состояния загрузки.

## Теория

### Объединения и литеральные типы

```ts
type SortOrder = "new" | "old";
type Id = string | number;

let id: Id = "n-1";
id = 42;

id.toUpperCase();
// error TS2339: Property 'toUpperCase' does not exist on type 'string | number'.
```

Объединение перечисляет допустимые типы через `|`. Литеральный тип — не «какая-то строка», а конкретное значение: в `SortOrder` их два, и `"popular"` туда не попадёт. Со значением объединения можно делать только то, что разрешено каждому члену: у числа нет метода `toUpperCase`, поэтому проверка не проходит.

### Сужение

Сужение (narrowing) — это когда TypeScript следит за условиями и в каждой ветке сужает тип до нужного варианта.

```ts
function describeId(id: string | number): string {
  if (typeof id === "string") {
    return `строка: ${id.toUpperCase()}`; // здесь id — string
  }
  return `число: ${id.toFixed(0)}`; // здесь id — number
}
```

Сузить тип можно проверкой `typeof`, сравнением с `null` и `undefined`, оператором `instanceof`, проверкой `"свойство" in объект` и `Array.isArray`. Так добираются до необязательного свойства:

```ts
function changedAt(note: Note): string {
  if (note.updatedAt === undefined) {
    return "не изменялась";
  }
  return new Date(note.updatedAt).toLocaleDateString("ru-RU");
}
```

### Discriminated Unions

```ts
export type LoadState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ready"; notes: Note[] }
  | { status: "failed"; error: string };
```

Это объединение с общим полем-признаком. Варианты различаются значением `status`, и по нему TypeScript определяет, какие ещё поля доступны:

```ts
function label(state: LoadState): string {
  switch (state.status) {
    case "ready":
      return `Загружено заметок: ${state.notes.length}`;
    case "failed":
      return `Ошибка: ${state.error}`;
    default:
      return "Ждём данные";
  }
}
```

Написать `state.error` в ветке `ready` не выйдет — TS2339 напомнит, что у этого варианта есть только `notes`. Чтобы компилятор ругался, когда вы забыли обработать новый вариант, добавляют проверку полноты в `default`:

```ts
default: {
  const check: never = state;
  return check;
}
```

Если в `LoadState` появится вариант, которого нет в `switch`, он попадёт в `default` и не сможет стать `never`:

```text
error TS2322: Type '{ status: "empty"; }' is not assignable to type 'never'.
```

### Функции-предикаты

Данные снаружи — ответ сервера, содержимое `localStorage` — приходят как `unknown`. Одного `typeof` мало: нужно проверить несколько полей. Такой код выносят в функцию с типом-предикатом.

```ts
function isNote(value: unknown): value is Note {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  return typeof candidate.id === "string" && typeof candidate.title === "string";
}
```

Запись `value is Note` означает: если функция вернула `true`, аргумент можно считать заметкой. `Record<string, unknown>` говорит, что у объекта могут быть любые ключи, а значения нужно проверять.

:::warning Осторожно
Оператор `as` ничего не проверяет — он лишь требует от компилятора поверить вам. Запись `JSON.parse(raw) as Note[]` пропустит битые данные. Проверяйте их функцией вроде `isNote`.
:::

## Практика

Добавим сортировку, состояния загрузки и разбор заметок из строки, как будто она пришла с сервера.

1. Допишите в конец `src/types.ts`:

```ts title="src/types.ts"
export type SortOrder = "new" | "old";

export type LoadState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "ready"; notes: Note[] }
  | { status: "failed"; error: string };
```

2. Допишите в конец `src/notes.ts` строку с данными и функцию-предикат. Первую строку файла замените на `import type { Note, SortOrder } from "./types";`

```ts title="src/notes.ts"
export const seed = `[
  { "id": "n-1", "title": "Настроить TypeScript", "text": "Включить strict", "tags": ["учёба", "typescript"], "createdAt": 1761523200000 },
  { "id": "n-2", "title": "Купить продукты", "text": "Хлеб, молоко, сыр", "tags": ["дом"], "createdAt": 1762041600000 },
  { "id": 3, "title": "Битая запись", "text": "У записи id — число", "tags": ["дом"], "createdAt": 1762137600000 }
]`;

export function isNote(value: unknown): value is Note {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.title === "string" &&
    typeof candidate.text === "string" &&
    typeof candidate.createdAt === "number" &&
    Array.isArray(candidate.tags) &&
    candidate.tags.every((tag) => typeof tag === "string")
  );
}
```

3. Сюда же допишите разбор строки и сортировку:

```ts title="src/notes.ts"
export function parseNotes(json: string): Note[] {
  const data: unknown = JSON.parse(json);
  if (!Array.isArray(data)) {
    throw new Error("Ожидали массив заметок");
  }
  return data.filter(isNote);
}

export function sortNotes(list: Note[], order: SortOrder): Note[] {
  const sorted = [...list].sort((a, b) => a.createdAt - b.createdAt);
  return order === "new" ? sorted.reverse() : sorted;
}
```

4. Замените содержимое `src/App.tsx`. Первая половина файла:

```tsx title="src/App.tsx (часть 1)"
import type { LoadState } from "./types";
import { parseNotes, seed, sortNotes } from "./notes";

const state: LoadState = {
  status: "ready",
  notes: sortNotes(parseNotes(seed), "new"),
};

function renderNotes(state: LoadState) {
  switch (state.status) {
    case "idle":
      return <p>Заметок пока нет</p>;
    case "loading":
      return <p>Загружаем…</p>;
    case "failed":
      return <p>Ошибка: {state.error}</p>;
    case "ready":
      return (
        <ul>
          {state.notes.map((note) => (
            <li key={note.id}>{note.title}</li>
          ))}
        </ul>
      );
    default: {
      const check: never = state;
      return check;
    }
  }
}
```

Вторая половина — сам компонент:

```tsx title="src/App.tsx (часть 2)"
export default function App() {
  return (
    <main>
      <h1>Заметки с тегами</h1>
      {renderNotes(state)}
    </main>
  );
}
```

5. Запустите `npm run typecheck` и откройте страницу: две заметки, сначала более новая. Третья запись из `seed` отсеялась — у неё `id` число.
6. Добавьте в `LoadState` вариант `| { status: "empty" }` — появится TS2322 из теории. Обработайте его новым `case` и уберите ошибку.

## Самопроверка

- [ ] Я описываю объединения и литеральные типы и сужаю тип через `typeof`, `instanceof` и сравнение с `undefined`.
- [ ] Я объясняю, как работает объединение с полем-признаком и зачем нужна проверка через `never`.
- [ ] Я написал функцию-предикат для проверки данных из JSON.
- [ ] У меня на странице заметки из строки `seed` идут в порядке «сначала новые».
