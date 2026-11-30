---
title: "Утилиты типов и API: Partial, Pick, Omit, Record, ReturnType"
duration: 45
summary: "Собираем типы из готовых утилит, типизируем ответ сервера через unknown и функцию-предикат и разбираемся с ошибками в catch."
tags: [typescript, утилиты, Record, fetch, ошибки]
resources:
  - type: docs
    title: "Создание типов из типов"
    url: "https://www.typescriptlang.org/docs/handbook/2/types-from-types.html"
    lang: en
    note: "Как собирать новые типы из существующих — на этом построены Partial, Pick и Omit."
  - type: docs
    title: "Оператор keyof"
    url: "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html"
    lang: en
    note: "keyof Note даёт объединение ключей объекта; именно так Pick проверяет свои аргументы."
  - type: docs
    title: "Сопоставленные типы"
    url: "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html"
    lang: en
    note: "Раздел Mapping Modifiers: как устроены изнутри Partial и Readonly."
  - type: docs
    title: "Шпаргалки TypeScript"
    url: "https://www.typescriptlang.org/cheatsheets"
    lang: en
    note: "Лист Utility Types: краткая справка по Partial, Pick, Omit, Record и ReturnType."
---

Типы можно не только описывать руками, но и собирать из готовых: взять часть полей заметки, сделать их необязательными, построить словарь. Для этого в TypeScript есть утилиты типов. Разберём пять самых нужных и применим их к редактированию заметок, ответам сервера и обработке ошибок.

## Теория

### Partial и Pick

```ts
type NotePatch = Partial<Pick<Note, "title" | "text" | "tags">>;

const rename: NotePatch = { title: "Новое название" };
```

`Pick` выбирает из типа только перечисленные поля, `Partial` делает их необязательными. Так получается тип для редактирования: прислать можно одно поле или несколько. Второй аргумент `Pick` проверяется через `keyof` — объединение всех ключей типа:

```ts
type NoteKeys = keyof Note; // "title" | "text" | "tags" | "id" | "createdAt" | "updatedAt"

type Wrong = Pick<Note, "title" | "autor">;
// error TS2344: Type '"autor"' does not satisfy the constraint 'keyof Note'.
```

### Omit

```ts
type NoteInput = Omit<Note, "id" | "createdAt" | "updatedAt">;
```

`Omit` — противоположность `Pick`: берёт всё, кроме перечисленных полей. Результат совпадает с `NoteDraft`, но вычислен автоматически: добавите в `Note` новое поле — `NoteInput` обновится сам.

### Record

```ts
type TagCounts = Record<string, number>;

const counts: TagCounts = { дом: 3, учёба: 2 };
```

`Record<K, V>` — объект, у которого ключи типа `K`, а значения типа `V`. Удобно для словарей и счётчиков: обычным интерфейсом «любое количество ключей» не описать.

### ReturnType

```ts
type TagCounts = ReturnType<typeof countByTag>;
```

Утилита берёт тип результата функции. Пригодится, когда функция экспортируется, а её тип — нет.

### Типизируем ответ сервера

У `fetch` типы есть, но что внутри ответа, TypeScript не знает: `response.json()` возвращает `Promise<any>`. Поэтому данные помечают как `unknown` и проверяют функцией-предикатом из урока 06.

```ts
export async function fetchNotes(url: string): Promise<Note[]> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Запрос не удался: ${response.status}`);
  }
  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("Ожидали массив заметок");
  }
  return data.filter(isNote);
}
```

### Обработка ошибок

В строгом режиме переменная в `catch` имеет тип `unknown`. Написать `error.message` напрямую нельзя — TS18046: 'error' is of type 'unknown'. Сузьте тип через `instanceof`:

```ts
function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : "Неизвестная ошибка";
}
```

Вместо исключений можно вернуть `Result<T>` из урока 07: тогда у вызова два понятных варианта, и про ошибку не забудешь.

:::note Запомни
Утилиты типов существуют только при проверке. В собранном JavaScript от них не остаётся ни строчки — они не создают объектов и ничего не вычисляют.
:::

## Практика

Добавим редактирование заметки, счётчики тегов и загрузку с сервера, которая иногда падает.

1. Перенесите `Result<T>` из `src/notes.ts` в конец `src/types.ts` и допишите тип обновления:

```ts title="src/types.ts"
export type Result<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

export type NoteUpdate = Partial<Pick<Note, "title" | "text" | "tags">>;
```

2. Допишите в конец `src/notes.ts` (импорт в первой строке замените на `import type { Note, NoteUpdate, Result, SortOrder } from "./types";`):

```ts title="src/notes.ts"
export function updateNote(list: Note[], id: string, patch: NoteUpdate): Note[] {
  return list.map((note) =>
    note.id === id ? { ...note, ...patch, updatedAt: Date.now() } : note,
  );
}

export function countByTag(list: Note[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const note of list) {
    for (const tag of note.tags) {
      counts[tag] = (counts[tag] ?? 0) + 1;
    }
  }
  return counts;
}

export type TagCounts = ReturnType<typeof countByTag>;
```

3. Создайте `src/api.ts` — поддельный сервер, который отвечает с задержкой и в трети случаев падает:

```ts title="src/api.ts"
import type { Note, Result } from "./types";
import { parseNotes, seed } from "./notes";

