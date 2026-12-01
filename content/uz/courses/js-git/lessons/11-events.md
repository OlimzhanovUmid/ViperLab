---
title: "Hodisalar: addEventListener, kliklar, klaviatura va event obyekti"
duration: 45
summary: "Sahifani foydalanuvchiga javob berishni oʻrgatamiz: addEventListener orqali hodisalarga obuna boʻlamiz, kliklar va klavish bosishlarni qayta ishlaymiz, event obyektini va delegatsiyani koʻrib chiqamiz."
tags: [javascript, hodisalar, event, delegatsiya]
resources:
  - type: docs
    title: "MDNdagi addEventListener"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener"
    lang: en
    note: "Metodning sintaksisi va maqola boshidagi misollar jadvali."
  - type: tutorial
    title: "Brauzerning standart harakatlari"
    url: "https://learn.javascript.ru/default-browser-action"
    lang: ru
    note: "preventDefault haqidagi boʻlim: forma yuborishni va havola orqali oʻtishni qanday bekor qilish mumkin."
  - type: tutorial
    title: "Hodisalarni delegatsiya qilish"
    url: "https://learn.javascript.ru/event-delegation"
    lang: ru
    note: "Dastlabki boʻlimlar yetarli: nima uchun bitta ishlovchini umumiy ota elementga bogʻlash kerak."
---

Vazifalar roʻyxati allaqachon sahifada paydo boʻladi, lekin u bilan hech narsa qilib boʻlmaydi: na yangi vazifa qoʻshish, na uni belgilash mumkin. Bugun sahifa foydalanuvchini eshitishni boshlaydi. Siz kliklar va klavish bosishlarni ushlashni, roʻyxatga vazifa qoʻshishni va ularni oʻchirishni oʻrganasiz.

## Nazariya

### Hodisa nima

Hodisa — bu brauzerdan keladigan signal: «klik qilishdi», «klavish bosildi», «matn kiritildi», «forma yuborildi». JavaScript signalga obuna boʻlib, u kelganda funksiyani bajarishi mumkin. Bunday funksiya hodisa ishlovchisi deb ataladi.

### addEventListener

`index.html` ga `<button id="button" type="button">Meni bosing</button>` tugmasini qoʻshing va unga ishlovchi ulang.

```js title="script.js"
const button = document.querySelector("#button");

function handleClick() {
  console.log("Klik!");
}

button.addEventListener("click", handleClick);
```

Birinchi argument — hodisa nomi, ikkinchisi — ishlovchi funksiya. Eʼtibor bering: `handleClick` dan keyin qavslar yoʻq — biz funksiyani chaqhirmaymiz, balki uni brauzerga uzatamiz.

### event obyekti

Brauzer ishlovchiga hodisa obyektini uzatadi — odatda uni `event` deb atashadi. Unda boʻlib oʻtgan hamma narsa joylashgan.

```js title="script.js"
button.addEventListener("click", (event) => {
  console.log(event.type);   // click
  console.log(event.target); // bosilgan tugma
});
```

`event.target` — hodisa yuz bergan element. `event.type` — hodisa nomi. Klaviatura hodisalarida `event.key` bor — bosilgan klavishning nomi.

### Klaviatura va kiritish

```js title="script.js"
const input = document.querySelector("#input");

input.addEventListener("keydown", (event) => {
  console.log("Bosilgan klavish: " + event.key);
});

input.addEventListener("input", () => {
  console.log("Hozir maydonda: " + input.value);
});
```

`keydown` klavish bosilganda ishlaydi, `input` — maydondagi matn har oʻzgarganda. Maydon matni `value` xususiyatida saqlanadi.

### Standart harakat va preventDefault

Baʼzi elementlarning oʻrnatilgan xatti-harakati bor: havolaga klik manzilni ochadi, formadagi «Yuborish» tugmasi sahifani qayta yuklaydi. `event.preventDefault()` bu xatti-harakatni bekor qiladi.

```js title="script.js"
const link = document.querySelector("#clear");

link.addEventListener("click", (event) => {
  event.preventDefault();
  console.log("Havola ishlamaydi");
});
```

:::warning Ehtiyot boʻling
Agar formaning `submit` ishlovchisi `preventDefault` ni chaqhirmasa, sahifa qayta yuklanadi va siz sahifaga qoʻshgan hamma narsa yoʻqoladi. Bu formalarda yangi boshlovchilarning eng koʻp uchraydigan xatosi.
:::

