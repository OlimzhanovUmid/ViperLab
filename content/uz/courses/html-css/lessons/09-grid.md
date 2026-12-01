---
title: "CSS Grid: saytni setka boʻyicha joylashtiramiz"
duration: 45
summary: "Ishlar galereyasini setka boʻyicha joylashtiramiz: grid-template-columns, gap, chiziqlar va zonalar, shuningdek qachon Grid, qachon Flexbox kerakligini tushunamiz."
tags: [css, grid, layout, galereya]
resources:
  - type: docs
    title: "MDNdagi Gridning asosiy tushunchalari"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Basic_concepts_of_grid_layout"
    lang: en
    note: "Grid-konteyner, yoʻlakalar va fr birligi haqidagi boʻlimlar."
  - type: article
    title: "CSS-Tricks saytidagi CSS Grid boʻyicha toʻliq qoʻllanma"
    url: "https://css-tricks.com/snippets/css/complete-guide-grid/"
    lang: en
    note: "Qoʻllanma sifatida: misollar yonidagi rasmlar har bir xususiyat nima qilishini yaxshi koʻrsatadi."
  - type: playground
    title: "Grid Garden — Gridni mashq qilish uchun oʻyin"
    url: "https://cssgridgarden.com/"
    lang: ru
    note: "1-dan 12-gacha boʻlgan darajalarni oʻting: sabzini sugʻorasiz va ayni paytda grid-column va grid-row ni mashq qilasiz."
  - type: docs
    title: "MDNdagi Grid va boshqa layout usullari"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Relationship_of_grid_layout"
    lang: en
    note: "Soʻnggi boʻlim: Grid bilan Flexbox nimasi bilan farq qiladi va ularni qanday birlashtirish mumkin."
---

Sahifadagi ishlar bir-birining ostida turibdi va toʻrtinchisiga yetish uchun uzoq scroll qilish kerak boʻladi. CSS Grid elementlarni qatorlari va ustunlari bor setka boʻyicha joylashtiradi — galereyalar, kataloglar va butun maketlar aynan shunday qurilgan. Bu darsda siz ishlar roʻyxatini ozoda setkaga aylantirasiz, «Men haqimda» sahifasini esa nomlangan zonalar asosida yasaysiz.

## Nazariya

### Gridni yoqamiz

Grid bitta xususiyat bilan yoqiladi — ota-elementda.

```css
.works {
  display: grid;
}
```

`display: grid` berilgan element konteynerga aylanadi, uning toʻgʻridan-toʻgʻri bolalari esa setka elementlariga aylanib, qatorga tiziladi.

:::definition Konteyner va setka elementlari
Konteyner — unga `display: grid` berilgan element. Setka elementlari — uning toʻgʻridan-toʻgʻri bolalari: aynan ular ustunlar va qatorlar boʻyicha taqsimlanadi.
:::

### grid-template-columns

Xususiyat ustunlarni belgilaydi. Har bir qiymat — bitta ustun.

```css
.works {
  grid-template-columns: 200px 200px;
}
```

Har biri 200 piksel boʻlgan ikkita ustun chiqdi. Qattiq belgilangan oʻlchamlar noqulay: tor ekranda ular sigʻmaydi. Shuning uchun ulushlardan — `fr` dan foydalaniladi.

```css
.works {
  grid-template-columns: repeat(3, 1fr);
}
```

`fr` — boʻsh joy ulushi, `repeat(soni, oʻlchami)` esa qiymatni takrorlaydi. Konteynerning butun kengligini egallagan uchta bir xil ustun chiqdi.

```css
.works {
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
}
```

Bu yerda ustunlar sonini brauzer hisoblaydi: u har biri kamida 240 piksel boʻladigan qadar ustun qoʻyadi. Telefonda bitta ustun chiqadi, planshetda — ikkita, noutbukda — uch yoki toʻrtta.

### gap

`gap` qatorlar va ustunlar orasidagi oralarni belgilaydi.

```css
.works {
  gap: 16px;
}
```

Kartochkalar orasida 16 pikseldan boʻsh joy paydo boʻldi. `gap: 24px 16px` yozuvi qatorlar orasiga 24 piksel, ustunlar orasiga 16 pikselni belgilaydi.

### Chiziqlar va span

Setkada raqamlangan chiziqlar bor: birinchi ustun 1 va 2-chiziqlar orasida joylashgan. Elementga qayerdan qayergacha choʻzilishini koʻrsatish mumkin.

