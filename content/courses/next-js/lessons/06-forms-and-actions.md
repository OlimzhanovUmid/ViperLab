---
title: "Формы и Server Actions: новая заметка"
duration: 45
summary: "Добавляем форму «Новая заметка»: серверная функция с директивой «use server», состояние формы через useActionState, валидация и переход на обновлённый список."
tags: [next, формы, server-actions, use-server, валидация]
resources:
  - type: docs
    title: "Изменение данных: Server Functions"
    url: "https://nextjs.org/docs/app/getting-started/mutating-data"
    lang: en
    note: "Разделы Forms, Revalidate data и Redirect after a mutation — то, что мы делаем в уроке, плюс предупреждение о безопасности."
  - type: docs
    title: "useActionState — react.dev"
    url: "https://react.dev/reference/react/useActionState"
    lang: en
    note: "Что возвращают state, action и isPending и как устроен пример с формой."
  - type: docs
    title: "revalidatePath: справочник"
    url: "https://nextjs.org/docs/app/api-reference/functions/revalidatePath"
    lang: en
    note: "Как сбросить кэш страницы по её адресу."
  - type: docs
    title: "updateTag: справочник"
    url: "https://nextjs.org/docs/app/api-reference/functions/updateTag"
    lang: en
    note: "Что делает функция и когда обновляют кэш по тегу, а не по адресу страницы."
---

В «Заметках» пока всё читается и ничего не меняется: добавить заметку нельзя. В React вы отправляли данные на сервер через `fetch` и сами обновляли состояние. В Next.js есть способ короче: серверная функция, которую форма вызывает напрямую. Добавим форму «Новая заметка» и разберёмся, как проверить данные, обновить список и вернуть пользователя на него.

## Теория

### Серверная функция

Server Action — `async`-функция, которая выполняется на сервере, а вызвать её можно прямо из формы. Помечают её директивой `"use server"`. Если поставить директиву в начале файла, серверными станут все функции, которые этот файл экспортирует, — так и сделаем.

```ts title="app/notes/actions.ts"
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { notes } from "./data";
```

Дальше — тип состояния формы и сама функция.

```ts title="app/notes/actions.ts"
export type CreateNoteState = {
  error: string | null;
};

export async function createNote(
  state: CreateNoteState,
  formData: FormData
): Promise<CreateNoteState> {
  const title = String(formData.get("title") ?? "").trim();
  const text = String(formData.get("text") ?? "").trim();

  if (title.length < 3) {
    return { error: "Заголовок должен быть не короче трёх символов" };
  }

  if (!text) {
    return { error: "Напишите текст заметки" };
  }

  notes.push({ id: String(notes.length + 1), title, text });

  revalidatePath("/notes");
  redirect("/notes");
}
```

- `formData` — содержимое формы. `formData.get("title")` возвращает значение поля с `name="title"`, а `trim()` обрезает пробелы по краям.
- Первые два параметра — договор для хука `useActionState`: первое значение — прошлое состояние формы, второе — данные отправленной формы.
- Функция возвращает объект с ошибкой. Он станет новым состоянием формы в браузере.

В документации Next.js такие функции называют Server Functions. Server Action — это функция, через которую отправляют форму или меняют данные.

### Форма с состоянием: useActionState

Хук `useActionState` из React связывает форму с серверной функцией и возвращает три значения: состояние, действие для атрибута `action` и флаг `isPending`. Хук — клиентский, поэтому файл формы начинается с `"use client"`. Серверную функцию импортируют в клиентский компонент из файла с `"use server"`: это единственный вид функций, который проходит границу из урока 4. Браузер получает не код функции, а ссылку на неё.

```tsx title="app/notes/note-form.tsx"
"use client";

import { useActionState } from "react";
import { createNote, type CreateNoteState } from "./actions";

const initialState: CreateNoteState = { error: null };

export function NoteForm() {
  const [state, formAction, isPending] = useActionState(createNote, initialState);

  return (
    <form action={formAction}>
      <label>
        Заголовок
        <input type="text" name="title" required />
      </label>
      <label>
        Текст
        <textarea name="text" required />
      </label>
      {state.error && <p role="alert">{state.error}</p>}
      <button type="submit" disabled={isPending}>
        {isPending ? "Сохраняем…" : "Сохранить"}
      </button>
    </form>
  );
}
```

`action={formAction}` заменяет привычный `onSubmit`: форму отправляет React, он же кладёт ответ сервера в `state`.

