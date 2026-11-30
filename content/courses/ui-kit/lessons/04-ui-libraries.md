---
title: "UI-библиотеки: когда брать готовое, цена зависимости и обзор MUI, Chakra и shadcn/ui"
duration: 30
summary: "Разберётесь, из чего состоит набор компонентов, сколько он стоит в размере и поддержке и чем Material UI, Chakra UI и shadcn/ui отличаются друг от друга."
tags: [ui-kit, react, компоненты, выбор]
resources:
  - type: docs
    title: "Использование Material UI"
    url: https://mui.com/material-ui/getting-started/usage/
    lang: en
    note: "Минимальный пример подключения и прямой импорт компонентов"
  - type: docs
    title: "Установка Chakra UI"
    url: https://chakra-ui.com/docs/get-started/installation
    lang: en
    note: "Какие пакеты ставятся и зачем в корне приложения нужен ChakraProvider"
  - type: docs
    title: "Введение в shadcn/ui"
    url: https://ui.shadcn.com/docs
    lang: en
    note: "Первые разделы: почему это называется не библиотекой и как код компонентов попадает в проект"
  - type: docs
    title: "Введение в примитивы Radix"
    url: https://www.radix-ui.com/primitives/docs/overview/introduction
    lang: en
    note: "Что такое доступные примитивы без стилей и какую работу они берут на себя"
---

Tailwind ускоряет вёрстку, но кнопку, диалог или таблицу всё равно приходится собирать руками — и самостоятельно помнить про фокус, клавиатуру и атрибуты доступности. UI-библиотеки предлагают готовое. В этом уроке вы разберётесь, что они дают, сколько за это просят и чем три популярных набора отличаются друг от друга.

## Теория

### Что внутри набора

UI-кит — это не только «красивые кнопки». Обычно в нём четыре слоя. Сами компоненты с готовым поведением: диалог закрывается по Escape, ловит фокус и возвращает его на кнопку, таблица реагирует на наведение. Тема — набор токенов для цветов, шрифтов и отступов. Базовые стили, которые выравнивают поведение браузеров. И документация с примерами.

Возьмите диалог: на Tailwind его придётся писать самому — оверлей, позиционирование, ловушку фокуса, блокировку прокрутки. В наборе компонентов это одна строка с несколькими частями.

### Цена зависимости

Готовое не бывает бесплатным, и речь не о деньгах. Набор добавляет килобайты в сборку — иногда больше, чем весь ваш код. Вы учите его API: названия пропсов у каждой библиотеки свои. Обновления могут ломать вёрстку. И если не менять тему, приложение получается «как у всех».

:::note Запомни
Библиотека экономит не на внешнем виде — его вы и так сверстаете. Она экономит на поведении и доступности: фокус, клавиатура, атрибуты для скринридеров. Именно эта работа самая муторная, и именно за неё стоит платить размером сборки.
:::

### Знакомство с тремя наборами

Material UI — самый большой набор: больше полусотни компонентов по мотивам Material Design от Google. Всё тематизируется через объект темы, а стили пишутся в JavaScript с помощью библиотеки Emotion. Отлично подходит для админок, но без настройки выглядит «как Google».

Chakra UI — набор поменьше и нейтральнее. Его фишка — style props: отступы, цвета и размеры задаются прямо в JSX (`<Box p="4" bg="bg.subtle" rounded="md">`). Быстро осваивается, если вы уже привыкли к utility-классам.

shadcn/ui — вообще не библиотека в привычном смысле. Её команды копируют исходный код компонентов в папку `src/components/ui` вашего проекта. Снаружи — Tailwind, внутри — примитивы доступности Radix UI. Код ваш: правьте как угодно.

Одна и та же кнопка в трёх наборах выглядит так:

```tsx title="Одна и та же кнопка в трёх наборах"
import Button from "@mui/material/Button";
import { Button as ChakraButton } from "@chakra-ui/react";
import { Button as ShadcnButton } from "@/components/ui/button";

<Button variant="contained" color="secondary">Войти</Button>
<ChakraButton colorPalette="teal" variant="solid">Войти</ChakraButton>
<ShadcnButton variant="outline">Войти</ShadcnButton>
```

### Когда брать готовое

Берите набор, если в проекте много форм, таблиц, диалогов и выпадающих списков — то есть интерфейсов, где поведение важнее уникального вида. Не берите, если у вас лендинг с авторским дизайном или нужно две кнопки и карточка: цена изучения и размера не окупится.

:::definition Термин
UI-кит (набор компонентов) — библиотека готовых элементов интерфейса с общей темой и базовыми стилями. Вы описываете, что показать, а вид и поведение библиотека берёт на себя.
:::

### Почему наборы не смешивают

Технически ничего не мешает поставить в проект Material UI и Chakra UI одновременно. На практике у них разные токены, разные сбросы стилей и разное понимание типографики — они начинают спорить друг с другом. Один проект — один набор.

:::warning Осторожно
«Возьму кнопку из одного, диалог из другого» почти всегда заканчивается часами отладки. Если очень нужен чужой компонент — перенесите его внешний вид в свой набор, а не подключайте вторую библиотеку.
:::

## Практика

Соберём эталон — кнопку на чистом Tailwind с тремя вариантами. В следующих трёх уроках вы будете сравнивать с ней кнопки из наборов: по размеру кода, по усилиям и по тому, сколько нужно объяснять.

1. Запустите в проекте `cabinet` команду `npm run build` и запишите размер файлов из папки `dist/assets` — это база, с которой мы будем сравнивать варианты кабинета на наборах.

2. Создайте `src/components/Button.tsx`. Варианты лежат в объекте с полными именами классов, поэтому Tailwind их найдёт.

```tsx title="src/components/Button.tsx"
import type { ReactNode } from "react";

type ButtonProps = {
  variant?: "primary" | "secondary" | "danger";
  children: ReactNode;
};

const variants = {
  primary: "bg-brand-500 text-white hover:bg-brand-600 focus-visible:outline-brand-500",
  secondary: "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100",
  danger: "bg-red-600 text-white hover:bg-red-700 focus-visible:outline-red-600",
};

export default function Button({ variant = "primary", children }: ButtonProps) {
  return (
    <button
      type="button"
      className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${variants[variant]}`}
    >
      {children}
    </button>
  );
}
```

3. Замените `src/components/Header.tsx`: кнопка выхода теперь — наш компонент, а рядом с ней второй вариант для сравнения.

```tsx title="src/components/Header.tsx"
import Button from "./Button";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Личный кабинет</h1>
      <div className="flex flex-wrap items-center gap-2">
        <ThemeToggle />
        <Button variant="secondary">Черновик</Button>
        <Button>Выйти</Button>
      </div>
    </header>
  );
}
```

4. Запустите `npm run dev`, нажмите Tab несколько раз и убедитесь, что на обеих кнопках появляется видимый контур фокуса.

## Самопроверка

- [ ] Я умею объяснить, из каких четырёх слоёв состоит UI-кит и за что именно он экономит время
- [ ] Я знаю три причины, по которым набор компонентов может навредить проекту
- [ ] Я могу назвать главное отличие shadcn/ui от Material UI и Chakra UI
- [ ] Я собрал эталонную кнопку на Tailwind и записал размер базовой сборки
