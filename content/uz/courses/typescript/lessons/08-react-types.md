---
title: "Reactni turlashtirish: props, children, hodisalar va hooklar"
duration: 45
summary: "props va hodisalarni turlashtiramiz, useState, useRef va useEffectni koʻrib chiqamiz va forma, teg boʻyicha filtr va localStoragega saqlash bilan ilova yigʻamiz."
tags: [typescript, react, hooks, props, tsx]
resources:
  - type: docs
    title: "Reactda TypeScriptdan foydalanish"
    url: "https://react.dev/learn/typescript"
    lang: en
    note: "Hooklarni turlashtirish, oʻrnatilgan hooklar va forma bilan ilova misoli haqidagi boʻlimlar."
  - type: docs
    title: "TypeScript shpargalkalari"
    url: "https://www.typescriptlang.org/cheatsheets"
    lang: en
    note: "React shpargalkasi: hodisalar, props va hooklar turlari bitta varaqda."
  - type: tutorial
    title: "Metanit saytidagi TypeScript boʻyicha qoʻllanma"
    url: "https://metanit.com/web/typescript/"
    lang: ru
    note: "TypeScript va React haqidagi materiallar: komponentlar va hooklarni turlashtirish rus tilida."
---

React komponentlari — funksiyalar, props, hodisalar va hooklar natijalari esa ularning parametrlari. TypeScript barchasini tekshiradi, agar bir nechta qoidani bilsangiz. Bugun haqiqiy interfeys yigʻamiz: eslatma qoʻshish formasi, roʻyxat, teg boʻyicha filtr va `localStorage`ga saqlash.

## Nazariya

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

Props turi interfeys bilan tasvirlanadi va destrukturizatsiyada uzatiladi. Tur yozuvisiz kompilyator obyekt ichida nima borligini bilmaydi va qatʼiy rejimda TS7031: Binding element 'note' implicitly has an 'any' type xatosini chiqaradi. Endi komponentdan `note`siz foydalanib boʻlmaydi, `onDelete` esa satr argumentli funksiya boʻlishi shart.

Agar komponent ichma-ich mazmun qabul qilsa, `children` xususiyati qoʻshiladi:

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

`ReactNode` — React razmetkaga kiritishi mumkin boʻlgan hamma narsa: matn, son, element, massiv, `null`.

### Hodisalar

```tsx
<input onChange={(event) => setTitle(event.target.value)} />

<form onSubmit={handleSubmit}>
```

`event` turi kontekstdan chiqariladi: kiritish maydonida bu `ChangeEvent<HTMLInputElement>`, formada — `FormEvent<HTMLFormElement>`. Tur yozuvi faqat handlerni alohida funksiyaga ajratganda kerak boʻladi:

```tsx
function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  save();
}
```

### Hooklar

```tsx
const [title, setTitle] = useState("");         // string
const [tags, setTags] = useState<string[]>([]); // string[]
const [note, setNote] = useState<Note | null>(null);
```

Holat turini boshlangʻich qiymat belgilaydi. Boʻsh massiv yoki `null` uchun tur burchak qavslar ichida aniq koʻrsatiladi. `setTags`ga massiv oʻrniga satr uzatib boʻlmaydi — TS2345: Argument of type 'string' is not assignable to parameter of type 'SetStateAction<string[]>'.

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

`useRef` qiymatni renderlar orasida saqlaydi. `current`da element turadi, birinchi rendergacha esa — `null`, shuning uchun `current`ning turi — `HTMLInputElement | null`. `?.` yoki `null` tekshiruvisiz kompilyator TS18048: 'inputRef.current' is possibly 'null' xatosini chiqaradi.

`useEffect`ga tur yozuvi kerak emas: u funksiya va bogʻliqliklar massivini qabul qiladi. Agar effekt biror narsani ishga tushirsa, tozalash funksiyasi qaytariladi:

