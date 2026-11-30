---
title: "Формы: страница контактов с полями и кнопкой"
duration: 45
summary: "Собираем форму «Написать мне»: input, textarea, select и button, подписи label, атрибуты проверки и аккуратные стили полей."
tags: [html, css, формы, input]
resources:
  - type: docs
    title: "Справочник по тегу form на MDN"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form"
    lang: en
    note: "Атрибуты action и method: куда и как отправляются данные формы."
  - type: docs
    title: "Справочник по тегу input на MDN"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input"
    lang: en
    note: "Таблица типов: text, email, tel, checkbox. И разделы об атрибутах required и maxlength."
  - type: course
    title: "Изучите формы от web.dev"
    url: "https://web.dev/learn/forms"
    lang: en
    note: "Уроки про label, placeholder и проверку данных."
  - type: docs
    title: "Справочник HTML-элементов на MDN"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element"
    lang: en
    note: "Найдите textarea, select, option и button: какие атрибуты у них есть."
---

Пока читатель может связаться с вами только по адресу почты, написанному текстом. Удобнее — форма: ввёл имя, написал сообщение, нажал кнопку. В этом уроке вы добавите в портфолио страницу контактов с формой, научитесь размечать поля и проверять их содержимое силами браузера.

## Теория

### form

Все поля живут внутри тега `<form>`.

```html
<form action="#">
</form>
```

Атрибут `action` указывает адрес, куда уходят данные. Обработка данных — задача сервера, а в курсе её нет, поэтому в учебной форме стоит `#`: страница просто не уйдёт никуда.

### input и его типы

`<input>` — самое универсальное поле. Его вид задаёт атрибут `type`.

```html
<input type="text" id="name" name="name">
<input type="email" id="email" name="email">
```

Первое поле — обычный текст, второе ждёт адрес почты: на телефоне для него откроется клавиатура с собакой. Атрибут `name` — имя, под которым значение уйдёт на сервер.

### label

Подпись к полю — тег `<label>`. Атрибут `for` связывает её с полем по `id`.

```html
<label for="name">Ваше имя</label>
<input type="text" id="name" name="name">
```

Теперь щелчок по словам «Ваше имя» переводит курсор в поле. А программы, которые читают страницу вслух, озвучивают подпись перед полем.

:::note Запомни
У каждого поля три обязательные вещи: подпись `label` с `for`, атрибут `id` и атрибут `name`. Значения `for` и `id` должны совпадать.
:::

### placeholder

Светлая подсказка внутри пустого поля.

```html
<input type="email" id="email" name="email" placeholder="ivan@example.com">
```

Подсказка исчезает, как только начинается ввод. Она показывает пример, но не заменяет подпись: без `label` читатель забудет, что вводил.

### textarea

Многострочный текст — например, сообщение.

```html
<label for="message">Сообщение</label>
<textarea id="message" name="message" rows="5"></textarea>
```

Получилось поле высотой в пять строк, которое можно растянуть за угол.

### select

Выпадающий список состоит из `select` и вариантов `option`.

```html
<label for="topic">Тема</label>
<select id="topic" name="topic">
  <option value="job">Заказ проекта</option>
  <option value="feedback">Отзыв о сайте</option>
</select>
```

На сервер уходит `value` выбранного варианта, а читатель видит его текст.

### button

Кнопка отправки — тег `<button>`.

```html
<button type="submit">Отправить</button>
```

Атрибут `type="submit"` говорит браузеру отправить форму при нажатии.

### Атрибуты проверки

Браузер умеет сам проверять данные, если его попросить:

- `required` — поле обязательно;
- `type="email"` — в значении должен быть символ `@`;
- `minlength="10"` и `maxlength="1000"` — границы длины текста;
- `min="1"` и `max="120"` — границы числа в поле `type="number"`.

```html
<textarea id="message" name="message" minlength="10" required></textarea>
```

Если отправить форму с сообщением короче десяти знаков, браузер покажет предупреждение и не отправит ничего.

### Стилизация полей

Поля по умолчанию выглядят по-разному в разных браузерах. Их приводят к единому виду.

```css
input,
select {
  width: 100%;
  padding: 10px 12px;
  border: 2px solid #d1d5db;
  border-radius: 8px;
  font: inherit;
}
```

Поля растянулись на всю ширину, получили отступы и серую рамку. Запись `font: inherit` заставляет поле наследовать шрифт страницы — по умолчанию оно его не наследует.

```css
input:focus {
  border-color: #4f46e5;
}
```

Как только курсор попадает в поле, рамка становится фиолетовой — читателю ясно, куда он пишет.

:::tip Совет
Чекбокс и радиокнопки — это тоже `input`. Для галочки пишут `<input type="checkbox" id="agree">`, а текст согласия кладут в `label` с `for="agree"`.
:::

## Практика

1. Создайте `contacts.html`: скопируйте `works.html`, замените `title` на «Контакты — Имя Фамилия» и удалите из `body` всё, кроме блока `site-header`.
2. Вставьте после шапки форму.

```html
  <div class="container">
    <h1>Написать мне</h1>
    <form action="#">
      <p class="field">
        <label for="name">Ваше имя</label>
        <input type="text" id="name" name="name" required>
      </p>
      <p class="field">
        <label for="email">Электронная почта</label>
        <input type="email" id="email" name="email" placeholder="ivan@example.com" required>
      </p>
      <p class="field">
        <label for="topic">Тема</label>
        <select id="topic" name="topic">
          <option value="job">Заказ проекта</option>
          <option value="feedback">Отзыв о сайте</option>
          <option value="other">Другое</option>
        </select>
      </p>
      <p class="field">
        <label for="message">Сообщение</label>
        <textarea id="message" name="message" rows="5" minlength="10" maxlength="1000" required></textarea>
      </p>
      <label class="checkbox">
        <input type="checkbox" name="agree" required>
        Согласен получить ответ на почту
      </label>
      <button type="submit">Отправить</button>
    </form>
  </div>
```

3. Добавьте в меню всех страниц четвёртый пункт: `<li><a href="contacts.html">Контакты</a></li>`.
4. Добавьте стили формы в конец `styles.css`.

```css
form {
  max-width: 480px;
}

.field {
  margin: 0 0 16px;
}

.field label {
  display: block;
  margin-bottom: 4px;
  font-weight: 700;
}

input,
textarea,
select {
  width: 100%;
  padding: 10px 12px;
  border: 2px solid #d1d5db;
  border-radius: 8px;
  font: inherit;
  color: inherit;
}
```

5. Сразу за ними — фокус, чекбокс и кнопка.

```css
input:focus,
textarea:focus,
select:focus {
  border-color: #4f46e5;
  outline: 2px solid #4f46e5;
  outline-offset: 2px;
}

.checkbox {
  display: block;
  margin-bottom: 16px;
}

.checkbox input {
  width: auto;
  margin-right: 8px;
}

button {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  background-color: #4f46e5;
  color: #ffffff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
```

6. Сохраните и проверьте: щёлкните по подписям, нажмите «Отправить» с пустыми полями — браузер подскажет, что не заполнено.

## Самопроверка

- [ ] Я знаю, чем `placeholder` отличается от `label`.
- [ ] Я могу объяснить, что делают `required`, `minlength` и `type="email"`.
- [ ] Я собрал страницу контактов с полями четырёх видов и кнопкой.
- [ ] Браузер проверяет мою форму и не отправляет её с ошибками.
