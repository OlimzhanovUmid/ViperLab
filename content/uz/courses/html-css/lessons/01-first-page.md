---
title: "HTML nima va sahifa qanday tuzilgan"
duration: 30
summary: "Teglar va atributlar nima ekanini bilib olamiz, muharrirni sozlaymiz va brauzerda ochiladigan birinchi sahifani noldan yigʻamiz."
tags: [html, teglar, tuzilma, vscode]
resources:
  - type: docs
    title: "MDNdagi HTML asoslari"
    url: "https://developer.mozilla.org/ru/docs/Learn/Getting_started_with_the_web/HTML_basics"
    lang: ru
    note: "HTML elementi anatomiyasi, ichma-ich joylashuv va boʻsh elementlar haqidagi boʻlimlarni oʻqing."
  - type: course
    title: "web.devdan HTML boʻyicha kurs"
    url: "https://web.dev/learn/html"
    lang: en
    note: "Hujjat va uning tuzilishi haqidagi darslardan boshlang: html, head va body."
  - type: docs
    title: "HTML: gipermatn belgilash tili"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML"
    lang: en
    note: "Umumiy tasavvur uchun: HTML nimalardan tashkil topadi va brauzer uni qanday qilib sahifaga aylantiradi."
---

Internetdagi har qanday sahifa — qidiruv tizimidan brauzerdagi oʻyingacha — HTMLdan boshlanadi. Bu til yordamida oʻquvchiga nima koʻrsatish kerakligi tasvirlanadi: sarlavha, abzats, rasm yoki havola. Bu darsda siz bunday sahifa nimalardan iborat ekanini tushunib olasiz va birinchi sahifani noldan yigʻasiz — u sizning portfolio saytingizning boshlanish nuqtasi boʻladi. Dars oxiriga kelib fayl brauzerda ochiladi va siz uni doʻstlaringizga koʻrsatishingiz mumkin boʻladi.

## Nazariya

### HTML nima

HTMLning toʻliq shakli HyperText Markup Language — «gipermatn belgilash tili». Bu dasturlash tili emas: unda hisob-kitoblar yoʻq, faqat belgilash bor. Siz matn boʻlaklarini ular nima ekaniga koʻra belgilaysiz — «bu sarlavha», «bu abzats», — brauzer esa ularni qanday koʻrsatishni oʻzi hal qiladi.

Belgilash oddiy matnli faylda, `.html` kengaytmasi bilan saqlanadi. Uni istalgan muharrirda ochish mumkin, biroq kod muharririda ishlash qulayroq: u teglarni rang bilan ajratib koʻrsatadi, qavslarni yopadi va boʻshliqlarni oʻzi qoʻyadi.

:::definition Teg
Teg — bu burchak qavslar ichida yozilgan brauzerga buyruq. Koʻpchilik teglarda ochuvchi `<p>` va yopuvchi `</p>` qismi bor, ularning orasida esa mazmun joylashadi.
:::

### Teg nimalardan iborat

Ochuvchi teg ichida atributlar — `nom="qiymat"` koʻrinishidagi sozlamalar — turishi mumkin. Probel orqali bir nechtasini koʻrsatish mumkin.

```html
<html lang="uz">
  <p>Salom, bu mening birinchi abzatsim.</p>
</html>
```

Bu yerda `lang="uz"` — atribut: u brauzerga matn oʻzbek tilida yozilganini xabar beradi. Bu qidiruv tizimlari va sahifalarni ovoz chiqarib oʻqib beradigan dasturlarga yordam beradi.

### Hujjatning tuzilishi

Karkas barcha sahifalarda bir xil va uni birinchi kundanoq yod olishga arziydi:

- `<!DOCTYPE html>` — brauzerga xabar: «bu zamonaviy HTML»;
- `<html>` — ildiz, uning ichida qolgan hamma narsa yotadi;
- `<head>` — xizmat maʼlumotlari: kodirovka, varaqt nomi, uslublar ulanishi (ular beshinchi darsda paydo boʻladi);
- `<meta charset="UTF-8">` — oʻzbek harflarining toʻgʻri koʻrsatilishi;
- `<meta name="viewport" content="width=device-width, initial-scale=1">` — telefonda sahifani haqiqiy masshtabda koʻrsatish soʻrovi; batafsil oʻninchi darsda koʻrib chiqamiz;
- `<title>` — brauzer varagʻidagi va qidiruv natijalaridagi matn;
- `<body>` — koʻrinadigan hamma narsa: sarlavhalar, matn, rasmlar.

### VS Code muharriri

VS Code — bepul kod muharriri. Uni rasmiy saytdan yuklab oling va oʻrnating. Unda siz fayl va papkalar yaratasiz, kod yozasiz va uni `Ctrl+S` (macOSda `Cmd+S`) tugmalari bilan saqlaysiz.

:::tip Maslahat
Live Server kengaytmasini oʻrnating: shunda sahifa brauzerda oʻzi ochiladi va har bir saqlashdan keyin yangilanadi. U boʻlmaguncha varaqni shunchaki F5 tugmasi bilan yangilab turing.
:::

## Amaliyot

1. Diskda `portfolio` papkasini yaratng — butun saytingiz shu yerda yashaydi.
2. VS Codeni oching, «File» → «Open Folder»ni tanlang va `portfolio`ni koʻrsating.
3. Yangi fayl belgisini bosing va unga `index.html` deb nom bering. `index` nomi oʻziga xos: aynan uni serverlar papkani ochganda birinchi boʻlib qidiradi.
4. Birinchi sahifaning kodini qoʻying va faylni saqlang.

```html title="index.html"
<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ism Familiya — portfolio sayt</title>
</head>
<body>
  <h1>Salom, men Ism Familiya</h1>
  <p>Men saytlar yasashni oʻrganyapman va bu mening birinchi loyiham.</p>
  <p>Bu yerda tez orada mening ishlarim paydo boʻladi.</p>
</body>
</html>
```

5. «Ism Familiya» oʻrniga oʻzingizning ismingizni yoki taxallusingizni qoʻying.
6. Saqlang (`Ctrl+S`) va faylni brauzerda oching: uni fayl menejeri orqali toping va ikki marta bosing yoki brauzer oynasiga sudrab olib boring.
7. Abzats matnini oʻzgartiring, saqlang va natijani koʻrish uchun varaqni yangilang (`F5`).

## Oʻz-oʻzini tekshirish

- [ ] Men ochuvchi tegning yopuvchi tegdan farqini tushuntira olaman.
- [ ] Men `head`da nima, `body`da esa nima borligini bilaman.
- [ ] Men `index.html` faylini yigʻdim va u brauzerda ochiladi.
- [ ] Men sahifadagi matnni oʻzgartira olaman va yangilagandan keyin natijani koʻraman.
