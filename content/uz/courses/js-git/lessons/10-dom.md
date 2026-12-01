---
title: "DOM: element qidirish, matn va atribut oʻzgartirish, teglarni yaratish va oʻchirish"
duration: 45
summary: "Sahifani jonlantirishni boshlaymiz: querySelector orqali elementlarni topamiz, matn va atributlarni oʻzgartiramiz, teglarni yaratamiz va oʻchiramiz, classList orqali esa classlarni boshqaramiz."
tags: [javascript, dom, queryselector, classlist]
resources:
  - type: tutorial
    title: "DOM daraxti"
    url: "https://learn.javascript.ru/dom-nodes"
    lang: ru
    note: "Dastlabki boʻlimlarni oʻqing: DOM nima va brauzer HTMLni qanday qilib obyektlar daraxtiga aylantiradi."
  - type: tutorial
    title: "Hujjatni oʻzgartirish"
    url: "https://learn.javascript.ru/modifying-document"
    lang: ru
    note: "createElement, append va remove haqidagi boʻlimlar."
  - type: tutorial
    title: "Stillar va classlar"
    url: "https://learn.javascript.ru/styles-and-classes"
    lang: ru
    note: "classList haqidagi boʻlim: add, remove va toggle."
  - type: docs
    title: "MDNdagi querySelector"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelector"
    lang: en
    note: "Metodning sintaksisi va u qabul qiladigan CSS-selektorlarning misollari."
---

Toʻqqiz dars davomida dasturlarimiz konsolga chop etardi, sahifaning oʻzi esa harakatsiz qolardi. Bugun bu oʻzgaradi: siz sahifa elementlarini topishni va ularni JavaScript orqali oʻzgartirishni oʻrganasiz. Kursning asosiy loyihasini boshlaymiz — «Vazifalar roʻyxati»: bu darsda u sahifada paydo boʻladi, keyingi ikki darsda esa kliklar va filtrlarga javob berishni oʻrganadi.

## Nazariya

### DOM nima

Brauzer HTMLni oʻqiydi va undan obyektlar daraxtini quradi — DOM (Document Object Model). Har bir teg xususiyatlar va metodlarga ega obyektga aylanadi. JavaScript obyektni topishi, uning matnini, atributlarini yoki stillarini oʻzgartirishi, oʻchirib tashlashi mumkin — va sahifa darhol yangilanadi.

### Elementlarni qidiramiz

```html title="index.html"
<h1 class="title">Mening vazifalarim</h1>
<p id="hint">Hozircha vazifalar yoʻq</p>
<ul id="list">
  <li class="task">Darslarni bajarish</li>
</ul>
```

```js title="script.js"
const title = document.querySelector(".title");   // class boʻyicha
const hint = document.querySelector("#hint");     // id boʻyicha
const firstTask = document.querySelector("li");   // teg boʻyicha
const tasks = document.querySelectorAll(".task");  // barcha moslar
```

`querySelector` birinchi mos elementni yoki hech narsa topilmasa `null` qaytaradi. `querySelectorAll` barcha mos elementlarning kolleksiyasini qaytaradi — uni `for...of` sikli bilan oʻtish mumkin. Selektor CSSdagi kabi yoziladi.

### Matnni oʻzgartiramiz

```js title="script.js"
title.textContent = "Hafta uchun vazifalar roʻyxati";
```

`textContent` element matnini xavfsiz va tez oʻzgartiradi. Yana `innerHTML` ham bor — u HTML kodni oʻz holicha qoʻyadi. Undan ehtiyotkorlik bilan foydalanish kerak: agar u yerga foydalanuvchi kiritgan matnni qoʻysangiz, sahifaga begona skript tushib qolishi mumkin.

:::warning Ehtiyot boʻling
Agar `querySelector` elementni topmasa, u `null` qaytaradi, keyingi satr esa «Cannot read properties of null» xatosi bilan ishdan chiqadi. Selektor HTMLga mos kelishini va skript `body` oxirida ulanganligini tekshiring.
:::

### Atributlarni oʻzgartiramiz

```js title="script.js"
hint.setAttribute("hidden", "");           // elementni yashirish
hint.removeAttribute("hidden");            // yana koʻrsatish
console.log(hint.hasAttribute("hidden"));  // false
```

