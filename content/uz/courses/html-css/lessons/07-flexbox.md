---
title: "Flexbox: elementlarni oʻz joylariga joylashtiramiz"
duration: 35
summary: "Elementlarni qator va ustun boʻylab tekislaymiz, boʻsh joyni taqsimlaymiz va istalgan narsani markazlaymiz — portfolio headeri va koʻnikmalar roʻyxati misolida."
tags: [css, flexbox, layout]
resources:
  - type: docs
    title: "MDN: Basic concepts of flexbox"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox"
    lang: en
    note: "The flex container va Flex item properties boʻlimlari"
  - type: article
    title: "A Complete Guide to Flexbox"
    author: "CSS-Tricks"
    url: "https://css-tricks.com/snippets/css/a-guide-to-flexbox/"
    lang: en
    note: "Uni rasmli shpargalka sifatida ochiq holda tuting"
  - type: playground
    title: "Flexbox Froggy"
    url: "https://flexboxfroggy.com/"
    note: "Oʻyin: rus tilini tanlang va baqalarni barglar boʻylab oʻtkazing"
---

Sizning portfolio saytingiz headerida sayt nomi menyuning ustida turadi, yonida emas. Ishlar sahifasidagi kartalar pastga tushib ketadi, garchi ular qator boʻlib tura olishardi. Bularning barchasi bitta vazifa: elementlarni konteyner ichiga joylashtirish. Oʻn yillar davomida uni `float` bilan turli hiylalar orqali hal qilishgan, keyin Flexbox paydo boʻldi — va hamma narsa oson boʻldi.

:::definition Flexbox
Flexible Box Layout — layout usuli boʻlib, unda konteyner elementlari choʻzilish, qisilish va ikki oʻq boʻylab tekislanish imkoniyatiga ega.
:::

## Nazariya

### Konteyner va elementlar

Flexbox ota-element uchun bitta satr bilan yoqiladi:

```css title="styles.css"
.menu {
  display: flex;
}
```

Bundan keyin `.menu`ning barcha **toʻgʻridan-toʻgʻri bolalari** flex-elementlarga aylanadi: qator boʻlib turadilar va oʻz oʻlchamlarini boshqarish imkoniyatiga ega boʻladilar. Nevaralar flexbox haqida hech narsa bilmaydi — faqat bolalar.

### Ikki oʻq

Flex-konteynerda ikki oʻq bor:

- **asosiy** — elementlar qator boʻlib turadigan yoʻnalish (standart holatda chapdan oʻngga);
- **koʻndalang** — asosiy oʻqqa perpendikulyar (standart holatda tepadan pastga).

Yoʻnalishni `flex-direction` xususiyati belgilaydi:

```css
.row {
  flex-direction: row; /* qator boʻlib, chapdan oʻngga */
}

.column {
  flex-direction: column; /* ustun boʻlib, tepadan pastga */
}
```

### Asosiy oʻq: `justify-content`

Xususiyat boʻsh joyni **asosiy oʻq boʻylab** taqsimlaydi:

```css title="styles.css"
.site-header {
  display: flex;
  justify-content: space-between; /* birinchi element chapga, oxirgisi oʻngga */
}
```

| Qiymat | Nima qiladi |
| --- | --- |
| `flex-start` | oʻq boshiga (standart holatda) |
| `center` | markazda |
| `flex-end` | oʻq oxiriga |
| `space-between` | chetlariga, oraliqlar teng |
| `space-around` | har bir element atrofida teng boʻshliqlar |

### Koʻndalang oʻq: `align-items`

Xususiyat elementlarni asosiy oʻqqa **koʻndalang** tekislaydi. «Hamma va har qanday narsani markazlash»ning klassik usuli — bu uch satr:

```css title="styles.css"
.intro {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
}
```

:::tip Markazlash nima uchun baʼzan ishlamaydi
`align-items: center` faqat konteyner balandligi ichida markazlaydi. Agar konteyner mazmundan past boʻlsa, markazlash uchun hech narsa yoʻq — unga `min-height` belgilang.
:::

### Elementlar: `flex`, `gap` va yangi qatorga oʻtkazish

Elementlar kenglikni boʻlishsin va ekranga moslashsin:

```css title="styles.css"
.skills {
  display: flex;
  flex-wrap: wrap; /* sigʻmasa, yangi qatorga oʻtkazish */
  gap: 12px; /* elementlar orasidagi masofa */
  list-style: none;
  margin: 0;
  padding: 0;
}

.skills li {
  flex: 1 1 140px; /* oʻsish, qisilish, minimum 140px */
}
```

`gap` — elementlar orasidagi oraliqlarni belgilashning eng oson usuli. U ham Flexboxda, ham Gridda ishlaydi.

:::warning Oʻqlarni adashtirmang
`flex-direction: column` qoʻyilsa, oʻqlar joylarini almashtiradi: `justify-content` tepadan pastga, `align-items` esa chapdan oʻngga ishlaydi.
:::

## Amaliyot

Portfolio headerida tartib oʻrnating va koʻnikmalar roʻyxatini bitta qatorga yigʻing.

1. `styles.css`ni oching va `.site-header` qoidasiga uch satr qoʻshing:

```css title="styles.css"
.site-header {
  padding: 16px;
  background-color: #eef2ff;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
```

2. `.menu` qoidasiga `display: flex` va `gap` qoʻshing:

```css title="styles.css"
.menu {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  gap: 24px;
}
```

3. Saqlang va `index.html`ni oching: sayt nomi chapda, menyu oʻngda. `about.html` va `works.html` uchun takrorlash shart emas — uslublar umumiy.
4. `about.html`da koʻnikmalar roʻyxatini («Nimalarni bilaman» boʻlimini) toping va unga `skills` sinfini belgilang. `flex` va `gap` haqidagi boʻlimdagi uslublarni qoʻshing. Agar roʻyxat hali boʻlmasa — uni toʻrt banddan iborat qiling.
5. Oynani telefon kengligigacha toraytiring. Menyu sayt nomi ustiga chiqa boshladimi? `.site-header`ga qayting va `flex-wrap: wrap; justify-content: center;` qoʻshing — endi tor ekranda menyu nomning ostiga oʻtadi.
6. Flexbox Froggyning birinchi 10 darajasini oʻting — oʻn daqiqa, lekin qoʻllar yod olib oladi.

## Oʻz-oʻzini tekshirish

- [ ] Men asosiy va koʻndalang oʻq orasidagi farqni tushuntira olaman
- [ ] Men `justify-content`ning `align-items`dan farqini bilaman
- [ ] Men Flexbox yordamida portfolio headerini joylashtirdim
- [ ] Men elementlar orasidagi boʻshliqlar uchun `gap`dan foydalandim
- [ ] Men Flexbox Froggyning 10 darajasini oʻtdim
