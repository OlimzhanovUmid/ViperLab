---
title: "Asinxronlik: setTimeout, Promise, fetch va async/await"
duration: 45
summary: "JavaScript nima uchun kutmasligini tushunamiz: taymerlar, Promise, fetch orqali serverga soʻrovlar va xatolarni qayta ishlash bilan qulay async va await yozuvi."
tags: [javascript, asinxronlik, promise, fetch]
resources:
  - type: tutorial
    title: "Promise"
    url: "https://learn.javascript.ru/promise-basics"
    lang: ru
    note: "Promise nima ekanligi, uning holatlari va then hamda catch metodlari haqida oʻqing."
  - type: tutorial
    title: "Async/await"
    url: "https://learn.javascript.ru/async-await"
    lang: ru
    note: "async, await va try hamda catch orqali xatolarni qayta ishlash haqidagi boʻlimlar."
  - type: tutorial
    title: "Fetch"
    url: "https://learn.javascript.ru/fetch"
    lang: ru
    note: "Dastlabki boʻlimlar: fetchning asosiy sintaksisi, response.okni tekshirish va JSONni oʻqish."
  - type: docs
    title: "MDNdagi Using the Fetch API"
    url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch"
    lang: en
    note: "Javob statusini tekshirish va tarmoq xatolarini qayta ishlash haqidagi boʻlimlar."
---

Vazifalar roʻyxatidagi «Qoʻshish» tugmasi bir zumda ishlaydi, serverga soʻrov esa yoʻq: javob soniyalar davom etishi mumkin. Agar JavaScript shunchaki kutganida, sahifa qotib qolardi. Bugun til uzoq operatsiyalar bilan qanday ishlashini tushunib olamiz va sahifaga internetdan haqiqiy maʼlumotlarni yuklaymiz.

## Nazariya

### Asinxronlik nima uchun kerak

JavaScript kodni satrma-satr bajaradi va kutishni yoqtirmaydi. Uzoq operatsiyalarni — taymer, fayl yuklash, serverga soʻrov — u ishga tushirib davom etib ketadi, natijani esa keyinroq callback funksiya orqali oladi.

### setTimeout

```js title="script.js"
console.log("Boshlanish");

setTimeout(() => {
  console.log("2 soniya oʻtdi");
}, 2000);

console.log("Tugadi");
// Tartib: Boshlanish, Tugadi, 2 soniya oʻtdi
```

`setTimeout` funksiya va millisekundlardagi kechikishni qabul qiladi. «Tugadi» satri avval chop etiladi — JavaScript taymerni kutmaydi.

### Promise

Promise — bu obyekt-vaʼda: natija keyinroq paydo boʻladi. U quyidagi holatlardan birida boʻladi: kutish, bajarilgan yoki rad etilgan. Natija `then` orqali, xato esa `catch` orqali olinadi.

```js title="script.js"
const wait = new Promise((resolve, reject) => {
  setTimeout(() => resolve("Tayyor"), 1000);
});

wait
  .then((result) => console.log(result))
  .catch((error) => console.log(error.message));
```

Promise ichida ikkita funksiya bor: `resolve(value)` — «hammasi chiqdi, mana natija», `reject(error)` — «bir narsa notoʻgʻri ketdi».

### fetch

`fetch` maʼlumotlarni manzil boʻyicha yuklaydi va Promise qaytaradi. JSONPlaceholder ommaviy servisi test maʼlumotlarini beradi — masalan, foydalanuvchilar roʻyxati.

```js title="script.js"
fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  .then((users) => console.log(users))
  .catch((error) => console.log(error.message));
```

`response.json()` javobni oʻqiydi va uni obyekt yoki massivga aylantiradi. Bu ham Promise, shuning uchun chaqiruvni keyingi `then` ga qoʻyishadi.

### async va await

`then` bilan yozuv tezda hajmdan oshib ketadi. `async` va `await` kalit soʻzlari asinxron kodni oddiy kabi yozish imkonini beradi.

```js title="script.js"
async function loadUsers() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await response.json();
  console.log(users);
}
```

`async` `function` dan oldin qoʻyiladi, `await` — kutish kerak boʻlgan Promise dan oldin. Bunday funksiya ichida kod natijani kutadi, sahifa esa ishlashda davom etadi.

### Xatolar: try, catch, finally