### Валидация

Атрибут `required` в полях — проверка браузера, она для удобства. Обойти её легко: на Server Action можно отправить прямой POST-запрос в обход вашей страницы. Настоящая проверка — внутри серверной функции. Если данные не прошли, она возвращает ошибку и ничего не меняет.

### revalidatePath и redirect

`revalidatePath("/notes")` сбрасывает кэш страницы `/notes`: следующий запрос получит свежий список. `redirect("/notes")` из `next/navigation` переносит пользователя на страницу списка. Если кэш помечен тегом, обновляют не путь, а тег: для этого служат `revalidateTag` и пришедшая ей на смену `updateTag` — подробности на страницах этих функций в материалах урока.

:::tip Совет
`redirect` завершает работу функции броском служебной ошибки, и код после неё не выполняется. Не кладите её в `try/catch`: блок `catch` перехватит эту ошибку, и переход не случится.
:::

:::warning Осторожно
Server Action — общедоступный адрес: любой может отправить на него запрос. Проверяйте данные и права пользователя внутри каждой функции. Вход по cookie мы добавим позже в курсе.
:::

## Практика

1. Создайте файл `app/notes/actions.ts`:

```ts title="app/notes/actions.ts"
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { notes } from "./data";

export type CreateNoteState = {
  error: string | null;
};

export async function createNote(
  state: CreateNoteState,
  formData: FormData
): Promise<CreateNoteState> {
  const title = String(formData.get("title") ?? "").trim();
  const text = String(formData.get("text") ?? "").trim();

  if (title.length < 3) {
    return { error: "Заголовок должен быть не короче трёх символов" };
  }

  if (!text) {
    return { error: "Напишите текст заметки" };
  }

  notes.push({ id: String(notes.length + 1), title, text });

  revalidatePath("/notes");
  redirect("/notes");
}
```

Номер новой заметки идёт по порядку: после трёх заметок четвёртая получит `id` `"4"`.

2. Создайте форму — файл `app/notes/note-form.tsx`:

```tsx title="app/notes/note-form.tsx"
"use client";

import { useActionState } from "react";
import { createNote, type CreateNoteState } from "./actions";

const initialState: CreateNoteState = { error: null };

export function NoteForm() {
  const [state, formAction, isPending] = useActionState(createNote, initialState);

  return (
    <form action={formAction}>
      <label>
        Заголовок
        <input type="text" name="title" required />
      </label>
      <label>
        Текст
        <textarea name="text" required />
      </label>
      {state.error && <p role="alert">{state.error}</p>}
      <button type="submit" disabled={isPending}>
        {isPending ? "Сохраняем…" : "Сохранить"}
      </button>
    </form>
  );
}
```

3. Создайте папку `app/notes/new` с файлом `page.tsx`:

```tsx title="app/notes/new/page.tsx"
import { NoteForm } from "../note-form";

export default function NewNotePage() {
  return (
    <main>
      <h1>Новая заметка</h1>
      <NoteForm />
    </main>
  );
}
```

4. Добавьте ссылку в шапку. Замените `app/notes/layout.tsx`:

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
          <Link href="/notes/new">Новая заметка</Link>
        </nav>
      </header>
      {children}
    </>
  );
}
```

5. Откройте `/notes/new`, заполните оба поля и нажмите «Сохранить». Вы окажетесь на `/notes`, и новая заметка будет в списке. Откройте её: страница работает так же, как у остальных.

6. Проверьте валидацию. Отправьте форму с заголовком «Ре»: появится сообщение из серверной функции, кнопка на миг сменится на «Сохраняем…», а заметка не добавится.

7. Перезапустите сервер разработки — новая заметка исчезнет. Заметки живут в памяти сервера, настоящее хранилище появится в уроках про API.

:::task Потренируйся
Добавьте третью проверку в `createNote`: заголовок длиннее 40 символов не принимается, сообщение — «Заголовок слишком длинный». Проверку ставьте до строки с `notes.push`.
:::

## Самопроверка

- [ ] Я объясняю, что такое Server Action и где выполняется код с директивой `"use server"`
- [ ] Я собираю форму через `useActionState` и показываю состояние ожидания через `isPending`
- [ ] Я проверяю данные формы на сервере и возвращаю пользователю сообщение об ошибке
- [ ] Я обновляю список после изменения данных через `revalidatePath` и перехожу на нужную страницу через `redirect`
- [ ] Я добавил форму «Новая заметка», и новая заметка появляется в списке
