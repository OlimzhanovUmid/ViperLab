---
title: "shadcn/ui: почему это не библиотека, установка через CLI и устройство компонента"
duration: 45
summary: "Подключите shadcn/ui через CLI, разберёте исходник кнопки на составные части и поменяете тему кабинета через CSS-переменные."
tags: [shadcn, tailwind, radix, cli]
resources:
  - type: docs
    title: "Установка shadcn/ui в Vite"
    url: https://ui.shadcn.com/docs/installation/vite
    lang: en
    note: "Пошаговая установка в проект на Vite: alias @, команда init и первый компонент"
  - type: docs
    title: "Интерфейс командной строки shadcn"
    url: https://ui.shadcn.com/docs/cli
    lang: en
    note: "Команды init и add и их флаги"
  - type: docs
    title: "Компонент Button"
    url: https://ui.shadcn.com/docs/components/button
    lang: en
    note: "Варианты и размеры кнопки, а в конце страницы — её исходник"
  - type: docs
    title: "Темы в shadcn/ui"
    url: https://ui.shadcn.com/docs/theming
    lang: en
    note: "Как цвета заданы переменными в :root и .dark и что произойдёт, если их поменять"
---

Третий набор работает иначе: shadcn/ui не ставится из npm как готовая библиотека. Её команды копируют исходный код компонентов прямо в ваш проект. Вы установите shadcn/ui через CLI в кабинет на Tailwind, заглянете в исходник кнопки и увидите, из чего она собрана, а потом поменяете тему.

## Теория

### Почему это «не библиотека»

У shadcn/ui нет пакета, который вы добавили бы в `dependencies`. Вместо этого команда `add` приносит в папку `src/components/ui` обычные файлы `.tsx` — и они ваши. Хотите третий вариант кнопки — дописываете его прямо в файл, и TypeScript сразу подсказывает новое значение.

Под капотом у каждого компонента две части. Примитивы Radix UI отвечают за поведение и доступность: фокус в диалоге, закрытие по Escape, атрибуты для скринридеров. Tailwind-классы отвечают за внешний вид. Получается «поведение чужое, вид свой» — и всё это лежит у вас в репозитории.

### Шаг 1. Alias @

CLI копирует файлы и подключает их друг к другу по короткому пути `@/...`. Прежде чем его запускать, объясните сборщику и TypeScript, что `@` — это папка `src`. Сначала поставьте типы для Node, они нужны в конфиге Vite:

```bash title="Терминал"
npm install -D @types/node
```

Затем добавьте `baseUrl` и `paths` в `compilerOptions` — и в `tsconfig.app.json`, и в корневом `tsconfig.json`:

```json title="tsconfig.app.json (фрагмент)"
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

И то же самое — для Vite:

```ts title="vite.config.ts"
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
```

### Шаг 2. init и add

```bash title="Терминал"
npx shadcn@latest init
npx shadcn@latest add button card dialog input
```

Команда `init` задаёт пару вопросов (базовый цвет, использовать ли CSS-переменные) и готовит тему. Команда `add` скачивает перечисленные компоненты вместе с их зависимостями и ставит нужные пакеты.

### Устройство компонента

Откройте `src/components/ui/button.tsx`. Он короче, чем кажется: вот сокращённая версия.

```tsx title="src/components/ui/button.tsx (фрагмент)"
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        ghost: "hover:bg-accent hover:text-accent-foreground",
      },
      size: { default: "h-9 px-4 py-2", sm: "h-8 rounded-md px-3 text-xs", icon: "size-9" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}
```

Здесь три новые вещи. `cva` (class-variance-authority) собирает строку классов из базовых и выбранных вариантов — по сути тот же объект `variants`, что вы писали для своей кнопки в уроке 4. `cn` склеивает классы и убирает противоречия: если вы передали `className="w-full"`, а в базовых классах есть `w-40`, останется ваш. `Slot` подмешивает классы кнопки к дочернему элементу, когда передан `asChild` — так кнопку делают из ссылки.

```ts title="src/lib/utils.ts"
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

