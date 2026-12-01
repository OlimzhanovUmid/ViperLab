---
title: "Birinchi uslublar: CSSni ulaymiz va saytni boʻyaymiz"
duration: 40
summary: "CSSni portfolioga ulaymiz, teg, sinf va id boʻyicha selektorlarni oʻzlashtiramiz, spetsifiklik, kaskad va ranglarni koʻrib chiqamiz."
tags: [css, selektorlar, kaskad, ranglar]
resources:
  - type: docs
    title: "MDNdagi CSS asoslari"
    url: "https://developer.mozilla.org/ru/docs/Learn/Getting_started_with_the_web/CSS_basics"
    lang: ru
    note: "Bosh qismni qutilar haqidagi boʻlimgacha oʻqing: CSS qoidasi qanday tuzilgan va alohida uslublar faylini qanday ulash kerak."
  - type: docs
    title: "CSSda kaskadlash va meros olish"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascade"
    lang: en
    note: "Spetsifiklik va qoidalar ketma-ketligi haqidagi boʻlimlar: ular nima uchun bitta uslub boshqasidan ustun kelishini tushuntiradi."
  - type: docs
    title: "MDNdagi color turi"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/color_value"
    lang: en
    note: "Rangni yozish usullari: kalit soʻzlar, hex va rgb()."
  - type: playground
    title: "CSS Diner — selektorlar boʻyicha oʻyin"
    url: "https://flukeout.github.io/"
    lang: en
    note: "Birinchi oʻnta darajani oʻting: ular teg, sinf va id boʻyicha selektorlarni mashq qildiradi."
---

Sahifalar tayyor, lekin ular matnli hujjatdek koʻrinadi: oq fonda qora harflar, hech qanday urgʻu yoʻq. Tashqi koʻrinish uchun CSS javob beradi. Bu darsda siz portfolioga uslublar jadvalini ulaysiz va uni boʻyaysiz: sarlavhalar, header va menyu. Ayni paytda uslub baʼzan nima uchun «qoʻllanmay» qolishini ham tushunib olasiz.

## Nazariya

### CSSni ulash

CSSning toʻliq shakli Cascading Style Sheets — kaskad uslublar jadvallari. Agar HTML «nima koʻrsatish» savoliga javob bersa, CSS «u qanday koʻrinadi» savoliga javob beradi.

Uslubni uch usulda yozish mumkin: tegning `style` atributi bilan, sahifa ichidagi `<style>` tegi bilan yoki alohida fayl bilan. Loyiha uchun fayl tanlanadi: u barcha sahifalar uchun bitta va uni oʻzgartirish qulayroq.

```html
<link rel="stylesheet" href="styles.css">
```

Bu satr har bir sahifaning `<head>` qismida turadi va brauzerga `styles.css` faylini yuklashni buyuradi. CSSda qoida shunday yoziladi: selektor, figurli qavslar, ularning ichida esa «xususiyat: qiymat» juftliklari.

### Teg boʻyicha selektor

Qavssiz teg nomi sahifadagi barcha shunday elementlarni tanlaydi.

```css
h1 {
  color: #4f46e5;
}
```

`h1` sarlavhalari — ham asosiy, ham qolgan sahifalarda — binafsha rangga aylanadi.

### Sinf boʻyicha selektor

Sinf faqat oʻzi koʻrsatilgan elementlarni tanlaydi. HTMLda nomdan oldin hech narsa qoʻyilmaydi, CSSda esa nuqta yoziladi.

```html
<p class="tagline">Saytlar yasayman va ikonkalar chizaman.</p>
```

```css
.tagline {
  color: #2563eb;
}
```

Barcha abzatslar orasida faqat bittasi — `tagline` sinfli abzats — koʻk rangga aylanadi. Sinfni istalgancha elementga qoʻyish mumkin, bitta elementga esa probel orqali bir nechta sinf qoʻyish mumkin.

### id boʻyicha selektor

`#` belgisi kerakli `id`ga ega elementni tanlaydi.

```css
#skills {
  border-top: 2px solid #4f46e5;
}
```

«Mening koʻnikmalarim» sarlavhasi ustida binafsha chiziq paydo boʻladi.

:::note Eslab qoling
Uslublar uchun sinflardan foydalaning: ular moslashuvchan va ularni takrorlash mumkin. `id`ni langarlar uchun qoldiring — u sahifada faqat bitta marta uchrashi kerak.
:::

