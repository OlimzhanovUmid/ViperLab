---
title: "Funksiyalar: eʼlon qilish, oʻq funksiyalari, parametrlar va koʻrinish doirasi"
duration: 40
summary: "Dasturni takrorlanmaslikni oʻrgatamiz: funksiyalarni eʼlon qilamiz, parametrlar uzatamiz, natija qaytaramiz va oʻzgaruvchilar qaerda koʻrinishini tushunamiz."
tags: [javascript, funksiyalar, oʻq funksiyalari, koʻrinish doirasi]
resources:
  - type: tutorial
    title: "Funksiyalar"
    url: "https://learn.javascript.ru/function-basics"
    lang: ru
    note: "Eʼlon qilish, parametrlar, return va standart qiymatlar haqida oʻqing."
  - type: tutorial
    title: "Function Expression"
    url: "https://learn.javascript.ru/function-expressions"
    lang: ru
    note: "Funksiya-ifoda eʼlon qilishdan nimasi bilan farq qiladi va maqola oxiridagi callback nima."
  - type: tutorial
    title: "Oʻq funksiyalari, asoslar"
    url: "https://learn.javascript.ru/arrow-functions-basics"
    lang: ru
    note: "return boʻlmagan bir qatorli yozuv va jingalak qavslar bilan koʻp qatorli yozuv."
  - type: tutorial
    title: "Oʻzgaruvchilarning koʻrinish doirasi"
    url: "https://learn.javascript.ru/closure"
    lang: ru
    note: "Faqat maqolaning boshi — global va lokal oʻzgaruvchilar haqida. Closure haqidagi qismni keyinroqqa qoldiring."
---

Agar bir xil kod uch joyda kerak boʻlsa, uni nusxalamaydi, balki funksiyaga ajratib chiqaradi. Funksiya — nomlangan dastur boʻlagi boʻlib, uni xohlagancha koʻp marta turli maʼlumotlar bilan chaqirish mumkin. Shu darsdan boshlab kod sezilarli qisqaradi, siz esa sezilarli tezlashasiz.

## Nazariya

### Funksiyani eʼlon qilish

```js title="Konsol"
function greet(name) {
  return "Salom, " + name + "!";
}

console.log(greet("Anya")); // Salom, Anya!
console.log(greet("Olya")); // Salom, Olya!
```

Qavslardagi `name` — parametr, chaqirilgandagi `"Anya"` esa argument. `return` natijani tashqariga qaytaradi va funksiyani tugatadi: `return` dan keyingi kod bajarilmaydi.

### Parametrlar va standart qiymatlar

```js title="Konsol"
function getTotal(price, count = 1) {
  return price * count;
}

console.log(getTotal(250));    // 250 — count standart qiymati bilan olindi
console.log(getTotal(250, 3)); // 750
```

Agar parametr uzatilmagan boʻlsa, u `undefined` ga teng. `=` dan keyingi qiymat aynan shu holda ishlaydi.

### return boʻlmagan funksiya

`return` boʻlmagan funksiya `undefined` qaytaradi.

```js title="Konsol"
function sayGoodbye() {
  console.log("Xayr!");
}

const result = sayGoodbye(); // «Xayr!» deb chop etadi
console.log(result);         // undefined
```

Chop etish va qaytarish — har xil narsa. Keyingi hisob-kitoblar uchun doim `return` dan foydalaning.

Faqat chop etadigan funksiya ham kerak boʻladi: masalan, sichqycha bosish hodisasini qayta ishlovchi funksiya hech narsa qaytarmaydi. Asosiysi — farqni tushunish va bunday funksiyadan natija kutmaslik.

### Funksiya-ifoda

Funksiyani oʻzgaruvchiga saqlash mumkin. Bunga Function Expression deyiladi.

```js title="Konsol"
const greet = function (name) {
  return "Salom, " + name + "!";
};
```

Farq shundaki, `function` orqali eʼlon qilishni u yozilgan satrdan oldin chaqirish mumkin, ifodani esa faqat keyin.

### Oʻq funksiyalari

Eng qisqa zamonaviy yozuv — oʻq funksiyasi.

