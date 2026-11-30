---
title: "Тема и дизайн-токены: цвета, шрифты, скругления и тёмный режим"
duration: 40
summary: "Вынесете фирменные цвета, шрифт и скругления в тему через @theme, добавите в кабинет переключатель тёмного режима и замените случайные значения токенами."
tags: [tailwind, дизайн-токены, тёмный режим, тема]
resources:
  - type: docs
    title: "Переменные темы"
    url: https://tailwindcss.com/docs/theme
    lang: en
    note: "Как переменные в @theme становятся классами: --color-brand-500 превращается в bg-brand-500 и text-brand-500"
  - type: docs
    title: "Тёмный режим"
    url: https://tailwindcss.com/docs/dark-mode
    lang: en
    note: "Два способа: по системной настройке и по классу через @custom-variant"
  - type: docs
    title: "Цвета"
    url: https://tailwindcss.com/docs/colors
    lang: en
    note: "Как устроена палитра по умолчанию и зачем каждому цвету оттенки от 50 до 950"
  - type: docs
    title: "Размер шрифта"
    url: https://tailwindcss.com/docs/font-size
    lang: en
    note: "Шкала text-xs … text-4xl и как добавить свои шаги через переменные --text-*"
---

В прошлом уроке вы расставили блоки кабинета, но цвета в классах выбраны наугад: то `emerald-500`, то `slate-900`. В этом уроке вы наведёте порядок: вынесете фирменные цвета, шрифт и скругления в тему Tailwind, а затем научите кабинет переключаться в тёмный режим — по системной настройке и по кнопке.

## Теория

### Что такое дизайн-токен

Токен — именованное значение визуального языка: «фирменный цвет», «радиус карточки», «тень». Вместо шестнадцатеричных кодов, разбросанных по разным файлам, вы используете имя. Когда дизайн меняется, правите одну строку — и меняется весь интерфейс.

:::definition Термин
Дизайн-токен — переменная с именем, в которой хранится одно значение темы: цвет, размер шрифта, радиус, тень. Классы и компоненты ссылаются на токен, а не на само значение.
:::

### Свои цвета через @theme

В Tailwind v4 тема описывается в CSS директивой `@theme`:

```css title="src/index.css (фрагмент)"
@theme {
  --color-brand-500: #2f8f68;
}
```

Одна строка создаёт целое семейство классов: `bg-brand-500`, `text-brand-500`, `border-brand-500`. Имя переменной состоит из пространства имён `--color-` и названия оттенка `brand-500`. Палитра по умолчанию устроена так же: `--color-slate-900` даёт классы `bg-slate-900` и `text-slate-900`. Полный набор оттенков для бренда мы добавим в практике.

### Шрифты, скругления, тени

Кроме `--color-*` есть другие пространства имён. Переменная `--font-sans` задаёт основной шрифт, `--radius-card` создаёт класс `rounded-card`, `--shadow-card` — класс `shadow-card`, `--text-*` — свои размеры шрифта. Правило общее: префикс в имени переменной говорит, для какого свойства появится класс.

### Тёмный режим

По умолчанию префикс `dark:` включается, когда в операционной системе выбрана тёмная тема — Tailwind следит за настройкой `prefers-color-scheme`. Для кнопки-переключателя этого мало: нужно, чтобы `dark:` зависел от класса на странице. Для этого описывают свой вариант:

```css title="src/index.css (фрагмент)"
@custom-variant dark (&:where(.dark, .dark *));
```

Теперь классы с `dark:` работают, когда у `<html>` или у любого предка есть класс `dark`. Осталось научиться добавлять и снимать этот класс — этим займётся React-компонент.

```html title="Классы для двух тем"
<p class="text-slate-900 dark:text-slate-100">Личный кабинет</p>
```

:::note Запомни
Классы без `dark:` — это светлая тема, база. Префикс `dark:` не заменяет всю строку, а добавляет правила, которые включаются только в тёмном режиме. Поэтому почти для каждого цвета пишут пару: `bg-white dark:bg-slate-900`.
:::

### Переключатель

Логика переключателя умещается в один компонент: состояние хранится в `useState`, при клике класс `dark` ставится или снимается с `document.documentElement`. При загрузке страницы компонент смотрит, что выбрано в системе, и приводит состояние в соответствие.

:::tip Совет
Запоминайте выбор в `localStorage`. Без этого после перезагрузки страница снова будет следовать системной настройке, и пользователь потеряет свой выбор.
:::

