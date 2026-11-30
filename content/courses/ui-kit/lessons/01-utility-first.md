---
title: "Зачем Tailwind: подход utility-first, установка в проект на Vite и первые классы"
duration: 30
summary: "Узнаете, чем utility-классы отличаются от обычного CSS, подключите Tailwind CSS v4 в проект на Vite и сверстаете первую карточку личного кабинета."
tags: [tailwind, css, vite, utility-first]
resources:
  - type: docs
    title: "Установка Tailwind CSS вместе с Vite"
    url: https://tailwindcss.com/docs/installation/using-vite
    lang: en
    note: "Раздел про плагин @tailwindcss/vite — именно его мы подключаем в vite.config.ts"
  - type: playground
    title: "Tailwind Play — онлайн-песочница"
    url: https://play.tailwindcss.com/
    lang: en
    note: "Вставьте HTML с классами из урока и сразу увидите результат, ничего не устанавливая"
  - type: docs
    title: "Повторное использование стилей"
    url: https://tailwindcss.com/docs/reusing-styles
    lang: en
    note: "Когда классов в одном элементе становится слишком много и пора выносить их в React-компонент"
---

В этом уроке вы подключите Tailwind CSS к проекту на Vite и сверстаете первые блоки личного кабинета — шапку и карточку «Прогресс курса». Этот кабинет пройдёт через весь курс: сначала вы соберёте его на одних utility-классах, а затем на Material UI, Chakra UI и shadcn/ui, чтобы сравнить инструменты на одном и том же интерфейсе.

## Теория

### Проблема обычного CSS

При классическом подходе вы придумываете имена классов, пишете их в разметке, а стили — в отдельном файле. Пока файл маленький, всё удобно. Но проект растёт: таблица стилей превращается в сотни строк, появляются классы вроде `card-title-wrapper`, и чтобы понять, откуда у кнопки отступ, приходится открывать несколько файлов.

```html title="Обычный CSS"
<button class="logout-button">Выйти</button>

<style>
  .logout-button {
    padding: 8px 16px;
    border-radius: 8px;
    background: #0f172a;
    color: #ffffff;
    font-weight: 500;
  }
  .logout-button:hover {
    background: #334155;
  }
</style>
```

### Что такое utility-first

Tailwind предлагает другой путь: не придумывать классы, а собирать внешний вид из маленьких «кирпичей». Каждый utility-класс отвечает за одно свойство: `px-4` — горизонтальный отступ, `rounded-lg` — скругление, `font-medium` — жирность. Та же кнопка без единой строки своего CSS:

```html title="Та же кнопка на utility-классах"
<button class="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700">
  Выйти
</button>
```

Сначала непривычно видеть в атрибуте `class` столько слов. Взамен вы получаете три вещи. Внешний вид элемента виден прямо в разметке, никуда не нужно переходить. Не нужно придумывать имена. В итоговый CSS попадают только те классы, которые реально используются в проекте.

:::definition Термин
Utility-класс — класс, который задаёт одно CSS-свойство или один его вариант. Подход utility-first — сборка интерфейса из таких классов вместо «крупных» классов с собственной таблицей стилей.
:::

### Как Tailwind попадает в проект

Tailwind — это не готовый CSS-файл, который подключают тегом `<link>`. Это инструмент сборки. Плагин для Vite читает файлы проекта, находит в них имена классов и генерирует CSS только для них. Поэтому в сборке нет тысяч неиспользуемых правил, а новый класс начинает работать сразу, как только вы его написали.

### Установка в проект на Vite

Создадим проект `cabinet` — в нём мы будем работать до конца курса.

```bash title="Терминал"
npm create vite@latest cabinet -- --template react-ts
cd cabinet
npm install
npm install tailwindcss @tailwindcss/vite
```

В шаблоне уже есть React и TypeScript. Последняя команда ставит сам Tailwind и его плагин для Vite. Теперь подключим плагин:

```ts title="vite.config.ts"
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

Осталось заменить содержимое `src/index.css` одной строкой:

```css title="src/index.css"
@import "tailwindcss";
```

Директива `@import "tailwindcss"` подключает сброс стилей и говорит Tailwind, куда добавлять сгенерированные утилиты.

### Первые классы

Полезно запомнить несколько семей классов — дальше они встречаются постоянно:

| Классы | Что делают |
| --- | --- |
| `text-2xl`, `text-sm` | размер шрифта |
| `text-slate-900`, `text-white` | цвет текста |
| `bg-slate-100`, `bg-white` | фон |
| `px-4`, `py-2`, `p-6` | внутренние отступы |
| `mt-4`, `mb-6` | внешние отступы |
| `rounded-lg`, `rounded-xl` | скругление углов |
| `shadow` | тень |
| `hover:` | применить класс при наведении |

:::tip Совет
Пока осваиваетесь, держите открытым Tailwind Play: вставьте туда HTML с классами, и результат появится сразу. А шкала отступов простая — каждый шаг равен 4 px, то есть `p-2` — это 8 px, `p-4` — 16 px, `p-6` — 24 px.
:::

:::warning Осторожно
Tailwind ищет имена классов как обычный текст в файлах. Класс, собранный конкатенацией (`"bg-" + color + "-500"`), не сработает: такого имени нет в исходнике, значит, его нет и в CSS. Пишите полные имена и выбирайте между ними условием.
:::

## Практика

1. Создайте проект и установите зависимости — команды из раздела про установку.

2. Замените `vite.config.ts` кодом из того же раздела: плагин Tailwind должен стоять в списке `plugins` рядом с `react()`.

3. Замените `src/index.css` одной строкой `@import "tailwindcss";`.

4. Удалите файл `src/App.css` — со стилями в классах он не нужен. Файл `src/main.tsx` уже импортирует `./index.css`, его трогать не надо.

5. Замените `src/App.tsx` целиком:

```tsx title="src/App.tsx"
export default function App() {
  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Личный кабинет</h1>
        <button
          type="button"
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        >
          Выйти
        </button>
      </header>
      <section className="max-w-sm rounded-xl bg-white p-6 shadow">
        <h2 className="text-lg font-semibold text-slate-900">Прогресс курса</h2>
        <p className="mt-1 text-sm text-slate-500">Пройдено 4 урока из 10</p>
        <div className="mt-4 h-2 rounded-full bg-slate-200">
          <div className="h-2 w-2/5 rounded-full bg-emerald-500"></div>
        </div>
      </section>
    </main>
  );
}
```

6. Запустите `npm run dev` и откройте адрес из терминала. Наведите курсор на кнопку «Выйти» — фон должен посветлеть.

Обратите внимание на прогресс-бар: это два вложенных блока, у внешнего серый фон и высота `h-2`, у внутреннего — зелёный фон и ширина `w-2/5`, то есть две пятых от родителя. Никаких своих стилей — только классы в разметке.

## Самопроверка

- [ ] Я умею объяснить, чем utility-класс отличается от обычного класса CSS
- [ ] Я подключил Tailwind CSS v4 в проект на Vite через плагин `@tailwindcss/vite`
- [ ] Я собрал шапку и карточку «Прогресс курса», не написав ни строки своего CSS
- [ ] Я знаю, почему классы нельзя собирать из кусков текста