```js title="script.js"
async function loadUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
      throw new Error("Server javob berdi: " + response.status);
    }
    const users = await response.json();
    console.log("Foydalanuvchilar: " + users.length);
  } catch (error) {
    console.log("Boʻlmadi: " + error.message);
  } finally {
    console.log("Soʻrov yakunlandi");
  }
}
```

`try` — «sinab koʻramiz», `catch` — «agar bir narsa notoʻgʻri ketsa», `finally` har doim bajariladi. `throw new Error` xatoni qoʻlda yaratadi.

:::note Eslab qoling
`fetch` 404 javobini ham muvaffaqiyatli deb hisoblaydi — Promise bajariladi, faqat maʼlumotlarda xato xabari boʻladi. Shuning uchun statusni oʻzlari `response.ok` orqali tekshiradilar va `throw` orqali xato yaratadilar.
:::

## Amaliyot

JSONPlaceholderdan foydalanuvchilar roʻyxatini yuklab, uni kartalar koʻrinishida koʻrsatamiz.

1. Loyiha papkasini uchta fayl bilan yarating. Razmetka:

```html title="index.html"
<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Foydalanuvchilar</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Foydalanuvchilar</h1>
  <button id="load" type="button">Yuklash</button>
  <p id="status" class="status"></p>
  <ul id="users" class="users"></ul>
  <script src="script.js"></script>
</body>
</html>
```

2. Stillar:

```css title="style.css"
body {
  font-family: Arial, sans-serif;
  max-width: 560px;
  margin: 40px auto;
  padding: 0 16px;
}

.status {
  min-height: 24px;
  color: #666;
}

.users {
  list-style: none;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.user {
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
}

.user h2 {
  margin: 0 0 4px;
  font-size: 16px;
}
```

3. `script.js` ning birinchi qismi — servis manzili, elementlar va kartalarni chizuvchi funksiya.

```js title="script.js"
const API_URL = "https://jsonplaceholder.typicode.com/users";

const loadButton = document.querySelector("#load");
const statusText = document.querySelector("#status");
const usersList = document.querySelector("#users");

function renderUsers(users) {
  usersList.innerHTML = "";

  users.forEach((user) => {
    const item = document.createElement("li");
    item.className = "user";

    const name = document.createElement("h2");
    name.textContent = user.name;

    const email = document.createElement("p");
    email.textContent = user.email;

    const city = document.createElement("p");
    city.textContent = `Shahar: ${user.address.city}`;

    item.append(name, email, city);
    usersList.append(item);
  });
}
```

4. Ikkinchi qism — asinxron yuklash. Tugma soʻrov davomida bloklanadi, `finally` esa uni ishga qaytaradi.

```js title="script.js"
async function loadUsers() {
  loadButton.disabled = true;
  statusText.textContent = "Yuklanmoqda...";

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error("server javob berdi " + response.status);
    }
    const users = await response.json();
    renderUsers(users);
    statusText.textContent = "Yuklangan foydalanuvchilar: " + users.length;
  } catch (error) {
    statusText.textContent = "Yuklab boʻlmadi: " + error.message;
  } finally {
    loadButton.disabled = false;
  }
}

loadButton.addEventListener("click", loadUsers);
```

5. Saqlang va «Yuklash» ni bosing: oʻnta karta paydo boʻladi. Soʻng internetni oʻchiring va yana bosing — xato xabarini koʻrasiz, sahifa esa ishlashda davom etadi.
6. Fayl boshiga kechikish funksiyasini qoʻshing, `loadUsers` ichiga `fetch` dan oldin esa `await delay(1500);` satrini. Endi «Yuklanmoqda...» yozuvi bir yarim soniya koʻrinadi.

```js title="script.js"
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
```

## Oʻz-oʻzini tekshirish

- [ ] Men `setTimeout` dan keyingi kod nima uchun taymerdan avval bajarilishini tushuntiraman.
- [ ] Men Promise bilan `then` va `catch` dan foydalanaman.
- [ ] Men `fetch` orqali soʻrov yasayman, `response.ok` ni tekshiraman va javobni `json()` orqali oʻqiyman.
- [ ] Men `await` bilan async-funksiya yozaman va xatolarni `try` va `catch` orqali qayta ishlayman.
- [ ] Mening sahifamda foydalanuvchilar roʻyxati yuklanadi, xato boʻlsa esa tushunarli xabar chiqadi.
