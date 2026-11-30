---
title: "Material UI: установка, первые компоненты и тема через ThemeProvider"
duration: 40
summary: "Подключите Material UI v7, соберёте шапку, карточки и поле поиска кабинета на Stack, Box, Card и TextField и зададите фирменные цвета через createTheme."
tags: [material-ui, react, тема, компоненты]
resources:
  - type: docs
    title: "Установка Material UI"
    url: https://mui.com/material-ui/getting-started/installation/
    lang: en
    note: "Раздел про установку по умолчанию: три пакета и зачем нужен Emotion"
  - type: docs
    title: "Темы в Material UI"
    url: https://mui.com/material-ui/customization/theming/
    lang: en
    note: "createTheme, ThemeProvider и хук useTheme для чтения темы в компонентах"
  - type: docs
    title: "Палитра"
    url: https://mui.com/material-ui/customization/palette/
    lang: en
    note: "Как заменить primary и secondary своими цветами и что будет с контрастным текстом"
  - type: docs
    title: "Компонент Stack"
    url: https://mui.com/material-ui/react-stack/
    lang: en
    note: "Системные пропсы spacing, direction, justifyContent и адаптивные значения вида { xs, md }"
---

Первый набор, который мы опробуем на кабинете, — Material UI: самый большой и самый «самостоятельный» из трёх. Вы установите его в отдельный проект, соберёте шапку, карточки со статистикой и поле поиска, а затем перекрасите всё в фирменный зелёный через тему — не тронув ни одного компонента.

## Теория

### Установка

Material UI живёт в пакете `@mui/material`, а стили пишет через библиотеку Emotion — поэтому её два пакета ставятся вместе с ним. Каждый набор получит свой проект, чтобы наборы не смешивались: этот назовём `cabinet-mui`.

```bash title="Терминал"
npm create vite@latest cabinet-mui -- --template react-ts
cd cabinet-mui
npm install
npm install @mui/material @emotion/react @emotion/styled
```

### Stack и Box: раскладка без классов

`Box` — это `div`, которому стили передают пропсом `sx`. `Stack` — ряд или колонка: `spacing` задаёт расстояние между детьми (единица равна 8 px, то есть `spacing={2}` — это 16 px), `direction` — направление. Многие пропсы принимают объект с контрольными точками — так получается адаптивность.

```tsx title="Шапка на Stack"
<Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
  <Typography variant="h1">Личный кабинет</Typography>
  <Button variant="contained">Выйти</Button>
</Stack>
```

### Button и TextField

У `Button` есть `variant` — `text`, `contained` или `outlined` — и `color`: `primary`, `secondary`, `error` и другие. `TextField` — готовое поле с подписью: `label`, `value`, `onChange`, а для проверки — `error` и `helperText`. Поля и формы мы разберём подробно в уроке 8.

### Тема: createTheme и ThemeProvider

Тема — обычный JavaScript-объект: палитра, типографика, форма. Его создаёт функция `createTheme`, а в приложение передаёт `ThemeProvider`. Все компоненты внутри провайдера читают тему и подстраиваются под неё.

```tsx title="Тема и провайдер"
const theme = createTheme({
  palette: { primary: { main: "#2f8f68" } },
  shape: { borderRadius: 12 },
});

<ThemeProvider theme={theme}>
  <App />
</ThemeProvider>
```

:::note Запомни
В Material UI v7 `ThemeProvider` сам подключает базовые стили: выравнивает отступы, типографику и цвета фона. Отдельный компонент `CssBaseline` в простом проекте не нужен.
:::

### Когда стилей не хватает: sx

У каждого компонента есть проп `sx` — сюда пишут то, чего нет в теме: `sx={{ maxWidth: 360 }}`. Ключи — CSS-свойства в camelCase, значения из темы — строками вроде `"grey.100"`. Это тот же подход «стили на месте», что и в Tailwind, только синтаксис другой.

:::tip Совет
Импортируйте компоненты напрямую из файлов — `@mui/material/Button`, а не из общего `@mui/material`. Так Vite быстрее пересобирает проект во время разработки.
:::

