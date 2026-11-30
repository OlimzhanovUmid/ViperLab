---
title: "Раскладка и адаптивность: flex, grid, отступы и контрольные точки"
duration: 40
summary: "Расставите блоки личного кабинета через flex и grid, разберётесь со шкалой отступов и контрольными точками и сделаете страницу, которая перестраивается от телефона до широкого монитора."
tags: [tailwind, flexbox, grid, адаптивность]
resources:
  - type: docs
    title: "flex — Flexbox и Grid"
    url: https://tailwindcss.com/docs/flex
    lang: en
    note: "Классы flex и grid: как включить раскладку и что делают flex-1, items-center, justify-between"
  - type: docs
    title: "Адаптивный дизайн"
    url: https://tailwindcss.com/docs/responsive-design
    lang: en
    note: "Идея mobile-first и список префиксов sm:, md:, lg:, xl: с шириной контрольных точек"
  - type: docs
    title: "Внутренние отступы (padding)"
    url: https://tailwindcss.com/docs/padding
    lang: en
    note: "Шкала p-2 … p-8, отдельные стороны px-, pt- и как читать число в имени класса"
  - type: docs
    title: "Ширина (width)"
    url: https://tailwindcss.com/docs/width
    lang: en
    note: "w-full, w-64, w-1/3 и max-w-*, чтобы ограничить ширину контейнера"
---

Карточка из прошлого урока стоит одна посреди страницы. В этом уроке вы расставите по местам весь личный кабинет: шапку, карточку профиля, три карточки со статистикой и таблицу уроков. Заодно разберётесь, как сделать, чтобы на телефоне всё складывалось в одну колонку, а на компьютере вставало в две.

## Теория

### Отступы и расстояния

Внутренний отступ задаёт `p-4`, внешний — `m-4`. Буква после дефиса сужает действие до стороны или оси: `px-4` — слева и справа, `py-2` — сверху и снизу, `pt-6` — только сверху, `mt-4` — отступ сверху. Число — это шаг шкалы по 4 px.

Когда элементы стоят в flex- или grid-контейнере, расстояние между ними удобнее задавать одним классом на родителе: `gap-4`. Для обычной стопки блоков есть `space-y-6` — он добавляет отступ каждому дочернему элементу, кроме первого.

### Flex: ряды и колонки

Класс `flex` включает Flexbox на родителе, а дальше знакомые свойства из CSS: `items-center` выравнивает по поперечной оси, `justify-between` расталкивает элементы по краям, `flex-wrap` разрешает перенос на новую строку, если места не хватает.

```html title="Шапка кабинета"
<header class="flex flex-wrap items-center justify-between gap-4">
  <h1 class="text-2xl font-bold">Личный кабинет</h1>
  <button class="rounded-lg bg-slate-900 px-4 py-2 text-sm text-white">Выйти</button>
</header>
```

Flex подходит и для маленьких вещей. В карточке профиля аватар и текст идут в ряд: `flex items-center gap-4`. Аватару ставят `shrink-0`, чтобы он не сжимался, а текстовому блоку — `min-w-0`, иначе длинное имя не обрежется классом `truncate`.

### Grid: сетки карточек

Grid нужен, когда элементы раскладываются по двум осям. Класс `grid grid-cols-1 gap-4` создаёт сетку в одну колонку с расстоянием 16 px между ячейками. Переключить количество колонок на другой ширине экрана — дело одного класса с префиксом.

```html title="Сетка статистики"
<section class="grid grid-cols-1 gap-4 sm:grid-cols-3">
  <div class="rounded-xl bg-white p-5">Уроков пройдено</div>
  <div class="rounded-xl bg-white p-5">Часов занятий</div>
  <div class="rounded-xl bg-white p-5">Решено задач</div>
</section>
```

### Mobile-first и контрольные точки

Все классы с префиксом работают по одному правилу: они включаются, когда экран становится не меньше заданной ширины, и остаются на всех экранах шире.

| Префикс | Ширина экрана от |
| --- | --- |
| `sm:` | 640 px |
| `md:` | 768 px |
| `lg:` | 1024 px |
| `xl:` | 1280 px |

:::note Запомни
Класс без префикса — это стиль для телефона. Префикс не означает «только на этой ширине»: `md:grid-cols-2` действует от 768 px и выше, пока его не переопределит `lg:` или `xl:`.
:::

### Как выбрать: flex или grid

Flex раскладывает элементы по одной оси — ряд или колонка. Grid работает с двумя осями сразу и умеет перестраивать количество колонок. Для шапки, карточки профиля и пары «заголовок — ссылка» берите flex, для рядов одинаковых карточек — grid.

:::tip Совет
Если ловите себя на мысли «нужно, чтобы элементы переносились и выравнивались по сетке», — это grid. Если «нужно поставить два элемента по краям» — flex.
:::

