---
title: "Картинки, шрифты и метаданные"
duration: 45
summary: "Добавляем в «Заметки» картинку через next/image, шрифт с кириллицей через next/font и заголовки страниц через metadata и generateMetadata."
tags: [next, image, font, metadata]
resources:
  - type: docs
    title: "Картинки"
    url: "https://nextjs.org/docs/app/getting-started/images"
    lang: en
    note: "Разделы Local images и Remote images: зачем нужны width и height и как разрешить чужой сервер."
  - type: docs
    title: "Шрифты"
    url: "https://nextjs.org/docs/app/getting-started/fonts"
    lang: en
    note: "Примеры Google fonts и Local fonts: подключение шрифта и его применение в корневом макете."
  - type: docs
    title: "Метаданные и OG-картинки"
    url: "https://nextjs.org/docs/app/getting-started/metadata-and-og-images"
    lang: en
    note: "Разделы Static metadata, Generated metadata и Favicons: объект metadata, функция generateMetadata и файлы иконок."
  - type: docs
    title: "generateMetadata: справочник"
    url: "https://nextjs.org/docs/app/api-reference/functions/generate-metadata"
    lang: en
    note: "Поле title с шаблоном %s — как добавить имя сайта к заголовку каждой страницы."
---

«Заметки» уже умеют главное, но выглядят как черновик: без картинок, со шрифтом шаблона, а на каждой вкладке браузера один и тот же заголовок. Пользователь судит о приложении по первому экрану, поисковик и мессенджеры — по заголовку и описанию страницы. В этом уроке добавим в «Заметки» картинку через `next/image`, подключим шрифт с кириллицей через `next/font` и зададим заголовки страниц.

## Теория

### Картинки: next/image

Обычный `<img>` не знает своего размера, пока файл не скачан, поэтому текст под ним прыгает в момент загрузки. Ещё он отдаёт телефону картинку в исходном размере — часто в несколько раз больше нужного.

Компонент `Image` из `next/image` решает обе проблемы. Атрибуты `width` и `height` задают пропорции: место под картинку резервируется заранее, и ничего не прыгает. А сам файл Next.js отдаёт в современном формате и в размере под экран устройства. Картинки за пределами окна браузера загружаются, только когда пользователь до них доскроллит.

```tsx
import Image from "next/image";

<Image
  src="/cover.jpg"
  alt="Блокнот и ручки на столе"
  width={800}
  height={400}
/>
```

`src` — адрес: имя файла из папки `public` или ссылка в интернете. `alt` — описание картинки, его указывают всегда. Если импортировать файл в компонент, `import cover from "./cover.jpg"`, размеры Next.js возьмёт из него сам.

Картинку с чужого сервера Next.js пропускает через свой оптимизатор: скачивает, уменьшает и отдаёт в новом размере. Чтобы никто не гнал через ваш сервер что попало, разрешённые адреса перечисляют в `remotePatterns` в `next.config.ts`.

```ts title="next.config.ts"
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "s3.amazonaws.com",
      },
    ],
  },
};

export default nextConfig;
```

Картинку с сервера, которого нет в списке, `Image` не покажет.

### Шрифты: next/font

Шрифт с Google Fonts обычно подключают тегом `<link>` — и страница ждёт ответа чужого сервера, а текст на это время сдвигается. Модуль `next/font` работает иначе: при сборке он скачивает файл шрифта и хранит его в проекте. Браузер берёт шрифт с вашего сервера, а пока тот не загрузился, Next.js показывает запасной так, что текст не прыгает.

Шрифт из Google Fonts подключают так:

```tsx
import { Roboto } from "next/font/google";

const roboto = Roboto({
  weight: ["400", "700"],
  subsets: ["latin", "cyrillic"],
});
```

`subsets` — наборы символов: для русского текста нужен `cyrillic`. `weight` — начертания: у вариативных шрифтов его можно не указывать, у остальных он обязателен. Готовый шрифт применяют через класс: `className={roboto.className}` на теге `<html>` в корневом макете — и он действует на всё приложение.

Свой файл шрифта подключают через `next/font/local`. Путь считается от файла, где вызвана функция, а сам файл можно держать где угодно в проекте, например в `app/fonts`.

```tsx
import localFont from "next/font/local";

const myFont = localFont({
  src: "./fonts/my-font.woff2",
});
```

