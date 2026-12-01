---
title: "Komponentlar va proplar: maʼlumot uzatish, children va kompozitsiya"
duration: 40
summary: "Interfeysni komponentlarga boʻlamiz, ularga proplar orqali maʼlumot uzatamiz, kompozitsiya uchun children propidan foydalanamiz va standart qiymatlarni belgilaymiz."
tags: [react, komponentlar, props, children]
resources:
  - type: docs
    title: "Interfeysni tasvirlash: birinchi komponent"
    url: "https://react.dev/learn/describing-the-ui"
    lang: en
    note: "Birinchi uch boʻlim: komponentni qanday yaratish, uni ulash va eksport qilish."
  - type: docs
    title: "Komponentga proplar uzatish"
    url: "https://react.dev/learn/passing-props-to-a-component"
    lang: en
    note: "Butun boʻlim: proplarni oʻqish, maʼlumot uzatish, children va standart qiymatlar."
  - type: docs
    title: "React uslubida fikrlash"
    url: "https://react.dev/learn/thinking-in-react"
    lang: en
    note: "1- va 2-qadamlar: bizning katalogni maqoladagidek komponentlarga boʻling."
---

Bitta katta komponentdan iborat sahifa tezda oʻqib boʻlmas holga keladi. React-da interfeysni qayta ishlatish mumkin boʻlgan kichik qismlarga boʻlishadi — konstruktordagidek. Bu darsda biz kino kartasini alohida komponentga ajratamiz va unga maʼlumot uzatishni oʻrganamiz.

## Nazariya

### Komponent — qayta ishlatiladigan qism

Komponent — nomi bosh harf bilan boshlanadigan va JSX qaytaradigan funksiya. Komponentni razmetkada ishlatish uchun uni teg koʻrinishida yozishadi: `<MovieCard />`. Har bir komponent uchun alohida fayl yaratiladi va uni standart holatda (default) eksport qilishadi.

Mezon oddiy: agar razmetka qismi takrorlansa yoki oʻz maʼnosiga ega boʻlsa — karta, tugma, sayt boshi — bu alohida komponent. Mayda komponentlardan qoʻrqmang: oʻz faylidagi besh satr bitta fayldagi uch yuz satrdan yaxshi.

### Proplar — komponent argumentlari

Maʼlumotlar komponentga atributlar orqali uzatiladi — ular proplar (props, properties soʻzidan) deb ataladi. Funksiya ichida ular bitta obyekt koʻrinishida keladi va odatda uni darhol destrukturatsiya qilishadi:

```jsx
function MovieCard({ movie, compact = false }) {
  return <h2>{movie.title}</h2>;
}

<MovieCard movie={movies[0]} compact />
```

Qiymatsiz `compact` yozuvi — `compact={true}` bilan bir xil narsa. Proplar faqat oʻqish uchun: komponent unga uzatilgan narsani oʻzgartirmasligi kerak. Agar unga boshqa maʼlumot kerak boʻlsa, ota komponent boshqa proplar uzatadi.

### children — komponent ichiga razmetka

Ochuvchi va yopuvchi teglar orasida yozilgan hamma narsa `children` propiga tushadi. Shunday qilib oʻramlar qilinadi: kartalar, panellar, modal oynalar. Mazmunni qanday bezashni komponent hal qiladi, ichida nima boʻlishini esa uni ishlatuvchi hal qiladi.

```jsx
<Card title="Boshlanish">
  <p>Fantastika, 2010</p>
</Card>
```

Bu aynan kompozitsiya: katta komponentlar kichiklaridan yigʻiladi, ularning kodi nusxalanmaydi.

:::note Eslab qoling
Agar ikkita komponentga bir xil maʼlumotlar kerak boʻlsa, bu maʼlumotlarni ularga umumiy ota komponentdan proplar orqali uzating. Komponent maʼlumotni oʻzi «olib kelmasligi» kerak.
:::

### Standart qiymatlar

Propni uzatmaslik mumkin — unda standart qiymat ishlatiladi. Uni belgilashning eng oson yoʻli — toʻgʻri parametrlarda yozish: `compact = false`. Standart qiymat shunday tanlanadiki, komponent eng koʻp uchraydigan holatda ortiqcha atributlarsiz ishlasin.

