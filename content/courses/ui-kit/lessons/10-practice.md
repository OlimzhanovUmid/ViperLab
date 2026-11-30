---
title: "Практика: страница личного кабинета на Tailwind и одном наборе на выбор"
duration: 45
summary: "Соберёте финальную страницу личного кабинета — сначала на чистом Tailwind, затем на Material UI, Chakra UI или shadcn/ui — и сравните оба варианта."
tags: [tailwind, ui-kit, личный кабинет, практика]
resources:
  - type: playground
    title: "Tailwind Play"
    url: https://play.tailwindcss.com/
    lang: en
    note: "Быстрые эксперименты с классами перед тем, как переносить их в проект"
  - type: docs
    title: "Hover, focus и другие состояния"
    url: https://tailwindcss.com/docs/hover-focus-and-other-states
    lang: en
    note: "Состояния hover:, focus-visible:, disabled: и group-hover: для кнопок и строк таблицы"
  - type: docs
    title: "Компонент Grid в Material UI"
    url: https://mui.com/material-ui/react-grid/
    lang: en
    note: "Если выбрали Material UI: новый Grid импортируется из @mui/material/Grid"
  - type: docs
    title: "Тёмный режим в shadcn/ui"
    url: https://ui.shadcn.com/docs/dark-mode
    lang: en
    note: "Если выбрали shadcn/ui: готовый переключатель темы"
---

В этом уроке кабинет становится готовой страницей: шапка с переключателем темы и подтверждением выхода, боковая панель с навигацией, статистика и таблица. Вы соберёте её на чистом Tailwind, а затем повторите на одном из трёх наборов — и увидите разницу на собственной работе, а не в таблице сравнения.

## Теория

### План страницы

Страница состоит из пяти блоков, и все они уже знакомы: `Header`, `Sidebar`, `StatCard`, `LessonsTable` и диалог выхода. Новое только одно — навигация в боковой панели и диалог на чистом Tailwind.

### Навигация

Список ссылок — обычные `nav`, `ul` и `a`. Текущий раздел отмечают атрибутом `aria-current="page"`: он же служит для скринридеров, и он же — условие для активного стиля. Классы для активной и обычной ссылки выбирает условие внутри `className`.

:::note Запомни
Атрибут `aria-current="page"` — не украшение. Скринридер объявляет «текущая страница», и пользователь понимает, где находится. Визуальный активный стиль вешают на тот же признак, чтобы не держать два источника правды.
:::

### Диалог на чистом Tailwind

Без библиотеки диалог удобно делать на нативном элементе `<dialog>`. Метод `showModal()` открывает его поверх страницы, блокирует прокрутку и ловит фокус; клавиша Escape закрывает окно сама, а фокус возвращается на кнопку. Псевдоэлемент `::backdrop` — подложка, и Tailwind стилизует её вариантом `backdrop:`.

### Как собрать то же самое на наборе

| Блок кабинета | Material UI | Chakra UI | shadcn/ui |
| --- | --- | --- | --- |
| Шапка | `AppBar` и `Toolbar` | `Box` с `display="flex"` | `header` на Tailwind |
| Боковая панель | `Box` и `List` | `Box` и `Stack` | `Card` на Tailwind |
| Карточка профиля | `Card`, `CardHeader`, `Avatar` | `Box` и `Avatar` | `Card` и `CardHeader` |
| Карточка статистики | `Card` и `CardContent` | `Box` со style props | `Card` и `CardContent` |
| Таблица уроков | `Table` и его части | `Table.Root` и его части | `Table` и его части |
| Диалог выхода | `Dialog` (управляемый) | `Dialog.Root` | `Dialog` и `DialogTrigger` |

Данные и структура страницы не меняются: меняется только то, чем нарисован каждый блок. Сравнивая обе версии, вы сравниваете именно инструменты, а не разные макеты.

## Практика

1. Откройте `cabinet` и дополните `src/data.ts` ссылками навигации.

```ts title="src/data.ts (дополнение)"
export const navLinks = [
  { label: "Мои курсы", href: "#", current: true },
  { label: "Расписание", href: "#", current: false },
  { label: "Достижения", href: "#", current: false },
  { label: "Настройки", href: "#", current: false },
];
```

2. Создайте `src/components/Sidebar.tsx`: сверху карточка профиля, под ней — список разделов. Активная ссылка узнаётся по `current` из данных.

