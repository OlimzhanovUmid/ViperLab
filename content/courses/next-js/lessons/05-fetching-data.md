---
title: "Загрузка данных на сервере: async, кэш и Suspense"
duration: 45
summary: "Учим страницы ждать данные: асинхронные компоненты, запросы параллельно через Promise.all, кэш и потоковая передача через Suspense."
tags: [next, данные, fetch, suspense, кэш]
resources:
  - type: docs
    title: "Загрузка данных"
    url: "https://nextjs.org/docs/app/getting-started/fetching-data"
    lang: en
    note: "Разделы Streaming, Sequential data fetching и Parallel data fetching: как показать часть страницы раньше остальных."
  - type: docs
    title: "Кэширование"
    url: "https://nextjs.org/docs/app/getting-started/caching"
    lang: en
    note: "Разделы Usage и Streaming uncached data: как включить кэш директивой «use cache» и когда вместо него нужен Suspense."
  - type: docs
    title: "loading.tsx: справочник"
    url: "https://nextjs.org/docs/app/api-reference/file-conventions/loading"
    lang: en
    note: "Как loading.tsx превращается в границу Suspense и чем отличается от Suspense внутри страницы."
---

До сих пор заметки читались из массива мгновенно, и страницу мы замедляли нарочно. В настоящем приложении данные приходят с задержкой: их нужно запросить у базы данных или внешнего API и дождаться. В этом уроке научим страницы ждать данные так, чтобы пользователь не смотрел на пустой экран: запустим запросы параллельно и отправим страницу по частям.

## Теория

### Асинхронные компоненты

Страница в App Router — серверный компонент, поэтому она может быть `async`-функцией: внутри неё работают `await` и `fetch`. Адрес в примере условный.

```tsx title="app/notes/page.tsx"
export default async function Page() {
  const response = await fetch("https://api.example.com/notes");
  const notes = await response.json();

  return (
    <ul>
      {notes.map((note) => (
        <li key={note.id}>{note.title}</li>
      ))}
    </ul>
  );
}
```

`fetch` ждёт ответа, а `response.json()` превращает ответ в данные. На сервере можно работать и с базой данных напрямую: токены и пароли останутся на сервере. Здесь хватает `await`; библиотеки вроде TanStack Query пригождаются в клиентских компонентах.

### Запросы подряд и параллельно

Два `await` подряд выполняются по очереди: второй запрос начнётся, когда закончится первый. Время ожидания складывается. Так делают, только когда второму запросу нужен результат первого.

Если запросы не зависят друг от друга, запускайте их одновременно:

```ts
const notesData = getNotes();
const countData = countNotes();

const [notes, count] = await Promise.all([notesData, countData]);
```

Запрос начинается в момент вызова функции, а не в момент `await`. Оба стартуют сразу, и страница ждёт только самый медленный. Если один запрос может упасть и не должен обрывать остальные, присмотритесь к `Promise.allSettled`.

### Кэш

По умолчанию `fetch` в Next.js не кэшируется: каждый запрос идёт к источнику, а данные всегда свежие. Такой запрос останавливает отрисовку до готовности ответа, поэтому компонент с ним оборачивают в `<Suspense>`.

Если данные меняются редко, ответ стоит сохранить в кэше. В нашем проекте при создании включён режим Cache Components, и кэш включают директивой `"use cache"`:

```ts title="app/notes/data.ts"
import { cacheLife } from "next/cache";

export async function getNotes() {
  "use cache";
  cacheLife("hours");

  return notes;
}
```

`cacheLife` задаёт, сколько времени результат считается свежим. В практике кэш включать не будем: заметки начнёт добавлять пользователь, и кэш пришлось бы сбрасывать после каждого изменения.

В старых руководствах и в проектах без Cache Components вы встретите настройки прямо в `fetch`: `cache: "no-store"` — не кэшировать, и `next: { revalidate: 3600 }` — обновлять раз в час. В наш проект их переносить не нужно: кэш здесь настраивают директивой, а правила меняются часто, поэтому сверяйтесь со страницей Caching из материалов урока.

:::warning Осторожно
Кэш возвращает сохранённый результат. Пользователь добавил заметку, а страница берёт список из кэша — новой заметки там не будет. Данные, которые меняют пользователи, кэшируют только вместе с очисткой кэша. Об этом — в следующем уроке.
:::

### Потоковая передача

Обычно сервер ждёт всех данных и отправляет страницу целиком. При потоковой передаче (streaming) он отправляет сначала то, что готово, а остальное — по мере готовности. Границы две: `loading.tsx` — запасной экран на всю страницу, `<Suspense>` — на её часть.

