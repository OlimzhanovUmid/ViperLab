---
title: "Типизация React: props, children, события и хуки"
duration: 45
summary: "Типизируем props и события, разбираем useState, useRef и useEffect и собираем приложение с формой, фильтром по тегу и сохранением в localStorage."
tags: [typescript, react, hooks, props, tsx]
resources:
  - type: docs
    title: "Использование TypeScript в React"
    url: "https://react.dev/learn/typescript"
    lang: en
    note: "Разделы о типизации хуков, встроенных хуков и пример приложения с формой."
  - type: docs
    title: "Шпаргалки TypeScript"
    url: "https://www.typescriptlang.org/cheatsheets"
    lang: en
    note: "Шпаргалка React: типы событий, props и хуков в одном листе."
  - type: tutorial
    title: "Руководство по TypeScript на Metanit"
    url: "https://metanit.com/web/typescript/"
    lang: ru
    note: "Материалы о TypeScript и React: типизация компонентов и хуков на русском."
---

React-компоненты — это функции, а props, события и результаты хуков — их параметры. TypeScript проверяет всё это, если знать несколько правил. Сегодня соберём настоящий интерфейс: форма добавления заметки, список, фильтр по тегу и сохранение в `localStorage`.

## Теория

### props

```tsx
interface NoteCardProps {
  note: Note;
  onDelete: (id: string) => void;
}

function NoteCard({ note, onDelete }: NoteCardProps) {
  return <button onClick={() => onDelete(note.id)}>{note.title}</button>;
}
```

Тип props описывают интерфейсом и передают в деструктуризации. Без аннотации компилятор не знает, что внутри объекта, и в строгом режиме выдаёт TS7031: Binding element 'note' implicitly has an 'any' type. Теперь компонент нельзя использовать без `note`, а `onDelete` обязан быть функцией со строковым аргументом.

Если компонент принимает вложенное содержимое, добавляют свойство `children`:

```tsx
import type { ReactNode } from "react";

interface PanelProps {
  title: string;
  children: ReactNode;
}

function Panel({ title, children }: PanelProps) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
```

`ReactNode` — всё, что React умеет вставлять в разметку: текст, число, элемент, массив, `null`.

### События

```tsx
<input onChange={(event) => setTitle(event.target.value)} />

<form onSubmit={handleSubmit}>
```

Тип `event` выводится из контекста: у поля ввода это `ChangeEvent<HTMLInputElement>`, у формы — `FormEvent<HTMLFormElement>`. Аннотация нужна, только когда обработчик выносят в отдельную функцию:

```tsx
function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  save();
}
```

### Хуки

```tsx
const [title, setTitle] = useState("");         // string
const [tags, setTags] = useState<string[]>([]); // string[]
const [note, setNote] = useState<Note | null>(null);
```

Тип состояния задаёт начальное значение. Для пустого массива или `null` тип указывают явно в угловых скобках. Передать в `setTags` строку вместо массива не выйдет — TS2345: Argument of type 'string' is not assignable to parameter of type 'SetStateAction<string[]>'.

```tsx
function TitleInput() {
  const [title, setTitle] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <input
      ref={inputRef}
      value={title}
      onChange={(event) => setTitle(event.target.value)}
    />
  );
}
```

`useRef` хранит значение между рендерами. В `current` лежит элемент, а до первого рендера — `null`, поэтому тип `current` — `HTMLInputElement | null`. Без `?.` или проверки на `null` компилятор выдаёт TS18048: 'inputRef.current' is possibly 'null'.

`useEffect` аннотировать не нужно: он принимает функцию и массив зависимостей. Если эффект что-то запускает, возвращают функцию очистки:

```tsx
const [saved, setSaved] = useState(false);

useEffect(() => {
  setSaved(true);
  const timer = setTimeout(() => setSaved(false), 1500);
  return () => clearTimeout(timer);
}, [notes]);
```

:::tip Совет
Держите открытыми шпаргалки TypeScript для React из материалов урока: там перечислены типы событий и хуков, которые легко забыть.
:::

## Практика

1. Замените в `src/types.ts` интерфейсы заметки. Данные формы станут черновиком, а заметка — его расширением:

```ts title="src/types.ts"
export interface NoteDraft {
  title: string;
  text: string;
  tags: string[];
}

export interface Note extends NoteDraft {
  readonly id: string;
  readonly createdAt: number;
  updatedAt?: number;
}
```

2. Замените первую строку `src/notes.ts` на `import type { Note, NoteDraft, SortOrder } from "./types";` и допишите в конец файла:

```ts title="src/notes.ts"
export function createNote(draft: NoteDraft): Note {
  return { ...draft, id: crypto.randomUUID(), createdAt: Date.now() };
}

export function parseTags(input: string): string[] {
  const tags = input.split(",").map(normalizeTag).filter((tag) => tag !== "");
  return unique(tags);
}

export function filterByTag(list: Note[], tag: string): Note[] {
  if (tag === "") {
    return list;
  }
  return list.filter((note) => note.tags.includes(tag));
}
```

3. Создайте файл `src/storage.ts` — работу с `localStorage` выносим отдельно:

