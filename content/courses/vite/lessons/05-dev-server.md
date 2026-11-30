---
title: "Dev-сервер Vite: порт, proxy и горячее обновление"
duration: 45
summary: "Настраиваем порт и proxy для API, разбираемся, как работает HMR и почему состояние компонента сохраняется, учимся читать ошибки."
tags: [vite, dev-сервер, proxy, hmr]
resources:
  - type: docs
    title: "Опции dev-сервера"
    url: "https://vite.dev/config/server-options"
    lang: en
    note: "Опции server.port, server.strictPort и server.proxy с примерами — всё, что используется в практике."
  - type: docs
    title: "API горячего обновления"
    url: "https://vite.dev/guide/api-hmr"
    lang: en
    note: "Разделы hot.accept и hot.dispose: как модуль сам принимает обновления и убирает за собой."
  - type: docs
    title: "Устранение неполадок"
    url: "https://vite.dev/guide/troubleshooting"
    lang: en
    note: "Пробегите список проблем и решений — пригодится, когда dev-сервер ведёт себя странно."
---

С dev-сервером вы сталкиваетесь каждую минуту работы: он отдаёт файлы, обновляет страницу и первым сообщает об ошибках. В этом уроке вы настроите его под себя: выберете порт, подключите настоящий API через proxy и разберётесь, как устроено горячее обновление. А в конце специально поймаете пару ошибок.

## Теория

### Что делает dev-сервер

Dev-сервер — небольшая программа на вашем компьютере, которая отвечает на запросы браузера. Она отдаёт файлы проекта, преобразуя их на лету, следит за изменениями и держит с браузером постоянное соединение, по которому приходят обновления. По умолчанию сервер запускается на порту `5173`.

### Порт

Порт — номер «двери», через которую программа принимает запросы. Если `5173` занят, Vite молча возьмёт следующий свободный. Когда адрес должен быть постоянным, порт фиксируют:

```ts title="vite.config.ts (фрагмент)"
server: {
  port: 5174,
  strictPort: true,
},
```

С `strictPort: true` занятый порт приведёт к ошибке — вы сразу это заметите.

### proxy для API

Во время разработки страница лежит на `localhost`, а API — на другом адресе. Браузер не разрешает странице обращаться куда попало: он ждёт от чужого сервера явного разрешения. Эта защита называется CORS. Прокси снимает проблему: dev-сервер сам принимает запросы по адресу `/api/...` и пересылает их настоящему серверу, а для браузера всё выглядит как обращение к себе же.

```ts title="Короткая запись proxy"
server: {
  proxy: {
    "/api": "http://localhost:3001",
  },
},
```

Короткой записи хватает, когда бэкенд запущен на вашем компьютере и ждёт запросы с тем же путём. Для остальных случаев пишут объект с настройками:

```ts title="Объектная запись proxy"
server: {
  proxy: {
    "/api": {
      target: "https://jsonplaceholder.typicode.com",
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, ""),
    },
  },
},
```

Здесь `target` — настоящий адрес сервера, `changeOrigin` меняет заголовок запроса так, чтобы чужой сервер принял его как «свой», а `rewrite` убирает префикс: `/api/posts` превратится в `/posts`.

### HMR и как он работает

Vite следит за файлами. Как только файл изменён, dev-сервер заново преобразует только его и сообщает браузеру: «такой-то модуль обновился». Если модуль умеет принимать обновления сам, Vite заменяет его на месте. Если нет — идёт вверх по цепочке импортов, пока не найдёт того, кто умеет. Не нашёл — перезагружает страницу целиком.

Компоненты React умеют: за это отвечает плагин `@vitejs/plugin-react`, он включает механизм React Fast Refresh. Поэтому после правки компонента его состояние сохраняется: введённый текст и счётчики не сбрасываются. Стили обновляются ещё проще — Vite подменяет их прямо на странице.

Иногда модулю нужно убрать за собой перед заменой: выключить таймер, закрыть соединение. Для этого есть `import.meta.hot.dispose`:

```ts title="Очистка перед заменой модуля"
if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    console.log("Старая версия модуля выгружена");
  });
}
```

### Отладка и обработка ошибок

- Синтаксическая ошибка — Vite покажет красное окно поверх страницы с файлом и строкой. Ошибки типов dev-сервер не ловит: их покажет редактор или `tsc -b` при сборке.
- Ошибка во время выполнения — смотрите консоль браузера: там файл и стек вызовов.
- Ошибка сети — откройте вкладку Network: адрес, код ответа и тело ответа расскажут больше всего.
- Странности после больших изменений — перезапустите dev-сервер. Не помогло — удалите папку `node_modules/.vite` с кешем зависимостей, Vite создаст её заново.

