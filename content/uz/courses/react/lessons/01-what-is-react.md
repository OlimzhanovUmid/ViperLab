---
title: "React nima va komponent qanday oʻylaydi"
duration: 30
summary: "Deklarativ yondashuv DOM bilan qoʻlda ishlashdan qanday farq qilishini, virtual DOM va bir sahifali ilovalar nima ekanini va React komponentni qanday qilib interfeysga aylantirishini koʻramiz."
tags: [react, deklarativlik, komponentlar, spa]
resources:
  - type: docs
    title: "Tezkor boshlash: React boʻyicha rasmiy kirish"
    url: "https://react.dev/learn"
    lang: en
    note: "Kirish qismini va komponentlar haqidagi boʻlimni oʻqing. Maqsad — umumiy tasavvur, kodni ishga tushirish shart emas."
  - type: docs
    title: "React uslubida fikrlash"
    url: "https://react.dev/learn/thinking-in-react"
    lang: en
    note: "Maketni komponentlarga qanday boʻlishadi va ularni qanday tartibda yozishadi — buni koʻring. Muhimi — fikrlash usuli, sintaksis emas."
  - type: docs
    title: "Render va commit: React sahifani qanday yangilaydi"
    url: "https://react.dev/learn/render-and-commit"
    lang: en
    note: "Yangilashning uch bosqichi: ishga tushirish, render va commit. Besh daqiqada oʻqiladi."
---

Bu kursgacha siz sahifani buyruqlar bilan oʻzgartirgan edingiz: elementni topdingiz, matnni almashtirdingiz, klass qoʻshdingiz. React boshqacha yoʻl taklif qiladi — interfeys qanday koʻrinishi kerakligini tasvirlash, yangilanishlarni esa oʻz zimmasiga olish. Bunday yondashuv deklarativ deb ataladi va uning ustiga Netflix, Airbnb va aksariyat zamonaviy veb-ilovalar interfeyslari qurilgan. Bu darsda React qanday «oʻylashini» tushunib olamiz, oxirida esa kinolar katalogining birinchi sahifasini yigʻamiz.

## Nazariya

### Imperativ va deklarativ usul

Imperativ kod — bu bosqichma-bosqich koʻrsatma: «buni qil, keyin bunu». Hozirgacha siz aynan shunday yozgan edingiz:

```js
const button = document.querySelector(".like");
const counter = document.querySelector(".count");

button.addEventListener("click", () => {
  counter.textContent = Number(counter.textContent) + 1;
  button.classList.add("liked");
});
```

Interfeysning har bir oʻzgarishini qoʻlda tasvirlashga toʻgʻri keladi. Bunday joylar oʻnlab boʻlganda, ulardan birini yangilashni unutish oson — va sahifa «buzilib» ketadi: hisoblagich bitta narsani koʻrsatadi, tugma esa boshqacha koʻrinadi.

Deklarativ kod bosqichlarni emas, natijani tasvirlaydi: «maʼlumotlar bunday boʻlganda interfeys shunday koʻrinadi».

```jsx
function LikeButton({ count, liked }) {
  return (
    <button className={liked ? "liked" : ""}>
      Layk · {count}
    </button>
  );
}
```

Siz faqat maʼlumotlar uchun javob berasiz. Ular oʻzgargani zahoti React funksiyani qaytadan chaqiradi, yangi tasvir oladi va sahifada nima tuzatishni oʻzi hal qiladi.

### Komponent — bu funksiya

React-dagi komponent — bu maʼlumotlarni qabul qilib (ular proplar deb ataladi) JSX sintaksisida razmetka qaytaruvchi funksiya. Butun interfeys shunday funksiyalardan daraxt koʻrinishida yigʻiladi: `App` ichida kinolar roʻyxati, unda esa kartalar joylashadi. Maʼlumotlar yuqoridan pastga oqadi, shuning uchun interfeysni faqat maʼlumotlarni bilgan holda har doim tiklash mumkin.

### Virtual DOM va yangilashning uch bosqichi

Komponentlar qaytaradigan interfeys tavsifi virtual DOM deb ataladi. Bu oddiy JavaScript obyektlari — yengil va tez, haqiqiy sahifa emas. Yangilanish uch bosqichda oʻtadi:

1. Ishga tushirish. Siz maʼlumotlarni oʻzgartirasiz — React-da komponentni qayta chizish uchun sabab paydo boʻladi.
2. Render. Komponentlar yana bir bor chaqiriladi va yangi daraxt qaytaradi.
3. Commit. React yangi daraxtni avvalgisi bilan solishtiradi va haqiqiy DOM-ga faqat farq qiladigan tuzatishlarni kiritadi.

Aynan shuning uchun React-da «elementni yangila» degan buyruq yoʻq. Siz maʼlumotlar bilan ishlaysiz, DOM-dagi aynan kerakli oʻzgarishlarni esa kutubxona sizning oʻrningizda bajaradi.

