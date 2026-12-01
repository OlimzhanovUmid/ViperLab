---
title: "Макет, загрузка, ошибки и страница 404"
duration: 45
summary: "Добавляем к «Заметкам» общую шапку через layout.tsx, запасной экран на время загрузки, свою страницу 404 и заглушку для ошибок."
tags: [next, layout, loading, error, not-found]
resources:
  - type: docs
    title: "Макеты и страницы: вложенные макеты"
    url: "https://nextjs.org/docs/app/getting-started/layouts-and-pages"
    lang: en
    note: "Разделы Creating a layout и Nesting layouts: как макеты оборачивают друг друга."
  - type: docs
    title: "loading.tsx: справочник"
    url: "https://nextjs.org/docs/app/api-reference/file-conventions/loading"
    lang: en
    note: "Раздел Instant Loading States: как loading.tsx превращается в границу Suspense."
  - type: docs
    title: "not-found.tsx: справочник"
    url: "https://nextjs.org/docs/app/api-reference/file-conventions/not-found"
    lang: en
    note: "Первые два раздела: когда показывается not-found.tsx и как он связан с notFound()."
  - type: docs
    title: "error.tsx: справочник"
    url: "https://nextjs.org/docs/app/api-reference/file-conventions/error"
    lang: en
    note: "Пример в начале страницы и раздел Props: зачем нужны error и retry."
---

На прошлом уроке у «Заметок» появились страницы, но ничего общего между ними нет: шапку пришлось бы рисовать в каждом файле, а неверный адрес открывает стандартную страницу 404. В этом уроке добавим то, что нужно каждому приложению: общую шапку, запасной экран на время загрузки, свою страницу 404 и заглушку на случай ошибки. Всё это — особые файлы в папке маршрута.

## Теория

### Макет: то, что есть на каждой странице

Макет (layout) — то, что повторяется на нескольких страницах: шапка, меню, подвал. Файл `layout.tsx` кладут в папку, и он оборачивает все страницы этой папки и вложенных. Компонент макета получает проп `children` — содержимое текущей страницы — и сам решает, где его показать.

Корневой макет, `app/layout.tsx`, в проекте уже есть. Он обязательный, и только он содержит теги `<html>` и `<body>`. В минимальном виде он выглядит так:

```tsx title="app/layout.tsx"
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
```

Для одного раздела макет кладут в его папку: `app/notes/layout.tsx` достанется странице списка и страницам заметок. Макеты вкладываются: корневой оборачивает макет заметок, тот — страницу. При переходе между страницами макет не перерисовывается и не теряет состояние — меняется только `children`.

### Загрузка: loading.tsx

Следующей странице нужно время: сервер должен её собрать. Файл `loading.tsx` — запасной экран на это время. Next.js сам оборачивает страницу папки в границу `<Suspense>` с этим экраном. Переход срабатывает сразу: пользователь видит запасной текст, а готовая страница встаёт на её место. Шапка из макета при этом остаётся на месте.

В прошлом уроке мы писали такую границу руками. `loading.tsx` делает то же для всех страниц папки и вложенных папок.

### Страница 404: not-found.tsx

Функцию `notFound()` мы вызываем, когда заметки нет. Как выглядит страница 404, решает файл `not-found.tsx`. Положите его в `app/notes` — и страницы этого раздела получат свою 404. Файл в корне, `app/not-found.tsx`, показывается для адресов, которых нет в приложении вообще, например `/qwerty`.

### Ошибка: error.tsx

Если при отрисовке страницы что-то пошло не так, показывается содержимое `error.tsx`. Три правила:

- файл начинается со строки `"use client"` — границы ошибок работают только в клиентских компонентах;
- проп `error` — то, что было брошено, его тип `unknown`;
- проп `retry` — функция: по нажатию кнопки Next.js заново запрашивает и рисует содержимое страницы.

Граница ошибок ловит только ошибки отрисовки — ошибку в обработчике клика она не увидит. А ошибки в `layout.tsx` той же папки её не касаются: макет стоит выше.

:::definition Запасной экран
То, что видит пользователь, пока основное содержимое не готово: надпись «Загружаем…», скелет страницы, серые плашки. В React для этого есть `<Suspense>` с пропом `fallback`.
:::

:::note Запомни
Особые файлы одной папки вкладываются друг в друга всегда одинаково, снаружи внутрь: `layout.tsx`, `error.tsx`, `loading.tsx`, `not-found.tsx`, `page.tsx`. Поэтому шапка не пропадает при загрузке, а страница 404 встаёт внутрь той же границы.
:::

