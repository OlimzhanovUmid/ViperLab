---
title: "Utilit turlar va API: Partial, Pick, Omit, Record, ReturnType"
duration: 45
summary: "Tayyor utilitlardan turlar yigʻamiz, server javobini unknown va predikat funksiya orqali turlashtiramiz va catch blokidagi xatolar bilan tanishamiz."
tags: [typescript, utilitlar, Record, fetch, xatolar]
resources:
  - type: docs
    title: "Turlardan turlar yaratish"
    url: "https://www.typescriptlang.org/docs/handbook/2/types-from-types.html"
    lang: en
    note: "Mavjud turlardan yangi turlar qanday yigʻiladi — Partial, Pick va Omit shu asosda qurilgan."
  - type: docs
    title: "keyof operatori"
    url: "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html"
    lang: en
    note: "keyof Note obyekt kalitlarining birlashmasini beradi; Pick oʻz argumentlarini aynan shu tarzda tekshiradi."
  - type: docs
    title: "Moslashtirilgan turlar"
    url: "https://www.typescriptlang.org/docs/handbook/2/mapped-types.html"
    lang: en
    note: "Mapping Modifiers boʻlimi: Partial va Readonly ichidan qanday qurilgan."
  - type: docs
    title: "TypeScript shpargalkalari"
    url: "https://www.typescriptlang.org/cheatsheets"
    lang: en
    note: "Utility Types varagʻi: Partial, Pick, Omit, Record va ReturnType boʻyicha qisqa maʼlumotnoma."
---

Turlarni faqat qoʻlda tasvirlab qolmay, tayyorlaridan ham yigʻish mumkin: eslatmaning bir qism maydonlarini olish, ularni ixtiyoriy qilish, lugʻat qurish. Buning uchun TypeScriptda utilit turlar bor. Eng kerakli beshtasini koʻrib chiqamiz va ularni eslatmalarni tahrirlash, server javoblari va xatolarni qayta ishlashga qoʻllaymiz.

## Nazariya

### Partial va Pick

```ts
type NotePatch = Partial<Pick<Note, "title" | "text" | "tags">>;

const rename: NotePatch = { title: "Yangi nom" };
```

`Pick` turdan faqat sanab oʻtilgan maydonlarni tanlaydi, `Partial` ularni ixtiyoriy qiladi. Shu tarzda tahrirlash uchun tur hosil boʻladi: bitta maydon yoki bir nechtasini yuborish mumkin. `Pick`ning ikkinchi argumenti `keyof` orqali tekshiriladi — bu turdagi barcha kalitlarning birlashmasi:

```ts
type NoteKeys = keyof Note; // "title" | "text" | "tags" | "id" | "createdAt" | "updatedAt"

type Wrong = Pick<Note, "title" | "autor">;
// error TS2344: Type '"autor"' does not satisfy the constraint 'keyof Note'.
```

### Omit

```ts
type NoteInput = Omit<Note, "id" | "createdAt" | "updatedAt">;
```

`Omit` — `Pick`ning teskarisi: sanab oʻtilgan maydonlardan tashqari hamma narsani oladi. Natija `NoteDraft`ga mos keladi, lekin avtomatik hisoblanadi: `Note`ga yangi maydon qoʻshsangiz — `NoteInput` oʻzi yangilanadi.

### Record

```ts
type TagCounts = Record<string, number>;

const counts: TagCounts = { uy: 3, ish: 2 };
```

`Record<K, V>` — kalitlari `K` turida, qiymatlari `V` turida boʻlgan obyekt. Lugʻatlar va hisoblagichlar uchun qulay: «istalgancha kalit»ni oddiy interfeys bilan tasvirlab boʻlmaydi.

### ReturnType

```ts
type TagCounts = ReturnType<typeof countByTag>;
```

Utilita funksiya natijasining turini oladi. Funksiya eksport qilinib, uning turi eksport qilinmaganda asqotadi.

### Server javobini turlashtiramiz

`fetch`da turlar bor, lekin javob ichida nima ekanligini TypeScript bilmaydi: `response.json()` `Promise<any>` qaytaradi. Shuning uchun maʼlumotlar `unknown` deb belgilanadi va 06-darsdagi predikat funksiya bilan tekshiriladi.

```ts
export async function fetchNotes(url: string): Promise<Note[]> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Soʻrov muvaffaqiyatsiz yakunlandi: ${response.status}`);
  }
  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("Eslatmalar massivi kutilgan edi");
  }
  return data.filter(isNote);
}
```

### Xatolarni qayta ishlash

Qatʼiy rejimda `catch`dagi oʻzgaruvchi `unknown` turiga ega. `error.message`ni toʻgʻridan-toʻgʻri yozib boʻlmaydi — TS18046: 'error' is of type 'unknown'. Turni `instanceof` orqali toraytiring:

```ts
function messageOf(error: unknown): string {
  return error instanceof Error ? error.message : "Nomaʼlum xato";
}
```

Istisnolar oʻrniga 07-darsdagi `Result<T>`ni qaytarish mumkin: unda chaqiruvning ikkita tushunarli varianti boʻladi va xato haqida unutmaysiz.

:::note Eslab qoling
Utilit turlar faqat tekshiruv paytida mavjud. Yigʻilgan JavaScriptda ulardan bir satr ham qolmaydi — ular obyekt yaratmaydi va hech narsani hisoblamaydi.
:::

## Amaliyot

Eslatmani tahrirlash, teglar hisoblagichlari va baʼzan ishdan chiqadigan serverdan yuklashni qoʻshamiz.

1. `Result<T>`ni `src/notes.ts`dan `src/types.ts` oxiriga koʻchiring va yangilash turini qoʻshing:

```ts title="src/types.ts"
export type Result<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

