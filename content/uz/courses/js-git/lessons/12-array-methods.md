---
title: "Massiv metodlari va callbacklar: forEach, map, filter, find, reduce, sort"
duration: 45
summary: "Dasturani qoʻlda sikllarsiz roʻyxatlar bilan ishlashga oʻrgatamiz: callbacklar va vazifalar roʻyxatidagi filtrlar misolida forEach, map, filter, find, reduce hamda sort metodlari."
tags: [javascript, massivlar, callbacklar, metodlar]
resources:
  - type: tutorial
    title: "Kirish: callbacklar"
    url: "https://learn.javascript.ru/callbacks"
    lang: ru
    note: "Callback funksiya nima ekanligi va uni nima uchun boshqa funksiyaga uzatish kerakligi haqidagi qisqa maqola."
  - type: tutorial
    title: "Massiv metodlari"
    url: "https://learn.javascript.ru/array-methods"
    lang: ru
    note: "forEach, filter, map, sort va reduce haqidagi boʻlimlar. Qolganlariga keyinroq qayting."
  - type: docs
    title: "MDNdagi Array.prototype.map"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map"
    lang: en
    note: "Sintaksis va misollar: callback nima qaytaradi va map nima uchun asl massivni oʻzgartirmaydi."
  - type: docs
    title: "MDNdagi Array.prototype.reduce"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce"
    lang: en
    note: "Callback parametrlari: accumulator va currentValue, va boshlangʻich qiymat nima uchun kerak."
---

Vazifalar roʻyxati vazifa qoʻshishni va belgilashni biladi, lekin unda filtr va hisoblagichlar yoʻq. Ularni yaratish uchun massivni doim oʻtish va kerakligini tanlash kerak boʻladi. Buning uchun massivlarda tayyor metodlar bor — va ularning barchasi callback funksiyalar bilan ishlaydi.

## Nazariya

### Callback nima

Callback — bu siz boshqa funksiyaga uni keyinroq chaqirishi uchun uzatadigan funksiya. Siz allaqachon `addEventListener` da callbackdan foydalangansiz: brauzer klik boʻlganda sizning funksiyangizni chaqiradi. Massivlar bilan ham xuddi shunday, faqat chaqiruv har bir element uchun amalga oshiriladi.

### forEach: har biri uchun qilish

```js title="Konsol"
const tasks = ["Darslarni bajarish", "Gullarni sugʻorish", "Kitob oʻqish"];

tasks.forEach((task, index) => {
  console.log((index + 1) + ". " + task);
});
```

`forEach` har bir element uchun funksiyani chaqiradi. Birinchi argument — element, ikkinchisi — uning indeksi. Metod hech narsa qaytarmaydi.

### map: har birini oʻzgartirish

```js title="Konsol"
const lengths = tasks.map((task) => task.length);

console.log(lengths); // [18, 18, 12]
```

`map` funksiya natijalaridan yigʻilgan, xuddi shu uzunlikdagi yangi massiv qaytaradi. Asl massiv oʻzgarmaydi.

### filter: kerakligini tanlash

```js title="Konsol"
const numbers = [12, 5, 8, 130, 44];
const big = numbers.filter((number) => number > 10);

console.log(big); // [12, 130, 44]
```

`filter` funksiya `true` qaytargan elementlardan iborat yangi massiv qaytaradi.

### find: bittasini topish

```js title="Konsol"
const long = tasks.find((task) => task.length > 12);

console.log(long); // Darslarni bajarish
```

`find` birinchi mos elementni yoki `undefined` qaytaradi.

### reduce: bitta qiymatga yigʻish

```js title="Konsol"
const prices = [120, 250, 80];
const sum = prices.reduce((acc, price) => acc + price, 0);

console.log(sum); // 450
```

`reduce` massiv boʻylab oʻtadi va har bir qadamda funksiyaga `acc` akkumulyatorini va joriy elementni uzatadi. Ikkinchi argument `0` — akkumulyatorning boshlangʻich qiymati.

### sort: saralash

```js title="Konsol"
const numbers = [40, 1, 5, 200];
numbers.sort((a, b) => a - b); // sonlar oʻsish boʻyicha

console.log(numbers); // [1, 5, 40, 200]

const words = ["nok", "olma", "ananas"];
words.sort((a, b) => a.localeCompare(b));

console.log(words); // ["ananas", "nok", "olma"]
```

:::warning Ehtiyot boʻling
Funksiyasiz `sort()` elementlarni satr sifatida taqqoslaydi: `[40, 1, 5, 200].sort()` `[1, 200, 40, 5]` beradi. Sonlar uchun doim taqqoslash funksiyasini uzating. Va unutmang: `sort` asl massivni oʻzgartiradi.
:::

### Metodlar zanjiri

Massiv qaytaradigan metodlarni zanjirga ulash mumkin.

```js title="Konsol"
const numbers = [12, 5, 8, 130, 44];
const result = numbers.filter((n) => n > 10).map((n) => n * 2);

console.log(result); // [24, 260, 88]
```

Shunday qilib «tanla, oʻzgartir» tavsifi chapdan oʻngga bitta gap kabi oʻqiladi.

## Amaliyot

