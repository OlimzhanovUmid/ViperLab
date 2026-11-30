---
title: "Конфигурация vite.config: alias, плагины, base и outDir"
duration: 40
summary: "Учимся читать и дополнять vite.config.ts: подключаем плагины, сокращаем пути импортов через alias и меняем папку сборки."
tags: [vite, конфигурация, alias, плагины]
resources:
  - type: docs
    title: "Настройка Vite"
    url: "https://vite.dev/config/"
    lang: en
    note: "Начало страницы: как Vite ищет файл конфигурации, что такое defineConfig и когда конфиг пишут функцией."
  - type: docs
    title: "Общие опции конфигурации"
    url: "https://vite.dev/config/shared-options"
    lang: en
    note: "Опции base и resolve.alias: типы, значения по умолчанию и примеры. Это главное из урока."
  - type: docs
    title: "Каталог плагинов Vite"
    url: "https://vite.dev/plugins/"
    lang: en
    note: "Посмотрите список официальных плагинов и их описания — станет понятно, что вообще можно добавить в проект."
  - type: docs
    title: "Опции сборки"
    url: "https://vite.dev/config/build-options"
    lang: en
    note: "Только опцию build.outDir: где она описана и какое значение стоит по умолчанию."
---

Шаблон `react-ts` уже создаёт файл `vite.config.ts`, но до сих пор мы его не трогали. В этом уроке вы откроете его и поймёте каждую строку, а потом допишете свою: настроите короткие пути импортов через alias, разберётесь, что такое плагины, и узнаете, где искать любую другую опцию. Проект `my-app` станет удобнее, а конфиг перестанет пугать.

## Теория

### Как устроен vite.config.ts

```ts title="vite.config.ts"
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
});
```

Это обычный модуль TypeScript, который по умолчанию экспортирует объект с настройками. Vite читает его один раз при запуске — неважно, `npm run dev`, `npm run build` или `preview`. Функция `defineConfig` ничего не меняет: она лишь сообщает редактору типы, и тот подсказывает названия опций.

### Плагины

Плагин расширяет возможности Vite: учит его новому формату файлов, добавляет проверки или генерирует что-нибудь при сборке. `@vitejs/plugin-react` уже подключён в шаблоне: он настраивает Vite для React и включает быстрое обновление компонентов. Плагины перечисляются в массиве `plugins`, и их может быть несколько — порядок имеет значение.

### alias для путей

Когда папок становится много, импорты растягиваются: `../../../../components/Header`. Alias (псевдоним) заменяет длинный путь коротким знаком:

```ts title="vite.config.ts (фрагмент)"
resolve: {
  alias: {
    "@": fileURLToPath(new URL("./src", import.meta.url)),
  },
},
```

Теперь `@/components/Header` означает `src/components/Header`. Строка выглядит страшнее, чем она есть: `import.meta.url` — адрес самого файла конфигурации, `new URL("./src", ...)` — адрес папки `src` рядом с ним, а `fileURLToPath` превращает адрес в обычный путь, пригодный и для Windows, и для macOS. Чтобы TypeScript понял типы модуля `node:url`, понадобится пакет `@types/node`.

### base и outDir

Две опции, которые понадобятся при публикации.

`base` — префикс адреса, по которому лежит сайт. По умолчанию `/`: сайт открывается прямо от корня домена. Если сайт лежит в подпапке, например `https://alex.github.io/my-app/`, нужно `base: "/my-app/"`, иначе браузер ищет файлы не там.

`build.outDir` — папка для сборки, по умолчанию `dist`.

```ts title="vite.config.ts (фрагмент)"
base: "/my-app/",
build: {
  outDir: "dist",
},
```

### Функция вместо объекта

Иногда настройка зависит от режима. Тогда экспортируют функцию, которая получает окружение и возвращает объект:

```ts title="vite.config.ts"
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  server: {
    open: mode === "development",
  },
}));
```

