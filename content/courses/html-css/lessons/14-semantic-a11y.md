---
title: "Семантика и доступность: сайт, удобный каждому"
duration: 40
summary: "Заменяем div на header, main, footer и nav, пишем осмысленные alt, добавляем aria-атрибуты, проверяем контрастность и навигацию с клавиатуры."
tags: [html, семантика, доступность, aria]
resources:
  - type: docs
    title: "Доступность в вебе на MDN"
    url: "https://developer.mozilla.org/en-US/docs/Learn/Accessibility"
    lang: en
    note: "Уроки о том, что такое доступность, про HTML и доступность и про текстовые альтернативы."
  - type: docs
    title: "Доступность на MDN"
    url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility"
    lang: en
    note: "Обзор: для кого делают доступность и какие привычки стоит завести каждому разработчику."
  - type: docs
    title: "Справочник по тегу header на MDN"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/header"
    lang: en
    note: "Описание и пример: чем header отличается от обычного div."
  - type: docs
    title: "Справочник HTML-элементов на MDN"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element"
    lang: en
    note: "Найдите main, nav, footer, section и article: короткие описания каждого."
---

Сайт выглядит готовым, но браузер и вспомогательные программы пока не понимают, где у него шапка, где меню, а где основной текст. Они видят россыпь `div`. В этом уроке вы научитесь размечать страницу по смыслу и проверять, что сайтом удобно пользоваться с клавиатуры и при слабом зрении. Внешний вид почти не изменится — изменится то, что «видят» машины.

## Теория

### Зачем нужна семантика

`div` и `span` — нейтральные контейнеры: они ничего не говорят о содержимом. Семантические теги описывают роль блока. Программа, которая читает страницу вслух, сообщит «навигация» или «основной контент» и даст перейти к ним сразу. Поисковик лучше поймёт структуру. А человеку код читать проще: `<footer>` понятнее, чем `<div class="footer">`.

### header, nav, main, footer

```html
<header class="site-header">
  <nav aria-label="Основное меню">
    <ul class="menu">
      <li><a href="index.html">Главная</a></li>
    </ul>
  </nav>
</header>

<main></main>

<footer></footer>
```

`header` — шапка, `nav` — навигация, `main` — основной текст, `footer` — подвал. На странице должен быть только один `main`. Стили у нас написаны по классам, поэтому замена тега ничего не сломает.

### section и article

Внутри `main` тоже есть смысл. `section` — раздел со своим заголовком, `article` — самостоятельный кусок содержания, который имеет смысл отдельно от страницы. Карточка работы — `article`, блок «Обо мне» — `section`.

### alt для картинок

Текст в `alt` должен описывать, что на картинке, а не говорить «картинка». Декоративные изображения, рядом с которыми уже есть текст, помечают пустым `alt=""` — программа их пропустит.

```html
<img class="avatar" src="images/avatar.svg" alt="" width="56" height="56">
<p class="site-name">Имя Фамилия</p>
```

Аватар стоит рядом с именем, поэтому для чтения вслух он лишний.

### aria-атрибуты

ARIA добавляет смысловую информацию там, где обычного HTML не хватает:

- `aria-label` — имя для элемента без видимого текста;
- `aria-current="page"` — помечает текущий пункт меню;
- `aria-hidden="true"` — прячет элемент от программ чтения, когда он декоративный.

```html
<a href="index.html" aria-current="page">Главная</a>
<a class="to-top" href="#top" aria-label="Наверх">↑</a>
```

У ссылки-стрелки нет слов, поэтому ей дали имя через `aria-label`.

:::note Запомни
Сначала семантический тег, и только потом ARIA. Тег работает всегда, а атрибут нужно не забыть обновить при изменении страницы.
:::

### Контрастность

Люди с ослабленным зрением различают текст только при достаточной разнице между ним и фоном. Для обычного текста контраст должен быть не ниже 4.5 к 1: светло-серый на белом не проходит, тёмно-серый — проходит. Проверить отношение помогает панель разработчика: щёлкните по цвету текста и увидите коэффициент.

