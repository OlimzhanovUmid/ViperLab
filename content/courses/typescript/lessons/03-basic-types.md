---
title: "Примитивные типы: строки, числа, массивы, enum, any и unknown"
duration: 40
summary: "Разбираем базовые типы TypeScript — от string и массивов до unknown и never — и собираем на них карточку заметки."
tags: [typescript, типы, массивы, enum, unknown]
resources:
  - type: docs
    title: "Основы TypeScript"
    url: "https://www.typescriptlang.org/docs/handbook/2/basic-types.html"
    lang: en
    note: "Разделы о выводе типов и о том, почему аннотация нужна не везде."
  - type: docs
    title: "Повседневные типы"
    url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"
    lang: en
    note: "Подразделы про примитивы, массивы и enum."
  - type: playground
    title: "Песочница TypeScript"
    url: "https://www.typescriptlang.org/play/"
    lang: en
    note: "Место для экспериментов: подставляйте разные значения и смотрите, на что ругается компилятор."
  - type: tutorial
    title: "Руководство по TypeScript на Metanit"
    url: "https://metanit.com/web/typescript/"
    lang: ru
    note: "Раздел о типах данных: строки, числа, массивы, кортежи и перечисления на русском."
---

Теперь, когда проект готов, начнём описывать данные заметки. Тип отвечает на два вопроса: какие значения может принять переменная и что с ними можно делать. Разберём базовые типы TypeScript — от строки и числа до `unknown` и `never` — и посмотрим, когда компилятор угадывает тип сам, а когда без аннотации не обойтись.

## Теория

### Примитивы

```ts
let title: string = "Список покупок";
let createdAt: number = 1761523200000;
let isPinned: boolean = true;
```

Три самых частых типа пишутся строчными буквами: `string`, `number`, `boolean`. В `number` помещаются и целые, и дробные числа — отдельного типа для целых нет.

### Массивы и кортежи

```ts
const tags: string[] = ["дом", "покупки"];
const views: number[] = [3, 10, 7];
const pair: [string, number] = ["дом", 2];
```

Запись `string[]` читается «массив строк». Кортеж — массив фиксированной длины, у каждой позиции свой тип: в `pair` всегда строка и число. Обратиться к третьему элементу нельзя:

```text
error TS2493: Tuple type '[string, number]' of length '2' has no element at index '2'.
```

### enum

```ts
enum NoteStatus {
  Draft = "draft",
  Published = "published",
}

const status: NoteStatus = NoteStatus.Draft;
const wrong: NoteStatus = "draft";
```

`enum` — именованный набор вариантов. Обращаются к варианту через точку: `NoteStatus.Draft`. Строка `"draft"` и элемент перечисления для компилятора — разные вещи, поэтому последняя строка даёт ошибку:

```text
error TS2322: Type '"draft"' is not assignable to type 'NoteStatus'.
```

Если значения не указать, элементы получат номера по порядку: `Up = 0`, `Down = 1`.

:::warning Осторожно
В новых шаблонах Vite включена опция `erasableSyntaxOnly`. В них запрещены и `enum`, и `const enum`: компилятор выдаёт TS1294, This syntax is not allowed when 'erasableSyntaxOnly' is enabled. Вместо перечисления используйте объединение строковых литералов и объект с теми же значениями — он работает в любом проекте:

```ts
type NoteStatus = "draft" | "published";

const NoteStatusValues = {
  Draft: "draft",
  Published: "published",
} as const;

const status: NoteStatus = NoteStatusValues.Draft;
```
:::

### any и unknown

```ts
let loose: any = "реакт";
loose.toFixed(2); // ошибки нет, а в браузере будет TypeError

let value: unknown = "реакт";
value.toUpperCase();
// error TS18046: 'value' is of type 'unknown'.
```

