---
title: "Oʻzgaruvchilar va maʼlumot turlari: let, const va typeof"
duration: 30
summary: "Maʼlumotlarni oʻzgaruvchilarda saqlashni, satrlar, sonlar, mantiqiy qiymatlar, null va undefined ni ajrata olishni hamda bitta turdagi qiymatni boshqa turga aylantirishni oʻrganamiz."
tags: [javascript, oʻzgaruvchilar, maʼlumot turlari, typeof]
resources:
  - type: tutorial
    title: "learn.javascript.ru saytidagi oʻzgaruvchilar"
    url: "https://learn.javascript.ru/variables"
    lang: ru
    note: "const, let va oʻzgaruvchilarga nom berish qoidalari haqidagi boʻlimlarni oʻqing."
  - type: tutorial
    title: "learn.javascript.ru saytidagi maʼlumot turlari"
    url: "https://learn.javascript.ru/types"
    lang: ru
    note: "null undefined dan nimasi bilan farq qilishini va typeof null nega object qaytarishini aniqlang."
  - type: tutorial
    title: "Sakkizta maʼlumot turi va typeof operatori"
    url: "https://learn.javascript.ru/types-intro"
    lang: ru
    note: "Barcha turlarning shpargalka sifatidagi koʻrib chiqilishi: obyektlar haqidagi boʻlimni hozircha oʻtkazib yuborish mumkin."
---

Birinchi darsda siz skriptni sahifaga uladingiz va konsolda birinchi satrni chop etdingiz. Lekin kod ichiga yozib qoʻyilgan matn — bu faqat boshlanish: haqiqiy dastur maʼlumotlarni saqlaydi va ular bilan ishlaydi. Oʻzgaruvchilar — yozuvi bor qutilar, ularning ichida JavaScript tashrif buyuruvchining ismini, oʻyinning hisobini yoki ishlar roʻyxatini saqlaydi. Bugun biz shunday qutilar ochamiz va ularga nima solish mumkinligini aniqlaymiz.

## Nazariya

### Oʻzgaruvchilar nima uchun kerak

Tasavvur qiling, «Anya» ismi kodda oʻn marta uchraydi. Agar ism oʻzgarsa, oʻn ta joyni tuzatishga toʻgʻri keladi. Oʻzgaruvchi muammoni hal qiladi: qiymat bitta joyda saqlanadi, qolgan kodda esa siz unga nom orqali murojaat qilasiz.

### let va const

Oʻzgaruvchini eʼlon qilishning ikki usuli bor.

```js title="script.js"
let age = 14;       // qiymatni oʻzgartirish mumkin
const name = "Anya"; // qiymatni oʻzgartirish mumkin emas

age = 15;           // hamma narsa joyida
```

`=` belgisining chap tomonida — nom, oʻng tomonida — qiymat. Agar `name = "Olya"` deb yozishga urinsangiz, konsol xato koʻrsatadi: `const` ga qayta qiymat berish mumkin emas.

:::tip Maslahat
Standart holatda oʻzgaruvchilarni `const` orqali eʼlon qiling. Agar qiymatni oʻzgartirish kerak boʻlsa — `let` ga almashtiring. Shunday qilib, siz muhim maʼlumotlarni tasodifan qayta yozib yuburmaysiz.
:::

Nomlar lotin yozuvida camelCase uslubida beriladi: `userName`, `totalPrice`. Nom harf, `$` yoki `_` bilan boshlanishi kerak va `let`, `class` yoki `return` kabi zaxiralangan soʻzlar bilan bir xil boʻlmasligi kerak.

### Beshta asosiy tur

Har bir qiymatning turi bor. Bugun besh tasi kerak.

```js title="script.js"
const name = "Anya";     // string — satr, qoʻshtirnoq ichidagi matn
const age = 14;          // number — son: butun yoki kasr
const isStudent = true;  // boolean — mantiqiy qiymat: true yoki false
let hobby = null;        // null — «hech narsa», ataylab qoʻyilgan
let pet;                 // undefined — qiymat berilmagan
```

