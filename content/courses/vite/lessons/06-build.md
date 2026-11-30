---
title: "Сборка в production и деплой на GitHub Pages"
duration: 45
summary: "Смотрим, что появляется в папке dist, разделяем код динамическими импортами, анализируем бандл и публикуем сайт с правильным base."
tags: [vite, сборка, деплой, github pages]
resources:
  - type: docs
    title: "Сборка для production"
    url: "https://vite.dev/guide/build"
    lang: en
    note: "Разделы о сборке, загрузке отдельных chunk'ов и анализе размера бандла — теория этого урока."
  - type: docs
    title: "Развёртывание статического сайта"
    url: "https://vite.dev/guide/static-deploy"
    lang: en
    note: "Раздел GitHub Pages с готовым workflow для GitHub Actions — почти тот же файл, что в практике."
  - type: docs
    title: "GitHub Pages"
    url: "https://pages.github.com/"
    lang: en
    note: "Что такое GitHub Pages и какой адрес получает сайт проекта."
  - type: docs
    title: "Опции сборки"
    url: "https://vite.dev/config/build-options"
    lang: en
    note: "Опции build.outDir и build.sourcemap: папка вывода и карты исходного кода."
---

Dev-сервер удобен для работы, но публиковать нужно не исходники, а сборку: несколько сжатых файлов, которые быстро загружаются. В этом уроке вы соберёте `my-app`, посмотрите, что получилось внутри, разделите код на части и выложите сайт в интернет — на GitHub Pages.

## Теория

### Что происходит при npm run build

Скрипт `build` состоит из двух шагов: `tsc -b` проверяет типы, затем `vite build` собирает проект. Сборщик идёт от `index.html` по всем импортам, объединяет модули, переводит их в современный JavaScript, вырезает неиспользуемый код и сжимает результат. Итог — папка `dist`:

```text title="Содержимое dist"
dist/
├── index.html
├── vite.svg
└── assets/
    ├── index-Ck2f3a1b.js
    ├── index-D9e4c2d7.css
    └── AboutPage-B7a1d0e3.js
```

Буквы и цифры в именах — хеш, отпечаток содержимого файла. Содержимое изменилось — изменилось имя, и браузер понимает, что нужно скачать новую версию. Не изменилось — имя прежнее, и файл берётся из кеша.

### Динамические импорты

Обычный `import` в начале файла попадает в главный файл сборки. Но модуль можно загрузить и по требованию:

```ts title="Загрузка модуля по требованию"
const module = await import("@/pages/AboutPage");
```

Vite увидит такой вызов и вынесет `AboutPage` с его зависимостями в отдельный файл — chunk. Он скачается только в момент вызова. В React для этого есть `lazy` и `Suspense`: `lazy` создаёт компонент из промиса, а `Suspense` показывает запасной текст, пока chunk загружается. Динамические импорты стоит применять к тому, что нужно не сразу: страницам, открываемым по кнопке, тяжёлым библиотекам.

### Анализ бандла

Со временем в сборку попадает лишнее, и она тяжелеет. Посмотреть, из чего она состоит, помогает анализатор `rollup-plugin-visualizer`: он рисует интерактивную карту, где каждый модуль — прямоугольник размером с его вклад в сборку.

```bash title="Терминал"
npm install -D rollup-plugin-visualizer
```

```ts title="vite.config.ts (фрагмент)"
import { visualizer } from "rollup-plugin-visualizer";

// ...
plugins: [react(), visualizer({ open: true })],
```

После `npm run build` анализатор сам откроет файл `stats.html` с картой сборки.

### base для публикации в подпапке

GitHub Pages даёт проектам адрес вида `https://alex.github.io/my-app/`: сайт лежит в подпапке `my-app`. Если оставить `base: "/"`, Vite запишет в `index.html` пути от корня домена — `/assets/index-….js`. Браузер запросит `https://alex.github.io/assets/...`, получит `404`, и страница останется белой. С `base: "/my-app/"` все пути получат нужный префикс.

:::warning Осторожно
В `base` укажите точное имя репозитория, включая регистр букв. Белая страница с ошибками `404` в консоли — почти всегда неверный `base`.
:::

### Деплой на GitHub Pages

GitHub Pages — бесплатный хостинг статических сайтов: он отдаёт файлы прямо из репозитория. Обычно для него собирают проект и публикуют папку `dist`. Мы пойдём удобным путём — через GitHub Actions, автоматику GitHub, которая запускается при каждом изменении в репозитории. В файле workflow опишем два шага: собрать проект и опубликовать сборку. Дальше всё будет происходить само.

:::note Запомни
`base` влияет только на сборку. Проверить её локально можно командой `npm run preview`: сайт откроется по адресу с тем же префиксом.
:::

## Практика