`setAttribute` atribut qoʻshadi yoki oʻzgartiradi, `getAttribute` uni oʻqiydi, `removeAttribute` oʻchiradi. Tez-tez ishlatiladigan atributlarni toʻgʻridan-toʻgʻri ham oʻzgartirish mumkin: `link.href`, `img.src`, `input.value`.

### Elementlarni yaratamiz va oʻchiramiz

```js title="script.js"
const list = document.querySelector("#list");
const item = document.createElement("li"); // element yaratish

item.textContent = "Gullarni sugʻorish";
item.classList.add("task");
list.append(item);                         // roʻyxat oxiriga qoʻshish
item.remove();                             // oʻchirish
```

`createElement` elementni faqat xotirada yaratadi. U sahifada paydo boʻlishi uchun uni mavjud elementga qoʻshish kerak, masalan `append` orqali.

### Classlar: classList

```js title="script.js"
item.classList.add("done");                    // class qoʻshish
item.classList.remove("done");                 // classni olib tashlash
item.classList.toggle("done");                 // yoʻq boʻlsa — qoʻshish, bor boʻlsa — olib tashlash
console.log(item.classList.contains("done"));  // false
```

JavaScript elementlarni oʻzi boʻyamaydi: u class qoʻyadi, CSS esa bu class qanday koʻrinishini hal qiladi. Bunday ajratish kodni tushunarli saqlaydi.

## Amaliyot

Massivdagi vazifalarni sahifaga chiqaramiz, bajarilganlarini esa class bilan belgilaymiz.

1. Loyiha papkasini uchta fayl bilan yarating: `index.html`, `style.css` va `script.js`. Razmetka:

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
  <p id="hint" hidden>Hozircha vazifalar yoʻq</p>
  <ul id="list" class="list"></ul>
  <script src="script.js"></script>
</body>
</html>
```

2. Stillar:

```css title="style.css"
body {
  font-family: Arial, sans-serif;
  max-width: 480px;
  margin: 40px auto;
  padding: 0 16px;
}

.list {
  list-style: none;
  padding: 0;
}

.task {
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin-bottom: 8px;
}

.task.done {
  color: #999;
  text-decoration: line-through;
}
```

3. `script.js` faylini yozing: elementlarni toping, sarlavhani oʻzgartiring va vazifalarni massivdan chiqaring. Har bir vazifa — matn va «bajarilgan» belgisidan iborat ichki massiv. `id="hint"` boʻlgan koʻrsatma faqat vazifalar yoʻq boʻlsa koʻrinadi.

```js title="script.js"
const tasks = [
  ["Darslarni bajarish", true],
  ["Gullarni sugʻorish", false],
  ["Kitob oʻqish", false]
];
const title = document.querySelector(".title");
const hint = document.querySelector("#hint");
const list = document.querySelector("#list");

title.textContent = "Hafta uchun vazifalar roʻyxati";

function createTask(text, done) {
  const item = document.createElement("li");
  item.className = done ? "task done" : "task";
  item.textContent = text;
  return item;
}

for (const task of tasks) {
  list.append(createTask(task[0], task[1]));
}

if (tasks.length === 0) {
  hint.removeAttribute("hidden");
} else {
  hint.setAttribute("hidden", "");
}
```

4. Saqlang va `index.html` ni brauzerda oching: sahifada uchta vazifadan iborat roʻyxat, birinchisi chizib oʻtilgan. Soʻng konsolda tajriba qiling: `document.querySelector(".task").remove()` birinchi vazifani oʻchiradi, `document.querySelector("#hint").removeAttribute("hidden")` esa koʻrsatmani koʻrsatadi.
5. Massivdan barcha vazifalarni oʻchirib tashlang, `[]` qoldiring va sahifani yangilang — «Hozircha vazifalar yoʻq» degan koʻrsatma oʻzi paydo boʻladi. Vazifalarni qaytaring.

## Oʻz-oʻzini tekshirish

- [ ] Men `querySelector` va `querySelectorAll` orqali elementlarni topaman va ular uchun CSS-selektorlar yozaman.
- [ ] Men matnni `textContent`, atributlarni esa `setAttribute` orqali oʻzgartiraman.
- [ ] Men elementni `createElement` orqali yarataman, `append` orqali qoʻshaman va `remove` orqali oʻchiraman.
- [ ] Men classlarni `classList` orqali boshqaraman.
- [ ] Mening sahifamda vazifalar roʻyxati paydo boʻldi, bajarilgan vazifalar chizib oʻtilgan.
