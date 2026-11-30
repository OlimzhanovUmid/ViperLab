---
title: "Строки и числа: методы, шаблонные литералы, Math и toFixed"
duration: 40
summary: "Учимся обрабатывать текст: методы строк, шаблонные литералы, генерация случайных чисел, parseInt и parseFloat, а также аккуратное округление через toFixed."
tags: [javascript, строки, числа, шаблонные литералы]
resources:
  - type: tutorial
    title: "Строки"
    url: "https://learn.javascript.ru/string"
    lang: ru
    note: "Разделы про длину, доступ к символам, регистр, поиск, slice и split."
  - type: tutorial
    title: "Числа"
    url: "https://learn.javascript.ru/number"
    lang: ru
    note: "Читайте про округление, неточность дробных чисел, parseInt, parseFloat и Math."
  - type: docs
    title: "Шаблонные литералы на MDN"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals"
    lang: en
    note: "Раздел Interpolation: как подставлять значения внутрь строк."
---

Пользователь ввёл «  Привет  » с лишними пробелами, цена выводится как 59.97000000000001, а никнейм нужно собрать из имени и случайного числа. Всё это — работа со строками и числами. Сегодня вы научитесь чистить текст, красиво подставлять значения и округлять деньги.

## Теория

### Методы строк

```js title="Консоль"
const text = "JavaScript это круто";

console.log(text.length);              // 20
console.log(text.toUpperCase());       // JAVASCRIPT ЭТО КРУТО
console.log(text.includes("круто"));   // true
console.log(text.indexOf("это"));      // 11
console.log(text.slice(0, 10));        // JavaScript
console.log(text.replace("круто", "интересно")); // JavaScript это интересно
console.log(text.split(" "));          // ["JavaScript", "это", "круто"]
console.log("  Привет  ".trim());      // Привет
```

:::tip Совет
Строки нельзя изменить на месте: методы строк возвращают новую строку, а исходная остаётся прежней. Поэтому результат сохраняют в переменную или используют сразу.
:::

У символов строки тоже есть индексы: `text[0]` — первый символ. `slice(начало, конец)` возвращает часть строки, причём конечный индекс в неё не входит. А `replace` меняет только первое совпадение — заменить все поможет `replaceAll`.

### Шаблонные литералы

Вместо сложения с `+` удобнее обратные кавычки и `${}`.

```js title="Консоль"
const name = "Аня";
const age = 14;

const intro = `Меня зовут ${name}, мне ${age}. Через год будет ${age + 1}.`;

console.log(intro); // Меня зовут Аня, мне 14. Через год будет 15.
```

Внутри `${}` может быть любое выражение. Такая строка может занимать несколько строк подряд — переносы сохранятся.

### Math

Объект `Math` хранит математические функции.

```js title="Консоль"
console.log(Math.round(4.6));     // 5 — к ближайшему целому
console.log(Math.floor(4.9));     // 4 — вниз
console.log(Math.ceil(4.1));      // 5 — вверх
console.log(Math.max(10, 45, 7)); // 45
console.log(Math.min(10, 45, 7)); // 7
console.log(Math.random());       // случайное число от 0 до 1, не включая 1
console.log(Math.floor(Math.random() * 6) + 1); // случайное число от 1 до 6
```

Формулу случайного числа стоит запомнить: `Math.floor(Math.random() * (max - min + 1)) + min` даёт целое число от `min` до `max` включительно. Для игр и генераторов это самый частый приём.

Разница между `Math.round` и `Math.floor` видна на примерах: `Math.round(4.5)` даст `5`, а `Math.floor(4.9)` — `4`. Для случайных чисел берут именно `floor`, потому что `Math.random()` никогда не возвращает единицу.

### parseInt, parseFloat и toFixed

```js title="Консоль"
console.log(parseInt("120px"));        // 120 — читает число с начала строки
console.log(parseFloat("3.5 кг"));     // 3.5
console.log(Number("120px"));          // NaN — Number требует «чистое» число
console.log((0.1 + 0.2).toFixed(2));   // "0.30"
console.log(typeof (2).toFixed(1));    // string
```

`toFixed(2)` оставляет два знака после запятой — так оформляют деньги. Помните, что он возвращает строку.

:::task Потренируйся
Не запуская код, предположите результат каждой строки, затем проверьте себя в консоли.

```js title="Консоль"
console.log("Привет".toLowerCase().length);
console.log("2026-11-30".split("-"));
console.log((10 / 3).toFixed(2));
console.log(parseInt("12.9"));
```

`toFixed` и `parseInt` округляют по-разному: первый смотрит на цифры, второй просто отбрасывает дробную часть.
:::

:::warning Осторожно
Дробные числа в JavaScript считаются с небольшой погрешностью: `0.1 + 0.2` даст `0.30000000000000004`. Для денег округляйте результат через `toFixed(2)` и помните, что он возвращает строку.
:::

## Практика

Соберём чек шаблонным литералом, посчитаем слова в поисковом запросе и выберем случайный приз.

1. Откройте `script.js` и удалите всё. Сохраните название товара, количество и цену в переменных. Название очистите через `trim()`, итог округлите через `toFixed(2)` и соберите чек.
2. Разбейте поисковый запрос на слова и выберите приз из массива.
3. Итоговый `script.js` целиком:

```js title="script.js"
const product = "  Билет в кино  ";
const quantity = 3;
const price = 199.5;

const cleanProduct = product.trim();
const total = (price * quantity).toFixed(2);

const check = `
  ${cleanProduct.toUpperCase()} × ${quantity}
  Цена: ${price} руб.
  Итого: ${total} руб.
`;

console.log(check);
console.log("Цена числом: " + parseFloat("199.5 рублей"));

const query = "кроссовки красные 42 размер";
const words = query.split(" ");
console.log(`В запросе ${words.length} слова, первое — «${words[0]}»`);

const prizes = ["стикер", "значок", "плакат"];
const randomIndex = Math.floor(Math.random() * prizes.length);
console.log(`Приз: ${prizes[randomIndex]}`);
```

4. Обновите страницу несколько раз: чек не меняется, а приз каждый раз новый. В консоли наберите `total + 1` и посмотрите, что получится: строка склеится с числом.
5. Замените `parseFloat` на `parseInt` и объясните, почему цена превратилась в `199`.

## Самопроверка

- [ ] Я использую `trim`, `toUpperCase`, `includes`, `slice` и `split`.
- [ ] Я собираю строки шаблонными литералами.
- [ ] Я генерирую случайное число в нужном диапазоне через `Math`.
- [ ] Я объясняю разницу между `parseInt` и `Number` и округляю через `toFixed`.
- [ ] У меня в консоли печатается готовый чек.
