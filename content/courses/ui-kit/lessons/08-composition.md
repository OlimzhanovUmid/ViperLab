---
title: "Составляем страницы: форма входа, таблица и диалог на трёх наборах"
duration: 45
summary: "Соберёте один и тот же экран — форму входа, таблицу уроков и диалог подтверждения — на Material UI, Chakra UI и shadcn/ui и проверите его клавиатурой."
tags: [ui-kit, формы, таблицы, доступность]
resources:
  - type: docs
    title: "Компонент TextField"
    url: https://mui.com/material-ui/react-text-field/
    lang: en
    note: "Пропсы label, error и helperText в разделе про проверку ввода"
  - type: docs
    title: "Компонент Table в Material UI"
    url: https://mui.com/material-ui/react-table/
    lang: en
    note: "Составные части Table, TableHead, TableRow, TableCell и пример с наведением на строку"
  - type: docs
    title: "Компонент Table в shadcn/ui"
    url: https://ui.shadcn.com/docs/components/table
    lang: en
    note: "Таблица из составных частей поверх обычного элемента table"
  - type: docs
    title: "Формы в shadcn/ui"
    url: https://ui.shadcn.com/docs/components/form
    lang: en
    note: "Как связаны Label, Input и сообщение об ошибке"
---

До сих пор вы собирали отдельные блоки. Теперь — целый экран: форма входа, таблица уроков и диалог подтверждения, один и тот же на трёх наборах. Вы увидите, насколько по-разному выглядят одинаковые по смыслу вещи, и заодно проверите каждый вариант клавиатурой.

## Теория

### Один экран — три набора

Экран состоит из трёх частей, и каждая проверяет набор в своём «слабом месте». Форма — умеет ли библиотека связывать подпись с полем и показывать ошибку. Таблица — сохраняет ли она семантику HTML, по которой скринридер читает ячейки. Диалог — ловит ли фокус и возвращает ли его на место.

### Формы: подпись и ошибка

Главная ошибка начинающих — поле без подписи, у которой текст ошибки ни с чем не связан. Все три набора решают это по-своему, но одинаково под капотом: подпись получает `for`, поле — `id`, а текст ошибки подключается атрибутом `aria-describedby`.

```tsx title="Три способа подписать поле"
<TextField label="Почта" error={Boolean(error)} helperText={error} />

<Field label="Почта" invalid={Boolean(error)} errorText={error}>
  <Input />
</Field>

<Label htmlFor="email">Почта</Label>
<Input id="email" aria-invalid={Boolean(error)} aria-describedby="email-error" />
```

В shadcn/ui связывание вы делаете руками — расплата за то, что код принадлежит вам. Зато видно всё, что обычно спрятано.

:::note Запомни
Сообщение об ошибке — часть поля, а не обычный абзац. Оно должно быть связано с полем через `aria-describedby`, иначе скринридер его не прочтёт, а пользователь не поймёт, что именно не так.
:::

### Таблицы: не потеряйте семантику

Внешне таблица — это сетка. Но для вспомогательных технологий таблица остаётся таблицей только с настоящими `table`, `thead`, `th` и `td`. Material UI и shadcn/ui собирают её из частей с теми же именами, Chakra UI — из `Table.Root`, `Table.Header`, `Table.Row`, `Table.Cell`. Все три внутри рендерят честный HTML.

### Диалоги: фокус и возврат

Диалог должен делать три вещи: открываться по кнопке, закрываться по Escape и возвращать фокус на кнопку, с которой его открыли. Все три набора это умеют из коробки — Material UI и Chakra UI своей логикой, shadcn/ui через Radix. От вас требуется одно: не ломать. Не закрывайте окно через `display: none` вручную и не убирайте заголовок — на него ссылается `aria-labelledby`.

### Проверка клавиатурой

Прежде чем показывать экран, пройдите его без мыши: Tab переводит фокус по порядку, Enter отправляет форму, Escape закрывает диалог, а контур фокуса виден на каждом элементе. Это занимает минуту и находит больше проблем, чем визуальная проверка.

:::tip Совет
Если фокус «проваливается» — уходит в браузер за пределами страницы или застревает в диалоге, — ищите элемент с `tabIndex="-1"` или контейнер с перехватом клавиш, который вы добавили сами.
:::

## Практика

### Вариант на Material UI

1. Откройте `cabinet-mui` и создайте `src/data.ts` (если он уже есть — дополните).

