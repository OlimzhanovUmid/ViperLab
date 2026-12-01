---
title: "Adaptivlik: har qanday ekranda qulay sayt"
duration: 45
summary: "Portfolioni ham telefonda, ham katta monitorda qulay qilamiz: viewport, mobile-first yondashuvi, media queries, foizlar, rem va clamp."
tags: [css, adaptivlik, media queries, rem]
resources:
  - type: docs
    title: "MDNdagi media queriesdan foydalanish"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries"
    lang: en
    note: "min-width va max-width, shuningdek kenglik diapazonlarini qanday qurish haqidagi boʻlimlar."
  - type: docs
    title: "MDNdagi length turi"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/length"
    lang: en
    note: "Roʻyxatdan rem, vw va foizlarni toping: har bir birligi nimaga asoslanib hisoblanishini aniqlang."
  - type: course
    title: "web.dev saytida adaptiv dizaynni oʻrganing"
    url: "https://web.dev/learn/design"
    lang: en
    note: "Media queries va adaptiv tipografiya haqidagi darslar."
  - type: docs
    title: "MDNdagi CSS: kaskad stil jadvallari"
    url: "https://developer.mozilla.org/ru/docs/Web/CSS"
    lang: ru
    note: "Kelajak uchun qoʻllanma: uzunlik birliklarining qiymatlari va viewport."
---

Tashrif buyuruvchilarning yarmi portfolioningizni telefondan ochadi. Agar sahifa faqat keng ekran uchun qilingan boʻlsa, ular matnni barmoqlari bilan kattalashtirishga majbur boʻladi. Bu darsda siz saytni adaptiv qilasiz: telefonda hamma narsa bitta ustunga tiziladi, katta ekranlarda ikki-uch ustun paydo boʻladi. Yondashuvning asosi — mobile-first: avval kichik ekran haqida oʻylaymiz, soʻng kattasi uchun qoʻshamiz.

## Nazariya

### viewport

Birinchi darsda siz uni tahlil qilmasdan turib `<head>` ichiga viewport haqidagi satrni qoʻygan edingiz. Endi vaqti keldi.

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

`width=device-width` brauzerga shuni aytadi: «sahifa kengligi qurilma ekranining kengligiga teng». Bu satrsiz telefon sahifani taxminan 980 piksel kenglikda chizadi va sigʻishi uchun kichraytiradi — harflar mayda boʻlib chiqadi. `initial-scale=1` kattalashtirishsiz boshlangʻich masshtabni belgilaydi.

### Mobile-first yondashuvi

Bu yondashuvda asosiy stillar telefon uchun yoziladi, katta ekranlar uchun esa media soʻrovlar orqali aniqrostiruvchi qoidalar qoʻshiladi. Kod kamroq chiqadi: hech narsani «bekor qilish» shart emas, faqat toʻldirish kifoya. Bundan tashqari, telefon — eng qattiq cheklov: unda yaxshi chiqqan narsa deyarli doim keng ekranda ham yaxshi koʻrinadi.

### Media queries

Media soʻrov — uning ichidagi stillar qoʻllanadigan shart.

```css
h1 {
  font-size: 32px;
}

@media (min-width: 768px) {
  h1 {
    font-size: 48px;
  }
}
```

Ekran kengligi hali 768 pikselga yetmaganda sarlavha 32 pikselga teng, shu kenglikdan boshlab esa 48 pikselga teng boʻladi. `max-width` sharti teskari ishlaydi: stillar koʻrsatilgan kenglikgacha amal qiladi. Keng tarqalgan breakpointlar: 600 piksel — planshet, 900 — noutbuk, 1200 — statsionar monitor.

### Foizlar

Foiz ota-elementning oʻlchamidan hisoblanadi.

```css
img {
  max-width: 100%;
}
```

Rasm oʻz konteyneridan keng boʻlib ketmaydi: telefonda siqiladi, monitorda esa dastlabki oʻlchamida qoladi.

```css
.container {
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  padding: 0 16px;
}
```

Konteyner ekranning butun kengligini egallaydi, lekin 960 pikseldan oshmaydi va markazga tekislanadi. Unga har bir sahifaning mazmunini oʻrash qulay.

### rem

`rem` — sahifa ildizining shrift oʻlchami, standart holatda 16 piksel. Demak, 1.5rem — bu 24 piksel.

```css
p {
  font-size: 1.125rem;
}
```