```tsx
const [saved, setSaved] = useState(false);

useEffect(() => {
  setSaved(true);
  const timer = setTimeout(() => setSaved(false), 1500);
  return () => clearTimeout(timer);
}, [notes]);
```

:::tip Maslahat
Dars materiallaridagi React uchun TypeScript shpargalkalarini ochiq holda tuting: u yerda unutish oson boʻlgan hodisalar va hooklar turlari sanab oʻtilgan.
:::

## Amaliyot

1. `src/types.ts`dagi eslatma interfeyslarini almashtiring. Forma maʼlumotlari qoralama boʻladi, eslatma esa uning kengaytmasi boʻladi:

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

2. `src/notes.ts`ning birinchi satrini `import type { Note, NoteDraft, SortOrder } from "./types";` bilan almashtiring va fayl oxiriga qoʻshing:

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

3. `src/storage.ts` faylini yarating — `localStorage` bilan ishlashni alohida ajratamiz:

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

`localStorage` metodlari `lib: DOM` hisobiga allaqachon turlashtirilgan: `getItem` `string | null` qaytaradi, shuning uchun `null` tekshiruvi majburiy.

4. `src/components` papkasini va unda uchta fayl yarating. Birinchisi — `Panel.tsx`, sarlavhali oʻrov:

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

Ikkinchisi — `NoteForm.tsx`, boshlanishi:

```tsx title="src/components/NoteForm.tsx (1-qism)"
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

Uning davomi — razmetka:

```tsx title="src/components/NoteForm.tsx (2-qism)"
  return (
    <form onSubmit={handleSubmit}>
      <input
        ref={titleRef}
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Sarlavha"
        required
      />
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Eslatma matni"
      />
      <input
        value={tags}
        onChange={(event) => setTags(event.target.value)}
        placeholder="Vergul bilan ajratilgan teglar"
      />
      <button type="submit">Qoʻshish</button>
    </form>
  );
}
```

5. Uchinchi fayl — `NoteCard.tsx`:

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
      <button onClick={() => onDelete(note.id)}>Oʻchirish</button>
    </article>
  );
}
```

6. `src/App.tsx` mazmunini almashtiring. Fayl boshlanishi:

```tsx title="src/App.tsx (1-qism)"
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

`useState<Note[]>(loadNotes)` — lazy initializatsiya: `loadNotes` har safar emas, faqat birinchi renderda bir marta bajariladi. Davomi:

```tsx title="src/App.tsx (2-qism)"
  return (
    <main>
      <h1>Tegli eslatmalar</h1>
      <Panel title="Yangi eslatma">
        <NoteForm onSubmit={handleAdd} />
      </Panel>
      <Panel title={`Eslatmalar: ${visible.length}`}>
        <select value={filter} onChange={(event) => setFilter(event.target.value)}>
          <option value="">Barcha teglar</option>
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

7. `npm run typecheck`ni ishga tushiring. Xatolar boʻlmasa, sahifani oching va `oʻqish,Typescript` teglari bilan eslatma qoʻshing: teglar normallashadi, eslatma roʻyxatda paydo boʻladi, fokus sarlavha maydoniga qaytadi. Sahifani yangilang — eslatma joyida, uni `useEffect` saqlagan.
8. Kodni buzing: `NoteForm` parametridan turini olib tashlang — TS7031; `setNotes`ga satr uzating — TS2345.

## Oʻz-oʻzini tekshirish

- [ ] Men props va `children`ni turlashtiraman va hodisaga aniq tur qachon kerakligini bilaman.
- [ ] Men holatni `useState<T>` orqali eʼlon qilaman va uning turi qayerdan kelishini tushuntira olaman.
- [ ] Men `useRef` bilan ishlayman va `current`dagi `null`ni hisobga olaman.
- [ ] Mening ilovam ishlaydi: forma eslatma qoʻshadi, filtr va `localStorage` uni saqlaydi.