## Практика

Доведём раздел заметок до вида настоящего приложения: шапка, загрузка, 404 и заглушка ошибки.

1. Укажите язык страниц. Откройте `app/layout.tsx` и в открывающем теге `<html>` замените `en` на `ru`. Остальное в файле не трогайте.
2. Добавьте шапку раздела — файл `app/notes/layout.tsx`:

```tsx title="app/notes/layout.tsx"
import Link from "next/link";

export default function NotesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <header>
        <nav>
          <Link href="/">Главная</Link>
          <Link href="/notes">Все заметки</Link>
        </nav>
      </header>
      {children}
    </>
  );
}
```

Откройте `/notes` и любую заметку: шапка есть на обеих страницах.

3. Создайте запасной экран — файл `app/notes/loading.tsx`:

```tsx title="app/notes/loading.tsx"
export default function Loading() {
  return <p>Загружаем заметки…</p>;
}
```

4. Упростите страницу заметки: ручная обёртка больше не нужна. Замените содержимое её файла целиком:

```tsx title="app/notes/[id]/page.tsx"
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNote } from "../data";

type NotePageProps = {
  params: Promise<{ id: string }>;
};

export default async function NotePage({ params }: NotePageProps) {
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

5. Сделайте загрузку видимой. Данные у нас мгновенные, поэтому замедлим страницу заметки нарочно: после строки с `await params` добавьте ожидание на две секунды.

```tsx title="app/notes/[id]/page.tsx"
  const { id } = await params;
  await new Promise((resolve) => setTimeout(resolve, 2000));
  const note = getNote(id);
```

Перейдите со списка на заметку: две секунды видно «Загружаем заметки…», затем появляется заметка. Когда в уроке 5 данные станут настоящими, эту строку уберём.

6. Создайте свою страницу 404 — файл `app/notes/not-found.tsx`:

```tsx title="app/notes/not-found.tsx"
import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>Заметка не найдена</h1>
      <p>Возможно, её удалили или в адресе опечатка.</p>
      <Link href="/notes">К списку заметок</Link>
    </main>
  );
}
```

Откройте `/notes/99`: вместо стандартной заглушки — ваша страница.

7. Создайте заглушку ошибки — файл `app/notes/error.tsx`:

```tsx title="app/notes/error.tsx"
"use client";

import { useEffect } from "react";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div>
      <h2>Что-то пошло не так</h2>
      <button onClick={() => retry()}>Попробовать снова</button>
    </div>
  );
}
```

`useEffect` печатает ошибку в консоль: разработчику она нужна, пользователю — нет.

8. Проверьте заглушку в деле. Сломайте страницу заметки: в её `page.tsx` добавьте строку с `throw` перед `return`.

```tsx title="app/notes/[id]/page.tsx"
  if (!note) {
    notFound();
  }

  throw new Error("Сломалось");
```

Откройте любую заметку: две секунды держится запасной экран, потом появляется заглушка ошибки. Сообщение поверх страницы, если оно появилось, закройте — под ним ваша заглушка. Нажмите «Попробовать снова»: ошибка вернётся, ведь `throw` всё ещё в коде. Удалите эту строку и нажмите кнопку ещё раз — заметка откроется. Не ушла заглушка — обновите страницу.

9. Создайте общую страницу 404 — файл `app/not-found.tsx`:

```tsx title="app/not-found.tsx"
import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>Страница не найдена</h1>
      <p>Проверьте адрес или начните с главной.</p>
      <Link href="/">На главную</Link>
    </main>
  );
}
```

Откройте `/qwerty`: покажется она.

:::tip Совет
Если после упрощения `page.tsx` Next.js снова просит границу `<Suspense>`, проверьте `loading.tsx`: он должен лежать в `app/notes` или в `app/notes/[id]`.
:::

## Самопроверка

- [ ] Я добавляю общую для раздела шапку через `layout.tsx` и объясняю, что приходит в `children`
- [ ] Я показываю запасной экран на время загрузки через `loading.tsx`
- [ ] Я оформляю страницу 404 через `not-found.tsx` и знаю, чем отличается `not-found.tsx` в корне
- [ ] Я пишу `error.tsx` с пропами `error` и `retry` и перезапускаю страницу кнопкой
- [ ] Я называю порядок вложения особых файлов от `layout.tsx` до `page.tsx`