1. Создайте папку `src/pages`, а в ней страницу, которая загрузится по требованию, — `AboutPage.tsx`:

   ```tsx title="src/pages/AboutPage.tsx"
   export default function AboutPage() {
     return (
       <article>
         <h2>О проекте</h2>
         <p>
           Это учебное приложение на Vite и React. Страница лежит в отдельном
           файле и загружается, только когда вы её открываете.
         </p>
         <p>Режим сборки: {import.meta.env.MODE}</p>
       </article>
     );
   }
   ```

2. Замените `src/App.tsx`: добавим переключатель страниц и ленивую загрузку:

   ```tsx title="src/App.tsx"
   import { Suspense, lazy, useState } from "react";
   import "./App.css";
   import { AppHeader } from "@/components/AppHeader";
   import { PostList } from "@/components/PostList";

   const AboutPage = lazy(() => import("@/pages/AboutPage"));

   function App() {
     const [page, setPage] = useState("posts");

     return (
       <main>
         <AppHeader />
         <nav>
           <button onClick={() => setPage("posts")}>Записи</button>
           <button onClick={() => setPage("about")}>О проекте</button>
         </nav>
         {page === "posts" && <PostList />}
         {page === "about" && (
           <Suspense fallback={<p>Загружаем страницу...</p>}>
             <AboutPage />
           </Suspense>
         )}
       </main>
     );
   }

   export default App;
   ```

3. Добавьте стили переключателя в конец `src/App.css`:

   ```css title="src/App.css (добавить в конец)"
   nav {
     display: flex;
     gap: 12px;
     margin-bottom: 24px;
   }
   ```

4. Замените `vite.config.ts`. В `base` укажите имя своего будущего репозитория:

   ```ts title="vite.config.ts"
   import { fileURLToPath, URL } from "node:url";
   import react from "@vitejs/plugin-react";
   import { defineConfig } from "vite";

   // https://vite.dev/config/
   export default defineConfig({
     base: "/my-app/",
     plugins: [react()],
     resolve: {
       alias: {
         "@": fileURLToPath(new URL("./src", import.meta.url)),
       },
     },
     server: {
       port: 5174,
       strictPort: true,
       proxy: {
         "/api": {
           target: "https://jsonplaceholder.typicode.com",
           changeOrigin: true,
           rewrite: (path) => path.replace(/^\/api/, ""),
         },
       },
     },
   });
   ```

5. Соберите проект:

   ```bash title="Терминал"
   npm run build
   ```

   В списке файлов появится отдельная строка для `AboutPage-….js` — это и есть chunk. Рядом Vite печатает размер каждого файла до и после сжатия.

6. Проверьте сборку локально:

   ```bash title="Терминал"
   npm run preview
   ```

   Сайт откроется по адресу `http://localhost:4173/my-app/` — с тем же префиксом, что будет на GitHub Pages. Откройте Network, нажмите «О проекте» и найдите запрос файла `AboutPage-….js`: он загрузился только сейчас.

7. Опубликуйте код. Создайте на GitHub пустой репозиторий `my-app` без README и `.gitignore`, затем выполните в папке проекта команды, подставив свой логин:

   ```bash title="Терминал"
   git init
   git add .
   git commit -m "Первый коммит"
   git branch -M main
   git remote add origin https://github.com/ВАШ-ЛОГИН/my-app.git
   git push -u origin main
   ```

8. Добавьте автоматическую публикацию: создайте файл `.github/workflows/deploy.yml`. Начало файла:

   ```yaml title=".github/workflows/deploy.yml — начало"
   name: Publish to GitHub Pages

   on:
     push:
       branches: [main]

   permissions:
     contents: read
     pages: write
     id-token: write

   jobs:
     build:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 22
             cache: npm
         - run: npm ci
         - run: npm run build
         - uses: actions/upload-pages-artifact@v3
           with:
             path: ./dist
   ```

   Сразу под блоком `build`, с тем же отступом в два пробела, добавьте блок `deploy`:

   ```yaml title=".github/workflows/deploy.yml — продолжение"
     deploy:
       needs: build
       runs-on: ubuntu-latest
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       steps:
         - id: deployment
           uses: actions/deploy-pages@v4
   ```

9. В репозитории откройте Settings → Pages и выберите Source: GitHub Actions. Затем отправьте файл на GitHub:

   ```bash title="Терминал"
   git add .
   git commit -m "Добавил публикацию на GitHub Pages"
   git push
   ```

10. Откройте вкладку Actions: там появятся два шага. Когда оба получат зелёные отметки, сайт будет доступен по адресу `https://ВАШ-ЛОГИН.github.io/my-app/`.

Готово: проект собран, разбит на части и опубликован в интернете.

## Самопроверка

- [ ] Я знаю, что лежит в папке `dist` и зачем в именах файлов хеш.
- [ ] Я вынес страницу в отдельный chunk динамическим импортом и видел, как она загружается по требованию.
- [ ] Я умею объяснить, зачем нужен `base` и что случится без него.
- [ ] Мой сайт открывается на GitHub Pages со стилями и данными.
