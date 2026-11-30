---
title: "Chakra UI: установка, style props, компоненты, Field и Dialog"
duration: 40
summary: "Соберёте кабинет на Chakra UI v3: расставите блоки через style props, сделаете поле поиска через Field и повесите подтверждение выхода на Dialog."
tags: [chakra-ui, react, style-props, диалог]
resources:
  - type: docs
    title: "Установка Chakra UI"
    url: https://chakra-ui.com/docs/get-started/installation
    lang: en
    note: "Установка в проект на Vite: два пакета и ChakraProvider в main.tsx"
  - type: docs
    title: "Компонент Box"
    url: https://chakra-ui.com/docs/components/box
    lang: en
    note: "Список style props: p, bg, rounded, w — и как они заменяют классы"
  - type: docs
    title: "Компонент Stack"
    url: https://chakra-ui.com/docs/components/stack
    lang: en
    note: "Ряды с gap, направление direction и адаптивные значения по контрольным точкам"
  - type: docs
    title: "Компонент Dialog"
    url: https://chakra-ui.com/docs/components/dialog
    lang: en
    note: "Составные части Root, Trigger, Content и закрытие окна через ActionTrigger"
---

Второй набор — Chakra UI — ближе всего к тому, к чему вы привыкли в Tailwind: стили задаются прямо в JSX короткими пропсами. Вы соберёте кабинет на Chakra UI v3, сделаете поле поиска на `Field` и повесите подтверждение выхода на `Dialog`.

## Теория

### Установка и провайдер

Chakra UI нужен один дополнительный пакет — Emotion — и провайдер в корне приложения: он раздаёт компонентам тему.

```bash title="Терминал"
npm create vite@latest cabinet-chakra -- --template react-ts
cd cabinet-chakra
npm install
npm install @chakra-ui/react @emotion/react
```

После установки удалите `src/index.css` и `src/App.css`, а из `src/main.tsx` — строку `import "./index.css"`.

### Style props

Вместо строки с классами — пропсы с тем же смыслом. Шкала та же: шаг 4 px, поэтому `p="4"` — это 16 px.

| Tailwind | Chakra UI |
| --- | --- |
| `p-4` | `p="4"` |
| `bg-slate-100` | `bg="bg.subtle"` |
| `rounded-lg` | `rounded="md"` |
| `text-sm` | `fontSize="sm"` |
| `text-slate-500` | `color="fg.muted"` |

```tsx title="Карточка на Box"
<Box p="4" bg="bg.subtle" rounded="md">
  <Box fontSize="sm" color="fg.muted">Уроков пройдено</Box>
</Box>
```

Значения вроде `bg.subtle` и `fg.muted` — токены темы: фон «поверхности» и приглушённый текст. Они меняются вместе с темой, поэтому на них лучше ссылаться, чем на конкретный цвет.

:::note Запомни
В Chakra UI v3 поменялись имена: вместо `colorScheme` — `colorPalette`, вместо `Modal` — `Dialog`, вместо `FormControl` — `Field`. Пример со старыми именами в интернете — это пример для v2.
:::

### Button и Input

У `Button` те же `variant` (`solid`, `subtle`, `outline`, `ghost`, `link`) и `colorPalette` — название цвета из палитры: `<Button colorPalette="teal">`. `Input` — обычное поле; чтобы у него появилась подпись и текст ошибки, его оборачивают в `Field`.

### Field вместо FormControl

`Field` связывает подпись с полем и сам показывает ошибку — достаточно передать `invalid` и `errorText`:

```tsx title="Поле с ошибкой"
<Field label="Почта" invalid={Boolean(error)} errorText={error}>
  <Input value={email} onChange={(event) => setEmail(event.target.value)} />
</Field>
```

### Dialog вместо Modal

Диалог — составной компонент: `Dialog.Root` хранит состояние, `Dialog.Trigger` открывает, `Dialog.Backdrop` затемняет фон, `Dialog.Positioner` центрирует, а внутри `Dialog.Content` лежат `Header`, `Body` и `Footer`. Кнопка в `Dialog.ActionTrigger` закрывает окно сама.

:::warning Осторожно
`Dialog.Backdrop` и `Dialog.Positioner` обязательны: без подложки не затемнится фон, а без позиционера окно не встанет по центру.
:::

## Практика

1. Создайте проект и установите зависимости — команды из раздела про установку.

2. Оберните приложение в провайдер — замените `src/main.tsx`.

```tsx title="src/main.tsx"
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ChakraProvider } from "@chakra-ui/react";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ChakraProvider>
      <App />
    </ChakraProvider>
  </StrictMode>,
);
```

3. Создайте `src/data.ts` — те же данные, что и в кабинете на Tailwind.

