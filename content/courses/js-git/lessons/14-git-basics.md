---
title: "Git, урок 1: зачем нужны версии, установка, init, add, commit"
duration: 40
summary: "Разбираемся, зачем хранить историю изменений, устанавливаем Git на Windows и macOS и делаем первые шаги: git init, status, add, commit и log."
tags: [git, коммит, репозиторий, терминал]
resources:
  - type: docs
    title: "Скачать Git"
    url: "https://git-scm.com/downloads"
    lang: en
    note: "Выберите свою систему: Windows или macOS. Установщик сам предложит нужные настройки."
  - type: docs
    title: "Что такое Git"
    url: "https://docs.github.com/en/get-started/using-git/about-git"
    lang: en
    note: "Короткое объяснение: что такое система контроля версий, репозиторий и коммит."
  - type: docs
    title: "Документация git commit"
    url: "https://git-scm.com/docs/git-commit"
    lang: en
    note: "Достаточно начала: синтаксис команды и флаг -m."
  - type: book
    title: "Книга Pro Git на русском"
    url: "https://git-scm.com/book/ru/v2"
    lang: ru
    note: "Глава 1 об основах: что такое Git, установка и первичная настройка."
---

Пока все изменения в вашем проекте жили в одном файле: исправили — старое исчезло. А если хочется вернуться к вчерашней версии или понять, что сломалось? Для этого существует Git — система контроля версий. Она запоминает снимки проекта и позволяет вернуться к любому из них.

## Теория

### Зачем нужны версии

Представьте папку с файлами «диплом_финал.docx», «диплом_финал_2.docx», «диплом_точно_финал.docx». Git решает проблему иначе: хранит историю изменений, а каждое сохранение называется коммитом. Коммит — это снимок проекта с сообщением о том, что изменилось. Папка, за которой следит Git, называется репозиторием.

### Установка

На Windows скачайте установщик с git-scm.com/downloads и установите со стандартными настройками. Вместе с ним поставится Git Bash — терминал, в котором работают команды Git. На macOS скачайте установщик для macOS с той же страницы и установите его: команды Git будут работать в стандартном приложении «Терминал».

Проверьте установку:

```bash title="Терминал"
git --version
```

В терминале появится примерно такое:

```text title="Терминал"
git version 2.47.1.windows.1
```

Цифры могут отличаться. Важно, что версия показана, а не сообщение «команда не найдена».

### Первая настройка

Каждый коммит подписывается именем и почтой. Укажите их один раз:

```bash title="Терминал"
git config --global user.name "Аня Петрова"
git config --global user.email "anya@example.com"
git config --global init.defaultBranch main
```

Третья команда называет основную ветку `main` во всех будущих репозиториях.

### git init

Команда `git init` превращает папку в репозиторий.

```bash title="Терминал"
cd todo
git init
```

Git ответит:

```text title="Терминал"
Initialized empty Git repository in /c/Users/anya/todo/.git/
```

На macOS путь будет начинаться с `/Users/`. В папке появится скрытая папка `.git` — там лежит вся история. Не удаляйте и не редактируйте её вручную.

### git status

Работа с Git идёт по кругу: изменили файлы, посмотрели состояние, подготовили, сохранили.

```bash title="Терминал"
git status
```

```text title="Терминал"
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        index.html
        script.js
        style.css

nothing added to commit but untracked files present (use "git add" to track)
```

`Untracked files` — новые файлы, которые Git пока не отслеживает. Красным Git показывает то, что ещё не подготовлено к сохранению.

### git add и git commit

```bash title="Терминал"
git add .
git commit -m "Первая версия списка дел"
```

`git add .` готовит все файлы папки к сохранению, а `git commit` делает снимок с сообщением после `-m`. После `add` команда `git status` покажет файлы зелёным в разделе `Changes to be committed`, а коммит ответит так:

```text title="Терминал"
[main (root-commit) a1b2c3d] Первая версия списка дел
 3 files changed, 180 insertions(+)
 create mode 100644 index.html
 create mode 100644 script.js
 create mode 100644 style.css
```

`a1b2c3d` — хеш коммита, его уникальный номер. У вас он будет другим.

:::tip Совет
Сообщение коммита пишите так, чтобы было понятно, что изменилось: «Добавил фильтр выполненных дел», а не «исправил» или «финал». Через месяц вы скажете себе спасибо.
:::

### git log

```bash title="Терминал"
git log --oneline
```

```text title="Терминал"
a1b2c3d (HEAD -> main) Первая версия списка дел
```

Флаг `--oneline` показывает по одному коммиту в строке: хеш, ветку и сообщение. Без него Git покажет автора, дату и полный список изменений.

### Что не стоит сохранять

Файл `.gitignore` в корне репозитория перечисляет то, что Git должен игнорировать.

```text title=".gitignore"
node_modules/
.DS_Store
```

Так в историю не попадут тяжёлые папки зависимостей и служебные файлы системы.

:::warning Осторожно
На Windows при первом сохранении Git может предупредить: «LF will be replaced by CRLF». Это не ошибка, а сообщение о преобразовании концов строк — коммит прошёл успешно.
:::

## Практика

Создадим репозиторий для проекта «Список дел» и сделаем в нём два коммита.

1. Откройте терминал в папке проекта. В VS Code это меню Terminal, пункт New Terminal, а в Windows можно ещё щёлкнуть по папке правой кнопкой и выбрать Git Bash Here. Проверьте `git --version` и задайте имя, почту и ветку по умолчанию командами из теории.
2. Выполните `git init`, затем `git status`: три файла появятся в списке `Untracked files`.
3. Выполните `git add .` и снова `git status`. Файлы перейдут в раздел `Changes to be committed`:

```text title="Терминал"
Changes to be committed:
  (use "git rm --cached <file>..." to unstage)
        new file:   index.html
        new file:   script.js
        new file:   style.css
```

4. Выполните `git commit -m "Первая версия списка дел"`. Git ответит строкой с хешем и количеством файлов.
5. Измените заголовок в `index.html` и сохраните. `git status` покажет:

```text title="Терминал"
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        modified:   index.html
```

6. Снова выполните `git add .` и `git commit -m "Меняю заголовок страницы"`. Затем наберите `git log --oneline` — вы увидите два коммита, новый сверху.

## Самопроверка

- [ ] Я объясняю, что такое репозиторий и коммит.
- [ ] У меня установлен Git и заданы имя и почта.
- [ ] Я выполняю `git init`, `git status`, `git add` и `git commit`.
- [ ] В моём проекте есть два коммита, и `git log` их показывает.
