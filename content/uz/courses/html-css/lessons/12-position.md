---
title: "Pozitsiyalash: badge, maslahat va yopishqoq sayt boshi"
duration: 45
summary: "Elementlarning holatini boshqaramiz: relative, absolute, fixed va sticky, z-index qatlamlari — va kartochkadagi badge, qalqib chiqadigan maslahat va yopishqoq sayt boshini qilamiz."
tags: [css, position, z-index, sticky]
resources:
  - type: docs
    title: "MDNdagi position xususiyati"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/position"
    lang: en
    note: "Har bir qiymat haqidagi rasmlar bilan boʻlimlar: static, relative, absolute, fixed, sticky."
  - type: docs
    title: "MDNdagi z-index xususiyati"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/z-index"
    lang: en
    note: "Birinchi boʻlimlar: qatlamlash konteksti nima va z-index qachon ishlamaydi."
  - type: tutorial
    title: "W3Schools saytidagi CSS darsligi"
    url: "https://www.w3schools.com/css/"
    lang: en
    note: "CSS position boʻlimi: xususiyatning har bir qiymati uchun qisqa misol."
---

Layout va boʻshliqlar elementlarni tartib bilan — bir-birining orqasidan joylashtiradi. Lekin «Yangi» badge rasming ustida yotishi, «Yuqoriga» tugmasi ekran burchagida turishi, sayt boshi esa scroll paytida oʻrnida qolishi kerak. Buning uchun pozitsiyalash kerak. Bu darsda siz portfolioga shu uch tafsilotning hammasini qoʻshasiz.

## Nazariya

Odatda elementlar hujjat oqimida ketadi: har biri joy egallaydi va qoʻshnilarini itaradi. `position` xususiyati bu qoidani oʻzgartiradi.

### relative

Element oʻz oʻrnida qoladi, lekin uni surish mumkin.

```css
.badge {
  position: relative;
  top: 8px;
  left: 16px;
}
```

Badge 8 piksel pastga va 16 piksel oʻngga surildi, oqimdagi eski joyi esa boʻsh qoldi — qoʻshnilar siljimadi. Koʻproq hollarda `relative` umuman surishsiz qoʻyiladi: unda element odatdagidek ishlaydi, lekin `absolute` bolalar uchun hisoblash nuqtasiga aylanadi.

### absolute

Element oqimdan chiqib ketadi va hech kimni itarmaydi.

```css
.badge {
  position: absolute;
  top: 12px;
  right: 12px;
}
```

Badge ota-elementning oʻng yuqori burchagidan 12 piksel uzoqlikda joylashdi. Agar ota-elementda `position` boʻlmasa, hisoblash sahifadan olib boriladi — va element «uchib ketadi», notoʻgʻri joyga joylashadi.

```css
.work {
  position: relative;
}
```

Endi kartochka ichidagi badge uning burchaklaridan hisoblanadi.

### fixed

Element brauzer oynasiga bogʻlanadi va sahifa bilan birga scroll boʻlmaydi.

```css
.to-top {
  position: fixed;
  right: 16px;
  bottom: 16px;
}
```

«Yuqoriga» tugmasi har doim oʻng pastki burchakda turadi, scroll qayerda boʻlmasin.

### sticky

Element siz unga scroll qilib yetguncha odatdagidek ishlaydi, keyin esa yopishib qoladi.

```css
.site-header {
  position: sticky;
  top: 0;
}
```

Sayt boshi oʻzining yuqorisi ekran yuqorisiga yetguncha sahifa bilan birga harakatlanadi va undan keyin oʻrnida qoladi. `top` boʻlmasa `sticky` qiymati ishlamaydi.

### z-index

Elementlar ustma-ust tushganda, bu xususiyat kim tepada turishini hal qiladi.

```css
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
}
```

Son qancha katta boʻlsa, qatlam shuncha yuqorida boʻladi. `z-index` faqat `position` qiymati `static` boʻlmagan elementlarda ishlaydi.

:::definition Hujjat oqimi
Brauzer standart holatda elementlarni joylashtirish tartibi: bloklar — bir-birining ostida, satrlar — bir-birining orqasida. Pozitsiyalash va layout bu tartibni oʻzgartiradi.
:::

:::note Eslab qoling
`absolute` `position` ga ega eng yaqin ajdodni qidiradi. Agar element «uchib ketgan» boʻlsa, uning ota-elementiga `position: relative` qoʻying.
:::

:::warning Ehtiyot boʻling
Mazmunni fixed elementlar bilan yopmang: burchakdagi tugma oxirgi paragrafni yopmasligi kerak. Sahifa pastida boʻsh joy zaxirasini qoldiring.
:::

## Amaliyot

1. `works.html` faylida birinchi kartochkaga badge qoʻshing — rasmdan oldin.

```html
    <div class="work work--wide">
      <span class="badge">Yangi</span>
      <img src="images/work-1.svg" alt="«Kosmos» plakati" width="400" height="260">
```

2. Badge stillarini `styles.css` fayliga qoʻshing.

```css
.work {
  position: relative;
}

.badge {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 1;
  padding: 4px 10px;
  border-radius: 999px;
  background-color: #f59e0b;
  color: #1f2937;
  font-size: 0.875rem;
  font-weight: 700;
}
```

3. Shu kartochkada tavsif yozilgan paragrafdan keyin maslahat bilan havola qoʻshing.

```html
      <a class="hint-wrap" href="images/work-1.svg" target="_blank" rel="noopener">
        Ochish
        <span class="hint">Fayl yangi varaqda ochiladi</span>
      </a>
```

4. Maslahat va uning koʻrsatilish shartlarini tasvirlang.

```css
.hint-wrap {
  position: relative;
}

.hint {
  position: absolute;
  left: 0;
  bottom: calc(100% + 8px);
  z-index: 2;
  display: none;
  width: 200px;
  padding: 8px 10px;
  border-radius: 8px;
  background-color: #1f2937;
  color: #ffffff;
  font-size: 0.875rem;
}

.hint-wrap:hover .hint,
.hint-wrap:focus .hint {
  display: block;
}
```

5. Sayt boshini yopishqoq qiling: `.site-header` qoidasiga uchta satr qoʻshing.

```css
.site-header {
  position: sticky;
  top: 0;
  z-index: 10;
}
```

6. `index.html` faylida `<body>` tegiga `id="top"` qoʻshing, `</body>` dan oldin esa yuqoriga tugmasini qoʻshing.

```html
  <a class="to-top" href="#top" aria-label="Yuqoriga">↑</a>
```

7. Tugmani fixed qiling.

```css
.to-top {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 10;
  display: inline-block;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background-color: #4f46e5;
  color: #ffffff;
  font-size: 24px;
  line-height: 44px;
  text-align: center;
  text-decoration: none;
}
```

8. Ishlar sahifasini scroll qiling: sayt boshi yuqorida qoldi, badge kartochka ustida yotibdi, «Ochish» ustiga kursor kelganda maslahat paydo boʻladi, oʻq shaklidagi tugma esa boshga qaytaradi.

## Oʻz-oʻzini tekshirish

- [ ] Men `relative`, `absolute` va `fixed` orasidagi farqni tushuntira olaman.
- [ ] Men mos ota-element siz `absolute` nima uchun «uchib ketishini» bilaman.
- [ ] Men portfolioda badge, maslahat va yopishqoq sayt boshi qildim.
- [ ] Men `z-index` dan foydalanaman va u qachon ishlamasligini tushunaman.