### Навигация с клавиатуры

Многие люди не пользуются мышью: они ходят по ссылкам клавишей Tab, двигаются назад через Shift+Tab и нажимают Enter. Нужно, чтобы место, где сейчас фокус, было хорошо видно.

```css
a:focus-visible,
button:focus-visible {
  outline: 3px solid #4f46e5;
  outline-offset: 2px;
}
```

Вокруг ссылки или кнопки, на которой стоит фокус с клавиатуры, появляется фиолетовая рамка.

:::tip Совет
Отложите мышь и пройдите свой сайт клавишей Tab от начала до конца. Если непонятно, где вы находитесь или что-то недоступно, — это и есть недоработка.
:::

## Практика

1. В `index.html` замените шапку на семантическую и добавьте ссылку пропуска — она первой попадает в фокус и ведёт сразу к тексту.

```html title="index.html"
<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Имя Фамилия — сайт-портфолио</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
</head>
<body id="top">
  <a class="skip-link" href="#content">Перейти к содержимому</a>

  <header class="site-header">
    <img class="avatar" src="images/avatar.svg" alt="" width="56" height="56">
    <p class="site-name">Имя Фамилия</p>
    <nav aria-label="Основное меню">
      <ul class="menu">
        <li><a href="index.html" aria-current="page">Главная</a></li>
        <li><a href="about.html">Обо мне</a></li>
        <li><a href="works.html">Работы</a></li>
        <li><a href="contacts.html">Контакты</a></li>
      </ul>
    </nav>
  </header>
```

2. Продолжите файл: основной текст, подвал и кнопка наверх.

```html
  <main id="content" class="container">
    <h1>Привет, я Имя Фамилия</h1>
    <p class="tagline">Я учусь делать сайты, и это мой первый проект.</p>

    <section class="card">
      <h2>Обо мне</h2>
      <p>Мне <strong>нравится</strong> собирать интерфейсы и <em>рисовать</em> иконки.</p>
      <p><a href="about.html">Подробнее обо мне</a></p>
    </section>

    <section>
      <h2>Последние работы</h2>
      <p><a href="works.html">Смотреть все работы</a></p>
    </section>
  </main>

  <footer class="site-footer">
    <p>Имя Фамилия, 2026. Напишите мне: <a href="contacts.html">через форму</a></p>
  </footer>

  <a class="to-top" href="#top" aria-label="Наверх">↑</a>
</body>
</html>
```

3. Повторите на остальных страницах: `div class="site-header"` замените на `header`, меню оберните в `nav` с `aria-label`, контейнер с текстом — на `main id="content"`, в меню добавьте `aria-current="page"` текущей странице.
4. В `works.html` замените каждый блок `div class="work"` на тег `article`. У картинок работ проверьте `alt`: он описывает работу, а не говорит «картинка».
5. Добавьте стили ссылки пропуска, фокуса и подвала.

```css
.skip-link {
  position: absolute;
  left: -999px;
  top: 8px;
  z-index: 100;
  padding: 8px 12px;
  border: 2px solid #4f46e5;
  border-radius: 8px;
  background-color: #ffffff;
}

.skip-link:focus {
  left: 8px;
}

a:focus-visible,
button:focus-visible {
  outline: 3px solid #4f46e5;
  outline-offset: 2px;
}

.site-footer {
  padding: 24px 16px;
  background-color: #eef2ff;
}
```

6. Проверьте: нажмите Tab сразу после загрузки — первой появляется ссылка «Перейти к содержимому». Пройдите всю страницу клавиатурой и убедитесь, что фокус нигде не теряется.

## Самопроверка

- [ ] Я могу объяснить, зачем заменять `div` на семантические теги.
- [ ] Я знаю, когда картинке нужен `alt`, а когда — пустой.
- [ ] Я разметил все страницы портфолио по смыслу и добавил `aria`-атрибуты.
- [ ] Я прошёл свой сайт с клавиатуры и видел фокус на каждом элементе.
