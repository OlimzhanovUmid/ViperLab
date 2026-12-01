---
title: "Operatorlar: arifmetika, taqqoslash va mantiq"
duration: 35
summary: "Arifmetika va qiymat berishni koʻrib chiqamiz, qiymatlarni === orqali taqqoslashni va uni == dan ajratishni, shuningdek shartlarni &&, || va ! operatorlari bilan birlashtirishni oʻrganamiz."
tags: [javascript, operatorlar, taqqoslash, mantiq]
resources:
  - type: tutorial
    title: "Asosiy operatorlar va matematika"
    url: "https://learn.javascript.ru/operators"
    lang: ru
    note: "Arifmetika, operatorlar ustuvorligi va +=, -= bilan qiymat berish haqida oʻqing."
  - type: tutorial
    title: "Taqqoslash operatorlari"
    url: "https://learn.javascript.ru/comparison"
    lang: ru
    note: "Asosiy boʻlim — qatʼiy tenglik va u nega doim afzalroq ekanligi haqida."
  - type: tutorial
    title: "Mantiqiy operatorlar"
    url: "https://learn.javascript.ru/logical-operators"
    lang: ru
    note: "YOKI, VA va EMAS haqidagi boʻlimlar — nolli birlashtirish (nullish coalescing) operatori haqidagi qismgacha."
---

Oʻtgan darsda siz maʼlumotlarni oʻzgaruvchilarga saqladingiz. Endi ular bilan biror narsa qilishni oʻrganish vaqti keldi: narxlarni qoʻshish, yoshni taqqoslash, bir nechta shartni bir vaqtda tekshirish. Operatorlar — JavaScriptga qaysi amalni bajarishni aytuvchi belgilar. Ularsiz hech bir kalkulyator, hech bir oʻyin va hech bir ishlar roʻyxati ishlamaydi.

## Nazariya

### Arifmetika

```js title="Konsol"
console.log(5 + 3);   // 8
console.log(7 - 2);   // 5
console.log(4 * 6);   // 24
console.log(9 / 2);   // 4.5 — boʻlish kasr son beradi
console.log(9 % 2);   // 1 — boʻlishning qoldigʻi
console.log(2 ** 10); // 1024 — darajaga koʻtarish
```

Ustuvorlik matematikadagidek: koʻpaytirish va boʻlish qoʻshishdan oldin bajariladi, qavslar esa tartibni oʻzgartiradi. `%` qoldigʻi koʻpincha juftlikni tekshirish uchun kerak boʻladi: `number % 2 === 0`.

### Qiymat berish

`=` belgisi qiymatni oʻzgaruvchida saqlaydi. Tez-tez uchraydigan holatlar uchun qisqartmalar bor.

```js title="Konsol"
let wallet = 500;
wallet += 100; // 600 — wallet = wallet + 100 bilan bir xil
wallet -= 250; // 350
wallet *= 2;   // 700
wallet++;      // 701 — bittaga oshirish
wallet--;      // 700 — bittaga kamaytirish
```

`++` va `--` operatorlari — eng qisqalari: ular oʻzgaruvchini bittaga oʻzgartiradi va koʻpincha sikllarda uchraydi, ular haqida 5-darsda gaplashamiz. Barcha qisqartirilgan operatorlar mavjud oʻzgaruvchini oʻzgartiradi, yangisini yaratmaydi.

### Taqqoslash

Taqqoslash operatorlari `true` yoki `false` qaytaradi.

```js title="Konsol"
console.log(5 > 3);      // true
console.log(5 <= 4);     // false
console.log("10" < "9"); // true — satrlar belgima-belgi taqqoslanadi
```

Belgilar tartibiga eʼtibor bering: «katta yoki teng» — bu `>=`. `=>` yozuvi butun boshqa narsani anglatadi — oʻq funksiyani, ular haqida 6-darsda aytib beramiz.

Tenglikni tekshirish uchun ikkita operator bor va ular orasidagi farq tub farqdir.

