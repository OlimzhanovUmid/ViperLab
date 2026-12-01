---
title: "Rasmlar, video va audio: saytga media qoʻshamiz"
duration: 40
summary: "Tasvirlarni qoʻshamiz, alt, formatlar va oʻlchamlarni koʻrib chiqamiz, video va audioni ulaymiz va loyiha fayllariga yoʻlarni toʻgʻri yozishni oʻrganamiz."
tags: [html, rasmlar, media, yoʻllar]
resources:
  - type: docs
    title: "MDNdagi img tegi boʻyicha qoʻllanmasi"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img"
    lang: en
    note: "src, alt, width va height atributlari, pastda esa qoʻllab-quvvatlanadigan tasvir formatlari roʻyxati."
  - type: docs
    title: "MDNdagi HTML asoslari"
    url: "https://developer.mozilla.org/ru/docs/Learn/Getting_started_with_the_web/HTML_basics"
    lang: ru
    note: "HTMLdagi tasvirlar haqidagi boʻlim: rasmni qanday qoʻshish va unga yoʻlni qanday yozish."
  - type: docs
    title: "MDNdagi HTML elementlari qoʻllanmasi"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element"
    lang: en
    note: "video, audio va sourceni toping: controls, poster va type atributlari."
---

Rasmsiz portfolio hech kimni ishontirmaydi: oʻquvchi ishlar haqida faqat oʻqib qolmay, ularni koʻrishi kerak. Bugun siz saytga avatar, ishlarning tasvirlari, video va audio qoʻshasiz. Ayni paytda fayllarni qayerda saqlash va ularga yoʻlni qanday toʻgʻri yozishni ham koʻrib chiqasiz.

## Nazariya

### img tegi

Rasm yakka `<img>` tegi bilan qoʻshiladi. Uning ikkita majburiy atributi bor — `src` va `alt`.

```html
<img src="images/avatar.svg" alt="Avatar: binafsha fondagi oq siluet" width="120" height="120">
```

`src` — faylga yoʻl. `alt` — matnli tavsif: rasm yuklanmasa u koʻrinadi va uni koʻr foydalanuvchilar uchun moʻljallangan dasturlar ovoz chiqarib oʻqib beradi.

### Tasvir formatlari

- JPEG — fotosuratlar va shaffofligi boʻlmagan rasmlar, hajmi kichik;
- PNG — shaffoflik, ikonkalar, skrinshotlar;
- SVG — vektor grafika: kod bilan chiziladi va qanchalik kattalashtirilsa ham sifatini yoʻqotmaydi;
- WebP — zamonaviy format, JPEG va PNGdan yengil;
- GIF — ovozsiz oddiy animatsiya.

Fotosuratlar uchun JPEG yoki WebPni, logotiplar va ikonkalar uchun SVGni oling.

### Oʻlchamlar

`width` va `height` atributlari oʻlchamlarni pikselda belgilaydi, `px` soʻzisiz.

```html
<img src="images/avatar.svg" alt="Avatar" width="56" height="56">
```

Rasm 56 ga 56 piksel oʻlchamda koʻrsatiladi. Bu atributlarni doim koʻrsatib turishga arziydi: brauzer joy oldindan ajratib qoʻyadi va sahifa yuklanish paytida sakrab turmaydi.

### Nisbiy yoʻllar

`src`dagi yoʻl joriy sahifa turgan papkadan hisoblanadi:

- `avatar.svg` — fayl sahifa yonida yotadi;
- `images/avatar.svg` — fayl `images` ichki papkasida;
- `../images/avatar.svg` — bitta daraja yuqoriga chiqish, soʻng `images`ga kirish.

:::note Eslab qoling
Saytning barcha fayllarini bitta loyiha papkasida saqlang va yoʻlni hech qachon diskdan boshlab koʻrsatmang, masalan `C:/Users/...`. Boshqa kompyuterda yoki hostingda bunday yoʻl ishlamaydi.
:::

### Video va audio

Video `<video>` tegi bilan, ovoz `<audio>` tegi bilan qoʻshiladi. `controls` atributi ijro panelini qoʻshadi.

