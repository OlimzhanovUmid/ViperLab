---
title: "Объекты и интерфейсы: readonly, расширение и отличия type"
duration: 40
summary: "Описываем заметку интерфейсом, разбираем readonly и необязательные свойства, расширение через extends и отличия type от interface."
tags: [typescript, интерфейсы, объекты, type, readonly]
resources:
  - type: docs
    title: "Типы объектов"
    url: "https://www.typescriptlang.org/docs/handbook/2/objects.html"
    lang: en
    note: "Разделы о необязательных свойствах, readonly и проверке лишних свойств."
  - type: docs
    title: "Повседневные типы"
    url: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"
    lang: en
    note: "Подраздел о псевдонимах типов и их отличиях от интерфейсов."
  - type: tutorial
    title: "Руководство по TypeScript на Metanit"
    url: "https://metanit.com/web/typescript/"
    lang: ru
    note: "Раздел об интерфейсах: объявление, расширение и модификаторы на русском."
---

Заметка — не строка и не число, а объект с несколькими полями. Описывать его структуру заново в каждой функции неудобно, поэтому типу дают имя. Разберём два способа — интерфейс и `type` — выясним, чем они различаются, и вынесем типы в отдельный файл.

## Теория

### Тип объекта

```ts
function getBadge(note: { title: string; tags: string[] }): string {
  return note.tags.length > 0 ? "с тегами" : "без тегов";
}
```

Структуру объекта можно записать прямо в параметре. Для одного раза сойдёт, но заведёте вторую функцию — придётся копировать.

### Интерфейс

```ts
export interface Note {
  readonly id: string;
  title: string;
  text: string;
  tags: string[];
  createdAt: number;
  updatedAt?: number;
}
```

Интерфейс перечисляет свойства и их типы. Два модификатора особенно полезны:

- `updatedAt?: number` — необязательное свойство. Оно может отсутствовать, а его тип читается как `number | undefined`.
- `readonly id` — свойство только для чтения: присвоить новое значение компилятор не даст.

```ts
const note: Note = {
  id: "n-1",
  title: "Список покупок",
  text: "Хлеб, молоко",
  tags: ["дом"],
  createdAt: 1761523200000,
};

note.id = "n-2";
// error TS2588: Cannot assign to 'id' because it is a read-only property.

const broken: Note = { id: "n-2", title: "Без текста", tags: [], createdAt: 1761523200000 };
// error TS2741: Property 'text' is missing in type '{ id: string; title: string; tags: string[]; createdAt: number; }' but required in type 'Note'.
```

Забытое свойство и изменение `readonly` — ошибки. TypeScript следит и за лишними свойствами, но только у литералов объектов:

```ts
const extra: Note = {
  id: "n-3",
  title: "Лишнее поле",
  text: "Текст",
  tags: [],
  createdAt: 1761523200000,
  autor: "Аня",
};
// error TS2353: Object literal may only specify known properties, and 'autor' does not exist in type 'Note'.
```

:::note Запомни
`readonly` действует только при проверке. В браузере объект остаётся обычным: заморозить его может лишь `Object.freeze`.
:::

### Расширение интерфейсов

```ts
export interface NoteDraft {
  title: string;
  text: string;
  tags: string[];
}

export interface Note extends NoteDraft {
  readonly id: string;
  readonly createdAt: number;
  updatedAt?: number;
}
```

`extends` добавляет к интерфейсу поля другого. Черновик — то, что вводит пользователь в форме, заметка — черновик плюс идентификатор и дата. Писать поля дважды не придётся.

### type и чем он отличается от interface

```ts
type Tag = string;
type SortOrder = "new" | "old";
type NoteFilter = (note: Note) => boolean;
```

`type` (псевдоним типа) даёт имя любому типу, а не только объекту: примитиву, объединению, функции. Главные различия:

| | `interface` | `type` |
| --- | --- | --- |
| Что описывает | только объекты и классы | что угодно |
| Расширение | `extends`, можно несколько через запятую | пересечение через `&` |
| Дополнение | два интерфейса с одним именем объединяются | повтор имени — ошибка TS2300 Duplicate identifier |

Для формы объекта разницы нет. Выберите правило и держитесь его: в этом курсе данные описываем интерфейсами, а объединения и функции — через `type`.

### Импорт типов

```ts
import type { Note } from "./types";
```

Тип существует только при проверке, в JavaScript от него ничего не остаётся. Поэтому типы импортируют с пометкой `type`. В шаблоне Vite включён `verbatimModuleSyntax`, и обычный импорт типа даст ошибку:

```text
error TS1484: 'Note' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled.
```

:::tip Совет
Наведите курсор на имя интерфейса и нажмите F12 (Перейти к определению) — редактор покажет все поля и их типы.
:::

## Практика

Вынесем типы в отдельный файл и выведем список заметок.

1. Создайте файл `src/types.ts`:

```ts title="src/types.ts"
export interface NoteDraft {
  title: string;
  text: string;
  tags: string[];
}

export interface Note extends NoteDraft {
  readonly id: string;
  readonly createdAt: number;
  updatedAt?: number;
}
```

2. Замените содержимое `src/notes.ts`:

```ts title="src/notes.ts"
import type { Note } from "./types";

export const notes: Note[] = [
  {
    id: "n-1",
    title: "Настроить TypeScript",
    text: "Включить strict и поправить типы",
    tags: ["учёба", "typescript"],
    createdAt: 1761523200000,
    updatedAt: 1761609600000,
  },
  {
    id: "n-2",
    title: "Купить продукты",
    text: "Хлеб, молоко, сыр",
    tags: ["дом"],
    createdAt: 1762041600000,
  },
];

export function findNote(list: Note[], id: string): Note | undefined {
  return list.find((note) => note.id === id);
}
```

Заметка может не найтись, поэтому результат — `Note | undefined`. Об объединениях подробно в следующем уроке.

3. Замените содержимое `src/App.tsx`:

```tsx title="src/App.tsx"
import { notes } from "./notes";

function App() {
  return (
    <main>
      <h1>Заметки с тегами</h1>
      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            <strong>{note.title}</strong> — {note.tags.map((tag) => `#${tag}`).join(" ")}
            {note.updatedAt !== undefined && " (изменена)"}
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;
```

Проверка `note.updatedAt !== undefined` обязательна: без неё обращение к необязательному свойству даёт TS2532: Object is possibly 'undefined'.

4. Запустите `npm run typecheck` и откройте страницу: две заметки, у первой пометка «изменена».
5. Сломайте код по очереди: поменяйте `import type` на `import` — TS1484; удалите у первой заметки `createdAt` — TS2741; добавьте поле `autor` — TS2353.

## Самопроверка

- [ ] Я описываю объект интерфейсом и пользуюсь `readonly` и необязательными свойствами.
- [ ] Я расширяю интерфейс через `extends` и называю отличия `type` от `interface`.
- [ ] Я импортирую типы через `import type` и объясняю, зачем это нужно.
- [ ] У меня на странице список заметок из типизированного массива.