:::definition Термин
Proxy (прокси) — посредник. Dev-сервер принимает запрос браузера, пересылает его другому серверу и возвращает ответ, как будто ответил сам.
:::

:::tip Совет
В разработке React StrictMode запускает эффекты дважды, поэтому в Network может быть два одинаковых запроса. Это нормально, в production-сборке так не происходит.
:::

## Практика

Подключим к `my-app` настоящий API — тестовые записи JSONPlaceholder. Адрес `/api` из прошлого урока наконец пригодится: в разработке запросы пойдут через proxy.

1. Остановите dev-сервер и замените `vite.config.ts` целиком:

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

2. Создайте папку `src/lib`, а в ней `api.ts` — единственное место, где приложение говорит с сервером:

   ```ts title="src/lib/api.ts"
   export type Post = {
     id: number;
     title: string;
     body: string;
   };

   export async function fetchPosts(): Promise<Post[]> {
     const base = import.meta.env.VITE_API_BASE;
     const response = await fetch(`${base}/posts?_limit=10`);
     if (!response.ok) {
       throw new Error(`Сервер ответил с кодом ${response.status}`);
     }
     return response.json();
   }
   ```

3. Создайте `src/components/PostList.tsx` — список записей с полем поиска. Начало файла:

   ```tsx title="src/components/PostList.tsx — начало"
   import { useEffect, useState } from "react";
   import { fetchPosts, type Post } from "@/lib/api";

   export function PostList() {
     const [posts, setPosts] = useState<Post[]>([]);
     const [query, setQuery] = useState("");
     const [error, setError] = useState("");

     useEffect(() => {
       fetchPosts()
         .then(setPosts)
         .catch((reason: Error) => setError(reason.message));
     }, []);
   ```

   Продолжите тот же файл — проверка ошибки и разметка:

   ```tsx title="src/components/PostList.tsx — продолжение"
     if (error) {
       return <p className="error">{error}</p>;
     }

     const visible = posts.filter((post) =>
       post.title.toLowerCase().includes(query.toLowerCase()),
     );

     return (
       <section>
         <input
           className="search"
           value={query}
           placeholder="Поиск по заголовку"
           onChange={(event) => setQuery(event.target.value)}
         />
         <ul>
           {visible.map((post) => (
             <li key={post.id}>{post.title}</li>
           ))}
         </ul>
       </section>
     );
   }
   ```

4. Замените `src/App.tsx` и `src/App.css`:

   ```tsx title="src/App.tsx"
   import "./App.css";
   import { AppHeader } from "@/components/AppHeader";
   import { PostList } from "@/components/PostList";

   function App() {
     return (
       <main>
         <AppHeader />
         <PostList />
       </main>
     );
   }

   export default App;
   ```

   ```css title="src/App.css"
   #root {
     max-width: 640px;
     margin: 0 auto;
     padding: 24px 16px;
     text-align: left;
   }

   .search {
     width: 100%;
     box-sizing: border-box;
     padding: 8px 12px;
     margin-bottom: 16px;
   }

   .error {
     color: tomato;
   }
   ```

5. Запустите `npm run dev` и откройте `http://localhost:5174`. На странице — десять заголовков записей с сервера.

6. Откройте вкладку Network и обновите страницу. Найдите запрос `/api/posts?_limit=10`: браузер обратился к своему же адресу, а dev-сервер переслал его на JSONPlaceholder.

7. Эксперимент с HMR. Введите в поиск `qui`, затем измените текст `placeholder` в `PostList.tsx` и сохраните. Поле ввода обновится, а фильтр не пропадёт: состояние пережило замену модуля. Теперь добавьте любой комментарий в `src/main.tsx` — страница перезагрузится целиком: `main.tsx` лежит в корне, выше идти некуда.

8. Ошибки. Удалите в `PostList.tsx` закрывающий тег `</section>` и сохраните — появится красное окно с описанием. Верните тег. Затем замените `target` в конфиге на `https://example.invalid`, перезапустите dev-сервер и обновите страницу: на месте списка появится сообщение об ошибке. Верните правильный адрес.

Теперь вы умеете подключать настоящий API во время разработки и понимаете, что происходит, когда вы сохраняете файл.

## Самопроверка

- [ ] Я запускаю проект на нужном порту и знаю, что делает `strictPort`.
- [ ] Я настроил proxy и могу объяснить, зачем нужны `target`, `changeOrigin` и `rewrite`.
- [ ] Я видел на практике, когда HMR сохраняет состояние, а когда страница перезагружается.
- [ ] Я знаю, куда смотреть при синтаксической ошибке, ошибке выполнения и ошибке сети.