## Практика

1. Замените `src/index.css`: подключение Tailwind, свой вариант `dark`, пять оттенков бренда, шрифт, радиус и тень карточки. Шрифт Inter подхватится, если установлен в системе, иначе браузер возьмёт `system-ui`.

```css title="src/index.css"
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --color-brand-50: #eef7f3;
  --color-brand-100: #d5ede3;
  --color-brand-500: #2f8f68;
  --color-brand-600: #257354;
  --color-brand-700: #1d5c43;
  --color-brand-900: #0f3b2b;

  --font-sans: "Inter", system-ui, sans-serif;

  --radius-card: 1rem;
  --shadow-card: 0 1px 3px rgb(15 23 42 / 0.08), 0 4px 12px rgb(15 23 42 / 0.06);
}
```

2. Создайте `src/components/ThemeToggle.tsx`. В `useEffect` компонент читает сохранённый выбор, а если его нет — системную настройку. Функция `toggle` меняет состояние, класс на `<html>` и запись в хранилище разом.

```tsx title="src/components/ThemeToggle.tsx"
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const preferDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const dark = saved === "dark" || (saved === null && preferDark);
    setIsDark(dark);
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  function toggle() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="rounded-card border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
    >
      {isDark ? "Светлая тема" : "Тёмная тема"}
    </button>
  );
}
```

3. Обновите `src/components/Header.tsx`: добавьте переключатель, а кнопке выхода подарите фирменный цвет из темы.

```tsx title="src/components/Header.tsx"
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Личный кабинет</h1>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <button
          type="button"
          className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600"
        >
          Выйти
        </button>
      </div>
    </header>
  );
}
```

4. Обновите `src/components/StatCard.tsx`: карточка получила радиус и тень из темы, а цифра — фирменный цвет.

```tsx title="src/components/StatCard.tsx"
type StatCardProps = {
  label: string;
  value: string;
};

export default function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="rounded-card bg-white p-5 shadow-card dark:bg-slate-900">
      <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-brand-700 dark:text-brand-100">{value}</p>
    </div>
  );
}
```

5. Создайте `src/components/StatusBadge.tsx`. Обратите внимание: все полные имена классов лежат в объекте, а не собираются из кусков — так Tailwind их найдёт.

```tsx title="src/components/StatusBadge.tsx"
type StatusBadgeProps = {
  status: string;
};

const styles: Record<string, string> = {
  "Готово": "bg-brand-100 text-brand-700 dark:bg-brand-900 dark:text-brand-100",
  "В работе": "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100",
  "Не начат": "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${styles[status] ?? styles["Не начат"]}`}>
      {status}
    </span>
  );
}
```

6. Обновите `src/components/LessonsTable.tsx`: белые поверхности получают пару для тёмной темы, а текст статуса превращается в бейдж.

```tsx title="src/components/LessonsTable.tsx"
import { lessons } from "../data";
import StatusBadge from "./StatusBadge";

export default function LessonsTable() {
  return (
    <div className="overflow-x-auto rounded-card bg-white shadow-card dark:bg-slate-900">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <tr>
            <th className="px-4 py-3 font-medium">Урок</th>
            <th className="px-4 py-3 font-medium">Статус</th>
            <th className="px-4 py-3 font-medium">Дата</th>
          </tr>
        </thead>
        <tbody>
          {lessons.map((lesson) => (
            <tr key={lesson.title} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50">
              <td className="px-4 py-3 text-slate-900 dark:text-slate-100">{lesson.title}</td>
              <td className="px-4 py-3"><StatusBadge status={lesson.status} /></td>
              <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{lesson.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

7. Добейте остальное: в `src/App.tsx` у `<main>` добавьте `dark:bg-slate-950`, а в `ProfileCard.tsx` повторите пары для фона, имени и описания по образцу из таблицы. Затем запустите `npm run dev` и нажмите «Тёмная тема» — страница должна перекраситься целиком и сохранить выбор после перезагрузки.

## Самопроверка

- [ ] Я умею объяснить, что такое дизайн-токен и чем он лучше цвета, записанного прямо в классе
- [ ] Я добавил в `@theme` свои цвета, шрифт, радиус и тень и использую их в классах
- [ ] Я собрал переключатель тёмного режима, который помнит выбор
- [ ] В моём кабинете нет поверхностей и текста, которые забыли бы про `dark:`
