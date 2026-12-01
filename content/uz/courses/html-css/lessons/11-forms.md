---
title: "Formalar: maydonlar va tugma bilan aloqa sahifasi"
duration: 45
summary: "«Menga yozing» formasini yigʻamiz: input, textarea, select va button, label yorliqlari, tekshiruv atributlari va maydonlarning ozoda stillari."
tags: [html, css, formalar, input]
resources:
  - type: docs
    title: "MDNdagi form tegi boʻyicha qoʻllanma"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form"
    lang: en
    note: "action va method atributlari: forma maʼlumotlari qayerga va qanday yuboriladi."
  - type: docs
    title: "MDNdagi input tegi boʻyicha qoʻllanma"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input"
    lang: en
    note: "Turlar jadvali: text, email, tel, checkbox. Va required bilan maxlength atributlari haqidagi boʻlimlar."
  - type: course
    title: "web.dev saytida formalarni oʻrganing"
    url: "https://web.dev/learn/forms"
    lang: en
    note: "label, placeholder va maʼlumotlarni tekshirish haqidagi darslar."
  - type: docs
    title: "MDNdagi HTML-elementlar boʻyicha qoʻllanma"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element"
    lang: en
    note: "textarea, select, option va button ni toping: ularda qanday atributlar bor."
---

Hozircha oʻquvchi siz bilan faqat matn koʻrinishida yozilgan pochta manzili orqali bogʻlana oladi. Qulayroʻ yoʻl — forma: ismni kiritdingiz, xabar yozdingiz, tugmani bosdingiz. Bu darsda siz portfolioga formali aloqa sahifasini qoʻshasiz, maydonlarni teglar bilan belgilashni va ularning mazmunini brauzer yordamida tekshirishni oʻrganasiz.

## Nazariya

### form

Barcha maydonlar `<form>` tegi ichida yashaydi.

```html
<form action="#">
</form>
```

`action` atributi maʼlumotlar qayerga ketishini koʻrsatadigan manzilni belgilaydi. Maʼlumotlarni qayta ishlash — serverning vazifasi, kursda u esa yoʻq, shuning uchun oʻquv formasida `#` turibdi: sahifa shunchaki hech qayerga ketmaydi.

### input va uning turlari

`<input>` — eng universal maydon. Uning koʻrinishini `type` atributi belgilaydi.

```html
<input type="text" id="name" name="name">
<input type="email" id="email" name="email">
```

Birinchi maydon — oddiy matn, ikkinchisi pochta manzilini kutadi: telefonda uning uchun @ belgisi bor klaviatura ochiladi. `name` atributi — qiymat shu nom ostida serverga ketadigan nom.

### label

Maydon yorligʻi — `<label>` tegi. `for` atributi uni `id` orqali maydon bilan bogʻlaydi.

```html
<label for="name">Ismingiz</label>
<input type="text" id="name" name="name">
```

Endi «Ismingiz» soʻzlarini bosish kursorni maydonga oʻtkazadi. Sahifani ovozli oʻqib beradigan dasturlar esa maydon oldidan yorliqni oʻqib beradi.

:::note Eslab qoling
Har bir maydonning uchta majburiy narsasi bor: `for` bilan `label` yorligʻi, `id` atributi va `name` atributi. `for` va `id` qiymatlari bir xil boʻlishi kerak.
:::

### placeholder

Boʻsh maydon ichidagi och rangli maslahat.

```html
<input type="email" id="email" name="email" placeholder="ivan@example.com">
```

Maslahat kiritish boshlanishi bilanoq yoʻqoladi. U namunani koʻrsatadi, lekin yorliqni almashtirmaydi: `label` siz oʻquvchi nima kiritayotganini unutadi.

### textarea

Koʻp satrli matn — masalan, xabar.

```html
<label for="message">Xabar</label>
<textarea id="message" name="message" rows="5"></textarea>
```

Balandligi besh satr boʻlgan, burchagidan tortib choʻziladigan maydon chiqdi.

### select

Ochiluvchi roʻyxat `select` va `option` variantlaridan iborat.

```html
<label for="topic">Mavzu</label>
<select id="topic" name="topic">
  <option value="job">Loyiha buyurtmasi</option>
  <option value="feedback">Sayt haqidagi fikr</option>
</select>
```

Serverga tanlangan variantning `value` qiymati ketadi, oʻquvchi esa uning matnini koʻradi.

### button

Yuborish tugmasi — `<button>` tegi.

```html
<button type="submit">Yuborish</button>
```

`type="submit"` atributi brauzerga bosilganda formani yuborishni buyradi.

### Tekshiruv atributlari

Brauzer undan soʻralsa, maʼlumotlarni oʻzi tekshira oladi:

- `required` — maydon majburiy;
- `type="email"` — qiymatda `@` belgisi boʻlishi shart;
- `minlength="10"` va `maxlength="1000"` — matn uzunligi chegaralari;
- `min="1"` va `max="120"` — `type="number"` maydonidagi son chegaralari.

```html
<textarea id="message" name="message" minlength="10" required></textarea>
```

Formani oʻnta belgidan qisqa xabar bilan yuborishga urinsangiz, brauzer ogohlantirish koʻrsatadi va hech narsa yubormaydi.

### Maydonlarga stil berish

Maydonlar standart holatda turli brauzerlarda turlicha koʻrinadi. Ularni yagona koʻrinishga keltiriladi.

```css
input,
select {
  width: 100%;
  padding: 10px 12px;
  border: 2px solid #d1d5db;
  border-radius: 8px;
  font: inherit;
}
```

Maydonlar butun kenglikka choʻzildi, boʻshliqlar va kulrang rama oldi. `font: inherit` yozuvi maydonni sahifa shriftini meros olishga majbur qiladi — standart holatda u uni meros olmaydi.

```css
input:focus {
  border-color: #4f46e5;
}
```

Kursor maydonga kirishi bilanoq rama binafsha rangga aylanadi — oʻquvchi qayerga yozayotganini aniq koʻradi.

:::tip Maslahat
Belgilash katakchasi va radio tugmalar ham `input` turiga kiradi. Belgini chiqarish uchun `<input type="checkbox" id="agree">` deb yoziladi, rozilik matni esa `for="agree"` bilan `label` ga qoʻyiladi.
:::

## Amaliyot

1. `contacts.html` faylini yarating: `works.html` faylini nusxalang, `title` ni «Aloqa — Ism Familiya» ga almashtiring va `body` dan `site-header` blokidan tashqari hamma narsani oʻchirib tashlang.
2. Sayt boshidan keyin formani qoʻshing.

```html
  <div class="container">
    <h1>Menga yozing</h1>
    <form action="#">
      <p class="field">
        <label for="name">Ismingiz</label>
        <input type="text" id="name" name="name" required>
      </p>
      <p class="field">
        <label for="email">Elektron pochta</label>
        <input type="email" id="email" name="email" placeholder="ivan@example.com" required>
      </p>
      <p class="field">
        <label for="topic">Mavzu</label>
        <select id="topic" name="topic">
          <option value="job">Loyiha buyurtmasi</option>
          <option value="feedback">Sayt haqidagi fikr</option>
          <option value="other">Boshqa</option>
        </select>
      </p>
      <p class="field">
        <label for="message">Xabar</label>
        <textarea id="message" name="message" rows="5" minlength="10" maxlength="1000" required></textarea>
      </p>
      <label class="checkbox">
        <input type="checkbox" name="agree" required>
        Javobni pochta orqali olishga roziman
      </label>
      <button type="submit">Yuborish</button>
    </form>
  </div>
```

3. Barcha sahifalarning menyusiga toʻrtinchi bandni qoʻshing: `<li><a href="contacts.html">Aloqa</a></li>`.
4. Forma stillarini `styles.css` faylining oxiriga qoʻshing.

```css
form {
  max-width: 480px;
}

.field {
  margin: 0 0 16px;
}

.field label {
  display: block;
  margin-bottom: 4px;
  font-weight: 700;
}

input,
textarea,
select {
  width: 100%;
  padding: 10px 12px;
  border: 2px solid #d1d5db;
  border-radius: 8px;
  font: inherit;
  color: inherit;
}
```

5. Ulardan darhol keyin — fokus, belgilash katakchasi va tugma.

```css
input:focus,
textarea:focus,
select:focus {
  border-color: #4f46e5;
  outline: 2px solid #4f46e5;
  outline-offset: 2px;
}

.checkbox {
  display: block;
  margin-bottom: 16px;
}

.checkbox input {
  width: auto;
  margin-right: 8px;
}

button {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  background-color: #4f46e5;
  color: #ffffff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
```

6. Saqlang va tekshiring: yorliqlarni bosing, maydonlar boʻsh boʻlganda «Yuborish» tugmasini bosing — brauzer nima toʻldirilmaganini koʻrsatadi.

## Oʻz-oʻzini tekshirish

- [ ] Men `placeholder` nimasi bilan `label` dan farq qilishini bilaman.
- [ ] Men `required`, `minlength` va `type="email"` nima qilishini tushuntira olaman.
- [ ] Men toʻrt xil maydon va tugma bilan aloqa sahifasini yigʻdim.
- [ ] Brauzer mening formamni tekshiradi va uni xatolar bilan yubormaydi.