## Практика

1. Создайте проект и установите зависимости — команды из раздела про установку.

2. Удалите `src/index.css` и `src/App.css`, а из `src/main.tsx` — строку `import "./index.css"`. Базовые стили теперь берёт на себя Material UI.

3. Создайте `src/theme.ts`: фирменные цвета, шрифт и скругление. Типографика `h1` уменьшена, потому что заголовок по умолчанию слишком крупный для шапки.

```ts title="src/theme.ts"
import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: { main: "#2f8f68" },
    secondary: { main: "#1d5c43" },
  },
  typography: {
    fontFamily: "Inter, system-ui, sans-serif",
    h1: { fontSize: "1.5rem", fontWeight: 700 },
  },
  shape: { borderRadius: 12 },
});
```

4. Оберните приложение в провайдер — замените `src/main.tsx`.

```tsx title="src/main.tsx"
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@mui/material/styles";
import App from "./App";
import { theme } from "./theme";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>
  </StrictMode>,
);
```

5. Создайте `src/data.ts` — те же данные, что и в кабинете на Tailwind.

```ts title="src/data.ts"
export const stats = [
  { label: "Уроков пройдено", value: "4" },
  { label: "Часов занятий", value: "12" },
  { label: "Решено задач", value: "27" },
];
```

6. Создайте `src/components/StatCard.tsx`. `Card` — белая поверхность с тенью, `CardContent` — её отступы, `Typography` — текст с размерами из темы.

```tsx title="src/components/StatCard.tsx"
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

type StatCardProps = {
  label: string;
  value: string;
};

export default function StatCard({ label, value }: StatCardProps) {
  return (
    <Card>
      <CardContent>
        <Typography variant="body2" color="text.secondary">
          {label}
        </Typography>
        <Typography variant="h4" component="p" mt={1}>
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}
```

7. Создайте `src/components/SearchField.tsx` — поле с подписью и подсказкой снизу. Подсказка меняется по мере ввода.

```tsx title="src/components/SearchField.tsx"
import { useState } from "react";
import TextField from "@mui/material/TextField";

export default function SearchField() {
  const [query, setQuery] = useState("");

  return (
    <TextField
      label="Поиск урока"
      placeholder="Например: раскладка"
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      helperText={query ? `Ищем: ${query}` : "Введите название урока"}
      sx={{ maxWidth: 360 }}
    />
  );
}
```

8. Соберите `src/App.tsx`. Обратите внимание на `direction={{ xs: "column", md: "row" }}`: на телефоне карточки идут колонкой, от 900 px — рядом.

```tsx title="src/App.tsx"
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import SearchField from "./components/SearchField";
import StatCard from "./components/StatCard";
import { stats } from "./data";

export default function App() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "grey.100", p: { xs: 2, md: 4 } }}>
      <Stack spacing={3} sx={{ maxWidth: 1024, mx: "auto" }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h1">Личный кабинет</Typography>
          <Button variant="contained" color="secondary">Выйти</Button>
        </Stack>
        <SearchField />
        <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
          {stats.map((stat) => (
            <StatCard key={stat.label} label={stat.label} value={stat.value} />
          ))}
        </Stack>
      </Stack>
    </Box>
  );
}
```

9. Запустите `npm run dev`. Кнопка и акценты должны быть зелёными, карточки — со скруглением 12 px.

:::task Потренируйся
Поменяйте в теме `shape.borderRadius` на 0, затем на 24 — все карточки и поля изменятся разом. После этого добавьте в палитру `error: { main: "#b3261e" }` и сделайте кнопку выхода красной через `color="error"`.
:::

## Самопроверка

- [ ] Я умею объяснить, зачем Material UI нужны два пакета Emotion
- [ ] Я собрал кабинет на `Stack`, `Box`, `Card`, `Button` и `TextField`
- [ ] Я задал фирменный цвет, шрифт и скругление через `createTheme` и `ThemeProvider`
- [ ] Я знаю, когда использовать `sx`, а когда — тему
