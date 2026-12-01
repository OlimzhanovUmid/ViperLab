---
title: "Shartlar: if, else, ternar operator va switch"
duration: 35
summary: "Dasturni qaror qabul qilishni oʻrgatamiz: if va else tarmoqlanishi, qisqa ternar operator va switch orqali qiymat boʻyicha tanlov."
tags: [javascript, shartlar, if, switch]
resources:
  - type: tutorial
    title: "Shartli tarmoqlanish: if va ternar operator"
    url: "https://learn.javascript.ru/ifelse"
    lang: ru
    note: "if, else va else if orqali bir nechta shart haqidagi boʻlimlarni oʻqing — vazifalar blokigacha."
  - type: tutorial
    title: "Brauzerda debug qilish"
    url: "https://learn.javascript.ru/debugging-chrome"
    lang: ru
    note: "Toʻxtash nuqtalari haqidagi boʻlim: u bilan dasturning qaysi tarmoqqa kirgani koʻrinadi."
---

Hozirgacha dastur barcha satrlarni ketma-ket, birin-ketin bajardi. Lekin haqiqiy sahifalar vaziyatga javob beradi: kunduzi bittasini koʻrsatadi, tunida boshqasini; voyaga yetganlarga — bittasini, bolalarga — boshqasini. Shartlar kodni faqat biror narsa sodir boʻlganda bajarishga imkon beradi. Bugun sizning sahifangiz birinchi marta nima koʻrsatishni oʻzi hal qiladi.

## Nazariya

### if va else

```js title="Konsol"
const age = 14;

if (age >= 18) {
  console.log("Kirish ochiq");
} else {
  console.log("Faqat ota-onalar bilan");
}
```

Qavslar ichida — shart. Agar u rost boʻlsa, `if` dan keyingi jingalak qavslardagi blok bajariladi. Agar rost boʻlmasa — `else` dan keyingi blok. `else` ni tashlab ketish mumkin, unda notoʻgʻri shartda hech narsa sodir boʻlmaydi. Agar ichida bitta satr boʻlsa, jingalak qavslarni qoʻymaslik mumkin, lekin ularni doim yozgan maʼqul: shunday qilib har bir tarmoq qaerdan boshlanib, qaerda tugashini koʻrish mumkin.

### Bir nechta variant: else if

```js title="Konsol"
const hour = 21;

if (hour < 6) {
  console.log("Xayrli tun");
} else if (hour < 12) {
  console.log("Xayrli tong");
} else if (hour < 18) {
  console.log("Xayrli kun");
} else {
  console.log("Xayrli kech");
}
```

Shartlar yuqoridan pastga tekshiriladi, mos kelgan birinchisi bajariladi, qolganlari oʻtkazib yuboriladi. Shuning uchun tartib muhim: xususiydan umumiyga. Tarmoq ichida `let` yoki `const` orqali eʼlon qilingan oʻzgaruvchi faqat shu tarmoq ichida koʻrinadi — funksiya ichidagi oʻzgaruvchi kabi.

### Nima rost hisoblanadi

`if` ifodani `true` yoki `false` ga aylantiradi. Yolgʻon hisoblanadigan qiymatlar: `false`, `0`, boʻsh satr `""`, `null`, `undefined` va `NaN`. Qolgan hamma narsa — rost, `"0"` satri va hatto boʻsh massiv ham. Shuning uchun `if (text !== "")` oʻrniga koʻpincha qisqaroq — `if (text)` deb yoziladi: boʻsh satr yolgʻondir.

:::warning Ehtiyot boʻling
Bitta `=` belgisi qiymat beradi, taqqoslamaydi: `if (age = 14)` — bu sezish qiyin boʻlgan xato. Taqqoslash uchun doim `===` qoʻying.
:::

:::tip Maslahat
Har bir tarmoqni tekshirish uchun kechani kutish shart emas. Vaqtincha shartga kerakli sonni qoʻying, natijani koʻring, soʻng kodni avvalgi holatiga qaytaring.
:::

### Ternar operator

Ikkita qiymatdan bittasini tanlash kerak boʻlganda qisqa yozuv bor.

```js title="Konsol"
const age = 14;
const status = age >= 18 ? "voyaga yetgan" : "bola";

console.log(status); // bola
```

Shunday oʻqiladi: «shart `?` rost boʻlsa qiymat `:` yolgʻon boʻlsa qiymat». Agar tarmoqlar murakkab boʻlsa, oddiy `if` ni yozing.

### switch

Bitta qiymat bir nechta variant bilan taqqoslanganda `switch` qulay.

```js title="Konsol"
const day = 0; // getDay() metodidagidek: 0 — yakshanba

switch (day) {
  case 0:
  case 6:
    console.log("Dam olish kuni");
    break;
  case 1:
    console.log("Dushanba, ogʻir kun");
    break;
  default:
    console.log("Oddiy kun");
}
```

`switch` qiymatni qatʼiy taqqoslaydi, turlarni aylantirmasdan. `break` bajarilishni toʻxtatadi: usiz kod keyingi `case` ga «tushib ketadi». `break` siz boʻsh `case` bundan ataylab foydalanadi — shunday qilib `0` va `6` umumiy kodni boʻlishadi. Agar hech narsa mos kelmasa, `default` ishlaydi.

## Amaliyot

Kun vaqtiga qarab salomlaydigan va hafta kunini aytadigan dastur yasaymiz.

1. `script.js` ni oching va hamma narsani olib tashlang. Joriy vaqtni oling: `new Date()` sana va vaqt bilan obyekt yaratadi, `getHours()` 0 dan 23 gacha soatni qaytaradi, `getDay()` esa hafta kuni raqamini.
2. Birinchi qismini yozing: `if` orqali salomlashish va ternar operator orqali dam olish kunini aniqlash.

```js title="script.js"
const now = new Date();
const hour = now.getHours();
const day = now.getDay(); // 0 — yakshanba, 6 — shanba

let greeting;

if (hour < 6) {
  greeting = "Xayrli tun";
} else if (hour < 12) {
  greeting = "Xayrli tong";
} else if (hour < 18) {
  greeting = "Xayrli kun";
} else {
  greeting = "Xayrli kech";
}

console.log(greeting + "! Hozir " + hour + ":00");

const isWeekend = day === 0 || day === 6;
console.log("Bugun " + (isWeekend ? "dam olish kuni" : "ish kuni"));
```

3. Fayl oxiriga ikkinchi qismni qoʻshing: `switch` orqali kun nomi.

```js title="script.js"
let dayName;

switch (day) {
  case 0:
    dayName = "yakshanba";
    break;
  case 1:
    dayName = "dushanba";
    break;
  case 2:
    dayName = "seshanba";
    break;
  case 3:
    dayName = "chorshanba";
    break;
  case 4:
    dayName = "payshanba";
    break;
  case 5:
    dayName = "juma";
    break;
  default:
    dayName = "shanba";
}

console.log("Hafta kuni: " + dayName);
```

4. Saqlang va sahifani yangilang: konsolda uch satr paydo boʻladi. Barcha tarmoqlarni tekshirish uchun `now.getHours()` ni vaqtincha 3, 10, 15 va 21 sonlari bilan almashtiring.

## Oʻz-oʻzini tekshirish

- [ ] Men `if`, `else if`, `else` tarmoqlanishini yozaman va shartlarni xususiydan umumiyga qoʻyaman.
- [ ] Men `if` va ternar operator oʻrtasida tanlov qilaman.
- [ ] Men `switch` ni `break` va `default` bilan ishlataman.
- [ ] Mening dasturim kun vaqtiga qarab salomlaydi va hafta kunini aytadi.