export async function fetchNotes(): Promise<Result<Note[]>> {
  await delay(500);
  if (Math.random() < 0.3) {
    return { ok: false, error: "Сервер не ответил, попробуйте ещё раз" };
  }
  return { ok: true, value: parseNotes(seed) };
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
```

4. Создайте `src/components/TagCloud.tsx` — кнопки-теги со счётчиками:

```tsx title="src/components/TagCloud.tsx"
import type { TagCounts } from "../notes";

interface TagCloudProps {
  counts: TagCounts;
  selected: string;
  onSelect: (tag: string) => void;
}

export function TagCloud({ counts, selected, onSelect }: TagCloudProps) {
  return (
    <p>
      <button onClick={() => onSelect("")} aria-pressed={selected === ""}>
        Все
      </button>
      {Object.entries(counts).map(([tag, count]) => (
        <button
          key={tag}
          onClick={() => onSelect(tag)}
          aria-pressed={selected === tag}
        >
          #{tag} ({count})
        </button>
      ))}
    </p>
  );
}
```

`Object.entries` для `Record<string, number>` возвращает массив кортежей `[string, number]`, поэтому деструктуризация типизирована.

5. Замените `src/components/NoteCard.tsx` — добавились кнопка «Изменить» и проп `onUpdate`:

```tsx title="src/components/NoteCard.tsx"
import type { Note, NoteUpdate } from "../types";

interface NoteCardProps {
  note: Note;
  onDelete: (id: string) => void;
  onUpdate: (id: string, patch: NoteUpdate) => void;
}

export function NoteCard({ note, onDelete, onUpdate }: NoteCardProps) {
  function rename() {
    const title = window.prompt("Новое название", note.title);
    if (title !== null && title.trim() !== "") {
      onUpdate(note.id, { title: title.trim() });
    }
  }

  return (
    <article>
      <h3>{note.title}</h3>
      <p>{note.text}</p>
      <p>{note.tags.map((tag) => `#${tag}`).join(" ")}</p>
      <button onClick={rename}>Изменить</button>
      <button onClick={() => onDelete(note.id)}>Удалить</button>
    </article>
  );
}
```

6. Создайте `src/components/NotesApp.tsx` — сюда переезжает логика `App.tsx` из урока 08. Начало файла:

```tsx title="src/components/NotesApp.tsx (часть 1)"
import { useEffect, useState } from "react";
import type { Note, NoteDraft, NoteUpdate } from "../types";
import { countByTag, createNote, filterByTag, sortNotes, updateNote } from "../notes";
import { saveNotes } from "../storage";
import { NoteCard } from "./NoteCard";
import { NoteForm } from "./NoteForm";
import { Panel } from "./Panel";
import { TagCloud } from "./TagCloud";

interface NotesAppProps {
  initialNotes: Note[];
}

export function NotesApp({ initialNotes }: NotesAppProps) {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);
```

Продолжение — обработчики и отфильтрованный список:

```tsx title="src/components/NotesApp.tsx (часть 2)"
  function handleAdd(draft: NoteDraft) {
    setNotes((current) => [...current, createNote(draft)]);
  }

  function handleDelete(id: string) {
    setNotes((current) => current.filter((note) => note.id !== id));
  }

  function handleUpdate(id: string, patch: NoteUpdate) {
    setNotes((current) => updateNote(current, id, patch));
  }

  const visible = sortNotes(filterByTag(notes, filter), "new");
```

Конец файла — разметка:

```tsx title="src/components/NotesApp.tsx (часть 3)"
  return (
    <>
      <Panel title="Новая заметка">
        <NoteForm onSubmit={handleAdd} />
      </Panel>
      <Panel title={`Заметок: ${visible.length}`}>
        <TagCloud counts={countByTag(notes)} selected={filter} onSelect={setFilter} />
        {visible.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onDelete={handleDelete}
            onUpdate={handleUpdate}
          />
        ))}
      </Panel>
    </>
  );
}
```

7. Замените `src/App.tsx`: теперь он только грузит заметки и показывает состояние. Начало файла:

```tsx title="src/App.tsx (часть 1)"
import { useEffect, useState } from "react";
import type { LoadState } from "./types";
import { fetchNotes } from "./api";
import { NotesApp } from "./components/NotesApp";

export default function App() {
  const [state, setState] = useState<LoadState>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    fetchNotes().then((result) => {
      const next: LoadState = result.ok
        ? { status: "ready", notes: result.value }
        : { status: "failed", error: result.error };
      setState(next);
    });
  }, [attempt]);
```

Конец файла — кнопка повтора и разметка по состояниям:

```tsx title="src/App.tsx (часть 2)"
  function retry() {
    setState({ status: "loading" });
    setAttempt((current) => current + 1);
  }

  return (
    <main>
      <h1>Заметки с тегами</h1>
      {state.status === "loading" && <p>Загружаем…</p>}
      {state.status === "failed" && (
        <p>
          {state.error} <button onClick={retry}>Повторить</button>
        </p>
      )}
      {state.status === "ready" && <NotesApp initialNotes={state.notes} />}
    </main>
  );
}
```

8. Запустите `npm run typecheck` и откройте страницу. Сначала «Загружаем…», затем заметки с кнопками-тегами. С вероятностью три из десяти появится ошибка и кнопка «Повторить» — нажмите её. Переименуйте заметку: под заголовком появится дата изменения.

## Самопроверка

- [ ] Я объясняю, что делают `Partial`, `Pick`, `Omit`, `Record` и `ReturnType`.
- [ ] Я типизирую ответ сервера через `unknown` и функцию-предикат.
- [ ] Я обрабатываю ошибку в `catch` через `instanceof` или возвращаю `Result<T>`.
- [ ] У меня заметки загружаются с состояниями, редактируются и считаются по тегам.