```ts title="src/data.ts"
export const stats = [
  { label: "Уроков пройдено", value: "4" },
  { label: "Часов занятий", value: "12" },
  { label: "Решено задач", value: "27" },
];
```

4. Создайте `src/components/StatCard.tsx`. Здесь всё держится на style props: отступ, фон, скругление, тень, размеры текста.

```tsx title="src/components/StatCard.tsx"
import { Box } from "@chakra-ui/react";

type StatCardProps = {
  label: string;
  value: string;
};

export default function StatCard({ label, value }: StatCardProps) {
  return (
    <Box p="5" bg="bg" rounded="md" shadow="sm">
      <Box fontSize="sm" color="fg.muted">
        {label}
      </Box>
      <Box mt="1" fontSize="2xl" fontWeight="semibold" color="teal.700">
        {value}
      </Box>
    </Box>
  );
}
```

5. Создайте `src/components/SearchField.tsx`: `Field` показывает подпись сверху и подсказку снизу, `Input` хранит введённую строку.

```tsx title="src/components/SearchField.tsx"
import { useState } from "react";
import { Field, Input } from "@chakra-ui/react";

export default function SearchField() {
  const [query, setQuery] = useState("");

  return (
    <Field label="Поиск урока" helperText={query ? `Ищем: ${query}` : undefined} maxW="360px">
      <Input
        placeholder="Например: раскладка"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
    </Field>
  );
}
```

6. Создайте `src/components/LogoutDialog.tsx`. Кнопка «Выйти» — триггер, обе кнопки в футере — `ActionTrigger`, они закрывают окно.

```tsx title="src/components/LogoutDialog.tsx"
import { Button, Dialog } from "@chakra-ui/react";

export default function LogoutDialog() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button colorPalette="teal">Выйти</Button>
      </Dialog.Trigger>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <Dialog.Header>Выйти из кабинета?</Dialog.Header>
          <Dialog.Body>Несохранённые изменения пропадут.</Dialog.Body>
          <Dialog.Footer>
            <Dialog.ActionTrigger asChild>
              <Button variant="ghost">Отмена</Button>
            </Dialog.ActionTrigger>
            <Dialog.ActionTrigger asChild>
              <Button colorPalette="red">Выйти</Button>
            </Dialog.ActionTrigger>
          </Dialog.Footer>
          <Dialog.CloseTrigger />
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  );
}
```

7. Соберите `src/App.tsx`. Отступы страницы меняются по контрольным точкам: на телефоне 16 px, от 768 px — 32 px.

```tsx title="src/App.tsx"
import { Box, Stack } from "@chakra-ui/react";
import Header from "./components/Header";
import SearchField from "./components/SearchField";
import StatCard from "./components/StatCard";
import { stats } from "./data";

export default function App() {
  return (
    <Box minH="100vh" bg="bg.subtle" p={{ base: 4, md: 8 }}>
      <Box maxW="5xl" mx="auto">
        <Stack gap="6">
          <Header />
          <Stack direction={{ base: "column", md: "row" }} gap="4">
            {stats.map((stat) => (
              <StatCard key={stat.label} label={stat.label} value={stat.value} />
            ))}
          </Stack>
          <SearchField />
        </Stack>
      </Box>
    </Box>
  );
}
```

8. Создайте `src/components/Header.tsx`: заголовок слева, диалог выхода справа.

```tsx title="src/components/Header.tsx"
import { Box } from "@chakra-ui/react";
import LogoutDialog from "./LogoutDialog";

export default function Header() {
  return (
    <Box display="flex" justifyContent="space-between" alignItems="center" gap="4" mb="6">
      <Box as="h1" fontSize="2xl" fontWeight="bold">
        Личный кабинет
      </Box>
      <LogoutDialog />
    </Box>
  );
}
```

9. Запустите `npm run dev`. Нажмите «Выйти»: должно открыться окно с подложкой. Проверьте, что оно закрывается клавишей Escape и кликом мимо него.

:::tip Совет
Если сомневаетесь в имени style prop, откройте страницу Box: там полная таблица пропсов. Почти каждое CSS-свойство имеет короткий аналог, и почти все принимают объект `{ base: ..., md: ... }` для адаптивности.
:::

## Самопроверка

- [ ] Я умею объяснить, чем style props отличаются от utility-классов и что у них общего
- [ ] Я собрал кабинет на `Box`, `Stack`, `Button`, `Input` и `Field`
- [ ] Я сделал диалог на `Dialog.Root` и знаю, зачем нужны `Backdrop` и `Positioner`
- [ ] Я помню три переименования из v3: `colorPalette`, `Dialog`, `Field`