:::tip Совет
`next/font/google` скачивает файлы при сборке, поэтому ему нужен доступ к Google Fonts. Если доступа нет, берите `next/font/local` и файл шрифта, скачанный вручную.
:::

### Метаданные: заголовок и описание

Заголовок вкладки, описание для поисковика и карточку для мессенджеров описывает объект `metadata`. Его экспортируют из `layout.tsx` или `page.tsx` — только из серверных компонентов. Next.js сам превращает объект в теги внутри `<head>`.

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Заметки",
    template: "%s | Заметки",
  },
  description: "Личные заметки: списки, идеи и напоминания",
};
```

`default` — заголовок для страниц, которые своего не задали. Шаблон `template` дополняет заголовки страниц внутри: `%s` заменяется на их название, а странице достаточно написать `title: "Список"`.

Когда заголовок зависит от данных, вместо объекта экспортируют функцию `generateMetadata` — её мы напишем для страницы заметки. Фавикон и картинку для соцсетей задают файлами: `app/favicon.ico` и `app/opengraph-image.jpg`.

:::note Запомни
У картинки указывайте реальные размеры, для шрифта с русским текстом нужен набор `cyrillic`, а `metadata` и `generateMetadata` работают только в серверных компонентах.
:::

## Практика

1. Подключите шрифт. Замените содержимое `app/layout.tsx`. Строку `import "./globals.css"` не убирайте: она подключает стили проекта.

```tsx title="app/layout.tsx"
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  weight: ["400", "700"],
  subsets: ["latin", "cyrillic"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={roboto.className}>
      <body>{children}</body>
    </html>
  );
}
```

2. Добавьте картинку. Сохраните фотографию примерно 800 пикселей в ширину как `public/cover.jpg` и узнайте её размеры — они записаны в свойствах файла. Замените `app/notes/page.tsx`, подставив свои размеры вместо `800` и `400`:

```tsx title="app/notes/page.tsx"
import Image from "next/image";
import type { Metadata } from "next";
import { getNotes } from "./data";
import { NotesSearch } from "./notes-search";

export const metadata: Metadata = {
  title: "Список",
  description: "Все заметки в одном месте",
};

export default async function NotesPage() {
  const notes = await getNotes();

  return (
    <main>
      <Image
        src="/cover.jpg"
        alt="Блокнот и ручки на столе"
        width={800}
        height={400}
      />
      <h1>Все заметки</h1>
      <NotesSearch notes={notes} />
    </main>
  );
}
```

3. Задайте общий заголовок. Импорт поставьте в `app/layout.tsx` вместе с остальными импортами, объект — после строк подключения шрифта:

```tsx title="app/layout.tsx"
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Заметки",
    template: "%s | Заметки",
  },
  description: "Личные заметки: списки, идеи и напоминания",
};
```

Откройте `/notes`: вкладка называется «Список | Заметки», а картинка занимает своё место ещё до загрузки.

4. Напишите метаданные для страницы заметки. В `app/notes/[id]/page.tsx` добавьте в список импортов строку `import type { Metadata } from "next";`, а после импортов — функцию:

```tsx title="app/notes/[id]/page.tsx"
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const note = await getNote(id);

  return {
    title: note?.title ?? "Заметка не найдена",
    description: note?.text ?? "Такой заметки нет",
  };
}
```

Откройте любую заметку: её заголовок теперь в названии вкладки. Данные заметки здесь запрашиваются заново — как не делать лишний запрос, рассказано на странице «Метаданные» из материалов урока.

5. Проверьте код страницы: Ctrl+U (на macOS — Cmd+Option+U). Внутри `<head>` есть теги `<title>` и `<meta name="description">`.

:::task Потренируйся
Задайте заголовок странице `/notes/new`: `export const metadata: Metadata = { title: "Новая заметка" };`. Вкладка покажет «Новая заметка | Заметки» — шаблон сработал.
:::

## Самопроверка

- [ ] Я объясняю, зачем `Image` нужны `width` и `height` и что Next.js делает с картинкой перед показом
- [ ] Я подключаю шрифт через `next/font/google` с набором `cyrillic` и применяю его во всём приложении
- [ ] Я разрешаю картинки с чужого сервера через `remotePatterns` в `next.config.ts`
- [ ] Я задаю заголовок и описание страницы через `export const metadata` и шаблон `%s`
- [ ] Я пишу `generateMetadata` для страницы заметки и жду в ней `params`
