# Перевод курсов на узбекский

Узбекская версия сайта живёт в `content/uz/` и открывается по адресу `/uz/`. Русская остаётся основной: её файлы лежат в `content/`, адреса не меняются.

## Где лежат переводы

`content/uz/` повторяет структуру `content/`. Имена файлов и папок совпадают с оригиналом один в один — так перевод находится автоматически.

```
content/uz/
  site.json                      имя, подпись (можно не всё)
  roadmap.json                   названия этапов и контрольных точек
  courses/<slug>/
    course.json                  только переводимые поля: title, tagline, description, youWillBuild
    lessons/NN-slug.md           перевод урока
    homework/NN-slug.md          перевод домашки; project.md — итоговый проект
```

Если перевода нет, сайт показывает русский текст и помечает его. Поэтому переводить можно постепенно: хоть один урок. `npm run translations:check` сравнивает каждый перевод с оригиналом.

## Правила перевода

1. **Пишите полностью.** Все абзацы, заголовки, списки, таблицы, комментарии в коде и тексты интерфейса в примерах. Ничего не сокращайте и не пересказывайте: порядок и число блоков те же, что в оригинале.
2. **Код остаётся кодом.** Имена файлов, тегов, классов, переменных и функций, команды и адреса не меняются. Переводятся только комментарии и то, что видит пользователь в примере. `lang="ru"` в примерах становится `lang="uz"`.
3. **Frontmatter.** Структура та же. Переводятся `title`, `summary`, русскоязычные теги, `title` и `note` у материалов. `duration`, `estimate`, `difficulty`, `type`, `url` и `lang` у материалов — как в оригинале.
4. **Названия разделов и коллаутов** — из таблицы ниже, чтобы интерфейс и проверка узнавали их.

| По-русски | Oʻzbekcha |
| --- | --- |
| Теория | Nazariya |
| Практика | Amaliyot |
| Самопроверка | Oʻz-oʻzini tekshirish |
| Задача | Vazifa |
| Что нужно сделать | Nima qilish kerak |
| Критерии готовности | Tayyorlik mezonlari |
| Подсказки | Maslahatlar |
| Как сдать | Qanday topshirish kerak |
| :::tip Совет | :::tip Maslahat |
| :::note Запомни | :::note Eslab qoling |
| :::warning Осторожно | :::warning Ehtiyot boʻling |
| :::task Потренируйся | :::task Mashq qiling |
| :::definition Термин | :::definition Atama |

## Орфография

- Латиница по официальному алфавиту: буквы **oʻ** и **gʻ** (знак U+02BB), знак **ʼ** (U+02BC) между гласными: maʼlumot, soʻrov, eʼtibor, taʼrif, oʻzingiz, boʻlsa, qoʻshing.
- Прямой апостроф `'` и «типографские» кавычки `‘ ’` в словах не используются. В frontmatter и в тексте кавычки — «ёлочки», как в русском оригинале.
- К читателю — вежливое **siz**, просьбы — в форме на **-ing**: oching, yozing, tekshiring, saqlang.
- Технические термины, которых нет в глоссарии, остаются латиницей как есть: `props`, `hook`, `JSX`, `callback`. Аффиксы присоединяются напрямую: hooklar, propslar, JSXda.

## Глоссарий

| По-русски | Oʻzbekcha |
| --- | --- |
| сайт | sayt |
| страница | sahifa |
| приложение | ilova |
| пользователь | foydalanuvchi |
| интерфейс | interfeys |
| браузер | brauzer |
| сервер | server |
| клиент | klient |
| запрос | soʻrov |
| ответ | javob |
| данные | maʼlumotlar |
| база данных | maʼlumotlar bazasi |
| файл, папка | fayl, papka |
| ссылка | havola |
| адрес | manzil |
| ошибка | xato |
| функция | funksiya |
| переменная | oʻzgaruvchi |
| константа | oʻzgarmas qiymat |
| значение | qiymat |
| строка (текст) | satr |
| число | son |
| массив | massiv |
| объект | obyekt |
| ключ | kalit |
| свойство | xususiyat |
| атрибут | atribut |
| тег | teg |
| элемент | element |
| селектор | selektor |
| шрифт | shrift |
| цвет | rang |
| отступ | boʻshliq (в CSS — padding, margin) |
| ширина, высота | kenglik, balandlik |
| событие | hodisa |
| цикл | sikl |
| условие | shart |
| промис | Promise |
| асинхронный | asinxron |
| компонент | komponent |
| пропсы | proplar |
| состояние | holat |
| рендерить | render qilish |
| хук | hook |
| маршрут | marshrut |
| форма | forma |
| список | roʻyxat |
| тип | tur |
| дженерик | generik |
| хранилище | ombor |
| кэш | kesh |
| токен | token |
| пароль | parol |
| вход (в систему) | tizimga kirish |
| авторизация | avtorizatsiya |
| фреймворк | freymwork |
| библиотека | kutubxona |
| репозиторий | repozitoriy |
| ветка | branch |
| коммит | commit |
| домашнее задание | uy vazifasi |
| урок | dars |
| курс | kurs |
| проект | loyiha |
| задание | vazifa |
| чекбокс | belgilash katakchasi |
| терминал | terminal |
| команда | buyruq |
| редактор кода | kod muharriri |
| расширение | kengaytma |
| консоль | konsol |
| по умолчанию | standart holatda |

Частые обороты: «в этом уроке вы …» — bu darsda siz …; «откройте файл» — faylni oching; «запустите» — ishga tushiring; «проверьте» — tekshiring; «обратите внимание» — eʼtibor bering; «например» — masalan; «теперь» — endi; «затем» — soʻng; «поэтому» — shuning uchun; «однако» — biroq; «итог» — xulosa.

## Проверка

```bash
npm run translations:check            все переводы
npm run translations:check react      один курс
npm run content:lint react            авторские правила (разделы, объём, коллауты)
```

`translations:check` завершается с ошибкой, если у перевода другое число блоков кода, заголовков или чекбоксов, другой набор ключей frontmatter или нет файла-оригинала. Предупреждения — кириллица в переводе, прямой апостроф, заметно другой объём текста, другие ссылки.
