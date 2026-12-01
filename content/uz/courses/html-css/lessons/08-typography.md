---
title: "Shriftlar: portfolio tipografiyasi va Google Fonts"
duration: 35
summary: "Sayt shriftlarini sozlaymiz: font-family, oʻlcham, qalinlik va satrlar orasidagi masofa, Google Fontsdan veb-shrift ulaymiz va zaxira shriftlarni belgilaymiz."
tags: [css, shriftlar, tipografiya, google fonts]
resources:
  - type: tool
    title: "Google Fonts — bepul shriftlar kutubxonasi"
    url: "https://fonts.google.com/"
    lang: en
    note: "Serifsiz shriftni tanlang, masalan Montserrat, Get font tugmasini bosing va tayyor link tegini nusxalang."
  - type: docs
    title: "MDNdagi font-family xususiyati"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/font-family"
    lang: en
    note: "Shriftlar stekining sintaksisi va umumiy oilalar roʻyxati: serif, sans-serif, monospace."
  - type: docs
    title: "MDNdagi font-size xususiyati"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/font-size"
    lang: en
    note: "Pikseldagi oʻlchamlar va sarlavhalar standart holatda qanday masshtablanishi."
  - type: docs
    title: "MDNdagi line-height xususiyati"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/line-height"
    lang: en
    note: "Oʻlchamsiz qiymatlar boʻlimi: nima uchun 24px emas, 1.5 deb yoziladi."
---

Shrift — bu saytning ovozi. Bir xil matn Arial va Montserratda turlicha taassurot qoldiradi. Bu darsda siz portfolio uchun shrift tanlaysiz, oʻlchamlar va satrlar orasidagi masofalarni belgilaysiz hamda har qanday kompyuterda bir xil koʻrinadigan Google Fonts veb-shriftini ulaysiz.

## Nazariya

### font-family

Xususiyat matn shriftini belgilaydi. Undan keyin stek yoziladi — vergul bilan ajratilgan shriftlar roʻyxati.

```css
body {
  font-family: Georgia, "Times New Roman", serif;
}
```

Brauzer roʻyxatdagi birinchi shriftni oladi. Agar u kompyuterda boʻlmasa, keyingisiga oʻtadi. Probelli nom qoʻshtirnoq ichiga olinadi, oxirida doim umumiy oila koʻrsatiladi.

### Zaxira shriftlar

Stekning oxiriga har qanday qurilmada albatta mavjud boʻlgan shrift va umumiy oila qoʻyiladi.

```css
body {
  font-family: "Montserrat", Arial, sans-serif;
}
```

Agar Montserrat yuklanmasa, masalan internet boʻlmasa, matn Arial shriftida koʻrsatiladi. U ham boʻlmasa — istalgan serifsiz shrift bilan. Sahifa har qanday holatda oʻqiladigan boʻlib qoladi.

### font-size

Shrift oʻlchamini belgilaydi. Standart holatda sahifadagi matn — 16 piksel.

```css
p {
  font-size: 18px;
}

h1 {
  font-size: 40px;
}
```

Paragraflar biroz yiriklashdi, asosiy sarlavha esa sezilarli kattalashdi — standart 32 piksel oʻrniga 40 piksel.

### font-weight

Harflarning qalinligi. `400` — oddiy, `700` — qalin; shuningdek `300` — ingichka va `600` — yarim qalin ham uchraydi.

```css
h1 {
  font-weight: 400;
}

.site-name {
  font-weight: 700;
}
```

Asosiy sarlavha ingichka, sayt boshidagi ism esa qalin boʻldi. Qiymat faqat tanlangan shriftda shunday qalinlik mavjud boʻlsa ishlaydi.

### line-height

Paragraf ichidagi satrlar orasidagi masofa.

```css
p {
  line-height: 1.6;
}
```

Birliksiz son — shrift oʻlchamining koʻpaytuvchisi: satrlar orasi ochilib, uzun matnni oʻqish osonlashdi. Standart holatda masofa taxminan 1.2, asosiy matn uchun 1.5–1.6 olinadi.

### Google Fontsni ulash

Google Fonts shriftlarni bepul taklif qiladi. Saytda shriftni tanlang va tayyor `link` tegini olguningizcha koʻrsatmalarga amal qiling. Ikki qalinlikdagi Montserrat uchun u quyidagicha koʻrinadi:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700&display=swap" rel="stylesheet">
```

Bu uch satr `styles.css` ulanishidan oldin `<head>` ichiga qoʻyiladi. Birinchi ikkitasi yuklanishni tezlashtiradi, uchinchisi esa Montserrat shriftini 400 va 700 qalinlikda ulaydi.

:::note Eslab qoling
Stekda doim zaxira shrift va umumiy oilani koʻrsating. Veb-shrift yuklanmasligi mumkin — matn unisiz ham oʻqiladigan boʻlib qolishi kerak.
:::

:::tip Maslahat
Saytga bir-ikki shrift va faqat kerakli qalinliklarni oling. Har bir qalinlik — oʻquvchi yuklab olishga majbur boʻladigan alohida fayl.
:::

## Amaliyot

1. Google Fontsni oching, Montserratni toping va olingan kodni nazariyadagi misol bilan solishtiring.
2. Uchta `link` tegini barcha sahifalarda `<head>` ichiga qoʻshing — `styles.css` yozilgan qatordan oldin.
3. `styles.css` faylidagi `body` qoidasini almashtiring.

```css
body {
  margin: 0;
  font-family: "Montserrat", Arial, sans-serif;
  font-size: 16px;
  line-height: 1.6;
  color: #1f2937;
  background-color: #ffffff;
}
```

4. Sarlavhalarga oʻlcham va qalinlik bering — eski `h1` va `h2` qoidalarini almashtiring.

```css
h1 {
  font-size: 40px;
  font-weight: 700;
  line-height: 1.2;
  color: #4f46e5;
}

h2 {
  font-size: 24px;
  font-weight: 700;
  line-height: 1.3;
}
```

5. Saqlang va sahifalarni `Ctrl+Shift+R` tugmalari bilan yangilang. Matn yangi shrift bilan terilgan, sarlavhalar esa sezilarli kattalashgan.
6. Zaxirani tekshiring: dasturchi panelida Network varagʻida Offline katagchasini belgilang va sahifani yangilang — matn Arial shriftida koʻrsatiladi. Belgini olib tashlang.

## Oʻz-oʻzini tekshirish

- [ ] Men `font-family` da nima uchun bir nechta shrift sanab oʻtilishini tushuntira olaman.
- [ ] Men `font-size`, `font-weight` va `line-height` nima qilishini bilaman.
- [ ] Men portfolioning barcha sahifalariga veb-shrift uladim.
- [ ] Men internetsiz sayt oʻqiladigan boʻlib qolishini tekshirdim.