```js title="Konsol"
const greet = (name) => {
  return "Salom, " + name + "!";
};

const double = (number) => number * 2;

console.log(double(21)); // 42
```

Agar tanada faqat bitta ifoda boʻlsa, jingalak qavslar va `return` ni tashlab ketish mumkin — ifodaning natijasi oʻzi qaytadi.

Bitta parametrli oʻq funksiyasida qavslarni tashlab ketish mumkin: `number => number * 2`. Agar parametrlar boʻlmasa, boʻsh qavslar yoziladi: `() => "Salom"`. Boshlovchilar uchun qavslarni qoldirish qulayroq — yozuv osonroq oʻqiladi.

### Koʻrinish doirasi

Funksiya ichida eʼlon qilingan oʻzgaruvchi faqat oʻsha yerda koʻrinadi.

```js title="Konsol"
const city = "Kazan";

function showStreet() {
  const street = "Baumana";
  console.log(city + ", " + street);
}

showStreet(); // Kazan, Baumana
// console.log(street); // xato: street tashqarida koʻrinmaydi
```

Global `city` hamma yerda, lokal `street` faqat funksiya ichida koʻrinadi. Bu qulay: turli funksiyalardagi bir xil nomli oʻzgaruvchilar bir-biriga xalaqit qilmaydi.

:::tip Maslahat
Agar qiymat bir nechta funksiyada kerak boʻlsa, uni eng yuqori darajada eʼlon qiling. Agar faqat bittasida kerak boʻlsa — uning ichida: shunday qilib oʻzgaruvchi qaerda ishlatilishini darhol koʻrish mumkin.
:::

:::note Eslab qoling
Funksiya bitta ish qilishi kerak. Hisoblaydi — hisoblab, natijani qaytaradi, chop etadi — chop etadi. Agar funksiya ikkalasini ham qilsa, uni qayta ishlatish qiyin.
:::

## Amaliyot

Tugʻilgan yil, buyurtma narxi va chipta chegirmasini hisoblaydigan funksiyalarni yozamiz.

1. `script.js` ni oching va hamma narsani olib tashlang. `getBirthYear` funksiyasini yozing, u yoshni qabul qilib, yilni qaytaradi.
2. Standart qiymatli `getTotal` oʻq funksiyasini va yoshga qarab chegirma hajmini qaytaruvchi `getDiscount` funksiyasini qoʻshing.
3. `describeTicket` ni yozing: u `getDiscount` ni chaqiradi, yakuniy narxni hisoblaydi va tayyor satrni qaytaradi.
4. Yakuniy `script.js` toʻliq:

```js title="script.js"
const currentYear = 2026;

function getBirthYear(age) {
  return currentYear - age;
}

const getTotal = (price, count = 1) => price * count;

function getDiscount(age) {
  if (age < 12) {
    return 50;
  }
  if (age < 18) {
    return 25;
  }
  return 0;
}

function describeTicket(price, age) {
  const discount = getDiscount(age);
  const total = price - (price * discount) / 100;
  return "Chipta " + age + " yosh uchun: chegirma " + discount + "%, toʻlov " + total + " rub.";
}

console.log("Tugʻilgan yil: " + getBirthYear(14));
console.log(getTotal(250));
console.log(getTotal(120, 3));
console.log(describeTicket(250, 8));
console.log(describeTicket(250, 14));
console.log(describeTicket(250, 20));
```

5. Sahifani yangilang: 8 yoshli bolaga chegirma — 50%, 14 yoshli bolaga — 25%, voyaga yetganga — 0%. `describeTicket` ni boshqa narx bilan yana bir marta chaqiring va natijani qoʻlda tekshiring.

## Oʻz-oʻzini tekshirish

- [ ] Men funksiya eʼlon qilaman, parametrlar uzataman va natijani `return` orqali qaytaraman.
- [ ] Men oʻq funksiya yozaman va `return` ni qachon tashlab ketish mumkinligini bilaman.
- [ ] Men parametrlarga standart qiymat qoʻyaman.
- [ ] Men lokal oʻzgaruvchi funksiya tashqarisida nega koʻrinmasligini tushuntiraman.
- [ ] Mening chegirma va tugʻilgan yilni hisoblash funksiyalarim ishlaydi.
