---
title: "Типизация функций: параметры, результат и значения по умолчанию"
duration: 35
summary: "Объявляем типы параметров и возвращаемого значения, разбираем необязательные параметры и колбэки и собираем панель тегов."
tags: [typescript, функции, параметры, колбэки]
resources:
  - type: docs
    title: "Подробнее о функциях"
    url: "https://www.typescriptlang.org/docs/handbook/2/functions.html"
    lang: en
    note: "Разделы о типах параметров, необязательных параметрах и параметрах по умолчанию."
  - type: docs
    title: "Повседневные типы"
    url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"
    lang: en
    note: "Подраздел о функциональных типах и контекстной типизации колбэков."
  - type: tutorial
    title: "Руководство по TypeScript на Metanit"
    url: "https://metanit.com/web/typescript/"
    lang: ru
    note: "Раздел о функциях: параметры, результат, параметры по умолчанию на русском."
---

Функция — главный строительный блок приложения: она принимает данные, что-то с ними делает и возвращает результат. Типы параметров и возвращаемого значения превращают её в договор: TypeScript проверяет каждый вызов и подсказывает, что передавать. Сегодня напишем функции для тегов и соберём из них панель.

## Теория

### Параметры и результат

```ts
function normalizeTag(tag: string): string {
  return tag.trim().toLowerCase().replace(/^#/, "");
}

normalizeTag("  #Дом "); // "дом"
normalizeTag(42);
normalizeTag();
```

После имени параметра идёт его тип, после скобок — тип результата. Компилятор проверит и то и другое при каждом вызове:

```text
error TS2345: Argument of type 'number' is not assignable to parameter of type 'string'.
error TS2554: Expected 1 arguments, but got 0.
```

Тип результата TypeScript умеет выводить, но для функций, которыми пользуются другие файлы, его пишут явно: читателю не нужно заглядывать в тело. Если функция ничего не возвращает, ставят `void`.

### Необязательные параметры и значения по умолчанию

```ts
function formatDate(timestamp: number, withTime?: boolean): string {
  const date = new Date(timestamp);
  return withTime ? date.toLocaleString("ru-RU") : date.toLocaleDateString("ru-RU");
}

function sliceTags(tags: string[], limit = 3): string[] {
  return tags.slice(0, limit);
}
```

Знак `?` делает параметр необязательным. Значение по умолчанию — то же самое, но короче: `limit` получает тип `number` от числа `3`. Необязательные параметры ставят в конце списка, иначе при вызове пришлось бы передавать `undefined`.

### Стрелочные функции и колбэки

```ts
const isLong = (tags: string[]): boolean => tags.length > 3;

const filtered = tags.filter((tag) => tag.startsWith("ре"));
```

У `tag` в колбэке типа нет, и это правильно: TypeScript знает, что `filter` у массива строк вызывает функцию со строкой. Это называется контекстной типизацией, и она работает во всех обработчиках событий React.

### Функции как значения

```ts
type Formatter = (tag: string) => string;

function formatAll(tags: string[], format: Formatter): string[] {
  return tags.map(format);
}

formatAll(["дом"], normalizeTag);
```

`Formatter` — псевдоним типа для функции, которая принимает строку и возвращает строку. Так описывают колбэки, которые передают в другую функцию или компонент.

:::note Запомни
Компилятор проверяет и тип результата. Если функция объявлена как `number`, а возвращает `tags.length.toFixed(0)`, появится TS2322: Type 'string' is not assignable to type 'number'.
:::

## Практика

Соберём панель тегов: функция нормализации, счётчик повторов и список самых популярных.

1. Замените содержимое `src/notes.ts`:

```ts title="src/notes.ts"
export function normalizeTag(tag: string): string {
  return tag.trim().toLowerCase().replace(/^#/, "");
}

export function countTags(tags: string[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const tag of tags) {
    const key = normalizeTag(tag);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}

export function topTags(tags: string[], limit: number = 3): string[] {
  const entries = [...countTags(tags).entries()];
  entries.sort((a, b) => b[1] - a[1]);
  return entries.slice(0, limit).map(([tag]) => tag);
}
```

Оператор `??` подставляет `0`, если тега ещё нет в счётчике: `get` возвращает `number | undefined`. Типы параметров в `sort` и `map` выведены автоматически.

2. Замените содержимое `src/App.tsx`:

```tsx title="src/App.tsx"
import { normalizeTag, topTags } from "./notes";

const rawTags = ["Дом", "#дом", "учёба", "УЧЁБА", "реакт", "дом", "покупки"];

function App() {
  return (
    <main>
      <h1>Заметки с тегами</h1>
      <p>Все теги: {rawTags.map(normalizeTag).join(", ")}</p>
      <p>Популярные: {topTags(rawTags).map((tag) => `#${tag}`).join(", ")}</p>
      <p>Первый в топе: #{topTags(rawTags, 1)[0]}</p>
    </main>
  );
}

export default App;
```

3. Запустите `npm run typecheck` и откройте страницу. Вы увидите `Популярные: #дом, #учёба, #реакт`, а в третьей строке — `#дом`: параметр `limit` переопределён.
4. Сломайте код по очереди:
   - `topTags(rawTags, "три");` — TS2345: Argument of type 'string' is not assignable to parameter of type 'number'.
   - `normalizeTag();` — TS2554: Expected 1 arguments, but got 0.
   - замените тип результата у `countTags` на `string` — TS2322: Type 'Map<string, number>' is not assignable to type 'string'.

## Самопроверка

- [ ] Я объявляю функцию с типами параметров и результата.
- [ ] Я объясняю разницу между необязательным параметром и параметром по умолчанию.
- [ ] Я понимаю, почему у колбэков в `filter` и `map` не пишут типы.
- [ ] У меня на странице работает панель тегов со счётчиком.
