---
title: "Создаём проект на Vite с шаблоном react-ts"
duration: 35
summary: "Создаём проект командой npm create vite, разбираем структуру папок, скрипты в package.json и три режима работы: dev, build и preview."
tags: [vite, npm, nodejs, проект]
resources:
  - type: docs
    title: "Введение в Node.js"
    url: "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs"
    lang: en
    note: "Разделы с общим обзором: что такое Node.js, как он связан с движком V8 и зачем нужен npm."
  - type: docs
    title: "Документация npm"
    url: "https://docs.npmjs.com/"
    lang: en
    note: "Главную страницу и раздел о командах npm install, npm run и npm create — они постоянно встретятся в работе."
  - type: docs
    title: "Как создаётся package.json"
    url: "https://docs.npmjs.com/creating-a-package-json-file"
    lang: en
    note: "Поля name, scripts, dependencies и devDependencies — именно они разбираются в уроке."
  - type: docs
    title: "Начало работы с Vite"
    url: "https://vite.dev/guide/"
    lang: en
    note: "Разделы о создании проекта, файле index.html и командах npm — это то, что мы делаем в практике."
---

Команда `npm create vite@latest` за десять секунд выдаёт готовый проект, но полезно понимать, что именно она сделала. В этом уроке вы создадите проект с нуля, посмотрите, какие файлы появились и за что отвечает каждый, а потом прогоните его через все три команды: разработку, сборку и просмотр сборки. Этот проект останется с вами до конца курса.

## Теория

### Node.js и npm

Node.js — среда, в которой JavaScript выполняется вне браузера: в терминале, на вашем компьютере. На ней работают Vite, TypeScript и почти все инструменты фронтенда. npm идёт в комплекте с Node.js: он скачивает библиотеки из общего хранилища и запускает команды, описанные в проекте.

```bash title="Терминал"
node -v
npm -v
```

Обе команды печатают номер версии. Если Node.js не установлен, поставьте актуальную LTS-версию — с ней инструменты работают надёжнее всего.

### Команда npm create vite

```bash title="Терминал"
npm create vite@latest my-app -- --template react-ts
```

Разберём по частям. `create` — сокращение от `init`: npm запускает пакет, чьё имя начинается с `create-`, то есть `create-vite`. `@latest` — берём последнюю версию генератора. `my-app` — имя папки и будущего проекта. Двойное тире `--` означает: всё, что записано правее, npm передаёт самой утилите, а не разбирает сам. А `--template react-ts` выбирает заготовку — React с TypeScript.

Без `--template` генератор задаст вопросы: какой фреймворк и нужен ли TypeScript. Шаблонов много: `vanilla`, `vue`, `react`, `svelte`, `solid`, `preact` и другие, почти у каждого есть вариант с `-ts`.

### Структура проекта

```text title="Что появилось в папке my-app"
my-app/
├── public/            файлы, которые попадут в сборку как есть
├── src/
│   ├── App.tsx        главный компонент приложения
│   ├── App.css        стили компонента App
│   ├── index.css      общие стили
│   ├── main.tsx       входная точка: подключает React к странице
│   └── vite-env.d.ts  типы Vite для TypeScript
├── index.html         единственная страница сайта
├── package.json       зависимости и скрипты
├── tsconfig.json      настройки TypeScript
└── vite.config.ts     конфигурация Vite
```

Остальные файлы — настройки TypeScript, ESLint и README — пока не важны. Обратите внимание: `index.html` лежит в корне, а не в `public`. Это входная точка проекта, и внутри неё подключается `main.tsx`.

```html title="index.html"
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>my-app</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### package.json и скрипты

```json title="package.json (сокращённо)"
{
  "name": "my-app",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  }
}
```

В настоящем файле есть ещё два списка: `dependencies` — то, что нужно приложению в браузере (`react`, `react-dom`), и `devDependencies` — инструменты разработки (`vite`, `typescript`, `eslint`). Их версии здесь сокращены, чтобы не отвлекать.

`npm run имя` выполняет команду из `scripts`. Скрипт `build` состоит из двух шагов: `tsc -b` проверяет типы, и только потом `vite build` собирает проект.

### dev, build и preview

- `npm run dev` — dev-сервер для работы: исходники отдаются на лету, изменения видны сразу.
- `npm run build` — сборка для публикации в папку `dist`.
- `npm run preview` — локальный сервер, который показывает готовую сборку. Это репетиция публикации: вы видите то, что увидят пользователи.

:::tip Совет
Проверяйте `npm run preview` перед каждой публикацией. В сборке нет dev-сервера, и некоторые проблемы видны только в ней.
:::

:::warning Осторожно
Папка `node_modules` весит сотни мегабайт и не хранится в git — она уже вписана в `.gitignore`. На новом компьютере достаточно выполнить `npm install`.
:::

## Практика

1. Откройте терминал в папке, где храните учебные проекты, и проверьте, что Node.js и npm на месте:

   ```bash title="Терминал"
   node -v
   npm -v
   ```

2. Создайте проект:

   ```bash title="Терминал"
   npm create vite@latest my-app -- --template react-ts
   ```

   Если генератор задаст дополнительные вопросы, нажмите Enter: значения по умолчанию подходят.

3. Перейдите в папку и установите зависимости:

   ```bash title="Терминал"
   cd my-app
   npm install
   ```

   Появятся папка `node_modules` и файл `package-lock.json` — точный список установленных версий.

4. Запустите dev-сервер:

   ```bash title="Терминал"
   npm run dev
   ```

   Откройте `http://localhost:5173` — вы увидите стартовую страницу Vite и React.

5. Откройте `src/App.tsx`, найдите строку `<h1>Vite + React</h1>` и замените её на `<h1>Мой проект на Vite</h1>`. Сохраните: страница обновится мгновенно, без перезагрузки.

6. Посмотрите консоль браузера. В ней две строки от Vite — `[vite] connecting...` и `[vite] connected.`: страница установила соединение с dev-сервером.

7. Остановите сервер комбинацией `Ctrl+C` и соберите проект:

   ```bash title="Терминал"
   npm run build
   ```

   В терминале появится список готовых файлов, а в проекте — папка `dist` с `index.html` и папкой `assets`.

8. Запустите просмотр сборки:

   ```bash title="Терминал"
   npm run preview
   ```

   Откройте `http://localhost:4173` и убедитесь, что сайт выглядит так же, как в разработке.

В итоге у вас есть проект `my-app`, который запускается, собирается и показывается, — именно его мы будем настраивать в следующих уроках.

## Самопроверка

- [ ] Я создал проект `my-app` по шаблону `react-ts` и запустил его командой `npm run dev`.
- [ ] Я знаю, за что отвечают `index.html`, `src/main.tsx`, `package.json` и `node_modules`.
- [ ] Я могу объяснить каждую команду из блока `scripts`.
- [ ] Я собрал проект и посмотрел сборку через `npm run preview`.
