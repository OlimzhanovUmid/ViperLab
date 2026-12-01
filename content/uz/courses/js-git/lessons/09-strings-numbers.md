---
title: "Satrlar va sonlar: metodlar, shablon literallar, Math va toFixed"
duration: 40
summary: "Matn bilan ishlashni oʻrganamiz: satr metodlari, shablon literallar, tasodifiy sonlar generatsiyasi, parseInt va parseFloat, shuningdek toFixed orqali ehtiyotkorona yaxlitlash."
tags: [javascript, satrlar, sonlar, shablon literallar]
resources:
  - type: tutorial
    title: "Satrlar"
    url: "https://learn.javascript.ru/string"
    lang: ru
    note: "Uzunlik, belgilarga murojaat, registr, qidiruv, slice va split haqidagi boʻlimlar."
  - type: tutorial
    title: "Sonlar"
    url: "https://learn.javascript.ru/number"
    lang: ru
    note: "Yaxlitlash, kasr sonlarning noaniqligi, parseInt, parseFloat va Math haqida oʻqing."
  - type: docs
    title: "MDNdagi shablon literallar"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals"
    lang: en
    note: "Interpolation boʻlimi: qiymatlarni satr ichiga qanday qoʻyish mumkin."
---

Foydalanuvchi «  Salom  » soʻzini ortiqcha probellar bilan kiritdi, narx 59.97000000000001 koʻrinishida chiqyapti, nikni esa ism va tasodifiy sondan yigʻish kerak. Bularning barchasi — satrlar va sonlar bilan ishlash. Bugun siz matnni tozalash, qiymatlarni chiroyli qoʻyish va pullarni yaxlitlashni oʻrganasiz.

## Nazariya

### Satr metodlari

```js title="Konsol"
const text = "JavaScript juda zoʻr";

console.log(text.length);              // 20
console.log(text.toUpperCase());       // JAVASCRIPT JUDA ZOʻR
console.log(text.includes("zoʻr"));    // true
console.log(text.indexOf("juda"));     // 11
console.log(text.slice(0, 10));        // JavaScript
console.log(text.replace("zoʻr", "qiziq")); // JavaScript juda qiziq
console.log(text.split(" "));          // ["JavaScript", "juda", "zoʻr"]
console.log("  Salom  ".trim());       // Salom
```

:::tip Maslahat
Satrlarni joyida oʻzgartirib boʻlmaydi: satr metodlari yangi satr qaytaradi, asl satr esa oʻzgarmas holicha qoladi. Shuning uchun natijani oʻzgaruvchiga saqlashadi yoki darhol ishlatishadi.
:::

Satr belgilarida ham indekslar bor: `text[0]` — birinchi belgi. `slice(boshlanish, oxir)` satrning bir qismini qaytaradi, bunda oxirgi indeks natijaga kirmaydi. `replace` esa faqat birinchi moslikni almashtiradi — hammasini almashtirish uchun `replaceAll` yordam beradi.

### Shablon literallar

`+` bilan qoʻshish oʻrniga teskari qoʻshtirnoqlar va `${}` dan foydalanish qulayroq.

```js title="Konsol"
const name = "Anya";
const age = 14;

const intro = `Mening ismim ${name}, yoshim ${age}. Keyingi yili yoshim ${age + 1} boʻladi.`;

console.log(intro); // Mening ismim Anya, yoshim 14. Keyingi yili yoshim 15 boʻladi.
```

`${}` ichida istalgan ifoda boʻlishi mumkin. Bunday satr bir nechta qatorga choʻzilishi mumkin — qator uzilishlari saqlanib qoladi.

### Math

`Math` obyekti matematik funksiyalarni saqlaydi.

```js title="Konsol"
console.log(Math.round(4.6));     // 5 — eng yaqin butun songa
console.log(Math.floor(4.9));     // 4 — pastga
console.log(Math.ceil(4.1));      // 5 — yuqoriga
console.log(Math.max(10, 45, 7)); // 45
console.log(Math.min(10, 45, 7)); // 7
console.log(Math.random());       // 0 dan 1 gacha tasodifiy son, 1 kirmaydi
console.log(Math.floor(Math.random() * 6) + 1); // 1 dan 6 gacha tasodifiy son
```