```tsx title="src/components/Sidebar.tsx"
import ProfileCard from "./ProfileCard";
import { navLinks } from "../data";

export default function Sidebar() {
  return (
    <aside className="space-y-6">
      <ProfileCard />
      <nav aria-label="Разделы кабинета">
        <ul className="space-y-1">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                aria-current={link.current ? "page" : undefined}
                className={`block rounded-lg px-4 py-2 text-sm font-medium ${
                  link.current
                    ? "bg-brand-100 text-brand-700 dark:bg-brand-900 dark:text-brand-100"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
```

3. Обновите `src/components/Button.tsx`: компонент принимает любые атрибуты кнопки — `onClick`, `disabled` и остальные — и передаёт их дальше через `...props`.

```tsx title="src/components/Button.tsx"
import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger";
};

const variants = {
  primary: "bg-brand-500 text-white hover:bg-brand-600 focus-visible:outline-brand-500",
  secondary: "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100",
  danger: "bg-red-600 text-white hover:bg-red-700 focus-visible:outline-red-600",
};

export default function Button({ variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${variants[variant]}`}
      {...props}
    />
  );
}
```

4. Создайте `src/components/LogoutDialog.tsx`: кнопка открывает нативный `<dialog>`, обе кнопки внутри закрывают его. Класс `m-auto` центрирует окно, `p-0` убирает стандартный отступ.

```tsx title="src/components/LogoutDialog.tsx"
import { useRef } from "react";
import Button from "./Button";

export default function LogoutDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <>
      <Button onClick={() => dialogRef.current?.showModal()}>Выйти</Button>
      <dialog
        ref={dialogRef}
        className="m-auto w-80 rounded-card bg-white p-0 text-slate-900 shadow-card backdrop:bg-slate-900/50 dark:bg-slate-900 dark:text-slate-100"
      >
        <div className="p-6">
          <h2 className="text-lg font-semibold">Выйти из кабинета?</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Прогресс сохранится.</p>
          <div className="mt-4 flex justify-end gap-2">
            <Button variant="secondary" onClick={close}>Отмена</Button>
            <Button onClick={close}>Выйти</Button>
          </div>
        </div>
      </dialog>
    </>
  );
}
```

5. Упростите `src/components/Header.tsx`: кнопка выхода уехала в диалог, остался заголовок и переключатель темы.

```tsx title="src/components/Header.tsx"
import LogoutDialog from "./LogoutDialog";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Личный кабинет</h1>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <LogoutDialog />
      </div>
    </header>
  );
}
```

6. Соберите страницу в `src/App.tsx`: на месте одинокой карточки профиля теперь вся боковая панель.

```tsx title="src/App.tsx"
import Header from "./components/Header";
import LessonsTable from "./components/LessonsTable";
import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import { stats } from "./data";

export default function App() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl bg-slate-100 p-4 sm:p-6 lg:p-8 dark:bg-slate-950">
      <Header />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <div className="space-y-6">
          <section aria-label="Статистика" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <StatCard key={stat.label} label={stat.label} value={stat.value} />
            ))}
          </section>
          <LessonsTable />
        </div>
      </div>
    </main>
  );
}
```

7. Запустите `npm run dev` и проверьте три вещи: панель на телефоне стоит сверху, а не сбоку, диалог закрывается по Escape и возвращает фокус на «Выйти», тёмная тема перекрашивает все поверхности, включая диалог.

8. Теперь выберите один набор и откройте его проект: `cabinet-mui`, `cabinet-chakra` или `cabinet` с shadcn/ui. Соберите ту же страницу по таблице из теории, данные возьмите те же.

9. Сверьте результаты: откройте обе версии рядом. Совпадает ли порядок блоков, перестроение на телефоне, поведение диалога и переключателя темы? Различия запишите — они пригодятся в домашней работе.

:::tip Совет
Не пытайтесь сделать версии неотличимыми: у каждого инструмента свой характер, и в этом суть сравнения. Важно, что структура, данные и поведение совпадают.
:::

## Самопроверка

- [ ] Я собрал кабинет на чистом Tailwind: шапка, панель с навигацией, статистика, таблица и диалог
- [ ] Мой диалог на `<dialog>` закрывается по Escape и возвращает фокус
- [ ] Я повторил страницу на одном из наборов и могу назвать три отличия в процессе
- [ ] Обе версии перестраиваются на телефоне и работают в тёмной теме