```ts title="src/data.ts"
export const lessons = [
  { id: 1, title: "Зачем Tailwind", status: "Готово", date: "12 ноя" },
  { id: 2, title: "Раскладка и адаптивность", status: "В работе", date: "14 ноя" },
  { id: 3, title: "Тема и токены", status: "Не начат", date: "—" },
];
```

2. Создайте `src/components/LoginForm.tsx`. `Stack` с `component="form"` становится формой, а `TextField` показывает ошибку через `error` и `helperText`.

```tsx title="src/components/LoginForm.tsx"
import { useState, type FormEvent } from "react";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(email.includes("@") ? "" : "Введите настоящую почту");
  }

  return (
    <Stack component="form" spacing={2} onSubmit={handleSubmit} sx={{ maxWidth: 360 }}>
      <TextField
        label="Почта"
        value={email}
        error={Boolean(error)}
        helperText={error}
        onChange={(event) => setEmail(event.target.value)}
      />
      <TextField label="Пароль" type="password" />
      <Button type="submit" variant="contained">Войти</Button>
    </Stack>
  );
}
```

3. Создайте `src/components/LessonsTable.tsx`. Проп `hover` подсвечивает строку под курсором, `size="small"` делает таблицу компактнее.

```tsx title="src/components/LessonsTable.tsx"
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { lessons } from "../data";

export default function LessonsTable() {
  return (
    <Paper sx={{ overflow: "hidden" }}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Урок</TableCell>
            <TableCell>Статус</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {lessons.map((lesson) => (
            <TableRow key={lesson.id} hover>
              <TableCell>{lesson.title}</TableCell>
              <TableCell>{lesson.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
```

4. Создайте `src/components/ConfirmDialog.tsx`. Диалог управляемый: родитель передаёт `open` и `onClose`, поэтому `DialogTitle` получает `id`, а `Dialog` — `aria-labelledby` на него.

```tsx title="src/components/ConfirmDialog.tsx"
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

type ConfirmDialogProps = { open: boolean; onClose: () => void };

export default function ConfirmDialog({ open, onClose }: ConfirmDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} aria-labelledby="confirm-title">
      <DialogTitle id="confirm-title">Удалить урок?</DialogTitle>
      <DialogContent>
        <DialogContentText>Действие нельзя отменить.</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Отмена</Button>
        <Button onClick={onClose} color="error" variant="contained">Удалить</Button>
      </DialogActions>
    </Dialog>
  );
}
```

5. Соберите экран в `src/App.tsx`: состояние `open` живёт здесь, кнопка открывает диалог, обе кнопки внутри его закрывают.

```tsx title="src/App.tsx"
import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import ConfirmDialog from "./components/ConfirmDialog";
import LoginForm from "./components/LoginForm";
import LessonsTable from "./components/LessonsTable";

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "grey.100", p: { xs: 2, md: 4 } }}>
      <Stack spacing={3} sx={{ maxWidth: 480, mx: "auto" }}>
        <LoginForm />
        <LessonsTable />
        <Button variant="outlined" color="error" onClick={() => setOpen(true)}>
          Удалить урок
        </Button>
        <ConfirmDialog open={open} onClose={() => setOpen(false)} />
      </Stack>
    </Box>
  );
}
```

### Вариант на Chakra UI

6. Откройте `cabinet-chakra`, создайте такой же `src/data.ts`, затем — форму. Здесь `Stack` становится формой через `as="form"`, а `Field` сам связывает ошибку с полем.

```tsx title="src/components/LoginForm.tsx"
import { useState, type FormEvent } from "react";
import { Button, Field, Input, Stack } from "@chakra-ui/react";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(email.includes("@") ? "" : "Введите настоящую почту");
  }

  return (
    <Stack as="form" gap="4" maxW="360px" onSubmit={handleSubmit}>
      <Field label="Почта" invalid={Boolean(error)} errorText={error}>
        <Input value={email} onChange={(event) => setEmail(event.target.value)} />
      </Field>
      <Field label="Пароль">
        <Input type="password" />
      </Field>
      <Button type="submit" colorPalette="teal">Войти</Button>
    </Stack>
  );
}
```

7. Создайте таблицу: `Table.Root` с `striped` раскрашивает строки через одну.

