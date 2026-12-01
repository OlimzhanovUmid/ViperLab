---
title: "Semantika va qulaylik: har kim uchun qulay sayt"
duration: 40
summary: "div oʻrnini header, main, footer va nav bilan almashtiramiz, mazmunli alt yozamiz, aria-atributlar qoʻshamiz, kontrast va klaviatura bilan harakatlanishni tekshiramiz."
tags: [html, semantika, qulaylik, aria]
resources:
  - type: docs
    title: "MDNdagi veb-qulaylik"
    url: "https://developer.mozilla.org/en-US/docs/Learn/Accessibility"
    lang: en
    note: "Qulaylik nima ekanligi, HTML va qulaylik, shuningdek matnli alternativalar haqidagi darslar."
  - type: docs
    title: "MDNdagi qulaylik"
    url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility"
    lang: en
    note: "Umumiy koʻrinish: qulaylik kim uchun qilinadi va har bir dasturchi qanday odatlarni hosil qilishi kerak."
  - type: docs
    title: "MDNdagi header tegi boʻyicha qoʻllanma"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/header"
    lang: en
    note: "Tavsif va misol: header oddiy div dan nimasi bilan farq qiladi."
  - type: docs
    title: "MDNdagi HTML-elementlar boʻyicha qoʻllanma"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element"
    lang: en
    note: "main, nav, footer, section va article ni toping: har biri haqida qisqa tavsiflar."
---

Sayt tayyor koʻrinadi, lekin brauzer va yordamchi dasturlar hali uning sayt boshi qayerda, menyu qayerda, asosiy matn qayerda ekanligini tushunmaydi. Ular faqat tarqoq holda turgan `div` larni koʻradi. Bu darsda siz sahifani mazmuniga koʻra belgilashni va saytdan klaviatura bilan ham, zaif koʻrishda ham qulay foydalanishni tekshirishni oʻrganasiz. Tashqi koʻrinish deyarli oʻzgarmaydi — oʻzgaradigan narsa mashinalar nimani «koʻrish»i.

## Nazariya

### Semantika nima uchun kerak

`div` va `span` — neytral konteynerlar: ular mazmun haqida hech narsa demaydi. Semantik teglar blokning rolini tasvirlaydi. Sahifani ovozli oʻqib beradigan dastur «navigatsiya» yoki «asosiy mazmun» deb xabar beradi va ularga darhol oʻtish imkonini beradi. Qidiruv tizimi tuzilishni yaxshiroq tushunadi. Odam uchun ham kodni oʻqish osonroq: `<footer>` `<div class="footer">` dan tushunarliroq.

### header, nav, main, footer

```html
<header class="site-header">
  <nav aria-label="Asosiy menyu">
    <ul class="menu">
      <li><a href="index.html">Bosh sahifa</a></li>
    </ul>
  </nav>
</header>

<main></main>

<footer></footer>
```

`header` — sayt boshi, `nav` — navigatsiya, `main` — asosiy matn, `footer` — sayt tagi. Sahifada faqat bitta `main` boʻlishi kerak. Stillarimiz klasslar boʻyicha yozilgan, shuning uchun tegni almashtirish hech narsani buzmaydi.

### section va article

`main` ichida ham semantika bor. `section` — oʻz sarlavhasi bor boʻlim, `article` — sahifadan alohida ham mazmunli boʻlgan mustaqil qism. Ish kartochkasi — `article`, «Men haqimda» bloki — `section`.

### Rasmlar uchun alt

`alt` dagi matn rasmda nima ekanligini tasvirlashi kerak — «rasm» degan soʻz yetarli emas. Yonida allaqachon matn bor boʻlgan dekorativ rasmlar boʻsh `alt=""` bilan belgilanadi — dastur ularni oʻtkazib yuboradi.

```html
<img class="avatar" src="images/avatar.svg" alt="" width="56" height="56">
<p class="site-name">Ism Familiya</p>
```

Avatar ism yonida turibdi, shuning uchun ovozli oʻqish uchun u ortiqcha.

### aria-atributlar

ARIA — oddiy HTML yetishmaydigan joyga qoʻshimcha mazmunli maʼlumot qoʻshadi:

- `aria-label` — koʻrinadigan matni yoʻq element uchun nom;
- `aria-current="page"` — joriy menyu bandini belgilaydi;
- `aria-hidden="true"` — element dekorativ boʻlganda uni ovozli oʻqish dasturlaridan yashiradi.

```html
<a href="index.html" aria-current="page">Bosh sahifa</a>
<a class="to-top" href="#top" aria-label="Yuqoriga">↑</a>
```

Oʻq shaklidagi havolada soʻzlar yoʻq, shuning uchun unga `aria-label` orqali nom berilgan.

:::note Eslab qoling
Avval semantik teg, faqat keyin ARIA. Teg doim ishlaydi, atributni esa sahifa oʻzgarganda yangilashni unutmaslik kerak.
:::

### Kontrast

