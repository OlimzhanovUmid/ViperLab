---
title: "JavaScript nima va uni qanday ulash mumkin"
duration: 30
summary: "JavaScript HTML va CSSdan nimasi bilan farq qilishini aniqlaymiz, birinchi skriptni ulaymiz va konsol orqali brauzer bilan muloqot qilishni oʻrganamiz."
tags: [javascript, konsol, skript, alert]
resources:
  - type: tutorial
    title: "learn.javascript.ru: JavaScript haqida"
    author: "Ilya Kantor"
    url: "https://learn.javascript.ru/intro"
    note: "Birinchi boʻlimlar — bu qanday til ekanligi, nima qila olishi va HTML hamda CSSdan nimasi bilan farq qilishi"
  - type: docs
    title: "MDN: JavaScript nima?"
    url: "https://developer.mozilla.org/ru/docs/Learn/JavaScript/First_steps/What_is_JavaScript"
    note: "Sahifaga JavaScriptni qanday qoʻshish haqidagi boʻlim"
  - type: tutorial
    title: "learn.javascript.ru: Dasturchi vositalari"
    author: "Ilya Kantor"
    url: "https://learn.javascript.ru/devtools"
    note: "Konsolni qanday ochish, unda kodni ishga tushirish va xatolar haqidagi xabarlarni oʻqish"
  - type: docs
    title: "MDN: script elementi"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script"
    lang: en
    note: "src atributi va tashqi faylni ulash misollari"
---

Layk sichqycha bilan bosilgach rangini oʻzgartiradi, qidiruv satrida takliflar paydo boʻladi, brauzer oʻyinidagi qahramon esa probel bilan sakraydi. Bularning barchasini JavaScript qiladi. Siz allaqachon bilgan HTML va CSS sahifani chizadi, lekin oʻzlari hech narsa qilmaydi: sahifa odamga javob bera olishi uchun uchinchi til kerak.

:::definition JavaScript
Brauzer tomonidan toʻgʻridan-toʻgʻri sahifada bajariladigan dasturlash tili: hisoblaydi, sichqycha bosishlari va klaviaturaga javob beradi, razmetkani oʻzgartiradi va serverdan maʼlumot soʻraydi.
:::

## Nazariya

### Turli rollarga ega uch til

| Texnologiya | Qaysi savolga javob beradi | Misol |
| --- | --- | --- |
| HTML | Sahifada nima bor? | «Yuborish» tugmasi |
| CSS | Bu qanday koʻrinadi? | Burchaklari yumaloqlashtirilgan koʻk tugma |
| JavaScript | Bu paytda nima sodir boʻladi? | Bosilganda «Yuborildi» yozuvi chiqadi |

JavaScript matn va razmetkani oʻzgartiradi, sichqycha bosishlari va klavish bosishlarini kuzatadi, maʼlumotlarni saqlaydi va server bilan muloqot qiladi. Bu kursda siz hamma narsani tartib bilan oʻtasiz: avval hisoblashni, keyin sahifani oʻzgartirishni, soʻng hodisalarga javob berishni va nihoyat internetdan maʼlumot yuklashni oʻrganasiz.

### Birinchi buyruq

```js
console.log("Salom, men JavaScriptman");
```

Shunday oʻqiladi: `console` obyektining (brauzer konsoli) `log` buyrugʻi bor — «yoz». Qavslar ichida — nima yozish kerakligi. Matn har doim qoʻshtirnoq ichida, buyruq oxirida — nuqta-vergul. Brauzer bu satrni bajarishi bilan konsolda `Salom, men JavaScriptman` paydo boʻladi.

Izoh — brauzer oʻtkazib yuboradigan satr:

```js
// Bu izoh: inson uchun tushuntirish
console.log("Bu esa buyruq");
```

### Skriptni sahifaga ulash

JavaScript kodi `.js` kengaytmali alohida faylda saqlanadi va `<script>` tegi orqali ulanadi:

```html
<body>
  <h1>Mening sahifam</h1>

  <script src="script.js"></script>
</body>
```

`src` atributi — faylga yoʻl, uslublar uchun `<link>` dagidek oʻsha. Tegni `<body>` oxiriga qoʻyishadi: shu vaqtga kelib sahifa allaqachon yuklangan boʻladi va skript uni oʻzgartira oladi.

### Brauzer konsoli

Konsol — dasturchining ish stoli. Uni `F12` tugmasi bilan oching (macOSda — `Cmd + Option + J`) va **Console** varagʻini tanlang. `console.log` yozadigan hamma narsa shu yerda paydo boʻladi. Lekin asosiy narsa boshqa: konsolga klaviaturadan buyruqlar kiritish va natijani darhol koʻrish mumkin.

```js
2 + 2 * 10;
"javascript".toUpperCase();
```