export type NoteUpdate = Partial<Pick<Note, "title" | "text" | "tags">>;
```

2. `src/notes.ts` oxiriga qoʻshing (birinchi satrdagi importni `import type { Note, NoteUpdate, Result, SortOrder } from "./types";` bilan almashtiring):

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

3. `src/api.ts` faylini yarating — kechikish bilan javob beradigan va uchta holatdan birida ishdan chiqadigan soxta server:

```ts title="src/api.ts"
import type { Note, Result } from "./types";
import { parseNotes, seed } from "./notes";

export async function fetchNotes(): Promise<Result<Note[]>> {
  await delay(500);
  if (Math.random() < 0.3) {
    return { ok: false, error: "Server javob bermadi, yana bir bor urinib koʻring" };
  }
  return { ok: true, value: parseNotes(seed) };
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
```

4. `src/components/TagCloud.tsx` faylini yarating — hisoblagichli teg-tugmalar:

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
        Barchasi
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

`Object.entries` `Record<string, number>` uchun `[string, number]` kortejlar massivini qaytaradi, shuning uchun destrukturizatsiya turlashtirilgan.

5. `src/components/NoteCard.tsx` faylini almashtiring — «Oʻzgartirish» tugmasi va `onUpdate` propi qoʻshildi:

```tsx title="src/components/NoteCard.tsx"
import type { Note, NoteUpdate } from "../types";

interface NoteCardProps {
  note: Note;
  onDelete: (id: string) => void;
  onUpdate: (id: string, patch: NoteUpdate) => void;
}

export function NoteCard({ note, onDelete, onUpdate }: NoteCardProps) {
  function rename() {
    const title = window.prompt("Yangi nom", note.title);
    if (title !== null && title.trim() !== "") {
      onUpdate(note.id, { title: title.trim() });
    }
  }

  return (
    <article>
      <h3>{note.title}</h3>
      <p>{note.text}</p>
      <p>{note.tags.map((tag) => `#${tag}`).join(" ")}</p>
      <button onClick={rename}>Oʻzgartirish</button>
      <button onClick={() => onDelete(note.id)}>Oʻchirish</button>
    </article>
  );
}
```

6. `src/components/NotesApp.tsx` faylini yarating — bu yerga 08-darsdagi `App.tsx` mantiqi koʻchadi. Fayl boshlanishi:

```tsx title="src/components/NotesApp.tsx (1-qism)"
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

Davomi — handlerlar va filtrlangan roʻyxat:

```tsx title="src/components/NotesApp.tsx (2-qism)"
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

Fayl oxiri — razmetka:

```tsx title="src/components/NotesApp.tsx (3-qism)"
  return (
    <>
      <Panel title="Yangi eslatma">
        <NoteForm onSubmit={handleAdd} />
      </Panel>
      <Panel title={`Eslatmalar: ${visible.length}`}>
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

7. `src/App.tsx` faylini almashtiring: endi u faqat eslatmalarni yuklaydi va holatni koʻrsatadi. Fayl boshlanishi:

```tsx title="src/App.tsx (1-qism)"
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

Fayl oxiri — qayta urinish tugmasi va holatlar boʻyicha razmetka:

```tsx title="src/App.tsx (2-qism)"
  function retry() {
    setState({ status: "loading" });
    setAttempt((current) => current + 1);
  }

  return (
    <main>
      <h1>Tegli eslatmalar</h1>
      {state.status === "loading" && <p>Yuklanmoqda…</p>}
      {state.status === "failed" && (
        <p>
          {state.error} <button onClick={retry}>Qayta urinish</button>
        </p>
      )}
      {state.status === "ready" && <NotesApp initialNotes={state.notes} />}
    </main>
  );
}
```

8. `npm run typecheck`ni ishga tushiring va sahifani oching. Avval «Yuklanmoqda…», soʻng teg-tugmali eslatmalar. Ehtimol oʻndan uch boʻlsa, xato va «Qayta urinish» tugmasi paydo boʻladi — uni bosing. Eslatmani qayta nomlang: sarlavha ostida oʻzgarish sanasi paydo boʻladi.

## Oʻz-oʻzini tekshirish

- [ ] Men `Partial`, `Pick`, `Omit`, `Record` va `ReturnType` nima qilishini tushuntira olaman.
- [ ] Men server javobini `unknown` va predikat funksiya orqali turlashtiraman.
- [ ] Men `catch`dagi xatoni `instanceof` orqali qayta ishlayman yoki `Result<T>` qaytaraman.
- [ ] Mening sahifamda eslatmalar holatlar bilan yuklanadi, tahrirlanadi va teglar boʻyicha sanaladi.