### Темы — это CSS-переменные

Взгляните на классы кнопки: `bg-primary`, `text-primary-foreground`, `border-input`. Это не цвета, а имена переменных, которые `init` записал в `src/index.css`.

```css title="src/index.css (фрагмент)"
:root {
  --radius: 0.625rem;
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --primary: #2f8f68;
  --primary-foreground: #ffffff;
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --primary: oklch(0.922 0 0);
  --primary-foreground: oklch(0.205 0 0);
}
```

Поменяете `--primary` — поменяются все кнопки, ссылки и активные элементы, потому что каждый компонент ссылается на переменную. Тёмный режим здесь тоже уже готов: блок `.dark` переопределяет те же переменные.

:::note Запомни
Код компонента принадлежит вам. Новая variant, другой радиус, свой размер — всё это правка в файле `src/components/ui`, а не борьба с пропсами чужой библиотеки.
:::

:::warning Осторожно
Команда `init` меняет `src/index.css`: добавляет в него переменные shadcn/ui и свою версию `@custom-variant dark`. Откройте файл после запуска: если темы из урока 3 в нём не стало, верните свои токены в начало файла. Главное — не оставлять в файле двух определений варианта `dark`.
:::

## Практика

1. Вернитесь в проект `cabinet`. Поставьте `@types/node`, добавьте alias в оба `tsconfig` и в `vite.config.ts` — код выше.

2. Выполните `npx shadcn@latest init`. На вопросы отвечайте соглашением, базовый цвет выберите любой.

3. Выполните `npx shadcn@latest add button card dialog input`. Загляните в `src/components/ui` — там появились файлы, а в `package.json` — пакеты Radix, `cva`, `clsx` и `tailwind-merge`.

4. Создайте `src/components/StatCard.tsx` на `Card`. Собирайте так же, как на Tailwind, только классы пишите на готовых элементах.

```tsx title="src/components/StatCard.tsx"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type StatCardProps = {
  label: string;
  value: string;
};

export default function StatCard({ label, value }: StatCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-normal text-muted-foreground">{label}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-semibold">{value}</p>
      </CardContent>
    </Card>
  );
}
```

5. Замените `src/components/Header.tsx`: кнопки теперь из shadcn/ui. Если класс `rounded-card` перестал работать — `init` переписал `src/index.css` — либо верните токен `--radius-card` в блок `@theme`, либо замените в `ThemeToggle.tsx` `rounded-card` на `rounded-lg`.

```tsx title="src/components/Header.tsx"
import ThemeToggle from "./ThemeToggle";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-2xl font-bold">Личный кабинет</h1>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Button variant="outline">Черновик</Button>
        <Button>Выйти</Button>
      </div>
    </header>
  );
}
```

6. Откройте `src/index.css` и замените значение `--primary` в `:root` на `#2f8f68`, а `--primary-foreground` — на `#ffffff`. Сохраните.

7. Запустите `npm run dev`: кнопка «Выйти» стала зелёной без единого изменённого компонента. Переключите тёмную тему — цвета снова сменятся, уже на значения из блока `.dark`.

8. Добавьте кнопке новый вариант. В `src/components/ui/button.tsx` допишите в объект `variant` строку `brand: "bg-teal-700 text-white hover:bg-teal-800"` и используйте её: `<Button variant="brand">Черновик</Button>`. TypeScript примет новое значение без дополнительных настроек.

## Самопроверка

- [ ] Я умею объяснить, почему shadcn/ui называют «не библиотекой» и что значит «код компонента ваш»
- [ ] Я установил shadcn/ui через CLI в проект на Vite и знаю, зачем нужен alias `@`
- [ ] Я разобрал кнопку на части: `cva`, `cn`, `Slot`
- [ ] Я поменял цвет темы через CSS-переменную и добавил свой вариант кнопки
