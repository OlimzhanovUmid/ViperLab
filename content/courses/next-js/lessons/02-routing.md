---
title: "Маршруты в App Router: папки, page.tsx и Link"
duration: 40
summary: "Создаём страницу списка заметок и страницу заметки: вложенные папки, динамический сегмент [id], чтение params и переходы через Link."
tags: [next, маршруты, params, link]
resources:
  - type: docs
    title: "Макеты и страницы"
    url: "https://nextjs.org/docs/app/getting-started/layouts-and-pages"
    lang: en
    note: "Разделы Creating a nested route, Creating a dynamic segment и Linking between pages — ровно то, что мы делаем в уроке."
  - type: docs
    title: "Переходы и навигация"
    url: "https://nextjs.org/docs/app/getting-started/linking-and-navigating"
    lang: en
    note: "Как работает переход по Link: что происходит на сервере и почему страница не перезагружается."
  - type: docs
    title: "page.tsx: справочник"
    url: "https://nextjs.org/docs/app/api-reference/file-conventions/page"
    lang: en
    note: "Раздел про params: таблица примеров и правило о том, что params — это Promise."
  - type: docs
    title: "Кэширование"
    url: "https://nextjs.org/docs/app/getting-started/caching"
    lang: en
    note: "Достаточно раздела Working with runtime APIs: почему доступ к params ставят за границу Suspense."
---

В React Router вы перечисляли маршруты в коде. В Next.js маршрутом становится папка: создали `app/notes` с файлом `page.tsx` — появился адрес `/notes`. В этом уроке мы добавим в «Заметки» список заметок и страницу одной заметки, а из адреса вида `/notes/1` научимся читать номер.

## Теория

### Папка — это адрес

Правила короткие:

1. Папка в `app` — часть адреса: `app/notes` отвечает за `/notes`, `app/notes/new` — за `/notes/new`.
2. Страницу создаёт файл `page.tsx` с компонентом по умолчанию. Пока файла нет, адрес не открывается.
3. Рядом со `page.tsx` можно держать другие файлы — данные, компоненты. Страницей они не станут: браузеру уходит только то, что вернул `page.tsx`.

### Вложенные адреса

Страница заметки — адрес вложенный: `/notes/1`. Вложенный адрес даёт вложенная папка. Так будет выглядеть раздел заметок к концу урока:

```txt title="Структура папок"
app/
├── page.tsx
└── notes/
    ├── data.ts
    ├── page.tsx
    └── [id]/
        └── page.tsx
```

Здесь `app/page.tsx` — главная, `app/notes/page.tsx` — список по адресу `/notes`, а `app/notes/[id]/page.tsx` — сразу все страницы заметок: `/notes/1`, `/notes/2` и так далее.

### Динамический сегмент

Папка в квадратных скобках — динамический сегмент. Он подходит под любую часть адреса, а его значение приходит в страницу через проп `params`. Для `/notes/1` внутри лежит `id` со значением `"1"`, для `/notes/25` — `"25"`. Значение всегда строка, даже если в адресе число. Если динамических папок несколько, например `app/shop/[category]/[item]`, в `params` будет два ключа.

В серверных компонентах `params` — это Promise, поэтому его ждут:

```tsx
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
}
```

### Почему страница заметки состоит из двух компонентов

Next.js старается подготовить страницу заранее: то, что не зависит от запроса, попадает в статичную заготовку, которую можно отдать мгновенно. Часть адреса в `[id]` известна только когда запрос пришёл. Поэтому код, который читает `params`, ставят за границу `<Suspense>`: пока он ждёт, показывается запасной экран из пропа `fallback`.

В проекте, который мы создали, это правило обязательное: в нём включён режим Cache Components, и доступ к `params` без границы `<Suspense>` приводит к сообщению с подсказкой «Wrap in or move into Suspense», а при сборке — к ошибке. Как это устроено, написано на странице Caching из материалов урока.

### Страницы — серверные компоненты

Компоненты в папке `app` по умолчанию серверные: Next.js выполняет их на сервере. Поэтому страница может быть `async`-функцией. Что ещё можно делать на сервере, а что нельзя, разберём в уроке 4.

### Переходы через Link

Между страницами переходят компонентом `Link` из `next/link`. В HTML он превращается в обычный `<a>`, но страница не перезагружается, а следующую Next.js начинает подгружать заранее, как только ссылка попала в окно браузера.

```tsx
import Link from "next/link";

<Link href="/notes/1">Первая заметка</Link>
```

