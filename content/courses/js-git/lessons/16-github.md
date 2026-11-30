---
title: "Git, урок 3: GitHub, удалённый репозиторий, push, pull request и Pages"
duration: 45
summary: "Выносим проект в интернет: аккаунт на GitHub, связываем локальный репозиторий с удалённым, отправляем коммиты через push, делаем pull request и публикуем сайт на GitHub Pages."
tags: [git, github, pull request, pages]
resources:
  - type: docs
    title: "Начало работы с GitHub"
    url: "https://docs.github.com/en/get-started"
    lang: en
    note: "Раздел про создание репозитория и первую настройку аккаунта."
  - type: docs
    title: "Создание pull request"
    url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request"
    lang: en
    note: "Пошаговая инструкция с картинками: от ветки до кнопки Create pull request."
  - type: docs
    title: "Создание сайта на GitHub Pages"
    url: "https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site"
    lang: en
    note: "Раздел Creating your site: включение Pages в настройках репозитория."
  - type: docs
    title: "Документация GitHub Pages на русском"
    url: "https://docs.github.com/ru/pages"
    lang: ru
    note: "Коротко о том, что такое GitHub Pages и какие сайты можно размещать."
---

История проекта хранится на вашем компьютере, а если он сломается? GitHub — это интернет-хранилище для Git-репозиториев: там лежит копия истории, виден весь путь проекта, а ещё GitHub умеет публиковать сайты. Сегодня вы отправите «Список дел» в сеть и получите публичную ссылку.

## Теория

### Что такое GitHub

GitHub — сервис для хранения Git-репозиториев. Ваш локальный репозиторий остаётся на компьютере, а на GitHub появляется удалённая копия. Копию на GitHub принято называть `origin`.

### Создаём репозиторий на GitHub

Зарегистрируйтесь на GitHub, нажмите New repository, введите имя, например `todo-app`, выберите Public и нажмите Create repository. Галочку Add a README file не ставьте: файлы уже есть у вас.

### Связываем репозитории

GitHub покажет команды для существующего проекта.

```bash title="Терминал"
git remote add origin https://github.com/USERNAME/todo-app.git
git branch -M main
git push -u origin main
```

`git remote add` связывает локальную папку с удалённым репозиторием. `git branch -M main` переименовывает текущую ветку в `main`. `git push` отправляет историю, а флаг `-u` запоминает связь, чтобы дальше писать просто `git push`. Замените `USERNAME` на свой логин.

При первом `push` откроется окно входа в GitHub — войдите в браузере, и Git запомнит доступ. В терминале появится:

```text title="Терминал"
To https://github.com/USERNAME/todo-app.git
 * [new branch]      main -> main
```

### push и pull

`git push` отправляет новые коммиты на GitHub. `git pull` забирает изменения с GitHub, если они там появились, например после слияния pull request.

### Pull request

Pull request — предложение влить ветку в `main`. Сначала изменения смотрят и обсуждают, а потом нажимают Merge. Так работают в командах, и тот же путь мы пройдём для маленького изменения.

```bash title="Терминал"
git switch -c add-readme
git push -u origin add-readme
```

После `push` GitHub предложит Compare & pull request. Нажмите, добавьте описание и Create pull request, затем Merge pull request. Чтобы забрать результат, вернитесь на `main` и выполните `git pull`.

### GitHub Pages

GitHub Pages бесплатно публикует статические сайты прямо из репозитория. Откройте Settings, затем Pages, в разделе Branch выберите ветку `main` и папку `/ (root)` и нажмите Save. Через минуту страница будет доступна по адресу вида `https://USERNAME.github.io/todo-app/`.

:::tip Совет
Если сайт не появился, подождите одну-две минуты и обновите страницу настроек: там появится зелёная галочка со ссылкой. Главное — чтобы в корне репозитория лежал `index.html`.
:::

:::warning Осторожно
Публичный репозиторий виден всем. Перед отправкой проверьте, что в проекте нет паролей, токенов и личных данных.
:::

## Практика

Проведём «Список дел» через полный цикл: отправка на GitHub, pull request и публикация.

1. Создайте на GitHub репозиторий `todo-app` по инструкции из теории. Затем в терминале, в папке проекта, свяжите его с удалённым и отправьте ветку `main` командами `git remote add`, `git branch -M main` и `git push -u origin main`.
2. Создайте в папке проекта файл `README.md` с описанием:

```md title="README.md"
# Список дел

Учебный проект курса «JavaScript + Git».

## Что умеет

- добавлять дела и удалять их;
- отмечать выполненные;
- фильтровать по статусу.
```

3. Создайте ветку, закоммитьте README и отправьте её на GitHub:

```bash title="Терминал"
git switch -c add-readme
git add README.md
git commit -m "Добавляю описание проекта"
git push -u origin add-readme
```

4. На странице репозитория появится кнопка Compare & pull request. Нажмите её, напишите заголовок «Добавляю README» и нажмите Create pull request, затем Merge pull request.
5. Вернитесь в терминал, переключитесь на `main`, заберите изменения и удалите слитую ветку:

```bash title="Терминал"
git switch main
git pull
git branch -d add-readme
```

6. На GitHub откройте Settings, затем Pages. В разделе Branch выберите ветку `main` и папку `/ (root)`, нажмите Save. Через одну-две минуты над настройками появится ссылка вида `https://USERNAME.github.io/todo-app/` — это ваш опубликованный сайт. Откройте её и проверьте список дел.

## Самопроверка

- [ ] У меня есть репозиторий на GitHub, связанный с локальным проектом.
- [ ] Я отправляю изменения через `git push` и забираю через `git pull`.
- [ ] Я создал и влил pull request.
- [ ] Мой список дел открывается по публичной ссылке на GitHub Pages.