Tasodifiy son formulasini yodda tutishga arziydi: `Math.floor(Math.random() * (max - min + 1)) + min` `min` dan `max` gacha boʻlgan (ikkala chegarasi ham qatnashgan) butun son beradi. Oʻyinlar va generatorlar uchun bu eng koʻp qoʻllaniladigan usul.

`Math.round` bilan `Math.floor` orasidagi farq misollarda koʻrinadi: `Math.round(4.5)` `5` beradi, `Math.floor(4.9)` esa `4`. Tasodifiy sonlar uchun aynan `floor` tanlanadi, chunki `Math.random()` hech qachon birlikni qaytarmaydi.

### parseInt, parseFloat va toFixed

```js title="Konsol"
console.log(parseInt("120px"));        // 120 — sonni satr boshidan oʻqiydi
console.log(parseFloat("3.5 kg"));     // 3.5
console.log(Number("120px"));          // NaN — Number «toza» son talab qiladi
console.log((0.1 + 0.2).toFixed(2));   // "0.30"
console.log(typeof (2).toFixed(1));    // string
```

`toFixed(2)` verguldan keyin ikkita raqam qoldiradi — pullar aynan shu tarzda koʻrsatiladi. U satr qaytarishini unutmang.

:::task Mashq qiling
Kodni ishga tushirmasdan har bir satrning natijasini taxmin qiling, soʻng oʻzingizni konsolda tekshiring.

```js title="Konsol"
console.log("Salom".toLowerCase().length);
console.log("2026-11-30".split("-"));
console.log((10 / 3).toFixed(2));
console.log(parseInt("12.9"));
```

`toFixed` va `parseInt` har xil yaxlitlaydi: birinchisi raqamlarga qaraydi, ikkinchisi esa kasr qismni shunchaki tashlab yuboradi.
:::

:::warning Ehtiyot boʻling
JavaScriptda kasr sonlar kichik xato bilan hisoblanadi: `0.1 + 0.2` `0.30000000000000004` beradi. Pullar uchun natijani `toFixed(2)` orqali yaxlitlang va u satr qaytarishini unutmang.
:::

## Amaliyot

Cekni shablon literal bilan yigʻamiz, qidiruv soʻrovidagi soʻzlarni sanaymiz va tasodifiy sovrin tanlaymiz.

1. `script.js` faylini oching va hamma narsani oʻchirib tashlang. Mahsulot nomini, miqdorini va narxini oʻzgaruvchilarda saqlang. Nomini `trim()` orqali tozalang, jami summani `toFixed(2)` orqali yaxlitlang va cekni yigʻing.
2. Qidiruv soʻrovini soʻzlarga ajrating va massivdan sovrin tanlang.
3. Yakuniy `script.js` toʻliq:

```js title="script.js"
const product = "  Kino bileti  ";
const quantity = 3;
const price = 199.5;

const cleanProduct = product.trim();
const total = (price * quantity).toFixed(2);

const check = `
  ${cleanProduct.toUpperCase()} × ${quantity}
  Narx: ${price} soʻm.
  Jami: ${total} soʻm.
`;

console.log(check);
console.log("Narx son sifatida: " + parseFloat("199.5 soʻm"));

const query = "qizil krossovka 42 razmer";
const words = query.split(" ");
console.log(`Soʻrovda ${words.length} ta soʻz, birinchisi — «${words[0]}»`);

const prizes = ["stiker", "nishoncha", "plakat"];
const randomIndex = Math.floor(Math.random() * prizes.length);
console.log(`Sovrin: ${prizes[randomIndex]}`);
```

4. Sahifani bir necha marta yangilang: cek oʻzgarmaydi, sovrin esa har safar yangi. Konsolda `total + 1` deb yozing va nima chiqishini koʻring: satr son bilan birlashib ketadi.
5. `parseFloat` ni `parseInt` bilan almashtiring va narx nima uchun `199` ga aylanganini tushuntiring.

## Oʻz-oʻzini tekshirish

- [ ] Men `trim`, `toUpperCase`, `includes`, `slice` va `split` dan foydalanaman.
- [ ] Men satrlarni shablon literallar bilan yigʻaman.
- [ ] Men `Math` orqali kerakli diapazonda tasodifiy son generatsiya qilaman.
- [ ] Men `parseInt` bilan `Number` orasidagi farqni tushuntiraman va `toFixed` orqali yaxlitlayman.
- [ ] Konsolimda tayyor cek chop etiladi.