```css
.work--wide {
  grid-column: 1 / -1;
}
```

Element birinchi chiziqdan oxirgisigacha choʻzildi — qatorning butun kengligiga. `grid-column: span 2` yozuvi «joriy oʻrindan boshlab ikkita ustunni egallash» degani.

### Zonalar

Ustunlar va qatorlarga nom beriladi va maket soʻzlar bilan chiziladi — har bir qator qoʻshtirnoq ichida.

```css
.profile {
  display: grid;
  grid-template-columns: 96px 1fr;
  grid-template-areas:
    "photo name"
    "photo about";
  column-gap: 16px;
}

.profile img {
  grid-area: photo;
}

.profile h2 {
  grid-area: name;
  margin: 0;
}

.profile p {
  grid-area: about;
  margin: 0;
}
```

Foto ikki qator boʻylab chap ustunni egallaydi, ism — oʻng yuqori katakchani, tavsif — oʻng pastki katakchani.

### Qachon Grid, qachon Flexbox

Grid qatorlari ham, ustunlari ham bor ikki oʻlchamli layout uchun kerak: galereya, ikki ustunli sahifa. Flexbox — bitta oʻq uchun: qatorga tizilgan menyu, kartochka ichidagi elementlar. Ular birlashtirib ishlatiladi: Grid sahifani joylashtiradi, Flexbox kartochka mazmunini tekislaydi.

:::note Eslab qoling
`fr` — bu «teng taqsimlash» emas, boʻsh joy ulushi. `2fr 1fr` yozuvi bir-biriga nisbatan ikkiga bir boʻlgan ustunlarni beradi.
:::

## Amaliyot

1. `works.html` faylida ishlarni `works` konteyneriga oʻrang, har bir ishni esa `work` blokiga oʻrang. Birinchisiga `work--wide` klassini qoʻshing.

```html
  <div class="works">
    <div class="work work--wide">
      <img src="images/work-1.svg" alt="«Kosmos» plakati" width="400" height="260">
      <h2>«Kosmos» plakati</h2>
      <p>Oddiy shakllardan kompozitsiya.</p>
    </div>
    <div class="work">
      <img src="images/work-2.svg" alt="Ilova uchun ikonkalar" width="400" height="260">
      <h2>Ilova uchun ikonkalar</h2>
      <p>Yagona uslubdagi oltita ikonka.</p>
    </div>
    <div class="work">
      <img src="images/work-3.svg" alt="Trek uchun muqova" width="400" height="260">
      <h2>Trek uchun muqova</h2>
      <p>Gradient va yirik tipografiya.</p>
    </div>
  </div>
```

2. Xuddi shu namuna boʻyicha toʻrtinchi kartochkani qoʻshing, soʻng `styles.css` faylida setkani yoqing.

```css
.works {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
  padding: 16px;
}

.work {
  padding: 16px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  background-color: #ffffff;
}

.work h2 {
  margin: 12px 0 4px;
  font-size: 18px;
}

.work p {
  margin: 0;
}
```

3. Birinchi ishni butun qator boʻylab choʻzing.

```css
.work--wide {
  grid-column: 1 / -1;
}
```

4. `about.html` sahifasida `site-header` blokidan darhol keyin profil kartochkasini qoʻshing.

```html
  <div class="profile">
    <img src="images/avatar.svg" alt="Portret: binafsha fonda oq siluet" width="96" height="96">
    <h2>Ism Familiya</h2>
    <p>Chizaman, sahifalar yasayman va interfeyslar yaratishni oʻrganyapman.</p>
  </div>
```

5. Zonalar haqidagi boʻlimdagi `.profile` stillarini `styles.css` fayliga nusxalang.
6. Saqlang va oynani sekin toraytiring: galereya ustunlari soni oʻz-oʻzidan oʻzgaradi, birinchi kartochka doim butun qatorni egallaydi, profil rasmi esa ism va tavsifning chap tomonida turadi.

## Oʻz-oʻzini tekshirish

- [ ] Men `fr` nima ekanligini va u pikseldan nimasi bilan farq qilishini tushuntira olaman.
- [ ] Men setka elementini bir nechta ustunga choʻzishni bilaman.
- [ ] Men ishlar galereyasini Gridda yigʻdim va uni turli oyna kengliklarida tekshirdim.
- [ ] Men profil kartochkasini nomlangan zonalar asosida yasdim.