## Amaliyot

Katalogni komponentlarga boʻlamiz va maʼlumotlarni alohida faylga ajratamiz.

1. `src/data/movies.js` faylini kinolar massivi bilan yarating. Birinchi yarmi:

```js title="src/data/movies.js"
const movies = [
  {
    id: 1,
    title: "Boshlanish",
    year: 2010,
    genre: "fantastika",
    rating: 8.7,
    description: "Oʻgʻri sirlarni oʻgʻirlash uchun boshqalarning tushlariga kiradi.",
  },
  {
    id: 2,
    title: "Interstellar",
    year: 2014,
    genre: "fantastika",
    rating: 8.6,
    description: "Tadqiqotchilar jamoasi insoniyat uchun yangi uy izlaydi.",
  },
  {
    id: 3,
    title: "Matritsa",
    year: 1999,
    genre: "fantastika",
    rating: 8.5,
    description: "Neo atrofidagi dunyo — faqat simulyatsiya ekanini bilib oladi.",
  },
```

Ikkinchi yarmi va eksport:

```js
  {
    id: 4,
    title: "Shoushenkdan qochish",
    year: 1994,
    genre: "drama",
    rating: 9.0,
    description: "Hukm qilingan bankir yigirma yil davomida qamoqdan qochishni rejalaydi.",
  },
  {
    id: 5,
    title: "Pulp Fiction",
    year: 1994,
    genre: "jinoyat",
    rating: 8.6,
    description: "Los-Anjeles banditlarining bir-biriga chigalashgan hikoyalari.",
  },
  {
    id: 6,
    title: "Arslon Qirol",
    year: 1994,
    genre: "multfilm",
    rating: 8.4,
    description: "Arsloncha Simba otasini yoʻqotadi va taxtni egallash uchun qaytadi.",
  },
];

export default movies;
```

2. `src/components/Card.jsx`ni yarating — ramka, sarlavha va `children`dagi mazmunni chizadigan oʻram:

```jsx
function Card({ title, children }) {
  return (
    <section className="card">
      <h2 className="card__title">{title}</h2>
      {children}
    </section>
  );
}

export default Card;
```

3. `src/components/MovieCard.jsx`ni yarating. U kino qabul qiladi, nima koʻrsatishni hal qiladi va razmetkani `Card` ichiga uzatadi:

```jsx
import Card from "./Card";

function MovieCard({ movie, compact = false }) {
  return (
    <Card title={movie.title}>
      <p>
        {movie.genre} · {movie.year} · reyting {movie.rating}
      </p>
      {!compact && <p>{movie.description}</p>}
    </Card>
  );
}

export default MovieCard;
```

4. Sahifani `src/App.jsx`da yigʻing. Hozircha komponentni uch marta qoʻlda chaqiramiz:

```jsx
import MovieCard from "./components/MovieCard";
import movies from "./data/movies";

function App() {
  return (
    <main>
      <h1>Kinolar katalogi</h1>
      <MovieCard movie={movies[0]} />
      <MovieCard movie={movies[1]} />
      <MovieCard movie={movies[2]} compact />
    </main>
  );
}

export default App;
```

5. Fayllarni saqlang: brauzerda uchta karta, uchinchisida tavsif yoʻq — `compact` ishlaydi.

6. `movies[3]` uchun toʻrtinchi chaqiruvni qoʻshing va bu bitta satr ekaniga, razmetka nusxalashi emasligiga ishonch hosil qiling.

:::task Mashq qiling
`Card`ga standart matni «ViperLab» boʻlgan `footer` propini qoʻshing va uni `children` ostida kichik shriftda chiqaring. Kartalarning birida boshqa matn uzating.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men komponentni alohida faylda yarataman va uni ota komponentda ulayman
- [ ] Men maʼlumotlarni proplar orqali uzataman va ularni funksiya parametrlarida destrukturatsiya qilaman
- [ ] Men razmetkani komponent ichiga qoʻshish uchun `children`dan foydalanaman
- [ ] Men standart qiymatlarni belgilayman va ular nima uchun kerakligini tushunaman
- [ ] Men katalogni uchta komponent va maʼlumotlar faylidan yigʻdim