Здесь `mode` — это `development` при `npm run dev` и `production` при `npm run build`, а `server.open` говорит Vite самому открыть браузер.

### Как читать конфиг в документации

Страница настройки Vite разбита на разделы: общие опции, опции dev-сервера, опции сборки и другие. У каждой опции указаны тип, значение по умолчанию и пример. Порядок простой: нашли опцию, прочли тип и умолчание, добавили в конфиг, проверили результат. Опций много, и это нормально — в реальном проекте нужны единицы.

:::note Запомни
Vite читает конфиг только при запуске. Изменили `vite.config.ts` — перезапустите dev-сервер.
:::

:::warning Осторожно
Alias настраивается в двух местах: в `vite.config.ts` для Vite и в `tsconfig.app.json` для TypeScript. Без второй настройки редактор подчеркнёт импорт, а `npm run build` остановится с ошибкой.
:::

## Практика

Добавим в `my-app` alias `@` и вынесем первый компонент в отдельную папку.

1. Установите типы Node.js — они нужны для модуля `node:url`:

   ```bash title="Терминал"
   npm install -D @types/node
   ```

2. Замените `vite.config.ts` целиком:

   ```ts title="vite.config.ts"
   import { fileURLToPath, URL } from "node:url";
   import react from "@vitejs/plugin-react";
   import { defineConfig } from "vite";

   // https://vite.dev/config/
   export default defineConfig({
     plugins: [react()],
     resolve: {
       alias: {
         "@": fileURLToPath(new URL("./src", import.meta.url)),
       },
     },
   });
   ```

3. Откройте `tsconfig.app.json` и добавьте в `compilerOptions` поле `paths`:

   ```json title="tsconfig.app.json (фрагмент)"
   {
     "compilerOptions": {
       "paths": {
         "@/*": ["./src/*"]
       }
     }
   }
   ```

   Остальные настройки в файле не трогайте.

4. Создайте папку `src/components`, а в ней файл `InfoCard.tsx`:

   ```tsx title="src/components/InfoCard.tsx"
   type InfoCardProps = {
     title: string;
     value: string;
   };

   export function InfoCard({ title, value }: InfoCardProps) {
     return (
       <article>
         <h2>{title}</h2>
         <p>{value}</p>
       </article>
     );
   }
   ```

5. Замените `src/App.tsx`. Импорт теперь начинается с `@`, а не с точки:

   ```tsx title="src/App.tsx"
   import "./App.css";
   import { InfoCard } from "@/components/InfoCard";

   function App() {
     return (
       <main>
         <h1>Мини-блог</h1>
         <InfoCard title="Инструмент" value="Vite + React + TypeScript" />
         <InfoCard title="Урок" value="Конфигурация" />
       </main>
     );
   }

   export default App;
   ```

6. Запустите `npm run dev` и убедитесь, что на странице две карточки. Затем остановите сервер и выполните `npm run build` — сборка должна пройти без ошибок типов.

7. Поэкспериментируйте с папкой вывода. Добавьте в конфиг этот блок, соберите проект ещё раз и посмотрите, что изменилось:

   ```ts title="vite.config.ts (фрагмент)"
   build: {
     outDir: "build",
   },
   ```

   Появится папка `build`, а `dist` останется от прошлого запуска: Vite очищает только свою папку вывода. Верните `"dist"` — в следующих уроках сборка лежит именно там.

Теперь импорты в проекте короткие, а вы знаете, как добавить в конфиг любую опцию из документации.

## Самопроверка

- [ ] Я умею объяснить, что делает `defineConfig` и почему конфиг — это просто модуль JavaScript.
- [ ] Я настроил alias `@` и импортирую компоненты через `@/...` без ошибок в редакторе и при сборке.
- [ ] Я знаю, зачем нужны `base` и `build.outDir`.
- [ ] Я могу найти незнакомую опцию в документации Vite и понять её тип и значение по умолчанию.