### Hodisalarni delegatsiya qilish: umumiy koʻrinish

Ishlovchini har bir elementga emas, balki umumiy ota elementga bogʻlash mumkin. Hodisa daraxt boʻylab yuqoriga «koʻtariladi» va ota element har qanday bola elementga qilingan klik haqida bilib oladi. Aynan qaysi bosilgani — `event.target` aytib beradi.

```js title="script.js"
const list = document.querySelector("#list");

list.addEventListener("click", (event) => {
  if (event.target.classList.contains("task-title")) {
    event.target.classList.toggle("done");
  }
});
```

Bunday usul delegatsiya deb ataladi. U har bir yangi elementga ishlovchi bogʻlash zaruratidan qutqaradi — keyingi darsda uni qoʻllaymiz.

:::tip Maslahat
Agar ishlovchi bitta joyda kerak boʻlsa, strelkali funksiyani toʻgʻridan-toʻgʻri `addEventListener` ichida yozing. Agar bir nechta joyda kerak boʻlsa — funksiyani nom bilan eʼlon qiling va uni uzating.
:::

## Amaliyot

Vazifalar roʻyxatini jonlantiramiz: forma vazifa qoʻshadi, matnga klik uni belgilaydi, tugma esa olib tashlaydi.

1. `index.html` mazmunini almashtiring: kiritish maydoni va vazifalar hisoblagichi bilan forma qoʻshing.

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
  <p id="count" class="counter">Vazifalar: 0</p>
  <ul id="list" class="list"></ul>
  <script src="script.js"></script>
</body>
</html>
```

2. Oʻtgan darsdagi `style.css` faylining oxiriga qoʻshing:

```css title="style.css"
.form {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.form input {
  flex: 1;
  padding: 8px;
}

.task {
  display: flex;
  align-items: center;
  gap: 12px;
}

.task-title {
  flex: 1;
  cursor: pointer;
}
```

3. `script.js` ni almashtiring. Birinchi qism — elementlarni qidirish va hisoblagichni yangilovchi funksiya: `list.children` — bu roʻyxatning bola elementlari kolleksiyasi.

```js title="script.js"
const form = document.querySelector("#form");
const input = document.querySelector("#input");
const list = document.querySelector("#list");
const count = document.querySelector("#count");

function updateCount() {
  count.textContent = "Vazifalar: " + list.children.length;
}
```

4. Ikkinchi qism — vazifa qoʻshish funksiyasi. U element yaratadi va darhol uning qismlariga ishlovchilarni bogʻlaydi.

```js title="script.js"
function addTask(text) {
  const item = document.createElement("li");
  item.className = "task";

  const title = document.createElement("span");
  title.className = "task-title";
  title.textContent = text;
  title.addEventListener("click", () => {
    item.classList.toggle("done");
  });

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.textContent = "Oʻchirish";
  removeButton.addEventListener("click", () => {
    item.remove();
    updateCount();
  });

  item.append(title, removeButton);
  list.append(item);
  updateCount();
}
```

5. Uchinchi qism — forma va klaviaturani qayta ishlash. Forma ichidagi maydonda Enter oʻzi `submit` ni chaqiradi, alohida ishlovchi kerak emas. `input.focus()` kursorni maydonga qaytaradi.

```js title="script.js"
const initialTasks = ["Darslarni bajarish", "Gullarni sugʻorish"];

for (const text of initialTasks) {
  addTask(text);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (text === "") {
    return;
  }
  addTask(text);
  input.value = "";
  input.focus();
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    input.value = "";
    input.focus();
  }
});
```

6. Saqlang va tekshiring: sahifada ikkita vazifa. Yangisini kiriting va Enter ni bosing — u qoʻshiladi, sahifa esa qayta yuklanmaydi. Vazifa matniga klik qiling — u chizib oʻtiladi. «Oʻchirish» ni bosing — vazifa yoʻqoladi, hisoblagich yangilanadi.

## Oʻz-oʻzini tekshirish

- [ ] Men `addEventListener` orqali hodisaga obuna boʻlaman va funksiyani qavslarsiz uzataman.
- [ ] Men `event.target` va `event.key` dan foydalanaman.
- [ ] Men `preventDefault` orqali brauzerning standart harakatini bekor qilaman.
- [ ] Men nima uchun ishlovchini umumiy ota elementga bogʻlash kerakligini tushuntiraman.
- [ ] Mening vazifalar roʻyxatimda vazifalar qoʻshiladi, chizib oʻtiladi va oʻchiriladi.