```html
<video controls width="400" poster="images/work-1.svg">
  <source src="video/demo.mp4" type="video/mp4">
  Sizning brauzeringiz videoni qoʻllab-quvvatlamaydi.
</video>

<audio controls src="audio/voice.mp3"></audio>
```

`poster` — rolik ishga tushirilguncha koʻrinadigan rasm. `<video>` ichidagi matn faqat juda eski brauzerda koʻrinadi.

:::warning Ehtiyot boʻling
Ovozni `autoplay` atributi bilan avtomatik yoqmang: kutilmagan musiqa qoʻrqitadi va xalaqit beradi. Oʻquvchi ijro tugmasini oʻzi bosin.
:::

## Amaliyot

1. `portfolio` papkasida `images` papkasini yaratng, uning ichida esa shu kodli `avatar.svg` faylini yaratng.

```xml title="images/avatar.svg"
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <rect width="200" height="200" rx="24" fill="#4f46e5"/>
  <circle cx="100" cy="78" r="34" fill="#ffffff"/>
  <path d="M40 180c0-36 27-58 60-58s60 22 60 58z" fill="#ffffff"/>
</svg>
```

2. Har bir sahifada avatarni headerga, ismdan oldin qoʻshing.

```html
  <div class="site-header">
    <img src="images/avatar.svg" alt="Avatar: binafsha fondagi oq siluet" width="56" height="56">
    <p class="site-name">Ism Familiya</p>
```

3. Shu yerda ishlar uchun toʻrtta vaqtincha rasm yaratng. Birinchisi — `work-1.svg`; qolganlari uchun kodni `work-2.svg`, `work-3.svg` va `work-4.svg`ga nusxalang, toʻrtburchakning `fill` rangini va yozuvni oʻzgartiring.

```xml title="images/work-1.svg"
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260" width="400" height="260">
  <rect width="400" height="260" fill="#f59e0b"/>
  <circle cx="200" cy="110" r="60" fill="#ffffff"/>
  <text x="200" y="225" text-anchor="middle" font-size="28" font-family="Arial, sans-serif" fill="#1f2937">Ish 1</text>
</svg>
```

4. `works.html`da «Hozircha bu yer boʻsh…» abzatsini birinchi ikki ish bilan almashtiring, soʻng xuddi shu tarzda uchinchi va toʻrtinchi ishni qoʻshing.

```html
  <h1>Mening ishlarim</h1>

  <h2>«Kosmos» plakati</h2>
  <img src="images/work-1.svg" alt="Plakat: toʻq sariq fondagi oq doira" width="400" height="260">
  <p>Mashq ishi: oddiy shakllardan tashkil topgan kompozitsiya.</p>

  <h2>Ilova uchun ikonkalar</h2>
  <img src="images/work-2.svg" alt="Yashil fondagi ikonkalar toʻplami" width="400" height="260">
  <p>Yagona uslubdagi oltita ikonka.</p>
```

5. `portfolio` papkasiga ikkita yangi papka — `video` va `audio` — qoʻying va ularga telefondan istalgan qisqa `demo.mp4` roligini va `voice.mp3` ovozli yozuvini nusxalang. Ularni `works.html`ning oxiriga qoʻshing.

```html
  <h2>Video versiya</h2>
  <video controls width="400" poster="images/work-1.svg">
    <source src="video/demo.mp4" type="video/mp4">
    Sizning brauzeringiz videoni qoʻllab-quvvatlamaydi.
  </video>

  <h2>Ovozli salomlashuv</h2>
  <audio controls src="audio/voice.mp3"></audio>
```

6. Saqlang va tekshiring: barcha rasmlar oʻz joyida, rolik va ovoz tugma bilan ishga tushadi.

## Oʻz-oʻzini tekshirish

- [ ] Men `alt` nima uchun kerakligini tushuntira olaman.
- [ ] Men qachon JPEG, qachon SVG olishni bilaman.
- [ ] Men `images` papkasini yigʻdim va rasmlarni nisbiy yoʻllar bilan uladim.
- [ ] Ishlar sahifasida video va audio ishlaydi.