### Скелет кабинета

Вся страница помещается в `<main>` с ограниченной шириной `max-w-5xl` и `mx-auto`, чтобы на большом мониторе контент не растягивался на весь экран. Внутри — шапка и сетка из двух колонок: слева карточка профиля шириной 280 px, справа статистика и таблица. На телефоне колонка одна.

## Практика

1. Создайте папку `src/components`, а в корне `src` — файл `src/data.ts` с данными кабинета. Данные держим отдельно, чтобы компоненты занимались только внешним видом.

```ts title="src/data.ts"
export const stats = [
  { label: "Уроков пройдено", value: "4" },
  { label: "Часов занятий", value: "12" },
  { label: "Решено задач", value: "27" },
];

export const lessons = [
  { title: "Зачем Tailwind", status: "Готово", date: "12 ноя" },
  { title: "Раскладка и адаптивность", status: "В работе", date: "14 ноя" },
  { title: "Тема и токены", status: "Не начат", date: "—" },
];
```

2. Создайте `src/components/ProfileCard.tsx` — карточку профиля. Вместо фотографии пока инициалы в круге.

```tsx title="src/components/ProfileCard.tsx"
export default function ProfileCard() {
  return (
    <article className="flex items-center gap-4 rounded-xl bg-white p-5 shadow-sm">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-lg font-semibold text-emerald-700">
        АС
      </div>
      <div className="min-w-0">
        <h2 className="truncate text-lg font-semibold text-slate-900">Алина Смирнова</h2>
        <p className="text-sm text-slate-500">Группа «Фронтенд-осень»</p>
      </div>
    </article>
  );
}
```

3. Создайте `src/components/StatCard.tsx`. Значения приходят через пропсы, поэтому один компонент покажет любую цифру.

```tsx title="src/components/StatCard.tsx"
type StatCardProps = {
  label: string;
  value: string;
};

export default function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-slate-900">{value}</p>
    </div>
  );
}
```

4. Создайте `src/components/LessonsTable.tsx`. Обёртка с `overflow-x-auto` даёт таблице горизонтальную прокрутку на узком экране, а `last:border-0` убирает линию под последней строкой.

```tsx title="src/components/LessonsTable.tsx"
import { lessons } from "../data";

export default function LessonsTable() {
  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 text-slate-500">
          <tr>
            <th className="px-4 py-3 font-medium">Урок</th>
            <th className="px-4 py-3 font-medium">Статус</th>
            <th className="px-4 py-3 font-medium">Дата</th>
          </tr>
        </thead>
        <tbody>
          {lessons.map((lesson) => (
            <tr key={lesson.title} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
              <td className="px-4 py-3 text-slate-900">{lesson.title}</td>
              <td className="px-4 py-3">{lesson.status}</td>
              <td className="px-4 py-3 text-slate-500">{lesson.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

5. Вынесите шапку в `src/components/Header.tsx` — в следующем уроке туда добавится переключатель темы.

```tsx title="src/components/Header.tsx"
export default function Header() {
  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-2xl font-bold text-slate-900">Личный кабинет</h1>
      <button
        type="button"
        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
      >
        Выйти
      </button>
    </header>
  );
}
```

6. Соберите всё в `src/App.tsx`. Значение `lg:grid-cols-[280px_1fr]` в квадратных скобках — это «произвольное значение»: слева фиксированные 280 px, справа всё остальное.

```tsx title="src/App.tsx"
import Header from "./components/Header";
import LessonsTable from "./components/LessonsTable";
import ProfileCard from "./components/ProfileCard";
import StatCard from "./components/StatCard";
import { stats } from "./data";

export default function App() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl bg-slate-100 p-4 sm:p-6 lg:p-8">
      <Header />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
        <ProfileCard />
        <div className="space-y-6">
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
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

7. Запустите `npm run dev` и плавно сужайте окно. На ширине больше 1024 px профиль стоит слева, на планшете карточки статистики идут в три колонки, на телефоне всё складывается в одну колонку.

:::task Потренируйся
Добавьте четвёртую запись в массив `stats` и сделайте так, чтобы от 1280 px карточек в ряду было четыре. Затем откройте инструменты разработчика, включите режим устройства и проверьте ширину 360, 768 и 1440 px.
:::

## Самопроверка

- [ ] Я умею объяснить, чем `gap` отличается от `space-y` и когда какой применять
- [ ] Я знаю наизусть четыре контрольные точки и понимаю, почему подход называется mobile-first
- [ ] Я собрал кабинет из шапки, профиля, трёх карточек и таблицы
- [ ] Моя страница перестраивается в одну колонку на телефоне без горизонтальной прокрутки