```js title="Konsol"
console.log(14 === 14);         // true — qiymat ham, tur ham mos
console.log("14" === 14);       // false — satr va son
console.log(14 !== 15);         // true
console.log("14" == 14);        // true — == turlarni oʻzi aylantiradi
console.log(0 == false);        // true
console.log(null == undefined); // true
```

:::note Eslab qoling
Doim qatʼiy taqqoslashdan — `===` va `!==` dan — foydalaning. `==` operatori turlarni oʻz qoidalari boʻyicha aylantiradi va natija koʻpincha kutilmagan chiqadi. Yangi boshlovchilarning koʻp xatolari aynan shu farqda yashirinadi.
:::

### Mantiqiy operatorlar

Shartlarni birlashtirish mumkin.

```js title="Konsol"
const age = 14;
const withParent = true;

console.log(age >= 12 && age <= 17); // true — ikkala tomon ham rost
console.log(age < 6 || withParent);   // true — kamida bittasi rost
console.log(!withParent);             // false — aksincha
```

`&&` (VA) faqat ikkala tomon ham rost boʻlsa `true` beradi. `||` (YOKI) — kamida bittasi rost boʻlsa. `!` (EMAS) qiymatni teskarisiga oʻzgartiradi. `!` `&&` dan oldin, `&&` esa `||` dan oldin bajariladi; qavslar tartibni aniq koʻrsatib beradi.

:::task Mashq qiling
Kodni ishga tushirmasdan har bir ifodaning natijasini taxmin qiling, soʻng konsolda oʻzingizni tekshiring.

```js title="Konsol"
console.log(10 % 3 === 1);
console.log("5" === 5);
console.log(!(7 > 10));
console.log(true && false || true);
```

Oxirgi satrda avval `&&`, keyin `||` ishlaydi — `true` hosil boʻladi.
:::

## Amaliyot

Kinoteatrdagi buyurtmani hisoblash dasturini yozamiz: narxi, qaytim va uchta shart tekshiruvi.

1. `script.js` ni oching va hamma narsani olib tashlang. Narxlar, pul va yoshni `const` orqali eʼlon qiling, buyurtma narxini hisoblang va chiqaring.
2. Buyurtmani hamyondan `-=` orqali ayiring va tekshiruvlarni qoʻshing: chegirma, sotib olish imkoniyati, buyurtma arzonmi.
3. Yakuniy `script.js` toʻliq:

```js title="script.js"
const ticketPrice = 250;
const popcornPrice = 120;
const money = 400;
const age = 14;
const hasCoupon = true;

const order = ticketPrice + popcornPrice;
let wallet = money;

console.log("Buyurtma: " + order + " rub.");
console.log("Qaytim: " + (money - order) + " rub.");

wallet -= order;
console.log("Hamyonda qoldi: " + wallet + " rub.");

const isChild = age < 12;
const hasDiscount = isChild || hasCoupon;
const canBuy = money >= order && age >= 6;
const isCheap = order < 300;

console.log("Chegirma: " + hasDiscount);
console.log("Sotib olish mumkin: " + canBuy);
console.log("Arzon buyurtma: " + isCheap + ", qimmat: " + !isCheap);
```

4. Koddagi `money` ni `300` ga, `age` ni `5` ga oʻzgartiring. Sahifani yangilang va `canBuy` bilan `hasDiscount` ning nega oʻzgarganini oʻzingizga tushuntiring.
5. Konsolda `hasCoupon == 1` va `hasCoupon === 1` ni taqqoslang. Natijalar har xil — doim uchta tenglik belgisini yozish sababi aynan shu.

## Oʻz-oʻzini tekshirish

- [ ] Men `+`, `-`, `*`, `/`, `%` va qisqartirilgan `+=`, `-=` qiymat berishdan foydalanaman.
- [ ] Men `===` ning `==` dan nimasi bilan farq qilishini tushuntiraman va doim `===` qoʻyaman.
- [ ] Men shartlarni `&&`, `||` va `!` orqali birlashtiraman.
- [ ] Mening konsolimda buyurtma va qaytim hisoblanadi, sotib olish shartlari tekshiriladi.