Класть `<a>` внутрь `Link` не нужно — текст пишут прямо в нём. Адрес для каждой заметки собирают шаблонной строкой, как в практике ниже.

Если по адресу ничего нет, вызывают `notFound()` из `next/navigation` — пользователь увидит страницу 404. Свою страницу 404 мы оформим в следующем уроке.

:::note Запомни
`params` — это Promise. В серверном компоненте пишите `const { id } = await params;` и держите этот код за границей `<Suspense>`.
:::

:::tip Совет
Имя файла — договор с фреймворком: страница называется ровно `page.tsx`, с маленькой буквы. Если адрес не открывается, первым делом сверьте имя файла.
:::

## Практика

Добавим в «Заметки» список и страницу заметки. Сервер разработки пусть работает: если вы его остановили, запустите командой `npm run dev` из папки `notes`.

1. Создайте файл `app/notes/data.ts` с данными. Пока заметки хранятся в массиве — настоящую загрузку данных разберём в уроке 5.

```ts title="app/notes/data.ts"
export type Note = {
  id: string;
  title: string;
  text: string;
};

export const notes: Note[] = [
  {
    id: "1",
    title: "Идеи для проекта",
    text: "Сделать приложение для списка дел и показать его на уроке информатики.",
  },
  {
    id: "2",
    title: "Что спросить у учителя",
    text: "Как сохранить заметки в файл и что почитать про серверы.",
  },
  {
    id: "3",
    title: "Сборы на экскурсию",
    text: "Рюкзак, блокнот, две ручки, зарядка и зонт.",
  },
];

export function getNote(id: string): Note | undefined {
  return notes.find((note) => note.id === id);
}
```

2. Создайте `app/notes/page.tsx` — список заметок.

```tsx title="app/notes/page.tsx"
import Link from "next/link";
import { notes } from "./data";

export default function NotesPage() {
  return (
    <main>
      <h1>Все заметки</h1>
      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            <Link href={`/notes/${note.id}`}>{note.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
```

3. Откройте `http://localhost:3000/notes`: на странице три заметки, каждая — ссылка.
4. Создайте папку `app/notes/[id]`, а в ней — файл `page.tsx`. Начните с внешней части:

```tsx title="app/notes/[id]/page.tsx"
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNote } from "../data";

type NotePageProps = {
  params: Promise<{ id: string }>;
};

export default function NotePage({ params }: NotePageProps) {
  return (
    <Suspense fallback={<p>Открываем заметку…</p>}>
      <NoteContent params={params} />
    </Suspense>
  );
}
```

`NotePage` получает `params` и передаёт его во внутренний компонент, а `<Suspense>` показывает запасной текст, пока тот ждёт.

5. В том же файле, ниже, добавьте внутренний компонент:

```tsx title="app/notes/[id]/page.tsx"
async function NoteContent({ params }: NotePageProps) {
  const { id } = await params;
  const note = getNote(id);

  if (!note) {
    notFound();
  }

  return (
    <main>
      <h1>{note.title}</h1>
      <p>{note.text}</p>
      <Link href="/notes">Назад к заметкам</Link>
    </main>
  );
}
```

`getNote` ищет заметку по `id`. Нашлась — рисуем её, нет — вызываем `notFound()`.

6. Добавьте ссылку на главную странице. Откройте `app/page.tsx` и приведите его к такому виду:

```tsx title="app/page.tsx"
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Заметки</h1>
      <p>Личные заметки: списки, идеи и напоминания.</p>
      <Link href="/notes">Открыть все заметки</Link>
    </main>
  );
}
```

7. Проверьте в браузере. На главной ссылка «Открыть все заметки» ведёт на `/notes`. В списке каждая заметка открывает свою страницу, внизу — «Назад к заметкам». Адрес `/notes/3` открывается и напрямую, если вставить его в строку браузера. А `/notes/99` показывает страницу 404: такой заметки нет.

:::task Потренируйся
Добавьте четвёртую заметку в `data.ts` с `id` `"4"`. Она появится в списке, а её страница откроется по адресу `/notes/4` — новые файлы создавать не нужно.
:::

## Самопроверка

- [ ] Я создаю страницу: папка в `app` и файл `page.tsx` в ней
- [ ] Я объясняю, зачем в названии папки квадратные скобки
- [ ] Я читаю `params` в серверном компоненте и ставлю этот код за границу `<Suspense>`
- [ ] Я перехожу между страницами через `Link`
- [ ] Я вызываю `notFound()`, когда по адресу ничего нет