```ts title="src/storage.ts"
import type { Note } from "./types";
import { isNote } from "./notes";

const KEY = "notes-app/notes";

export function loadNotes(): Note[] {
  const raw = localStorage.getItem(KEY);
  if (raw === null) {
    return [];
  }
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) {
      return [];
    }
    return data.filter(isNote);
  } catch {
    return [];
  }
}

export function saveNotes(notes: Note[]): void {
  localStorage.setItem(KEY, JSON.stringify(notes));
}
```

Методы `localStorage` уже типизированы благодаря `lib: DOM`: `getItem` возвращает `string | null`, поэтому проверка на `null` обязательна.

4. Создайте папку `src/components` и три файла в ней. Первый — `Panel.tsx`, обёртка с заголовком:

```tsx title="src/components/Panel.tsx"
import type { ReactNode } from "react";

interface PanelProps {
  title: string;
  children: ReactNode;
}

export function Panel({ title, children }: PanelProps) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
```

Второй — `NoteForm.tsx`, начало:

```tsx title="src/components/NoteForm.tsx (часть 1)"
import { useRef, useState } from "react";
import type { FormEvent } from "react";
import type { NoteDraft } from "../types";
import { parseTags } from "../notes";

interface NoteFormProps {
  onSubmit: (draft: NoteDraft) => void;
}

export function NoteForm({ onSubmit }: NoteFormProps) {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [tags, setTags] = useState("");
  const titleRef = useRef<HTMLInputElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit({ title: title.trim(), text: text.trim(), tags: parseTags(tags) });
    setTitle("");
    setText("");
    setTags("");
    titleRef.current?.focus();
  }
```

Его продолжение — разметка:

```tsx title="src/components/NoteForm.tsx (часть 2)"
  return (
    <form onSubmit={handleSubmit}>
      <input
        ref={titleRef}
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Заголовок"
        required
      />
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Текст заметки"
      />
      <input
        value={tags}
        onChange={(event) => setTags(event.target.value)}
        placeholder="Теги через запятую"
      />
      <button type="submit">Добавить</button>
    </form>
  );
}
```

5. Третий файл — `NoteCard.tsx`:

```tsx title="src/components/NoteCard.tsx"
import type { Note } from "../types";

interface NoteCardProps {
  note: Note;
  onDelete: (id: string) => void;
}

export function NoteCard({ note, onDelete }: NoteCardProps) {
  return (
    <article>
      <h3>{note.title}</h3>
      <p>{note.text}</p>
      <p>{note.tags.map((tag) => `#${tag}`).join(" ")}</p>
      <button onClick={() => onDelete(note.id)}>Удалить</button>
    </article>
  );
}
```

6. Замените содержимое `src/App.tsx`. Начало файла:

```tsx title="src/App.tsx (часть 1)"
import { useEffect, useState } from "react";
import type { Note, NoteDraft } from "./types";
import { createNote, filterByTag, sortNotes } from "./notes";
import { loadNotes, saveNotes } from "./storage";
import { NoteCard } from "./components/NoteCard";
import { NoteForm } from "./components/NoteForm";
import { Panel } from "./components/Panel";

export default function App() {
  const [notes, setNotes] = useState<Note[]>(loadNotes);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    saveNotes(notes);
  }, [notes]);

  const allTags = [...new Set(notes.flatMap((note) => note.tags))];
  const visible = sortNotes(filterByTag(notes, filter), "new");

  function handleAdd(draft: NoteDraft) {
    setNotes((current) => [...current, createNote(draft)]);
  }

  function handleDelete(id: string) {
    setNotes((current) => current.filter((note) => note.id !== id));
  }
```

`useState<Note[]>(loadNotes)` — ленивая инициализация: `loadNotes` выполнится один раз при первом рендере, а не при каждом. Продолжение:

```tsx title="src/App.tsx (часть 2)"
  return (
    <main>
      <h1>Заметки с тегами</h1>
      <Panel title="Новая заметка">
        <NoteForm onSubmit={handleAdd} />
      </Panel>
      <Panel title={`Заметок: ${visible.length}`}>
        <select value={filter} onChange={(event) => setFilter(event.target.value)}>
          <option value="">Все теги</option>
          {allTags.map((tag) => (
            <option key={tag} value={tag}>#{tag}</option>
          ))}
        </select>
        {visible.map((note) => (
          <NoteCard key={note.id} note={note} onDelete={handleDelete} />
        ))}
      </Panel>
    </main>
  );
}
```

7. Запустите `npm run typecheck`. Если ошибок нет, откройте страницу и добавьте заметку с тегами `учёба,Typescript`: теги нормализуются, заметка появится в списке, фокус вернётся в поле заголовка. Обновите страницу — заметка осталась, её сохранил `useEffect`.
8. Сломайте код: уберите тип у параметра `NoteForm` — TS7031; передайте в `setNotes` строку — TS2345.

## Самопроверка

- [ ] Я типизирую props и `children` и знаю, когда событию нужен явный тип.
- [ ] Я объявляю состояние через `useState<T>` и объясняю, откуда берётся его тип.
- [ ] Я работаю с `useRef` и учитываю `null` в `current`.
- [ ] У меня работает приложение: форма добавляет заметку, фильтр и `localStorage` её сохраняют.