:::definition Atama
Virtual DOM — interfeysning JavaScript-dagi ifodasi; React uni xotirada ushlab turadi va sahifani butunlay emas, aynan kerakli joyida yangilash uchun avvalgi versiya bilan solishtiradi.
:::

### Bir sahifali ilovalar

Bitta HTML faylda yashaydigan va mazmunini qayta yuklamasdan oʻzgartiradigan ilova bir sahifali (SPA) deb ataladi. Sahifa bir marta yuklanadi, undan keyin JavaScript kerakli ekranni koʻrsatadi: katalog, kino sahifasi, profil. Oʻtishlar bir zumda amalga oshadi. Brauzerdagi manzil shunday oʻzgaradiki, havolalar ishlashda davom etadi, sahifani yangilash esa asosiy sahifaga qaytarib yubormaydi — buni React Router haqidagi darsda koʻrib chiqamiz.

:::note Eslab qoling
Interfeys — maʼlumotlarga bogʻliq funksiya. Maʼlumotlarni oʻzgartirdingiz — yangi interfeys oldingiz. Qoʻlda «yangila» degan buyruqlar endi yoʻq.
:::

## Amaliyot

Kinolar katalogini toza JavaScript-da, lekin deklarativ usulda yigʻamiz: komponentlar maʼlumotlarga qarab razmetka qaytaradigan funksiyalar boʻladi. Shunday qilib, siz React sintaksisi bilan tanishishdan oldin gʻoyani his qilasiz.

1. `movie-catalog` papkasini yarating, unda esa ikkita fayl: `index.html` va `app.js`.

```html title="index.html"
<!DOCTYPE html>
<html lang="uz">
  <head>
    <meta charset="UTF-8" />
    <title>Kinolar katalogi</title>
  </head>
  <body>
    <div id="app"></div>
    <script src="app.js"></script>
  </body>
</html>
```

2. `app.js`da maʼlumotlar va ikkita komponentni tasvirlang. Har biri maʼlumot qabul qiladi va razmetka satrini qaytaradi.

```js title="app.js"
const movies = [
  { id: 1, title: "Boshlanish", year: 2010, genre: "fantastika", rating: 8.7 },
  { id: 2, title: "Interstellar", year: 2014, genre: "fantastika", rating: 8.6 },
  { id: 3, title: "Matritsa", year: 1999, genre: "fantastika", rating: 8.5 },
];

function MovieCard(movie) {
  return `
    <article>
      <h2>${movie.title}</h2>
      <p>${movie.genre} · ${movie.year} · reyting ${movie.rating}</p>
    </article>
  `;
}

function App(movies) {
  const cards = movies.map(MovieCard).join("");
  return `
    <h1>Kinolar katalogi</h1>
    <section>${cards}</section>
  `;
}
```

3. Natijani `#app` ichiga joylashtiradigan funksiyani qoʻshing va uni chaqiring.

```js
function render() {
  document.querySelector("#app").innerHTML = App(movies);
}

render();
```

4. `index.html`ni brauzerda oching — sahifada uchta karta. Massivga toʻrtinchi kinoni qoʻshing va `render()`ni yana bir bor chaqiring.

```js
movies.push({ id: 4, title: "Shoushenkdan qochish", year: 1994, genre: "drama", rating: 9.0 });
render();
```

Karta paydo boʻldi, qolgan qismiga esa tegmadik: funksiya yana maʼlumot oldi va razmetka qaytardi — eski kinolar uchun avvalgini, qoʻshilgani uchun yangisini.

5. Maʼlumotlarni boshqacha oʻzgartiring: faqat reytingi 8.6 va undan yuqori boʻlgan kinolarni koʻrsating.

```js
const best = movies.filter((movie) => movie.rating >= 8.6);
document.querySelector("#app").innerHTML = App(best);
```

DOM-ga tuzatishlar kerak boʻlmadi — biz `App`ga boshqa maʼlumotlarni uzatdik. React-da xuddi shuni kutubxona oʻzi qiladi: butun `innerHTML`ni qayta yozmasdan.

:::task Mashq qiling
Maʼlumotlarga `director` maydonini qoʻshing va uni kartada chiqaring, `App`da esa roʻyxat ustiga «Katalogda N ta kino» satrini chiqaring. Shundan keyin eski kartalarning razmetkasini oʻzgartirish shart boʻlmaydi: hammasini maʼlumotlar hal qiladi.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men deklarativ yondashuvning imperativdan farqini tushuntira olaman
- [ ] Men komponent — maʼlumotlarga qarab razmetka qaytaruvchi funksiya ekanini tushunaman
- [ ] Men React-dagi sahifa yangilanishini tashkil etuvchi uch bosqichni ayta olaman
- [ ] Men bir sahifali ilova nima ekanini tushuntira olaman
- [ ] Men katalog sahifasini funksiya-komponentlardan yigʻdim va maʼlumotlarni oʻzgartirib uni yangiladim