```tsx title="src/components/LessonsTable.tsx"
import { Table } from "@chakra-ui/react";
import { lessons } from "../data";

export default function LessonsTable() {
  return (
    <Table.Root size="sm" striped>
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeader>Урок</Table.ColumnHeader>
          <Table.ColumnHeader>Статус</Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {lessons.map((lesson) => (
          <Table.Row key={lesson.id}>
            <Table.Cell>{lesson.title}</Table.Cell>
            <Table.Cell>{lesson.status}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
}
```

8. Диалог возьмите из урока 6: скопируйте `LogoutDialog.tsx` в `ConfirmDialog.tsx`, поменяйте тексты на «Удалить урок?» и «Удалить», а `colorPalette` кнопки-триггера — на `red`.

9. Соберите экран в `src/App.tsx`.

```tsx title="src/App.tsx"
import { Box, Stack } from "@chakra-ui/react";
import ConfirmDialog from "./components/ConfirmDialog";
import LoginForm from "./components/LoginForm";
import LessonsTable from "./components/LessonsTable";

export default function App() {
  return (
    <Box minH="100vh" bg="bg.subtle" p={{ base: 4, md: 8 }}>
      <Box maxW="480px" mx="auto">
        <Stack gap="6">
          <LoginForm />
          <LessonsTable />
          <ConfirmDialog />
        </Stack>
      </Box>
    </Box>
  );
}
```

### Вариант на shadcn/ui

10. Откройте `cabinet`, выполните `npx shadcn@latest add label table`, создайте `src/data.ts`, затем — форму. Связи `htmlFor`, `aria-invalid` и `aria-describedby` расставлены вручную.

```tsx title="src/components/LoginForm.tsx"
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(email.includes("@") ? "" : "Введите настоящую почту");
  }
  return (
    <form className="max-w-sm space-y-4" onSubmit={handleSubmit}>
      <div className="space-y-2">
        <Label htmlFor="email">Почта</Label>
        <Input
          id="email"
          aria-invalid={Boolean(error)}
          aria-describedby="email-error"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        {error && <p id="email-error" className="text-sm text-destructive">{error}</p>}
      </div>
      <Label htmlFor="password">Пароль</Label>
      <Input id="password" type="password" />
      <Button type="submit" className="w-full">Войти</Button>
    </form>
  );
}
```

11. Создайте таблицу: составные части называются почти так же, как в HTML, а обёртка с прокруткой уже встроена в `Table`.

```tsx title="src/components/LessonsTable.tsx"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { lessons } from "../data";
export default function LessonsTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Урок</TableHead>
          <TableHead>Статус</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {lessons.map((lesson) => (
          <TableRow key={lesson.id}>
            <TableCell>{lesson.title}</TableCell>
            <TableCell>{lesson.status}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
```

12. Создайте `src/components/ConfirmDialog.tsx`. Здесь нет своего состояния: `DialogTrigger` открывает окно, `DialogClose` закрывает, `DialogDescription` читается скринридером.

```tsx title="src/components/ConfirmDialog.tsx"
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
export function ConfirmDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive">Удалить урок</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Удалить урок?</DialogTitle>
        <DialogDescription>Действие нельзя отменить.</DialogDescription>
        <div className="flex justify-end gap-2">
          <DialogClose asChild>
            <Button variant="outline">Отмена</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="destructive">Удалить</Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
```

13. Соберите экран в `src/App.tsx` и запустите все три проекта.

```tsx title="src/App.tsx"
import ConfirmDialog from "./components/ConfirmDialog";
import LoginForm from "./components/LoginForm";
import LessonsTable from "./components/LessonsTable";

export default function App() {
  return (
    <main className="mx-auto min-h-screen max-w-md p-4 sm:p-8">
      <div className="space-y-6">
        <LoginForm />
        <LessonsTable />
        <ConfirmDialog />
      </div>
    </main>
  );
}
```

:::task Потренируйся
В каждом из трёх проектов пройдите экран только клавиатурой: Tab до кнопки «Войти», отправка пустой формы, возврат в поле с ошибкой, открытие диалога, Escape. Запишите, в каком наборе это прошло гладче всего и где пришлось доделывать.
:::

## Самопроверка

- [ ] Я собрал одинаковый экран из формы, таблицы и диалога на трёх наборах
- [ ] Я умею объяснить, как подпись, поле и текст ошибки связаны между собой
- [ ] Я знаю три обязательных свойства диалога: открытие по кнопке, закрытие по Escape, возврат фокуса
- [ ] Я проверил все три варианта клавиатурой и нашёл хотя бы одно отличие