Birinchi satr `22` ni, ikkinchi esa `"JAVASCRIPT"` ni qaytaradi. Ikkalasini ham kiriting. Konsol — tezkor tajribalar uchun joy: faylni saqlash va sahifani yangilash shart emas.

:::note Eslab qoling
Sahifada biror narsa buzilsa, birinchi navbatda konsolni oching. Xatolar qizil rangda ajratilgan, oʻng tomonda esa fayl va satr raqami koʻrsatilgan.
:::

### Inson bilan muloqot uchun uchta buyruq

```js
alert("Sahifa yuklandi");
const name = prompt("Ismingiz nima?");
confirm("Sizga JavaScript yoqadimi?");
```

- `alert` matn va «OK» tugmasi bilan oyna koʻrsatadi.
- `prompt` kiritish maydonini qoʻshadi va inson yozgan narsani qaytaradi.
- `confirm` «OK» va «Bekor qilish» variantlarini taklif qiladi va javobni qaytaradi: `true` yoki `false`.

`const` soʻzi oʻzgaruvchi yaratadi — qiymat uchun nom. Ular haqida — keyingi darsda, hozircha shuni bilish kifoya: inson kiritgan narsa endi `name` oʻzgaruvchisida saqlanadi.

Bunday oynalar inson javob bermaguncha skriptni toʻxtatib turadi, shuning uchun haqiqiy saytlarda ular deyarli ishlatilmaydi. Birinchi tajribalar uchun ular qulay: bitta satr — va sahifa allaqachon gapiradi.

## Amaliyot

Sarlavhasini HTML emas, skript belgilaydigan sahifa yigʻing.

1. `js-practice` papkasini yarating, unda — `lab` papkasini. `lab` ichida ikkita fayl yarating: `index.html` va `script.js`. `js-practice` papkasini kod muharririda oching.
2. `index.html` ga quyidagilarni joylang:

```html title="index.html"
<!DOCTYPE html>
<html lang="uz">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Mening birinchi skriptim</title>
  </head>
  <body>
    <h1>Bu sahifa tez orada jonlanadi</h1>

    <script src="script.js"></script>
  </body>
</html>
```

3. `script.js` ga quyidagilarni joylang:

```js title="script.js"
// Mening birinchi skriptim
console.log("Skript ishga tushdi");

document.querySelector("h1").textContent = "Meni JavaScript oʻzgartirdi";
```

4. Ikkala faylni ham saqlang va `index.html` ni brauzerda oching. Sarlavha oʻzgardi, konsolda esa `Skript ishga tushdi` satri paydo boʻldi.
5. Sahifani yopmasdan konsolga quyidagini kiriting:

```js
document.querySelector("h1").textContent = "Endi men buyruq beraman";
```

Sarlavha darhol, sahifani yangilamasdan oʻzgardi. Skriptning uchinchi satrida ham xuddi shu: `document.querySelector("h1")` sahifada `h1` elementini topadi, `.textContent` esa uning matni. Buning qanday ishlashi haqida 10-darsda koʻrib chiqamiz.
6. `script.js` oxiriga ikki satr qoʻshing:

```js title="script.js"
// Mening birinchi skriptim
console.log("Skript ishga tushdi");

document.querySelector("h1").textContent = "Meni JavaScript oʻzgartirdi";

const name = prompt("Ismingiz nima?");
alert("Salom, " + name + "!");
```

`+` belgisi satrlarni birlashtiradi: agar «Anya» deb kirilsa, «Salom, Anya!» hosil boʻladi. Sahifa ismni bilib oladi va salomlaydi.
7. Kodni buzib koʻring: uchinchi satrdagi yopuvchi qavsni olib tashlang, saqlang va sahifani yangilang. Skript toʻliq ishga tushmaydi, konsolda esa `Uncaught SyntaxError: missing ) after argument list` paydo boʻladi. Qavsni qaytaring.

:::tip Maslahat
Xato xabarida uchta foydali narsa bor: nomi, fayl va oʻng tomonda satr raqami. `SyntaxError` kod yozilishidagi xatoni anglatadi — tashlab ketilgan qavs yoki qoʻshtirnoq.
:::

:::task Mashq qiling
Konsolda necha kun yashaganingizni hisoblang (yoshingizni 365 ga koʻpaytiring), soʻng sahifa sarlavhasini sevimli filmingiz nomiga oʻzgartiring.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men HTML, CSS va JavaScript nima uchun javob berishini tushuntira olaman
- [ ] Men `<script src>` orqali sahifaga skript faylini uladim
- [ ] Men konsolni ochaman va unda buyruqlarni ishga tushiraman
- [ ] Men skript orqali sahifadagi matnni oʻzgartirdim
- [ ] Men konsol xabariga qarab xatoni topdim va tuzatdim
