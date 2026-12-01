---
title: "Oʻtishlar va animatsiya: portfolioni jonlantiramiz"
duration: 40
summary: "Silliq hover-effektlar va animatsiya qoʻshamiz: transition, transform, @keyframes — va buni ozoda, ortiqcha harakatsiz qilishni oʻrganamiz."
tags: [css, animatsiya, transition, transform]
resources:
  - type: docs
    title: "MDNdagi transition xususiyati"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/transition"
    lang: en
    note: "Qisqa yozuvning sintaksisi va silliq oʻzgartirish mumkin boʻlgan xususiyatlar roʻyxati."
  - type: docs
    title: "MDNdagi transform xususiyati"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/transform"
    lang: en
    note: "translate, scale va rotate funksiyalari — ulardan boshlang."
  - type: docs
    title: "MDNdagi @keyframes qoidasi"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@keyframes"
    lang: en
    note: "Animatsiya kadrlarini qanday tasvirlash va foizlar nima anglatishi."
  - type: docs
    title: "MDNdagi animation xususiyati"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS/animation"
    lang: en
    note: "Qisqa yozuv va iteration-count bilan fill-mode qiymatlari."
---

Sayt allaqachon ishlaydi, lekin sakrab oʻzgaradi: kartochka kursor kelganda hech narsa qilmaydi, sarlavha bir zumda paydo boʻladi. Silliq oʻtishlar va animatsiya oʻquvchiga element «tirik» ekanini va u bilan ishlash mumkinligini koʻrsatadi. Bu darsda siz portfolioga uchta effekt qoʻshasiz va haddan oshib ketmaslikni oʻrganasiz.

## Nazariya

### transition

Oʻtish brauzerga shuni aytadi: «xususiyat oʻzgarganda buni silliq qil».

```css
.menu a {
  transition: background-color 0.3s;
}

.menu a:hover {
  background-color: #c7d2fe;
}
```

Kursor havola ustiga kelganda fon sakramasdan, 0.3 soniyada oʻzgaradi. Yozuvi: `transition: xususiyat davomiylik`. `all` qiymati xususiyatlar roʻyxatini almashtiradi, lekin aniqrogʻini sanab oʻtish yaxshiroq — shunda brauzer ishi kamroq boʻladi.

### transform

Xususiyat elementni qoʻshnilariga tegmasdan siljitadi, kattalashtiradi yoki buradi.

```css
.menu a:hover {
  transform: translateY(-2px);
}
```

Havola 2 piksel koʻtarildi, menyuning qolgan bandlari esa oʻrnida qoldi. `scale(1.05)` 5 foizga kattalashtiradi, `rotate(3deg)` 3 gradusga buradi.

```css
.menu a {
  transition: transform 0.2s, background-color 0.3s;
}
```

Bir nechta xususiyat vergul bilan sanab oʻtiladi — har birining oʻz davomiyligi bor.

### keyframes

Oʻtishga hodisa kerak — kursor kelishi yoki fokus. Kalit kadrlar boʻyicha animatsiya esa oʻz-oʻzidan ishga tushadi.

```css
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
```

`from` kadri — boshlanish, `to` — yakun: shaffof va pastga surilgan holatdan element oʻz oʻrnida koʻrinadigan boʻladi. Ular oʻrniga foizlar yozib, oraliq kadrlar qoʻshish mumkin.

```css
h1 {
  animation: fade-in 0.8s;
}
```

`animation: nom davomiylik` yozuvi sahifa yuklanganda sarlavhadagi kadrlarni bir marta ishga tushiradi.

### Ozoda hover-effektlar

Yaxshi animatsiyani bezovta qiluvchidan ajratib turuvchi bir nechta qoida:

- `transform`, `opacity`, ranglar va soyani animatsiya qiling — ular tez ishlaydi; `width`, `height` va `top` sahifani qayta hisoblashga majbur qiladi va u sakraydi;
- kursor kelishi uchun 0.15–0.3 soniya yetarli, paydo boʻlish uchun — 0.5–0.8;
- harakat mazmunli boʻlishi kerak: element bosilishini koʻrsatish yoki yangilikka eʼtiborni jalb qilish;
- oʻquvchida harakatni oʻchirish imkoni boʻlishi kerak.

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none;
    transition: none;
  }
}
```

Bu media soʻrov tizim sozlamalarida inson harakatni kamaytirishni soʻraganida yoqiladi.

:::note Eslab qoling
`transition` elementning odatdagi holatiga yoziladi, `:hover` ga emas. Aks holda teskari oʻtish — kursor ketganda — bir zumda boʻladi.
:::

:::warning Ehtiyot boʻling
Animatsiya — ziravor, asosiy taom emas. Agar sahifada ayni paytda biror narsa aylanib, sakrab va miltillab tursa, oʻquvchi ketib qoladi. Saytga ikki-uch effekt yetarli.
:::

## Amaliyot

1. Ish kartochkalariga soya bilan silliq koʻtarilish qoʻshing.

```css
.work {
  transition: transform 0.3s, box-shadow 0.3s;
}

.work:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(31, 41, 55, 0.15);
}
```

2. Forma tugmasini jonlantiring: kursor kelganda rang, bosilganda esa yengil siqilish.

```css
button {
  transition: background-color 0.2s, transform 0.15s;
}

button:hover {
  background-color: #4338ca;
}

button:active {
  transform: scale(0.97);
}
```

3. Asosiy sarlavhani yuklanishda paydo boʻladigan qiling.

```css
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

h1 {
  animation: fade-in 0.8s;
}
```

4. Badge ga qisqa eʼtibor signalini qoʻshing — u uch marta biroz kattalashadi.

```css
@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.08);
  }
  100% {
    transform: scale(1);
  }
}

.badge {
  animation: pulse 1.5s 3;
}
```

5. `styles.css` faylining oxiriga ozoda effektlar haqidagi boʻlimdagi `prefers-reduced-motion` media soʻrovini qoʻshing.
6. Tekshiring: kursorni kartochkalar va tugma ustiga olib keling, sahifani yangilang va sarlavha bilan badge ga qarang.

## Oʻz-oʻzini tekshirish

- [ ] Men `transition` va `animation` orasidagi farqni tushuntira olaman.
- [ ] Men qaysi xususiyatlarni animatsiya qilish kerakligini, qaysilarini esa kerak emasligini bilaman.
- [ ] Men portfolioga hover-effektlar va yuklanishdagi animatsiya qoʻshdim.
- [ ] Oʻquvchi harakatni kamaytirishni soʻrasa, mening animatsiyalarim oʻchiriladi.