Второе гибче: то, что вне `<Suspense>`, пользователь видит сразу. `loading.tsx` мы уже используем, теперь подойдём к данным ближе.

:::tip Совет
Страница ждёт дольше, чем должна? Поищите `await` подряд. Там, где запросы не зависят друг от друга, нужен `Promise.all` или отдельный `<Suspense>` для каждого блока.
:::

## Практика

Заметки останутся в массиве, но читать их будем как настоящие данные: асинхронно и с ожиданием.

1. Откройте `app/notes/data.ts`. В конце файла удалите функцию `getNote` и вставьте вместо неё код ниже:

```ts title="app/notes/data.ts"
function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getNotes(): Promise<Note[]> {
  await wait(300);
  return notes;
}

export async function getNote(id: string): Promise<Note | undefined> {
  await wait(300);
  return notes.find((note) => note.id === id);
}

export async function getOtherNotes(id: string): Promise<Note[]> {
  await wait(2000);
  return notes.filter((note) => note.id !== id);
}
```

`wait` имитирует медленное хранилище: список и заметка читаются 300 мс, «другие заметки» — две секунды.

2. Научите список ждать. Замените содержимое `app/notes/page.tsx`:

```tsx title="app/notes/page.tsx"
import { getNotes } from "./data";
import { NotesSearch } from "./notes-search";

export default async function NotesPage() {
  const notes = await getNotes();

  return (
    <main>
      <h1>Все заметки</h1>
      <NotesSearch notes={notes} />
    </main>
  );
}
```

Откройте `/notes`: на мгновение виден запасной экран из `loading.tsx`, затем список. Запасной экран и есть граница `<Suspense>`, которая нужна странице с ожиданием.

3. Добавьте на страницу заметки блок «Другие заметки». Замените содержимое `app/notes/[id]/page.tsx`:

```tsx title="app/notes/[id]/page.tsx"
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNote, getOtherNotes } from "../data";

type NotePageProps = {
  params: Promise<{ id: string }>;
};

export default async function NotePage({ params }: NotePageProps) {
  const { id } = await params;

  return (
    <main>
      <Suspense fallback={<p>Открываем заметку…</p>}>
        <NoteView id={id} />
      </Suspense>
      <Suspense fallback={<p>Загружаем другие заметки…</p>}>
        <OtherNotes id={id} />
      </Suspense>
    </main>
  );
}
```

4. В том же файле ниже добавьте компонент самой заметки:

```tsx title="app/notes/[id]/page.tsx"
async function NoteView({ id }: { id: string }) {
  const note = await getNote(id);

  if (!note) {
    notFound();
  }

  return (
    <>
      <h1>{note.title}</h1>
      <p>{note.text}</p>
      <Link href="/notes">Назад к заметкам</Link>
    </>
  );
}
```

5. И компонент списка других заметок:

```tsx title="app/notes/[id]/page.tsx"
async function OtherNotes({ id }: { id: string }) {
  const other = await getOtherNotes(id);

  return (
    <aside>
      <h2>Другие заметки</h2>
      <ul>
        {other.map((note) => (
          <li key={note.id}>
            <Link href={`/notes/${note.id}`}>{note.title}</Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
```

6. Откройте заметку со списка. Заголовок и текст появятся почти сразу, а «Другие заметки» — через две секунды, на месте строки «Загружаем другие заметки…». Шапка при этом не мигает. Это и есть потоковая передача: сервер отправил готовое, не дожидаясь медленного блока. Запросы в двух компонентах начинаются одновременно, то есть идут параллельно.

:::task Потренируйся
Объедините `NoteView` и `OtherNotes` в один компонент за общим `<Suspense>`, а данные загрузите строкой `const [note, other] = await Promise.all([getNote(id), getOtherNotes(id)]);`. Заметка теперь появится только вместе с другими заметками — через две секунды. Верните два компонента.
:::

## Самопроверка

- [ ] Я делаю страницу `async` и жду данные через `await`
- [ ] Я объясняю, чем последовательная загрузка отличается от параллельной, и запускаю независимые запросы через `Promise.all`
- [ ] Я знаю, что `fetch` не кэшируется по умолчанию, и называю способ включить кэш в проекте с Cache Components
- [ ] Я показываю часть страницы раньше остальных с помощью `<Suspense>`
- [ ] Я собрал страницу заметки, где текст появляется сразу, а «Другие заметки» — позже