Vazifalar roʻyxatini qayta ishlaymiz: maʼlumotlar obyektlar massiviga aylanadi, filtrlar va hisoblagichlar esa massiv metodlari asosida yigʻiladi.

1. `index.html` ni almashtiring — unda filtr paneli qoʻshiladi — va stillarni toʻldiring.

```html title="index.html"
<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Vazifalar roʻyxati</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1 class="title">Mening vazifalarim</h1>
  <form id="form" class="form">
    <input id="input" type="text" placeholder="Yangi vazifa" autocomplete="off">
    <button type="submit">Qoʻshish</button>
  </form>
  <div class="filters">
    <button type="button" class="filter" data-filter="all">Barchasi</button>
    <button type="button" class="filter" data-filter="active">Qolganlar</button>
    <button type="button" class="filter" data-filter="done">Bajarilganlar</button>
  </div>
  <p id="count" class="counter"></p>
  <ul id="list" class="list"></ul>
  <script src="script.js"></script>
</body>
</html>
```

```css title="style.css"
.filters {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
}

.filter.is-active {
  background: #222;
  color: #fff;
}
```

2. `script.js` ni almashtiring. Birinchi qism — maʼlumotlar, elementlar va `filter` orqali faqat koʻrinadigan vazifalarni qaytaruvchi funksiya. `filter` oʻzgaruvchisi joriy filtrni saqlaydi.

```js title="script.js"
let tasks = [
  { id: 1, text: "Darslarni bajarish", done: false },
  { id: 2, text: "Gullarni sugʻorish", done: true },
  { id: 3, text: "Kitob oʻqish", done: false }
];

let filter = "all";
let nextId = 4;

const form = document.querySelector("#form");
const input = document.querySelector("#input");
const list = document.querySelector("#list");
const count = document.querySelector("#count");
const filters = document.querySelector(".filters");
const filterButtons = document.querySelectorAll(".filter");

function getVisibleTasks() {
  if (filter === "done") {
    return tasks.filter((task) => task.done);
  }
  if (filter === "active") {
    return tasks.filter((task) => !task.done);
  }
  return tasks;
}
```

3. Ikkinchi qism — roʻyxatni toʻliq qayta chizuvchi `render()` funksiyasi. `item.dataset.id = task.id` satri tegga `data-id` atributini yozadi, `item.dataset.id` esa uni qayta oʻqiydi.

```js title="script.js"
function render() {
  list.innerHTML = "";

  getVisibleTasks().forEach((task) => {
    const item = document.createElement("li");
    item.className = task.done ? "task done" : "task";
    item.dataset.id = task.id;

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.text;

    const removeButton = document.createElement("button");
    removeButton.className = "task-remove";
    removeButton.type = "button";
    removeButton.textContent = "Oʻchirish";

    item.append(title, removeButton);
    list.append(item);
  });

  const left = tasks.filter((task) => !task.done).length;
  const done = tasks.reduce((sum, task) => sum + (task.done ? 1 : 0), 0);
  count.textContent = `Qoldi: ${left}, bajarildi: ${done}`;

  filterButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filter === filter);
  });
}
```

4. Uchinchi qism — forma va filtrlar. Bu yerda delegatsiya qoʻllanadi: filtrlar ishlovchisi umumiy blokka bogʻlangan, `closest(".filter")` esa bosilgan tugmani topadi.

```js title="script.js"
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (text === "") {
    return;
  }
  tasks.push({ id: nextId, text: text, done: false });
  nextId += 1;
  input.value = "";
  render();
});

filters.addEventListener("click", (event) => {
  const button = event.target.closest(".filter");
  if (!button) {
    return;
  }
  filter = button.dataset.filter;
  render();
});
```

5. Toʻrtinchi qism — delegatsiya orqali roʻyxatga kliklar va birinchi ishga tushirish. `closest(".task")` bosilgan elementning oʻzini ham hisobga olib, `task` classli eng yaqin ota elementni qidiradi.

```js title="script.js"
list.addEventListener("click", (event) => {
  const item = event.target.closest(".task");
  if (!item) {
    return;
  }
  const id = Number(item.dataset.id);

  if (event.target.classList.contains("task-remove")) {
    tasks = tasks.filter((task) => task.id !== id);
  } else {
    tasks.forEach((task) => {
      if (task.id === id) {
        task.done = !task.done;
      }
    });
  }
  render();
});

render();
```

6. Saqlang va tekshiring: uchta vazifa, ikkinchisi chizib oʻtilgan. Vazifa qoʻshing, uni belgilang, boshqasini oʻchiring. Filtrlarni almashtiring — hisoblagichlar va faol tugmaning yoritilishi oʻzgaradi.

## Oʻz-oʻzini tekshirish

- [ ] Men callback nima ekanligini tushuntiraman va funksiyani massiv metodiga uzataman.
- [ ] Men `forEach`, `map`, `filter`, `find` va `reduce` dan foydalanaman va har biri nima qaytarishini bilaman.
- [ ] Men sonlar va satrlarni taqqoslash funksiyasi bilan saralayman.
- [ ] Men delegatsiyani qoʻllayman va data-atributlarni `dataset` orqali oʻqiyman.
- [ ] Mening vazifalar roʻyxatimda filtrlar va hisoblagich ishlaydi.