Zaif koʻradigan odamlar matnni faqat u bilan fon orasida yetarli farq boʻlganda ajrata oladi. Oddiy matn uchun kontrast 4.5:1 dan past boʻlmasligi kerak: oq fonda och kulrang oʻtmaydi, toʻq kulrang oʻtadi. Nisbatni tekshirishda dasturchi paneli yordam beradi: matn rangini bosing va koeffitsientni koʻrasiz.

### Klaviatura bilan harakatlanish

Koʻp odamlar sichqonchadan foydalanmaydi: ular havolalar boʻylab Tab tugmasi bilan yuradi, Shift+Tab orqali orqaga qaytadi va Enter ni bosadi. Hozir fokus turgan joy yaxshi koʻrinishi kerak.

```css
a:focus-visible,
button:focus-visible {
  outline: 3px solid #4f46e5;
  outline-offset: 2px;
}
```

Klaviatura bilan fokus turgan havola yoki tugma atrofida binafsha rama paydo boʻladi.

:::tip Maslahat
Sichqonchani qoʻyib qoʻying va saytingizni Tab tugmasi bilan boshidan oxirigacha bosib oʻting. Qayerdaligingiz tushunarsiz yoki biror narsa mavjud emas boʻlsa — aynan shu kamchilikdir.
:::

## Amaliyot

1. `index.html` faylida sayt boshini semantik taga almashtiring va oʻtkazib yuborish havolasini qoʻshing — u birinchi boʻlib fokusga tushadi va darhol matnga olib boradi.

```html title="index.html"
<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ism Familiya — portfolio sayt</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="styles.css">
</head>
<body id="top">
  <a class="skip-link" href="#content">Mazmunga oʻtish</a>

  <header class="site-header">
    <img class="avatar" src="images/avatar.svg" alt="" width="56" height="56">
    <p class="site-name">Ism Familiya</p>
    <nav aria-label="Asosiy menyu">
      <ul class="menu">
        <li><a href="index.html" aria-current="page">Bosh sahifa</a></li>
        <li><a href="about.html">Men haqimda</a></li>
        <li><a href="works.html">Ishlar</a></li>
        <li><a href="contacts.html">Aloqa</a></li>
      </ul>
    </nav>
  </header>
```

2. Faylni davom ettiring: asosiy matn, sayt tagi va yuqoriga tugmasi.

```html
  <main id="content" class="container">
    <h1>Salom, men Ism Familiyaman</h1>
    <p class="tagline">Men sayt yaratishni oʻrganyapman va bu mening birinchi loyiham.</p>

    <section class="card">
      <h2>Men haqimda</h2>
      <p>Menga interfeyslarni yigʻish va ikonkalarni <em>chizish</em> <strong>yoqadi</strong>.</p>
      <p><a href="about.html">Men haqimda batafsil</a></p>
    </section>

    <section>
      <h2>Soʻnggi ishlar</h2>
      <p><a href="works.html">Barcha ishlarni koʻrish</a></p>
    </section>
  </main>

  <footer class="site-footer">
    <p>Ism Familiya, 2026. Menga yozing: <a href="contacts.html">forma orqali</a></p>
  </footer>

  <a class="to-top" href="#top" aria-label="Yuqoriga">↑</a>
</body>
</html>
```

3. Qolgan sahifalarda ham takrorlang: `div class="site-header"` ni `header` ga almashtiring, menyuni `aria-label` bilan `nav` ga oʻrang, matnli konteynerni `main id="content"` bilan almashtiring, menyuda joriy sahifaga `aria-current="page"` qoʻshing.
4. `works.html` faylida har bir `div class="work"` blokini `article` tegi bilan almashtiring. Ish rasmlarining `alt` atributini tekshiring: u ishni tasvirlaydi, «rasm» degan soʻz bilan cheklanmaydi.
5. Oʻtkazib yuborish havolasi, fokus va sayt tagining stillarini qoʻshing.

```css
.skip-link {
  position: absolute;
  left: -999px;
  top: 8px;
  z-index: 100;
  padding: 8px 12px;
  border: 2px solid #4f46e5;
  border-radius: 8px;
  background-color: #ffffff;
}

.skip-link:focus {
  left: 8px;
}

a:focus-visible,
button:focus-visible {
  outline: 3px solid #4f46e5;
  outline-offset: 2px;
}

.site-footer {
  padding: 24px 16px;
  background-color: #eef2ff;
}
```

6. Tekshiring: yuklangandan darhol keyin Tab tugmasini bosing — birinchi boʻlib «Mazmunga oʻtish» havolasi paydo boʻladi. Butun sahifani klaviatura bilan bosib oʻting va fokus hech qayerda yoʻqolmasligiga ishonch hosil qiling.

## Oʻz-oʻzini tekshirish

- [ ] Men `div` ni semantik teglar bilan almashtirish nima uchun kerakligini tushuntira olaman.
- [ ] Men rasmga qachon `alt` kerakligini, qachon esa boʻsh boʻlishi kerakligini bilaman.
- [ ] Men portfolioning barcha sahifalarini mazmuniga koʻra belgiladim va `aria`-atributlar qoʻshdim.
- [ ] Men saytimni klaviatura bilan bosib oʻtdim va har bir elementdagi fokusni koʻrdim.