Paragraflar 18 piksel oʻlchamga keldi. `px` bilan farq oʻquvchi brauzer sozlamalarida shriftni kattalashtirganda koʻrinadi: `rem` bilan yozilgan matn u bilan birga kattalashadi, `px` bilan yozilgan matn esa avvalgidek qoladi.

### clamp

Funksiya uchta qiymat qabul qiladi: minimum, afzal koʻriladigan va maksimum.

```css
h1 {
  font-size: clamp(2rem, 5vw + 1rem, 3.5rem);
}
```

Sarlavha oyna bilan birga kattalashadi: `vw` — bu oyna kengligining 1 foizi. Tor ekranda u 2rem dan pastga tushmaydi, keng ekranda esa 3.5rem dan oshmaydi.

:::note Eslab qoling
Bazaviy stillarni telefon uchun yozing va `min-width` orqali kengaytiring. Shunda qoidalar kamroq boʻladi, xatolar ham.
:::

:::tip Maslahat
Dasturchi panelida `Ctrl+Shift+M` tugmalarini bosing — adaptiv dizayn rejimi yoqiladi. Istalgan telefon modelini tanlang va rama chetidan torting: layout qayerda buzilayotgani darhol koʻrinadi.
:::

:::warning Ehtiyot boʻling
Adaptivlikni faqat kompyuterda oynani kichraytirib tekshirmang. Telefonda kursor bilan ustiga kelish yoʻq, barmoq bilan esa kichik tugmaga tegish qiyin — elementlar yirik boʻlishi kerak.
:::

## Amaliyot

1. Har bir sahifaning mazmunini konteynerga oʻrang: `index.html` faylini oching va `site-header` blokidan darhol keyin `<div class="container">` qoʻying, yopuvchi `</div>` ni esa `</body>` dan oldin qoʻying. Qolgan sahifalar uchun ham takrorlang.
2. Konteyner stillarini `styles.css` fayliga qoʻshing, `.works` qoidasidan esa `padding: 16px` satrini olib tashlang — boʻshliqlarni endi konteyner beradi.

```css
.container {
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  padding: 16px;
}
```

3. Shriftlarni nisbiy birliklarga oʻtkazing: `body`, `h1` va `h2` qoidalarini almashtiring.

```css
body {
  font-family: "Montserrat", Arial, sans-serif;
  font-size: 1rem;
  line-height: 1.6;
  color: #1f2937;
}

h1 {
  font-size: clamp(2rem, 5vw + 1rem, 3.5rem);
  font-weight: 700;
  line-height: 1.2;
  color: #4f46e5;
}

h2 {
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.3;
}
```

4. `about.html` faylida `profile` blokini kesib oling, qolgan matnni `<div>` ichiga oʻrang, `profile` ni undan keyin qoʻying, hammasini birga esa konteyner ichidagi `about` blokiga soling.

```html
  <div class="container">
    <div class="about">
      <div>
        <h1>Men haqimda</h1>
        <p><a href="#skills">Darhol koʻnikmalarga</a></p>
        <!-- qolgan sarlavhalar, paragraflar va roʻyxatlar -->
      </div>
      <div class="profile">
        <img src="images/avatar.svg" alt="Portret: binafsha fonda oq siluet" width="96" height="96">
        <h2>Ism Familiya</h2>
        <p>Chizaman, sahifalar yasayman va interfeyslar yaratishni oʻrganyapman.</p>
      </div>
    </div>
  </div>
```

5. «Men haqimda» sahifasiga layout qoʻshing: telefonda bitta ustun, 768 pikseldan boshlab — ikkita.

```css
.about {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
}

@media (min-width: 768px) {
  .about {
    grid-template-columns: 2fr 1fr;
    gap: 32px;
  }
}
```

6. `.works` qoidasidagi `grid-template-columns` satrini breakpointlar bilan uchta qoidaga almashtiring.

```css
.works {
  grid-template-columns: 1fr;
}

@media (min-width: 600px) {
  .works {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 900px) {
  .works {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

7. Adaptiv dizayn rejimini yoqing va barcha sahifalarni 360, 768 va 1200 piksel kenglikda tekshiring.

## Oʻz-oʻzini tekshirish

- [ ] Men `head` da viewport satri nima uchun kerakligini tushuntira olaman.
- [ ] Men `min-width` bilan media soʻrov qanday ishlishini bilaman.
- [ ] Men portfolio shriftlarini `rem` va `clamp` ga oʻtkazdim.
- [ ] Mening saytim telefonda ham, keng ekranda ham gorizontal scrollsiz qayta quriladi.
