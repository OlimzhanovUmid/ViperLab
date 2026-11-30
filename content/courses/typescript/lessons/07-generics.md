---
title: "Дженерики: обобщённые функции, типы и ограничение extends"
duration: 40
summary: "Пишем функции, которые работают с любым типом, выводим параметр типа, ограничиваем его через extends и объявляем обобщённые типы вроде Result."
tags: [typescript, дженерики, extends, обобщения]
resources:
  - type: docs
    title: "Дженерики"
    url: "https://www.typescriptlang.org/docs/handbook/2/generics.html"
    lang: en
    note: "Разделы Hello World of Generics, Working with Generic Type Variables и Generic Types."
  - type: docs
    title: "Оператор keyof"
    url: "https://www.typescriptlang.org/docs/handbook/2/keyof-types.html"
    lang: en
    note: "Как получить объединение ключей объекта — пригодится для ограничений вида K extends keyof T."
  - type: playground
    title: "Песочница TypeScript"
    url: "https://www.typescriptlang.org/play/"
    lang: en
    note: "Проверьте в песочнице, какой тип TypeScript подставляет вместо T при разных аргументах."
  - type: tutorial
    title: "Руководство по TypeScript на Metanit"
    url: "https://metanit.com/web/typescript/"
    lang: ru
    note: "Раздел о дженериках: обобщённые функции и ограничения на русском."
---

У вас уже есть `findNote`, который ищет заметку по идентификатору. Если понадобится искать тег или пользователя по `id`, придётся копировать функцию и менять типы. Дженерики решают это: функция пишется один раз, а тип подставляется при вызове. Заодно познакомимся с ограничениями и обобщёнными типами.

## Теория

### Одна функция вместо двух

```ts
function firstTag(tags: string[]): string | undefined {
  return tags[0];
}

function firstNumber(numbers: number[]): number | undefined {
  return numbers[0];
}
```

Тела одинаковые, отличаются только типы. Копировать код ради нового типа — плохая идея.

### Обобщённая функция

```ts
function first<T>(items: T[]): T | undefined {
  return items[0];
}

const tag = first(["дом", "учёба"]);     // string | undefined
const count = first([3, 10]);            // number | undefined
const title = first<string>(["a", "b"]); // тип указан явно
```

`T` — параметр типа, место, куда при вызове подставится настоящий тип. TypeScript выводит его по аргументу: передали массив строк — `T` стал `string`. В угловых скобках можно указать тип вручную, но обычно это не нужно.

### Ограничение extends

Компилятор про `T` ничего не знает, поэтому обратиться к его полям нельзя:

```ts
function findById<T>(items: T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}
// error TS2339: Property 'id' does not exist on type 'T'.
```

Ограничение `extends` задаёт условие: `T` может быть любым типом, у которого есть `id: string`.

```ts
function findById<T extends { id: string }>(items: T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}

const note = findById(notes, "n-1"); // Note | undefined
const tag = findById<string>(["дом"], "t-1");
// error TS2344: Type 'string' does not satisfy the constraint '{ id: string; }'.
```

### Обобщённые типы

```ts
type Result<T> = { ok: true; value: T } | { ok: false; error: string };

const found: Result<Note> = { ok: true, value: notes[0] };
const failure: Result<Note> = { ok: false, error: "Не найдено" };
```

Параметр типа бывает и у типов. Вы уже пользовались такими: `string[]` — это `Array<string>`, `Map<string, number>` — словарь со строковыми ключами и числовыми значениями, а `useState<Note[]>` — хук с массивом заметок.

### Несколько параметров типа

```ts
function countBy<T, K extends string | number>(
  items: T[],
  keyOf: (item: T) => K,
): Map<K, number> {
  const counts = new Map<K, number>();
  for (const item of items) {
    const key = keyOf(item);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return counts;
}

const byLength = countBy(["дом", "учёба"], (tag) => tag.length); // Map<number, number>
```

Здесь два параметра: `T` — что считаем, `K` — по какому ключу. Для `K` задано ограничение: ключом в `Map` может быть только строка или число.

:::tip Совет
Дженерик нужен, когда тип параметра связан с типом результата или когда функция должна работать с разными типами. Если тип можно записать конкретно — записывайте: дженерик ради дженерика только усложняет чтение.
:::

## Практика

Напишем три обобщённые функции и соберём на них удаление заметки с понятным результатом.

1. Допишите в конец `src/notes.ts`:

```ts title="src/notes.ts"
export function unique<T>(items: T[]): T[] {
  return [...new Set(items)];
}

export function findById<T extends { id: string }>(items: T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}

export type Result<T> =
  | { ok: true; value: T }
  | { ok: false; error: string };

export function removeNote(list: Note[], id: string): Result<Note[]> {
  if (findById(list, id) === undefined) {
    return { ok: false, error: `Заметка ${id} не найдена` };
  }
  return { ok: true, value: list.filter((note) => note.id !== id) };
}

export function allTags(list: Note[]): string[] {
  return unique(list.flatMap((note) => note.tags));
}
```

Функцию `findNote` из урока 05 удалите — её заменил `findById`.

2. Замените содержимое `src/App.tsx`:

```tsx title="src/App.tsx"
import { allTags, notes, removeNote } from "./notes";

const firstTry = removeNote(notes, "n-2");
const secondTry = removeNote(notes, "n-99");

export default function App() {
  return (
    <main>
      <h1>Заметки с тегами</h1>
      <p>Теги: {allTags(notes).map((tag) => `#${tag}`).join(", ")}</p>
      <p>{firstTry.ok ? `Осталось заметок: ${firstTry.value.length}` : firstTry.error}</p>
      <p>{secondTry.ok ? "Удалось" : secondTry.error}</p>
    </main>
  );
}
```

Благодаря полю-признаку `ok` TypeScript понимает: в левой ветке есть `value`, в правой — `error`.

3. Запустите `npm run typecheck` и откройте страницу: `Осталось заметок: 1` и `Заметка n-99 не найдена`.
4. Наведите курсор на `unique` в `allTags` и на `findById` в `removeNote`: редактор покажет, какой тип подставился вместо `T`.
5. Сломайте код: вызовите `findById(["дом"], "t-1")` — TS2345: Argument of type 'string[]' is not assignable to parameter of type '{ id: string; }[]'.

## Самопроверка

- [ ] Я объясняю, что такое параметр типа и как TypeScript выводит его при вызове.
- [ ] Я пишу ограничение через `extends` и понимаю, зачем оно нужно.
- [ ] Я объявляю обобщённый тип вроде `Result<T>`.
- [ ] У меня на странице работают `unique`, `findById` и `removeNote`.
