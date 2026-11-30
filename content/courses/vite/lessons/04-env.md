---
title: "Переменные окружения и режимы в Vite"
duration: 35
summary: "Разбираем файлы .env, префикс VITE_ и объект import.meta.env: как задать разные настройки для разработки и production и не раскрыть секреты."
tags: [vite, переменные окружения, режимы, env]
resources:
  - type: docs
    title: "Переменные окружения и режимы"
    url: "https://vite.dev/guide/env-and-mode"
    lang: en
    note: "Прочитайте всю страницу: файлы .env, префикс VITE_, режимы и типы для TypeScript — всё из этого урока."
  - type: docs
    title: "Общие опции конфигурации"
    url: "https://vite.dev/config/shared-options"
    lang: en
    note: "Опции envPrefix и envDir: как поменять префикс переменных и папку с env-файлами."
  - type: docs
    title: "Настройка Vite"
    url: "https://vite.dev/config/"
    lang: en
    note: "Раздел про конфигурацию функцией: параметры command и mode и настройки, зависящие от режима."
---

Адрес API в разработке и на опубликованном сайте почти всегда разный, а название приложения хочется записать в одном месте, а не в двадцати компонентах. Для этого есть переменные окружения: обычные текстовые файлы рядом с проектом. В этом уроке вы заведёте отдельные настройки для двух режимов и покажете их на странице, ничего не переписывая в коде.

## Теория

### Зачем нужны переменные окружения

Разработка и production отличаются: у вашего компьютера один адрес сервера, у опубликованного сайта — другой. Если записать адрес прямо в код, перед каждой сборкой придётся его править. Переменные окружения выносят такие настройки из кода в файлы.

### Файлы .env

Vite читает файлы с именем `.env…` из корня проекта. Формат простой: `ИМЯ=значение`, по одной паре на строку, решётка начинает комментарий.

- `.env` — общие значения для всех режимов;
- `.env.development` — только для `npm run dev`;
- `.env.production` — только для `npm run build`;
- `.env.local` — личные значения, которые не попадают в git.

Файлы дополняют друг друга: значение из `.env.development` перекрывает значение с тем же именем из `.env`.

```env title=".env"
VITE_APP_TITLE=Мини-блог
```

```env title=".env.development"
# В разработке запросы уходят на наш dev-сервер
VITE_API_BASE=/api
```

```env title=".env.production"
VITE_API_BASE=https://jsonplaceholder.typicode.com
```

### Префикс VITE_

Vite отдаёт в код только те переменные, чьё имя начинается с `VITE_`. Это защита по умолчанию: в файлах могут лежать и другие настройки, например для сервера, и им в браузере делать нечего. Читаются переменные из объекта `import.meta.env`:

```ts title="src/lib/api.ts (фрагмент)"
const response = await fetch(`${import.meta.env.VITE_API_BASE}/posts`);
```

Никакого запроса за настройками здесь нет: при запуске или сборке Vite просто подставляет вместо `import.meta.env.VITE_API_BASE` строку из файла.

### Режимы и import.meta.env

Режим (mode) — слово, которое описывает окружение. У `npm run dev` режим `development`, у `npm run build` — `production`. Кроме переменных из файлов, в `import.meta.env` есть готовые значения:

- `import.meta.env.MODE` — имя режима;
- `import.meta.env.DEV` и `import.meta.env.PROD` — флаги «это разработка» и «это production»;
- `import.meta.env.BASE_URL` — префикс адреса из опции `base`.

```ts title="Код только для разработки"
if (import.meta.env.DEV) {
  console.log("Запущено в режиме", import.meta.env.MODE);
}
```

### Типы для TypeScript

Чтобы редактор знал, какие переменные существуют, их перечисляют в `src/vite-env.d.ts`:

```ts title="src/vite-env.d.ts"
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string;
  readonly VITE_API_BASE: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
```

### Что нельзя класть в клиентский код

Всё, что начинается с `VITE_`, попадает в JavaScript-файл сборки, а его может открыть любой посетитель сайта. Поэтому пароли, секретные ключи API и токены в клиентском коде не хранят вообще — ни в коде, ни в `.env`. Их место — на сервере, к которому браузер обращается за готовыми данными.

:::warning Осторожно
Префикс `VITE_` означает «можно показать браузеру». Если значение секретное, оно не должно начинаться с этого префикса и тем более попадать в репозиторий.
:::

:::tip Совет
Vite читает env-файлы только при запуске. Изменили файл — перезапустите dev-сервер или соберите проект заново.
:::

## Практика

1. В корне `my-app`, рядом с `package.json`, создайте три файла с таким содержимым:

   ```env title=".env"
   VITE_APP_TITLE=Мини-блог
   ```

   ```env title=".env.development"
   VITE_API_BASE=/api
   ```

   ```env title=".env.production"
   VITE_API_BASE=https://jsonplaceholder.typicode.com
   ```

2. Замените `src/vite-env.d.ts`, чтобы TypeScript знал о переменных:

   ```ts title="src/vite-env.d.ts"
   /// <reference types="vite/client" />

   interface ImportMetaEnv {
     readonly VITE_APP_TITLE: string;
     readonly VITE_API_BASE: string;
   }

   interface ImportMeta {
     readonly env: ImportMetaEnv;
   }
   ```

3. Создайте компонент, который показывает настройки на странице, — `src/components/AppHeader.tsx`:

   ```tsx title="src/components/AppHeader.tsx"
   export function AppHeader() {
     return (
       <header>
         <h1>{import.meta.env.VITE_APP_TITLE}</h1>
         <p>
           Режим: {import.meta.env.MODE}. Адрес API:{" "}
           {import.meta.env.VITE_API_BASE}
         </p>
       </header>
     );
   }
   ```

4. Подключите его в `src/App.tsx`:

   ```tsx title="src/App.tsx"
   import "./App.css";
   import { AppHeader } from "@/components/AppHeader";
   import { InfoCard } from "@/components/InfoCard";

   function App() {
     return (
       <main>
         <AppHeader />
         <InfoCard title="Урок" value="Переменные окружения" />
       </main>
     );
   }

   export default App;
   ```

5. Запустите `npm run dev`. На странице: заголовок «Мини-блог», режим `development` и адрес `/api`.

6. Проверьте защиту. Добавьте в `.env` строку `SECRET_TOKEN=super-secret`, а в начало функции `App` вставьте `console.log(import.meta.env.SECRET_TOKEN);`. Перезапустите dev-сервер: в консоли будет `undefined` — переменная без префикса `VITE_` в код не попадает. Удалите обе строки.

7. Соберите проект и запустите просмотр сборки:

   ```bash title="Терминал"
   npm run build
   npm run preview
   ```

   На странице `http://localhost:4173` режим сменится на `production`, а адрес API — на полный адрес публичного сервера. Короткий адрес `/api` мы оставили не случайно: в разработке его перехватит proxy, об этом следующий урок.

Готово: одно и то же приложение показывает разные настройки в зависимости от режима, и в коде нет ни одного адреса, записанного вручную.

## Самопроверка

- [ ] Я знаю, какие env-файлы загружаются в режимах `development` и `production`.
- [ ] Я умею читать переменную через `import.meta.env` и описывать её тип в `vite-env.d.ts`.
- [ ] Я проверил, что переменная без префикса `VITE_` в коде недоступна.
- [ ] Я могу объяснить, почему секреты нельзя хранить в клиентском коде.