### Kaskad

Agar elementga bir xil kuchdagi ikkita qoida mos tushsa, faylda pastroqda yozilgani gʻalaba qiladi.

```css
h1 {
  color: gray;
}

h1 {
  color: navy;
}
```

Sarlavha toʻq koʻk boʻladi: ikkinchi qoida birinchisidan ustun keldi.

### Spetsifiklik

Selektor kuchi spetsifiklik (specificity) deb ataladi. `id`da u sinfdan yuqori, sinfda esa tegdan yuqori.

```css
p {
  color: gray;
}

.tagline {
  color: navy;
}
```

`tagline` sinfli abzats toʻq koʻk boʻladi, garchi `p` uchun qoida birinchi oʻrinda tursa ham: sinf tegdan kuchli.

:::definition Spetsifiklik
Shartli ravishda qabul qilingan selektor vazni: brauzer unga koʻra mos keluvchi qoidalardan qaysi birini qoʻllashni hal qiladi. Kelishmovchilikda koʻproq spetsifik qoida, tenglikda esa pastroqda yozilgan qoida gʻalaba qiladi.
:::

### Ranglar

`color` matn rangini, `background-color` esa elementning fon rangini belgilaydi. Bitta oʻsha tusni uch usulda yozish mumkin:

```css
h1 {
  color: rgb(79, 70, 229);  /* uch son: qizil, yashil, koʻk */
}

h2 {
  color: #4f46e5;           /* hex: oʻsha sonlar oʻn oltilik sanoq sistemasida */
}

p {
  color: gray;              /* kalit soʻz */
}
```

Birinchi ikki yozuv bir xil binafsha rangni beradi, uchinchisi esa kulrangni. CSSda izoh `/* matn */` kabi yoziladi.

## Amaliyot

1. `portfolio` papkasida `styles.css` faylini yaratng.
2. Uchala sahifaning — `index.html`, `about.html` va `works.html`ning — `<head>` qismiga `<link>` tegini qoʻshing.
3. `styles.css`ni toʻldiring.

```css title="styles.css"
body {
  font-family: Arial, Helvetica, sans-serif;
  color: #1f2937;
  background-color: #ffffff;
}

h1 {
  color: #4f46e5;
}

.site-header {
  background-color: #eef2ff;
}

.site-name {
  color: #4f46e5;
  font-weight: bold;
}

.menu {
  list-style: none;
}

.menu a {
  color: #4f46e5;
  text-decoration: none;
  font-weight: bold;
}
```

4. Asosiy sahifada birinchi abzatsga `tagline` sinfini belgilang.

```html
<p class="tagline">Men saytlar yasashni oʻrganyapman va bu mening birinchi loyiham.</p>
```

5. `styles.css`ning oxiriga unga qoida qoʻshing va «Men haqimda» sahifasida koʻnikmalarni ajratib koʻrsating.

```css
.tagline {
  color: #2563eb;
  font-weight: bold;
}

#skills {
  border-top: 2px solid #4f46e5;
}
```

6. Saqlang va sahifalarni yangilang: sarlavhalar binafsha, headerda ochiq fon, menyu bandlarida chiziq ham, nuqta ham yoʻq.
7. Kaskad bilan tajriba oʻtkazing: faylning eng oxiriga `h1 { color: crimson; }` qoidasini qoʻshing — sarlavhalar qizil boʻladi. Uni oʻchiring.

:::tip Maslahat
Elementni sichqonchaning oʻng tugmasi bilan bosing va «Inspect»ni tanlang. Dasturchi panelida qaysi qoidalar elementga qoʻllanganini va ular faylning qaysi satridan kelganini koʻrish mumkin.
:::

:::warning Ehtiyot boʻling
Agar uslublar ishlamagan boʻlsa, uch narsani tekshiring: fayl aynan `styles.css` deb ataladi, `link` tegi `head`da turadi, fayl sahifalar yonida yotadi. Brauzer uslublar fayllarini eslab qoladi — sahifani `Ctrl+Shift+R` tugmalari bilan yangilang.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men sinf boʻyicha selektorning teg boʻyicha selektordan farqini tushuntira olaman.
- [ ] Men qoidalar bir-biriga zid kelsa, qaysi uslub gʻalaba qilishini bilaman.
- [ ] Men saytning barcha sahifalariga bitta uslublar faylini uladim.
- [ ] Men portfolioning sarlavhalarini, headerini va menyusini boʻyadim.