`any` выключает проверку: компилятор верит всему, что вы делаете с таким значением. Это дыра в защите, поэтому в строгом коде его почти не используют. `unknown` честнее: туда можно положить что угодно, но пользоваться значением нельзя, пока вы не доказали его тип:

```ts
if (typeof value === "string") {
  value.toUpperCase(); // внутри проверки value — строка
}
```

### never

```ts
function fail(message: string): never {
  throw new Error(message);
}
```

`never` означает, что функция никогда не вернёт значение: она бросает исключение или зацикливается. Компилятор знает, что код после такого вызова недостижим.

### Вывод типов

```ts
const tag = "дом"; // string
const limit = 5;   // number
const title = `Заметка ${tag}`; // string
```

Аннотацию не обязательно писать везде: TypeScript выводит тип из значения. Она нужна там, где угадать не получится: у параметров функций, у переменной, которая пока пустая, у данных, которые приходят снаружи.

## Практика

Сделаем карточку заметки: опишем её тип прямо в аннотации и выведем на страницу.

1. Замените содержимое `src/notes.ts`:

```ts title="src/notes.ts"
export type NoteStatus = "draft" | "published";

export const NoteStatus = {
  Draft: "draft",
  Published: "published",
} as const;

export const note: {
  id: string;
  title: string;
  text: string;
  tags: string[];
  isPinned: boolean;
  createdAt: number;
  status: NoteStatus;
} = {
  id: "n-1",
  title: "Список покупок",
  text: "Хлеб, молоко, сыр",
  tags: ["дом", "покупки"],
  isPinned: true,
  createdAt: 1761523200000,
  status: NoteStatus.Published,
};
```

Тип `NoteStatus` и объект с тем же именем не конфликтуют: первый описывает данные, второй хранит значения, поэтому код ниже работает и с `enum`, и с объединением строк.

2. Допишите в тот же файл кортеж и две функции:

```ts title="src/notes.ts"
export const tagCount: [string, number] = ["дом", 1];

export function describeStatus(status: NoteStatus): string {
  switch (status) {
    case NoteStatus.Draft:
      return "черновик";
    case NoteStatus.Published:
      return "опубликована";
  }
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString("ru-RU");
}
```

3. Замените содержимое `src/App.tsx`:

```tsx title="src/App.tsx"
import { describeStatus, formatDate, note, tagCount } from "./notes";

function App() {
  return (
    <main>
      <h1>Заметки с тегами</h1>
      <article>
        <h2>{note.title}</h2>
        <p>{note.text}</p>
        <p>Теги: {note.tags.map((tag) => `#${tag}`).join(", ")}</p>
        <p>
          {describeStatus(note.status)}, {formatDate(note.createdAt)},
          {note.isPinned ? " закреплена" : " не закреплена"}
        </p>
        <p>Тег #{tagCount[0]} встречается {tagCount[1]} раз</p>
      </article>
    </main>
  );
}

export default App;
```

У `describeStatus` тип результата написан руками, а тип параметра `tag` в `map` TypeScript вывел сам.

4. Запустите `npm run typecheck` и откройте страницу: карточка с заголовком, тегами, датой и статусом.
5. Сломайте код по очереди и прочитайте ошибки:
   - `note.isPinned = "да";` — TS2322: Type 'string' is not assignable to type 'boolean'.
   - `tagCount[2];` — TS2493 из теории.
   - `const data: unknown = note;` и `data.title;` — TS18046: 'data' is of type 'unknown'.

Верните всё как было.

Тип объекта пришлось записывать прямо в аннотации — длинно и неудобно повторять. В уроке 05 вынесем его в интерфейс.

## Самопроверка

- [ ] Я называю базовые типы и объясняю разницу между `any` и `unknown`.
- [ ] Я объясняю, что такое кортеж и чем он отличается от массива.
- [ ] Я понимаю, когда нужна аннотация типа, а когда TypeScript выведет тип сам.
- [ ] У меня на странице отображается карточка заметки с тегами и статусом.
