---
title: "Blok modeli: oʻlchamlar, boʻshliqlar va ramalar"
duration: 40
summary: "Blok modelini portfolio kartalari misolida koʻrib chiqamiz: width va height, padding, margin, border, box-sizing, fon va yaxlitlangan burchaklar."
tags: [css, blok modeli, boʻshliqlar, box-sizing]
resources:
  - type: docs
    title: "MDNdagi CSS blok modeli"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_model"
    lang: en
    note: "Tartib bilan oʻqing: mazmun, padding, border va margin — sxemada quti nimalardan tashkil topishi koʻrinadi."
  - type: docs
    title: "MDNdagi box-sizing xususiyati"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/box-sizing"
    lang: en
    note: "border-box qiymati haqidagi boʻlim: nima uchun uni barcha elementlar uchun yoqishadi."
  - type: tutorial
    title: "W3Schoolsdagi CSS darsligi"
    url: "https://www.w3schools.com/css/"
    lang: en
    note: "CSS Padding, CSS Margin va CSS Border boʻlimlari: boʻshliqning har bir tomoni uchun alohida sahifa."
---

Brauzer har bir elementni toʻgʻri toʻrtburchak shaklidagi quti sifatida koʻradi. Matn oʻlchami, uning atrofidagi havo, rama va qoʻshnilargacha boʻlgan boʻshliq — bularning barchasi qutining qismlari. Siz ularni tushunganingiz bilan sahifalar «yopishib qolishdan» toʻxtaydi: kartalar, header va menyu ozoda koʻrinadi. Bugun siz portfolio headerini tartibga keltirasiz va birinchi kartani yasaysiz.

## Nazariya

### Quti nimalardan iborat

Quti ichida mazmun yotadi — matn yoki rasm. Uni uch qavat oʻrab turadi: `padding` (ichki boʻshliq), `border` (rama) va `margin` (tashqi boʻshliq). Ularni shunday elementda koʻrib chiqamiz:

```html
<div class="card">Saytlar yasashni yaxshi koʻraman</div>
```

### width va height

Bu xususiyatlar mazmunning kengligi va balandligini belgilaydi.

```css
.card {
  width: 200px;
  background-color: #eef2ff;
}
```

Binafsha polosa endi avvalgiday butun ekran emas, 200 piksel kenglikda koʻrinadi. Matnli blokda balandlikni odatda belgilamaydilar: u mazmunga moslashadi.

### padding

`padding` — mazmun bilan rama orasidagi boʻsh joy. Fon unga ham tarqaladi.

```css
.card {
  padding: 20px;
  background-color: #eef2ff;
}
```

Matn atrofida toʻrt tomondan 20 pikseldan boʻsh joy paydo boʻldi. `padding: 10px 20px` yozuvi tepada va pastda 10 pikselni, chapda va oʻngda 20 pikselni belgilaydi, `padding-left: 40px` esa faqat chap tomonni.

### border

Rama `padding` cheti boʻylab oʻtadi va uch qiymat bilan belgilanadi: qalinlik, uslub, rang.

```css
.card {
  border: 2px solid #4f46e5;
}
```

Quti atrofida 2 piksel qalinlikdagi uzluksiz binafsha chiziq paydo boʻldi. `border-bottom: 1px solid #e5e7eb` yozuvi chiziqni faqat pastdan chizadi.

### margin

`margin` — ramaning tashqarisidagi boʻshliq. U shaffof va qoʻshni elementlarni bir-biridan uzoqlashtiradi.

```css
.card {
  margin: 24px;
}
```

Quti atrofida toʻrt tomondan 24 pikseldan boʻsh joy paydo boʻldi va qoʻshnilar chekindi. Foydali usul — `margin: 0 auto`: kenglik belgilanganda u elementni markazga tekislaydi.

### box-sizing

Standart holatda `width` — bu faqat mazmunning kengligi, `padding` va `border` esa uning ustiga qoʻshiladi. Misollardagi quti 244 piksel kenglikda chiqadi: 200 + 20 + 20 + 2 + 2. Buni quyidagi qoida oʻzgartiradi:

```css
* {
  box-sizing: border-box;
}
```

Yulduzcha barcha elementlarni tanlaydi. Endi `padding` va `border` belgilangan kenglik ichiga sigʻadi va quti 200 piksel boʻlib qoladi.

:::note Eslab qoling
Har bir loyihaning boshida `box-sizing: border-box`ni yoqing. Shunda element oʻlchamlari oldindan bashorat qilinadigan boʻladi va ularni hisoblash osonroq.
:::

### Fon va yaxlitlangan burchaklar

`background-color` mazmunni va `padding`ni toʻldiradi, `border-radius` esa burchaklarni yaxlitlaydi.

```css
.card {
  background-color: #eef2ff;
  border-radius: 12px;
}
```

Qutining burchaklari 12 piksel radius bilan silliq boʻldi. Agar kvadrat elementga `border-radius: 50%` qoʻyilsa, doira hosil boʻladi — dumaloq avatar shunday qilinadi.

:::definition Blok modeli
Brauzer element oʻlchamini hisoblash qoidasi: mazmun, soʻng padding, soʻng border, soʻng margin. Ekrandagi yakuniy oʻlcham — shu qavatlar yigʻindisi.
:::

:::tip Maslahat
Elementni dasturchi panelida oching va blok modeli sxemasini toping: kursorni istalgan songa olib boring — mos boʻshliq sahifada ajratib koʻrsatiladi.
:::

## Amaliyot

1. `styles.css`ning boshiga reset va asosiy uslublarni qoʻshing.

```css title="styles.css"
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
  color: #1f2937;
  background-color: #ffffff;
}

h1 {
  color: #4f46e5;
}

h2 {
  color: #1f2937;
}

.tagline {
  color: #2563eb;
  font-weight: bold;
}
```

2. Header uslublarini yangilang: ismdan ortiqcha boʻshliqni olib tashlang, avatarni dumaloq qiling.

```css
.site-header {
  padding: 16px;
  background-color: #eef2ff;
}

.site-name {
  margin: 0;
  color: #4f46e5;
  font-weight: bold;
}

.avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
}
```

3. Menyu bandlarini «tabletka» shakliga keltiring.

```css
.menu {
  list-style: none;
  margin: 0;
  padding: 0;
}

.menu a {
  display: inline-block;
  padding: 8px 12px;
  border: 2px solid #c7d2fe;
  border-radius: 999px;
  color: #4f46e5;
  text-decoration: none;
  font-weight: bold;
}
```

4. Asosiy sahifada «Men haqimda» boʻlimini karta ichiga oʻrang.

```html
  <div class="card">
    <h2>Men haqimda</h2>
    <p>Menga interfeyslar yigʻish va ikonkalarni <em>chizish</em> <strong>yoqadi</strong>.</p>
    <p><a href="about.html#skills">Nimalarni bilaman</a></p>
  </div>
```

5. `styles.css`ning oxiriga karta va rasmlarning uslublarini qoʻshing.

```css
.card {
  width: 320px;
  max-width: 100%;
  margin: 24px auto;
  padding: 24px;
  border: 2px solid #c7d2fe;
  border-radius: 16px;
  background-color: #eef2ff;
}

img {
  max-width: 100%;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
}
```

6. Saqlang va tekshiring: menyuda «tabletka» ramalari, avatar dumaloq, karta markazda rama va fon bilan, ishlarning rasmlari ekrandan chiqib ketmaydi.

## Oʻz-oʻzini tekshirish

- [ ] Men `padding` bilan `margin` orasidagi farqni tushuntira olaman.
- [ ] Men `box-sizing` elementning yakuniy kengligiga qanday taʼsir qilishini bilaman.
- [ ] Men portfolioning headeri va menyusiga uslub berdim.
- [ ] Men belgilangan kenglik, boʻshliqlar, rama va yaxlitlangan burchaklarga ega karta yigʻdim.
