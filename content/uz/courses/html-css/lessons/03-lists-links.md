---
title: "Roʻyxatlar va havolalar: sayt navigatsiyasini yigʻamiz"
duration: 35
summary: "ul, ol va dl yordamida roʻyxatlar tuzamiz, sahifalarni havolalar bilan bogʻlaymiz, langarlar qoʻyamiz va sayt boʻylab harakatlanish mumkin boʻlgan menyu quramiz."
tags: [html, roʻyxatlar, havolalar, navigatsiya]
resources:
  - type: docs
    title: "MDNdagi havolalar boʻyicha qoʻllanma"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a"
    lang: en
    note: "href va target atributlari hamda sahifa fragmentiga havolalar haqidagi boʻlim — bizning langarlarimiz."
  - type: docs
    title: "MDNdagi HTML asoslari"
    url: "https://developer.mozilla.org/ru/docs/Learn/Getting_started_with_the_web/HTML_basics"
    lang: ru
    note: "Roʻyxatlar va havolalar yaratish haqidagi boʻlimlar: qisqacha va misollar bilan."
  - type: docs
    title: "MDNdagi HTML elementlari qoʻllanmasi"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element"
    lang: en
    note: "ul, ol, li, dl, dt va ddni toping — qoʻllanma har biri haqida nima deyishini solishtiring."
---

Bitta sahifadan iborat sayt — bu vizitka. Bir necha sahifadan iborat sayt esa allaqachon haqiqiy loyiha: unda menyu va sahifalar orasidagi oʻtishlar bor. Bu darsda siz roʻyxatlar tuzishni oʻrganasiz: koʻnikmalar, reja, oʻzingiz haqingizdagi faktlar. Va portfolioda qulay harakatlanish uchun sahifalarni havolalar bilan bogʻlaysiz.

## Nazariya

### Belgili va raqamlangan roʻyxatlar

Roʻyxat doim ikki darajadan iborat: konteyner va bandlar. `<ul>` — belgili roʻyxat, `<ol>` — raqamlangan roʻyxat, `<li>` esa ular ichidagi bitta band.

```html
<ul>
  <li>Rasm chizish</li>
  <li>Vyorstka</li>
</ul>

<ol>
  <li>HTMLni oʻrganish</li>
  <li>CSSni oʻzlashtirish</li>
</ol>
```

Birinchi roʻyxatda bandlar nuqtalar bilan, ikkinchisida 1 va 2 sonlari bilan belgilangan. Raqamlangan roʻyxat tartib muhim boʻlgan joyda kerak boʻladi: koʻrsatma, reja, bosqichlar.

### Tavsiflar roʻyxati

`<dl>` — «atama — tavsif» juftliklaridan iborat roʻyxat. Atama `<dt>`ga, tavsif `<dd>`ga yoziladi.

```html
<dl>
  <dt>Shahar</dt>
  <dd>Olmaota</dd>
  <dt>Tajriba</dt>
  <dd>Uch oy</dd>
</dl>
```

Brauzer tavsiflarni atamalardan oʻngga suradi, natijada ozoda juftliklar hosil boʻladi.

### Havolalar: a va href

Havola `<a>` tegi bilan yaratiladi, manzil esa `href` atributiga yoziladi.

```html
<a href="about.html">Men haqimda</a>
<a href="https://web.dev/learn/html">HTML boʻyicha kurs</a>
<a href="https://web.dev/learn/html" target="_blank" rel="noopener">Kurs yangi varaqda</a>
```

Birinchi havola sizning saytingizdagi sahifaga olib boradi, ikkinchisi boshqa saytga, uchinchisi esa uni yangi varaqda ochadi. `target="_blank"` atributi yangi varaq uchun javob beradi, `rel="noopener"` esa tashqi havolalar uchun xavfsizlik chorasi.

### Langarlar

Langar — shu sahifa ichidagi joyga havola. Maqsadga `id` qoʻyiladi, `href`ga esa `#` belgisi va shu `id` yoziladi.

```html
<a href="#skills">Koʻnikmalarga</a>

<h2 id="skills">Mening koʻnikmalarim</h2>
```

Boshqa sahifadan langarga oʻtish uchun `about.html#skills` deb yoziladi.

:::note Eslab qoling
`id` atributida `#` belgisi, probel va kirill harflari boʻlmaydi va u sahifada faqat bitta marta uchraydi. Fayl nomlari katta-kichik harflarga sezgir: `About.html` va `about.html` — bu turli nomlar.
:::

