---
title: "Sikllar: for, while, do while, break va continue"
duration: 35
summary: "Dasturni harakatlarni takrorlashni oʻrgatamiz: for, while va do while sikllari, shuningdek break orqali erta chiqish va continue orqali qadamni oʻtkazib yuborish."
tags: [javascript, sikllar, for, while]
resources:
  - type: tutorial
    title: "while va for sikllari"
    url: "https://learn.javascript.ru/while-for"
    lang: ru
    note: "Metkalar haqidagi boʻlimgacha oʻqing: while, do while, for, break va continue haqidagi qismlar."
  - type: tutorial
    title: "Brauzerda debug qilish"
    url: "https://learn.javascript.ru/debugging-chrome"
    lang: ru
    note: "Siklni debuggerda qadamma-qadam oʻtishga va hisoblagichni kuzatishga harakat qiling."
---

Besh satr chiqarish besh ta `console.log` buyrugʻi bilan mumkin, lekin yuzta satr-chi? Kodni nusxalash — yomon yoʻl. Sikllar kodni takrorlarsiz koʻp marta bajarishga imkon beradi. Bu JavaScriptdagi eng koʻp ishlatiladigan vositalardan biri: ishlarni, satr belgilarini, jadval satrlarini birma-bir oʻtish.

## Nazariya

### for

`for` sikli necha marta takrorlash kerakligi maʼlum boʻlganda ishlatiladi.

```js title="Konsol"
for (let i = 1; i <= 5; i++) {
  console.log("Ish raqami " + i);
}
```

Qavslar ichida `;` bilan ajratilgan uch qism bor. `let i = 1` sikldan oldin bir marta bajariladi. `i <= 5` — shart, u har bir qadamdan oldin tekshiriladi. `i++` har qadamdan keyin bajariladi. `i` oʻzgaruvchisi hisoblagich deb ataladi.

Hisoblagich birdan boshlanishi va oʻsishi shart emas. `for (let i = 10; i > 0; i--)` yozuvi teskari sanaydi, qadam esa istalgancha boʻlishi mumkin: `i += 3`.

### while

`while` qadamlar soni oldindan nomaʼlum boʻlganda qulay.

```js title="Konsol"
let energy = 100;

while (energy > 0) {
  console.log("Energiya: " + energy);
  energy -= 30;
}
```

Sikl toʻrt marta bajariladi: energiya 100, 70, 40, 10, soʻng shart yolgʻon boʻladi va sikl toʻxtaydi.

:::warning Ehtiyot boʻling
Agar shart hech qachon yolgʻon boʻlmasa, sikl cheksiz boʻlib qoladi va brauzer varagʻi osilib qoladi. Shartdagi qiymat sikl ichida oʻzgarishini kuzatib boring.
:::

### do while

```js title="Konsol"
let dice = 0;

do {
  dice = Math.floor(Math.random() * 6) + 1;
  console.log("Tushdi: " + dice);
} while (dice !== 6);
```

`do while` tanani kamida bir marta bajaradi: shart keyin tekshiriladi, oldin emas. Bu yerda «zar» olti tushguncha tashlanadi. `Math.random()` 0 dan 1 gacha tasodifiy kasr son beradi, `Math.floor` esa uni pastga qarab yaxlitlaydi — ular haqida batafsil 9-darsda. Bunday sikl kam kerak boʻladi, lekin amal birinchi tekshiruvdan oldin bajarilishi kerak boʻlganda uning oʻrnini bosmaydi.

### break va continue

`break` siklni toʻliq toʻxtatadi, `continue` joriy qadamni oʻtkazib yuboradi va keyingisiga oʻtadi.

```js title="Konsol"
for (let i = 1; i <= 10; i++) {
  if (i === 5) {
    break;
  }
  console.log(i); // 1, 2, 3, 4
}

for (let i = 1; i <= 5; i++) {
  if (i % 2 === 0) {
    continue;
  }
  console.log(i); // 1, 3, 5
}
```

### Ichma-ich sikllar

Siklni boshqa sikl ichiga qoʻyish mumkin. Tashqi sikl satrlarni, ichki sikl satrdagi belgilarni birma-bir oʻtadi.

```js title="Konsol"
for (let row = 1; row <= 3; row++) {
  let line = "";
  for (let column = 1; column <= row; column++) {
    line += "*";
  }
  console.log(line);
}
// *
// **
// ***
```

:::tip Maslahat
Agar sikl ichida satr yoki yigʻindi yigʻish kerak boʻlsa, sikldan oldin oʻzgaruvchi oching va ichida uni `+=` orqali toʻldiring. Sikldan keyin unda tayyor natija boʻladi.
:::

:::definition Atama
Iteratsiya — siklning bitta qadami, tananing bitta bajarilishi. Besh iteratsiya tananing besh marta bajarilganini anglatadi.
:::

## Amaliyot

Piramida chizamiz, sonlarni oʻtkazib yuborib chiqaramiz va olti tushguncha zar tashlashlarni sanaymiz.

1. `script.js` ni oching va hamma narsani olib tashlang.
2. Piramida chizing: birinchi satrda bitta yulduzcha, har bir keyingisida bittadan koʻp. Balandlikni `rows` oʻzgaruvchisi bilan belgilang.
3. 1 dan 20 gacha sonlarni uchga boʻlinadiganlarni oʻtkazib yuborib chiqaring va 15 dan keyin toʻxtang. Soʻng olti tushguncha zar tashlang.
4. Yakuniy `script.js` toʻliq:

```js title="script.js"
const rows = 6;

for (let row = 1; row <= rows; row++) {
  let line = "";
  for (let column = 1; column <= row; column++) {
    line += "* ";
  }
  console.log(line);
}

for (let number = 1; number <= 20; number++) {
  if (number % 3 === 0) {
    continue;
  }
  if (number > 15) {
    break;
  }
  console.log(number);
}

let attempts = 0;
let dice = 0;

while (dice !== 6) {
  dice = Math.floor(Math.random() * 6) + 1;
  attempts++;
}

console.log("Olti soni " + attempts + "-urinishda tushdi");
```

5. `const rows = 6` satridagi sonni `12` ga oʻzgartiring va sahifani yangilang: piramida siklda birorta ham tuzatishsiz oʻsadi.

## Oʻz-oʻzini tekshirish

- [ ] Men `for` sarlavhasining uch qismini tushuntiraman va qadamlar soni nomaʼlum boʻlganda `while` ni tanlayman.
- [ ] Men `break` va `continue` dan foydalanaman.
- [ ] Men ichma-ich siklda natijani toʻplovchi oʻzgaruvchi orqali yigʻaman.
- [ ] Mening konsolimda piramida chiziladi va olti tushguncha zar tashlashlar soni hisoblanadi.
