---
title: "Sahifadagi matn: sarlavhalar, abzatslar va ajratib koʻrsatish"
duration: 30
summary: "Matnni shunday belgilashni oʻrganamizki, brauzer ham, oʻquvchi ham nima asosiy ekanini tushunsin: h1–h6 sarlavhalari, abzatslar, strong va em, satr uzishlar va izohlar."
tags: [html, matn, sarlavhalar, abzatslar]
resources:
  - type: docs
    title: "MDNdagi HTML elementlari qoʻllanmasi"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element"
    lang: en
    note: "h1–h6, p, strong, em, br va hr taʼriflarini toping — darsda koʻrib chiqiladigan hamma narsa shu."
  - type: docs
    title: "MDNdagi HTML asoslari"
    url: "https://developer.mozilla.org/ru/docs/Learn/Getting_started_with_the_web/HTML_basics"
    lang: ru
    note: "Sarlavhalar va abzatslar haqidagi boʻlimlarni qayta oʻqing va ularni darsdagi misollar bilan mustahkamlang."
  - type: tutorial
    title: "W3Schoolsdagi HTML darsligi"
    url: "https://www.w3schools.com/html/"
    lang: en
    note: "HTML Headings, HTML Paragraphs va HTML Comments boʻlimlari — oʻrnida tahrirlash mumkin boʻlgan misollar bilan."
---

Sayt deyarli doim matndir: ism, oʻzi haqidagi hikoya, ishlar tavsifi. U qanday belgilanganiga koʻra ham tashqi koʻrinish, ham oʻquvchining asosiy narsa qayerdaligini tushunishi oʻzgaradi. Bugun siz portfolioni haqiqiy mazmun bilan toʻldirasiz: «Men haqimda» sahifasini qoʻshasiz va urgʻularni toʻgʻri qoʻyishni oʻrganasiz.

## Nazariya

### h1–h6 sarlavhalari

Sarlavhalar uchun oltita teg bor — `<h1>`dan `<h6>`gacha. Son qanchalik kichik boʻlsa, sarlavha shunchalik muhim.

```html
<h1>Eng muhim sarlavha</h1>
<h2>Boʻlim</h2>
<h3>Kichik boʻlim</h3>
```

Brauzer ularni turli oʻlchamdagi qalin matn koʻrinishida beradi va tepasida ham, pastida ham boʻsh joy qoʻshadi.

:::note Eslab qoling
Sahifada bitta `h1` boʻlishi kerak — butun sahifaning nomi. Darajalar tashlab ketilmaydi: `h1`dan keyin `h2`, `h2`dan keyin `h3` keladi. Daraja shrift oʻlchamiga koʻra emas, maʼnoga koʻra tanlanadi: oʻlchamni CSSda oʻzgartirgan yaxshi.
:::

### Abzatslar

`<p>` tegi abzats yaratadi — matnni qurishning asosiy gʻishti. Brauzer abzatslarni bir-biridan boʻshliq bilan ajratadi.

Muhim xususiyat: koddagi ortiqcha probellarga va satr uzishlariga brauzer eʼtibor bermaydi.

```html
<p>Birinchi abzats.
     Ikkinchi abzats.</p>
```

Ikkala gap ham bitta satrda, goʻyki bitta abzatsdek koʻrinadi. Shuning uchun har bir abzats alohida teg bilan yopiladi.

### Ajratib koʻrsatish: strong va em

Matnning bir qismini ajratib koʻrsatish kerak boʻlganda ikkita tegdan foydalaniladi:

- `<strong>` — muhim maʼlumot, brauzer uni qalin koʻrsatadi;
- `<em>` — maʼnoviy urgʻu, kursiv bilan.

```html
<p>Men <strong>juda</strong> <em>rasm chizishni</em> yaxshi koʻraman, dasturlashni emas.</p>
```

Urgʻu gapning maʼnosini oʻzgartiradi: gap aynan rasm chizish haqida, dasturlash haqida emas.

### Satr uzish va ajratgich

`<br>` abzats ichidagi matnni yangi satrga oʻtkazadi — masalan, manzilda. `<hr>` gorizontal chiziq chizadi va mavzuning oʻzgarishini belgilaydi. Ikkala teg ham yakka teg, ularga yopuvchi qism kerak emas.

```html
<p>Olmaota,<br>Abay koʻchasi, 10</p>
<hr>
<p>Bu endi boshqa boʻlim.</p>
```

### Izohlar

Izoh — brauzer koʻrsatmaydigan koddagi eslatma:

```html
<!-- TODO: bu yerga fotosurat qoʻshish -->
```

Izohlar eslatma qoldirish va belgilash qismlarini vaqtincha oʻchirib qoʻyishga yordam beradi.

:::tip Maslahat
VS Codeda satrni belgilang va `Ctrl+/` tugmalarini bosing — muharrir uni oʻzi izohga oʻraydi.
:::

## Amaliyot

«Men haqimda» sahifasini sarlavhalar, abzatslar va ajratib koʻrsatishlardan yigʻamiz.

1. `portfolio` papkasida `about.html` faylini yaratng.
2. Kodni qoʻying va saqlang.

```html title="about.html"
<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Men haqimda — Ism Familiya</title>
</head>
<body>
  <h1>Men haqimda</h1>
  <p>Mening ismim Ism Familiya, menga 14 yosh. Maktabda oʻqiyman va veb-dasturlashni oʻzlashtiryapman.</p>

  <h2>Mening qiziqishlarim</h2>
  <p>Menga eng koʻp <strong>raqamli formatda rasm chizish</strong> va sayt maketlarini yigʻish yoqadi.</p>
  <p>Aynan <em>rasm chizish</em>, dasturlash emas, meni veb-dizaynga olib keldi.</p>

  <h2>Mening maqsadlarim</h2>
  <p>Kurs oxiriga qadar men portfolio sayt yigʻishni xohlayman.<br>
  Unda mening ishlarim va kontaktlarim boʻladi.</p>

  <hr>

  <p>Bu boʻlimni keyinroq toʻldiraman.</p>
  <!-- Bu yerda koʻnikmalar roʻyxati boʻladi: u uchinchi darsda paydo boʻladi -->
</body>
</html>
```

3. Matnni oʻzingiznikiga almashtiring: ism, yosh va qiziqishlar.
4. `index.html`ni oching va ikkinchi abzatsdan keyin qoʻying:

```html
  <h2>Men haqimda</h2>
  <p>Menga interfeyslar yigʻish va ikonkalarni <em>chizish</em> <strong>yoqadi</strong>.</p>
  <!-- Bu yerga keyinroq «Men haqimda» sahifasiga havola qoʻshamiz -->
```

5. Ikkala sahifani ham saqlang va brauzerda oching: sarlavhalar abzatslardan katta, ajratilgan soʻzlar birinchi qarashdayoq koʻzga tashlanadi.

## Oʻz-oʻzini tekshirish

- [ ] Men sarlavhalar necha darajada boʻlishini va keraklisini qanday tanlashni bilaman.
- [ ] Men koddagi probellar va satr uzishlar matn koʻrinishiga nima uchun taʼsir qilmasligini tushuntira olaman.
- [ ] Men `strong` bilan `em` orasidagi farqni tushunaman.
- [ ] Men `about.html` sahifasini yigʻdim va asosiy sahifaga matn qoʻshdim.