### Navigatsiyani yigʻamiz

Menyu — havolalar roʻyxati, shuning uchun uni ham roʻyxat sifatida belgilashadi.

```html
<ul class="menu">
  <li><a href="index.html">Asosiy</a></li>
  <li><a href="about.html">Men haqimda</a></li>
  <li><a href="works.html">Ishlar</a></li>
</ul>
```

Hozircha bu nuqtali oddiy roʻyxat. CSS boʻyicha darslarda siz uni ozoda panelga aylantirasiz, hozircha esa u allaqachon ishlaydi: har bir band oʻz sahifasiga olib boradi.

## Amaliyot

1. `about.html`ni oching va roʻyxatlarni `<hr>`dan oldin qoʻying.

```html
  <h2 id="skills">Mening koʻnikmalarim</h2>
  <ul>
    <li>Raqamli formatda rasm chizish</li>
    <li>HTML asoslari</li>
    <li>Toza matn</li>
  </ul>

  <h2>Oʻquv rejasi</h2>
  <ol>
    <li>HTMLni oʻrganish</li>
    <li>CSSni oʻzlashtirish</li>
    <li>Portfolioni yigʻish</li>
  </ol>

  <h2>Men haqimda faktlar</h2>
  <dl>
    <dt>Shahar</dt>
    <dd>Olmaota</dd>
    <dt>Sevimli fan</dt>
    <dd>Informatika</dd>
  </dl>
```

2. `<h1>Men haqimda</h1>`dan darhol keyin langar-havola qoʻshing: `<p><a href="#skills">Toʻgʻri koʻnikmalarga</a></p>`.
3. `index.html`ga `<body>`dan darhol keyin `site-header` blokini qoʻying va izohni oxirgi abzats bilan almashtiring — shu fayl hosil boʻladi.

```html title="index.html"
<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ism Familiya — portfolio sayt</title>
</head>
<body>
  <div class="site-header">
    <p class="site-name">Ism Familiya</p>
    <ul class="menu">
      <li><a href="index.html">Asosiy</a></li>
      <li><a href="about.html">Men haqimda</a></li>
      <li><a href="works.html">Ishlar</a></li>
    </ul>
  </div>

  <h1>Salom, men Ism Familiya</h1>
  <p>Men saytlar yasashni oʻrganyapman va bu mening birinchi loyiham.</p>
  <p>Bu yerda tez orada mening ishlarim paydo boʻladi.</p>

  <h2>Men haqimda</h2>
  <p>Menga interfeyslar yigʻish va ikonkalarni <em>chizish</em> <strong>yoqadi</strong>.</p>
  <p><a href="about.html#skills">Nimalarni bilaman</a></p>
</body>
</html>
```

4. `works.html`ni — ishlar sahifasini — yaratng.

```html title="works.html"
<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mening ishlarim — Ism Familiya</title>
</head>
<body>
  <div class="site-header">
    <p class="site-name">Ism Familiya</p>
    <ul class="menu">
      <li><a href="index.html">Asosiy</a></li>
      <li><a href="about.html">Men haqimda</a></li>
      <li><a href="works.html">Ishlar</a></li>
    </ul>
  </div>

  <h1>Mening ishlarim</h1>
  <p>Hozircha bu yer boʻsh, lekin tez orada birinchi loyihalar paydo boʻladi.</p>
</body>
</html>
```

5. `about.html`da `index.html`dan `site-header` blokini nusxalab oling va uni `<body>`dan darhol keyin qoʻying.
6. Hammasini saqlang va tekshiring: har bir sahifadagi har bir menyu bandi, «Nimalarni bilaman» havolasi va «Toʻgʻri koʻnikmalarga» langari.

:::warning Ehtiyot boʻling
Agar havola ochilmasa, fayl nomini harfma-harf tekshiring va u siz oʻtayotgan sahifa bilan bir papkada yotishini aniqlang.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men `ul`ning `ol`dan farqini bilaman va `dl` qachon kerak boʻlishini tushuntira olaman.
- [ ] Men oʻz saytimning ikki sahifasini havola bilan bogʻlay olaman.
- [ ] Men langar qoʻydim va boshqa sahifadan unga oʻtaman.
- [ ] Uchala sahifada ham menyu bor va har bir band kerakli joyga olib boradi.
