---
title: "Переводим JavaScript-проект на TypeScript по шагам"
duration: 40
summary: "План постепенного перевода проекта, опции tsconfig для миграции, типичные ошибки с кодами и их исправлением."
tags: [typescript, миграция, javascript, tsconfig]
resources:
  - type: docs
    title: "Справочник по опциям tsconfig"
    url: "https://www.typescriptlang.org/tsconfig/"
    lang: en
    note: "Страницы опций allowJs, checkJs, strict, include и exclude — всё, что нужно для миграции."
  - type: docs
    title: "TypeScript для программистов на JavaScript"
    url: "https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html"
    lang: en
    note: "Как TypeScript относится к вашему JavaScript-коду: что считается ошибкой, а что нет."
  - type: docs
    title: "Объявления типов"
    url: "https://www.typescriptlang.org/docs/handbook/2/type-declarations.html"
    lang: en
    note: "Разделы о файлах .d.ts и описании типов для библиотек без типов."
  - type: tutorial
    title: "Руководство по TypeScript на Metanit"
    url: "https://metanit.com/web/typescript/"
    lang: ru
    note: "Разделы о компиляции и работе с JavaScript-кодом на русском."
---

Представьте: у вас есть готовый проект на JavaScript — работает, но при каждом изменении что-то падает. Переводить всё сразу не нужно: TypeScript умеет проверять проект, в котором файлы `.ts` и `.js` живут рядом. Разберём план перевода по шагам, опции `tsconfig` для этого случая и самые частые ошибки.

## Теория

### План перевода

1. Установите TypeScript и типы библиотек: `npm install -D typescript @types/react @types/react-dom`. Добавьте скрипт проверки.
2. Включите в `tsconfig` опцию `allowJs: true`: компилятор начнёт понимать файлы `.js`, а файлы `.ts` смогут их импортировать.
3. Начните с маленьких файлов без зависимостей — утилит, форматтеров, констант. Компоненты и точку входа оставьте напоследок.
4. Переименуйте файл в `.ts`, запустите проверку, исправьте ошибки. Один файл за раз — приложение всё время остаётся рабочим.
5. Когда файлов `.js` не останется, выключите `allowJs`.

Строгий режим лучше включить сразу. Если ошибок слишком много, начните с `noImplicitAny` и `strictNullChecks`, а остальное подключайте по мере сил.

### Опции tsconfig для миграции

```json title="tsconfig.app.json"
{
  "compilerOptions": {
    "allowJs": true,
    "checkJs": true,
    "strict": true
  },
  "include": ["src"]
}
```

- `allowJs` — разрешает файлы `.js` в проекте.
- `checkJs` — проверяет их так же, как `.ts`: ошибки видны ещё до переименования.
- `include` и `exclude` — какие папки проверять. Тесты и сборочные скрипты можно временно исключить.
- `// @ts-check` в первой строке файла — то же, что `checkJs`, но только для одного файла.

### Типичные ошибки

| Код | Сообщение | Что делать |
| --- | --- | --- |
| TS7006 | Parameter 'n' implicitly has an 'any' type. | Добавить тип параметра |
| TS18048 | 'config' is possibly 'undefined'. | Дать начальное значение или проверить перед использованием |
| TS18046 | 'error' is of type 'unknown'. | В `catch` сузить тип: `error instanceof Error` |
| TS7053 | Element implicitly has an 'any' type because expression of type 'string' can't be used to index type '{}'. | Типизировать объект как `Record<string, …>` |
| TS7016 | Could not find a declaration file for module '…' | Установить `@types/…` или написать свой `.d.ts` |
| TS2307 | Cannot find module './Notes' or its corresponding type declarations. | Проверить путь и регистр букв |

:::tip Совет
Запускайте `npm run typecheck` после каждого файла. Ошибки удобно исправлять сверху вниз: одна аннотация часто убирает десяток сообщений в зависимом коде.
:::

### Библиотека без типов

Если у пакета нет типов, создайте файл `src/types/lib.d.ts` с одной строкой:

```ts
declare module "left-pad";
```

Импорт этого модуля перестанет быть ошибкой. Но такая строка даёт модулю тип `any`, поэтому лучше сразу описать в ней реальные функции.

:::warning Осторожно
`any` заглушает ошибку, но не исправляет её. В миграции это особенно опасно: ошибка вернётся в браузере. Там, где тип неизвестен, ставьте `unknown` и сужайте тип.
:::

## Практика

Переведём маленький файл по плану: подключим проверку для `.js`, исправим ошибки и переименуем файл.

1. Создайте файл `src/utils/plural.js` — обычный JavaScript:

```js title="src/utils/plural.js"
export function plural(count, one, few, many) {
  const abs = Math.abs(count) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return many;
  if (last > 1 && last < 5) return few;
  if (last === 1) return one;
  return many;
}

export function formatCount(count) {
  return `${count} ${plural(count, "заметка", "заметки", "заметок")}`;
}
```

2. В `tsconfig`, где указан `"include": ["src"]`, добавьте в `compilerOptions` строки `"allowJs": true` и `"checkJs": true`.
3. Запустите `npm run typecheck`:

```text
src/utils/plural.js(1,24): error TS7006: Parameter 'count' implicitly has an 'any' type.
src/utils/plural.js(1,31): error TS7006: Parameter 'one' implicitly has an 'any' type.
...
```

Компилятор уже проверяет JavaScript-файл и нашёл пять параметров без типов.

4. Добавьте типы в комментариях JSDoc — это делают до переименования, чтобы ошибки ушли первыми:

```js title="src/utils/plural.js"
/**
 * @param {number} count
 * @param {string} one
 * @param {string} few
 * @param {string} many
 * @returns {string}
 */
export function plural(count, one, few, many) {
  const abs = Math.abs(count) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return many;
  if (last > 1 && last < 5) return few;
  if (last === 1) return one;
  return many;
}

/**
 * @param {number} count
 * @returns {string}
 */
export function formatCount(count) {
  return `${count} ${plural(count, "заметка", "заметки", "заметок")}`;
}
```

Запустите проверку снова — ошибок нет, а файл пока остаётся JavaScript.

5. Переименуйте файл в `plural.ts` и замените комментарии аннотациями:

```ts title="src/utils/plural.ts"
export function plural(count: number, one: string, few: string, many: string): string {
  const abs = Math.abs(count) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return many;
  if (last > 1 && last < 5) return few;
  if (last === 1) return one;
  return many;
}

export function formatCount(count: number): string {
  return `${count} ${plural(count, "заметка", "заметки", "заметок")}`;
}
```

6. Выключите `allowJs` и `checkJs`: JavaScript-файлов в проекте больше нет. Запустите `npm run typecheck`.
7. Подключите функцию в `src/components/NotesApp.tsx`: добавьте импорт `import { formatCount } from "../utils/plural";` и замените заголовок панели на `<Panel title={formatCount(visible.length)}>`.
8. Откройте страницу и добавьте или удалите заметки, чтобы увидеть все три формы: «1 заметка», «2 заметки», «5 заметок».

## Самопроверка

- [ ] Я называю шаги перевода проекта с JavaScript на TypeScript.
- [ ] Я объясняю, зачем нужны `allowJs` и `checkJs`.
- [ ] Я узнаю типичные ошибки миграции по коду и знаю, как их исправлять.
- [ ] У меня в проекте работает функция, переведённая с JavaScript.
