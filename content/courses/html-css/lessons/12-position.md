---
title: "Позиционирование: бейдж, подсказка и липкая шапка"
duration: 45
summary: "Управляем положением элементов: relative, absolute, fixed и sticky, слои z-index — и делаем бейдж на карточке, всплывающую подсказку и липкую шапку."
tags: [css, position, z-index, sticky]
resources:
  - type: docs
    title: "Свойство position на MDN"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/position"
    lang: en
    note: "Разделы о каждом значении с картинками: static, relative, absolute, fixed, sticky."
  - type: docs
    title: "Свойство z-index на MDN"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/z-index"
    lang: en
    note: "Первые разделы: что такое контекст наложения и когда z-index не работает."
  - type: tutorial
    title: "Учебник CSS на W3Schools"
    url: "https://www.w3schools.com/css/"
    lang: en
    note: "Раздел CSS position: короткий пример для каждого значения свойства."
---

Раскладка и отступы расставляют элементы по порядку — друг за другом. Но бейдж «Новинка» должен лежать поверх картинки, кнопка «Наверх» — висеть в углу экрана, а шапка — оставаться на месте при прокрутке. Для этого нужно позиционирование. В этом уроке вы добавите в портфолио все три детали.

## Теория

Обычно элементы идут в потоке документа: каждый занимает место и отталкивает соседей. Свойство `position` меняет это правило.

### relative

Элемент остаётся на своём месте, но его можно сдвинуть.

```css
.badge {
  position: relative;
  top: 8px;
  left: 16px;
}
```

Бейдж сдвинулся на 8 пикселей вниз и на 16 вправо, а его прежнее место в потоке осталось пустым — соседи не двинулись. Чаще `relative` ставят вообще без сдвигов: тогда элемент ведёт себя как обычно, но становится точкой отсчёта для детей с `absolute`.

### absolute

Элемент выпадает из потока и никого не отталкивает.

```css
.badge {
  position: absolute;
  top: 12px;
  right: 12px;
}
```

Бейдж встал на 12 пикселей от верхнего правого угла родителя. Если у родителя нет `position`, отсчёт идёт от страницы — и элемент «улетает» не туда.

```css
.work {
  position: relative;
}
```

Теперь бейдж внутри карточки считается от её углов.

### fixed

Элемент привязывается к окну браузера и не прокручивается вместе со страницей.

```css
.to-top {
  position: fixed;
  right: 16px;
  bottom: 16px;
}
```

Кнопка «Наверх» всегда висит в правом нижнем углу, где бы ни была прокрутка.

### sticky

Элемент ведёт себя обычно, пока не доскроллите до него, а потом прилипает.

```css
.site-header {
  position: sticky;
  top: 0;
}
```

Шапка едет вместе со страницей, пока её верх не достигнет верха экрана, и дальше остаётся на месте. Без `top` значение `sticky` не сработает.

### z-index

Когда элементы наложились, свойство решает, кто сверху.

```css
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
}
```

Чем больше число, тем выше слой. `z-index` работает только у элементов с `position` не `static`.

:::definition Поток документа
Порядок, в котором браузер раскладывает элементы по умолчанию: блоки — друг под другом, строки — друг за другом. Позиционирование и раскладка этот порядок меняют.
:::

:::note Запомни
`absolute` ищет ближайшего предка с `position`. Если элемент «улетел», поставьте его родителю `position: relative`.
:::

:::warning Осторожно
Не накрывайте содержимое фиксированными элементами: кнопка в углу не должна закрывать последний абзац. Оставьте внизу страницы запас свободного места.
:::

## Практика

1. В `works.html` добавьте бейдж в первую карточку — перед картинкой.

```html
    <div class="work work--wide">
      <span class="badge">Новинка</span>
      <img src="images/work-1.svg" alt="Плакат «Космос»" width="400" height="260">
```

2. Добавьте стили бейджа в `styles.css`.

```css
.work {
  position: relative;
}

.badge {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 1;
  padding: 4px 10px;
  border-radius: 999px;
  background-color: #f59e0b;
  color: #1f2937;
  font-size: 0.875rem;
  font-weight: 700;
}
```

3. В той же карточке после абзаца с описанием добавьте ссылку с подсказкой.

```html
      <a class="hint-wrap" href="images/work-1.svg" target="_blank" rel="noopener">
        Открыть
        <span class="hint">Файл откроется в новой вкладке</span>
      </a>
```

4. Опишите подсказку и условия её показа.

```css
.hint-wrap {
  position: relative;
}

.hint {
  position: absolute;
  left: 0;
  bottom: calc(100% + 8px);
  z-index: 2;
  display: none;
  width: 200px;
  padding: 8px 10px;
  border-radius: 8px;
  background-color: #1f2937;
  color: #ffffff;
  font-size: 0.875rem;
}

.hint-wrap:hover .hint,
.hint-wrap:focus .hint {
  display: block;
}
```

5. Сделайте шапку липкой: добавьте три строки в правило `.site-header`.

```css
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
}
```

6. В `index.html` добавьте `id="top"` в тег `<body>`, а перед `</body>` — кнопку наверх.

```html
  <a class="to-top" href="#top" aria-label="Наверх">↑</a>
```

7. Задайте кнопке фиксированное положение.

```css
.to-top {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 10;
  display: inline-block;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-color: #4f46e5;
  color: #ffffff;
  font-size: 24px;
  line-height: 44px;
  text-align: center;
  text-decoration: none;
}
```

8. Прокрутите страницу работ: шапка осталась сверху, бейдж лежит на карточке, при наведении на «Открыть» появляется подсказка, кнопка со стрелкой возвращает к началу.

## Самопроверка

- [ ] Я могу объяснить разницу между `relative`, `absolute` и `fixed`.
- [ ] Я знаю, почему `absolute` без подходящего родителя «улетает».
- [ ] Я сделал бейдж, подсказку и липкую шапку в портфолио.
- [ ] Я использую `z-index` и понимаю, когда он не работает.
