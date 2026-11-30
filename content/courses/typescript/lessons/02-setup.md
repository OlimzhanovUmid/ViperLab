---
title: "Подключаем TypeScript: проект на Vite, React и строгий режим"
duration: 35
summary: "Создаём проект по шаблону react-ts, разбираем tsconfig.json и файлы .ts и .tsx, запускаем проверку типов командой tsc."
tags: [typescript, vite, react, tsconfig, strict]
resources:
  - type: docs
    title: "Справочник по опциям tsconfig"
    url: "https://www.typescriptlang.org/tsconfig/"
    lang: en
    note: "Страницы опций strict, allowJs и noEmit: что каждая включает и на что влияет."
  - type: docs
    title: "Модули в TypeScript"
    url: "https://www.typescriptlang.org/docs/handbook/2/modules.html"
    lang: en
    note: "Как импортировать и экспортировать функции и типы между файлами .ts."
  - type: docs
    title: "Основы TypeScript"
    url: "https://www.typescriptlang.org/docs/handbook/2/basic-types.html"
    lang: en
    note: "Первый раздел о том, что аннотации типов стираются при сборке и что компилятор проверяет."
  - type: tutorial
    title: "Руководство по TypeScript на Metanit"
    url: "https://metanit.com/web/typescript/"
    lang: ru
    note: "Разделы об установке и настройке: файл tsconfig.json и компиляция на русском."
---

TypeScript не работает сам по себе: компилятору нужны правила в конфиге, а сборщику — понимание, что делать с файлами `.ts`. Шаблон Vite `react-ts` берёт эту работу на себя и выдаёт проект, в котором типы уже проверяются. Разберёмся, что в нём лежит, что включено в строгом режиме, и подключим первую типизированную функцию.

## Теория

### Создаём проект

```bash title="Терминал"
npm create vite@latest notes-app -- --template react-ts
cd notes-app
npm install
npm run dev
```

Последняя команда запустит сервер разработки, страница откроется по адресу `http://localhost:5173`. Этот проект останется с нами до конца курса: в нём будет расти приложение «Заметки с тегами».

### Что лежит в проекте

- `src/main.tsx` — точка входа, монтирует React в страницу.
- `src/App.tsx` — корневой компонент.
- `src/vite-env.d.ts` — файл объявлений: строка `/// <reference types="vite/client" />` подключает типы для импорта картинок, стилей и переменных окружения.
- `tsconfig.json` — настройки компилятора.

В файлах `.ts` лежит чистый TypeScript, в `.tsx` — код с JSX, то есть компоненты. Расширение `.js` в проекте больше не используется.

### tsconfig.json и строгий режим

В новых шаблонах конфигов три: `tsconfig.json` ссылается на `tsconfig.app.json` (код из `src`) и `tsconfig.node.json` (конфиг Vite). В старых все опции лежат в одном `tsconfig.json`. В любом случае нас интересуют эти строки:

```json title="tsconfig.app.json"
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2023", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "noEmit": true,
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true
  }
}
```

- `target` и `lib` — на какой версии JavaScript и с какими встроенными типами работает код. `DOM` в `lib` даёт типы для `document`, `localStorage` и событий.
- `jsx: react-jsx` — позволяет писать JSX без `import React`.
- `noEmit` — только проверять, ничего не собирать: сборкой занимается Vite.
- `strict: true` — строгий режим, о нём ниже.

Строгий режим включает сразу несколько проверок. Две главные: `noImplicitAny` — параметр функции без типа считается ошибкой, а не молча получает `any`; `strictNullChecks` — `null` и `undefined` не входят ни в один тип сами по себе, их учитывают явно.

Опции `noUnusedLocals` и `noUnusedParameters` превращают неиспользуемые переменные и параметры в ошибки:

```text
src/App.tsx(10,11): error TS6133: 'count' is declared but its value is never read.
```

### Проверяем типы командой tsc

```bash title="Терминал"
npx tsc --noEmit
```

Если ошибок нет, команда ничего не напечатает. Если есть — выведет список «файл, строка, код, описание». Удобно сделать из проверки скрипт в `package.json`:

```json title="package.json"
{
  "name": "notes-app",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "typecheck": "tsc -b"
  }
}
```

`tsc -b` — для шаблона с тремя конфигами: в нём обычный `tsc --noEmit` проверяет пустой список файлов и молчит даже при ошибках. Если `tsconfig.json` у вас один, пишите `"typecheck": "tsc --noEmit"`. Запуск — `npm run typecheck`.

:::note Запомни
Сервер разработки Vite типы не проверяет: он вырезает аннотации и показывает страницу. Поэтому `npm run dev` работает даже с ошибками типов. Смотрите на подчёркивания в редакторе и запускайте `npm run typecheck` после каждого изменения.
:::

:::tip Совет
В шаблоне включена опция `verbatimModuleSyntax`: если импортируете только тип (интерфейс или псевдоним), пишите `import type { … }`. Подробно разберём в уроке 05.
:::

## Практика

1. Создайте проект командами из теории, откройте папку `notes-app` в редакторе.
2. Создайте файл `src/notes.ts` с намеренной ошибкой в последней строке:

```ts title="src/notes.ts"
export const tags: string[] = ["TypeScript", "React", "Заметки"];

export function formatTag(tag: string): string {
  return `#${tag.trim().toLowerCase()}`;
}

tags.push(2026);
```

3. Замените содержимое `src/App.tsx` целиком: старые импорты больше не нужны, а неиспользуемые переменные в этом шаблоне считаются ошибкой.

```tsx title="src/App.tsx"
import { formatTag, tags } from "./notes";

function App() {
  return (
    <main>
      <h1>Заметки с тегами</h1>
      <p>Теги: {tags.map(formatTag).join(" ")}</p>
    </main>
  );
}

export default App;
```

4. Запустите `npm run typecheck` и прочитайте сообщение:

```text
src/notes.ts(6,11): error TS2345: Argument of type 'number' is not assignable to parameter of type 'string'.
```

Файл `notes.ts`, строка 6, столбец 11 — там стоит число `2026`, а метод `push` у массива строк ждёт строку.

5. Исправьте строку на `tags.push("Vite");` и запустите проверку снова. Пустой вывод — ошибок нет.
6. Откройте `http://localhost:5173` (если сервер остановлен — `npm run dev`). На странице: `Теги: #typescript #react #заметки #vite`.

## Самопроверка

- [ ] Я создал проект на Vite по шаблону `react-ts` и знаю, чем отличаются `.ts` и `.tsx`.
- [ ] Я объясняю, что включает `strict: true` и почему `npm run dev` не заменяет проверку типов.
- [ ] Я запускаю `npm run typecheck` и умею читать его вывод.
- [ ] У меня на странице выводится список тегов из типизированного файла.