`null` va `undefined` oʻxshash, lekin maʼnosi boshqacha. `null` ni maʼlumot hali yoʻq boʻlganda siz oʻzingiz qoʻyasiz. `undefined` esa oʻzgaruvchi eʼlon qilingan, lekin qiymat berilmagan holda oʻzi paydo boʻladi.

### typeof operatori

Qiymatning turini bilish uchun `typeof` dan foydalaniladi.

```js title="Konsol"
console.log(typeof name);       // string
console.log(typeof age);        // number
console.log(typeof isStudent);  // boolean
console.log(typeof undefined);  // undefined
console.log(typeof null);       // object — tilning maʼlum tarixiy xatosi
```

### Turlarni aylantirish

Maʼlumotlar koʻpincha satr koʻrinishida keladi — masalan, kiritish maydonidan. Hisoblash uchun satr songa aylantiriladi.

```js title="Konsol"
console.log(Number("14"));   // 14
console.log(Number("14px")); // NaN — «son emas»
console.log(Number(""));     // 0
console.log(String(14));     // "14"
console.log(Boolean(""));    // false
console.log(Boolean("0"));   // true — satr boʻsh emas
```

:::warning Ehtiyot boʻling
Satr bilan qoʻshish hamma narsani satrga aylantiradi: `"1" + 2` `"12"` ni beradi. Ayirish esa aksincha, songa aylantiradi: `"1" - 2` `-1` ni beradi. Taxmin qilmaslik uchun satrni oldindan `Number()` orqali songa aylantiring.
:::

## Amaliyot

Oʻzgaruvchilarning qiymatlarini tayyor profil kartochkasiga birlashtirib, uni konsolda chop etadigan dastur yigʻamiz.

1. Birinchi darsdagi `index.html` va `script.js` fayllarini oching. `script.js` dan u yerdagi hamma narsani olib tashlang. Nazariyadagi misollarni konsolda sinab koʻrishingiz mumkin, lekin har biridan oldin sahifani yangilang: `const` bir xil oʻzgaruvchini ikki marta eʼlon qilishga yoʻl qoʻymaydi.
2. Profil maʼlumotlarini `const` va `let` orqali eʼlon qiling, tugʻilgan yilini hisoblang va konsolda ikki satr chiqaring. Saqlang va sahifani yangilang.
3. Yoshni va xobbini oʻzgartiring, natijani yana chiqaring. Soʻng `"14"` satrini songa aylantiring va oldingi hamda keyingi turlarni taqqoslang.
4. Yakuniy `script.js` toʻliq:

```js title="script.js"
const currentYear = 2026;
const name = "Anya";
const city = "Kazan";
let age = 14;
let hobby = null;

const birthYear = currentYear - age;

console.log("Mening ismim " + name + ", yoshim " + age + ", men " + city + " shahridanman");
console.log("Tugʻilgan yil: " + birthYear);
console.log(hobby, typeof hobby);

age = age + 1;
hobby = "rasm chizish";
console.log("Bir yildan keyin yoshim " + age + " boʻladi, xobbi — " + hobby);

const ageFromForm = "14";
const ageAsNumber = Number(ageFromForm);
console.log(typeof ageFromForm, typeof ageAsNumber, ageAsNumber + 1);
```

5. `Number()` ichidagi `"14"` ni `"oʻn toʻrt"` ga almashtiring va nima chiqishini koʻring. Qaytaring.

## Oʻz-oʻzini tekshirish

- [ ] Men `let` ning `const` dan nimasi bilan farq qilishini tushuntiraman va standart holatda `const` ni tanlayman.
- [ ] Men beshta asosiy turni ayta olaman va ularni `typeof` orqali aniqlayman.
- [ ] Men satrni `Number()` orqali songa aylantiraman va qachon `NaN` chiqishini bilaman.
- [ ] Mening konsolimda oʻzgaruvchilardan yigʻilgan profil kartochkasi chop etiladi.
