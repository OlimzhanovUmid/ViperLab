---
title: "Holat: useState, oʻzgarmaslik va bir nechta maydonli forma"
duration: 45
summary: "useState bilan tanishamiz, state-ni nima uchun toʻgʻridan-toʻgʻri oʻzgartirib boʻlmasligini tushunamiz va layklar paneli hamda bir nechta maydonni bitta obyektda saqlaydigan formani qilamiz."
tags: [react, state, usestate, forma]
resources:
  - type: docs
    title: "Holat: komponent xotirasi"
    url: "https://react.dev/learn/state-a-components-memory"
    lang: en
    note: "State qoʻshish va uni yangilash haqidagi boʻlimlar: oddiy oʻzgaruvchi qachon yetmaydi."
  - type: docs
    title: "Holat snapshot sifatida"
    url: "https://react.dev/learn/state-as-a-snapshot"
    lang: en
    note: "Butun boʻlim: setter chaqirilgandan keyin state nima uchun darhol oʻzgarmaydi."
  - type: docs
    title: "Holat yangilanishlari navbati"
    url: "https://react.dev/learn/queueing-a-series-of-state-updates"
    lang: en
    note: "Ketma-ket bir nechta yangilash haqidagi boʻlimlar: ikkita layk bilan misolni va yangi qiymatni avvalgisidan hisoblaydigan funksiyani tushuntirib beradi."
  - type: docs
    title: "Holatni boshqarish"
    url: "https://react.dev/learn/managing-state"
    lang: en
    note: "State tuzilmasi haqidagi boʻlimlar: qiymatlarni qachon bitta obyektga birlashtirish kerak, qachon emas."
---

Hech narsani eslamaydigan katalog — bu shunchaki rasm. Layklar hisoblagichi oʻsishi va «Sevimlilarda» tugmasi oʻzgarishi uchun komponentga xotira kerak. React-da bunday xotira holat deb ataladi va uni `useState` hooki boshqaradi.

## Nazariya

### Holat nima uchun kerak

Oddiy oʻzgaruvchi ikki sababga koʻra mos kelmaydi. Birinchidan, yangi renderda komponent funksiyasi qaytadan chaqiriladi — va oʻzgaruvchi yana boshlangʻich qiymatni oladi. Ikkinchidan, uning qiymatini oʻzgartirganingizda ham React bundan xabar topmaydi va sahifani yangilamaydi. Holat komponent funksiyasidan tashqarida yashaydi, uning oʻzgarishi esa yangi renderni ishga tushiradi.

### useState juftlik qaytaradi

```jsx
import { useState } from "react";

const [likes, setLikes] = useState(0);
```

`useState` hooki boshlangʻich qiymatni qabul qiladi va ikki elementdan iborat massiv qaytaradi: joriy holat va uni oʻzgartiruvchi funksiya. Biz massivni nomlar boʻyicha destrukturatsiya qilamiz. Nomlar erkin, lekin ikkinchisi doim `set` bilan boshlanadi. `setLikes(5)` chaqiruvi — React-ga iltimos: «5 ni eslab qol va komponentni qayta chiz».

### State — bu snapshot

Komponent render qilinganda u shu render paytidagi holatni koʻradi, xuddi fotografiyadek. Shuning uchun ketma-ket ikkita bir xil chaqiruv hisobni ikkiga oshirmaydi:

```jsx
const handleDoubleClick = () => {
  setLikes(likes + 1);
  setLikes(likes + 1);
};
```

Ikkala chaqiruv ham snapshotda, masalan, `0` ni koʻradi va ikkalasi ham `1` qoʻyishni soʻraydi. Agar yangi qiymat avvalgidan hisoblansa, funksiya uzating:

```jsx
setLikes((current) => current + 1);
setLikes((current) => current + 1);
```

React ularni navbat bilan bajaradi: avval `1` ni, keyin `2` ni oladi.

### State-ni nima uchun toʻgʻridan-toʻgʻri oʻzgartirib boʻlmaydi

Holat oʻzgarmas boʻlishi kerak. Agar obyekt yoki massivni «oʻrnida» oʻzgartirsangiz, React xuddi shu havolani koʻradi va hech narsa boʻlmagan deb hisoblaydi:

```jsx
const [list, setList] = useState(movies);

const handleAddWrong = (movie) => {
  list.push(movie);
  setList(list);
};

const handleAdd = (movie) => {
  setList([...list, movie]);
};
```

`push` oʻrniga — spread, `splice` oʻrniga — `filter`, obyekt maydonini oʻzgartirish oʻrniga — spread orqali yangi obyekt.

### Forma uchun bitta obyekt

Maydonlar bir nechta boʻlganda ularni bitta obyektda saqlash qulayroq. Uni shunday yangilashadi: eskisini nusxalab, bitta maydonni almashtiradi. Toʻgʻri burchakli qavslar maydon nomini oʻzgaruvchidan olib qoʻyish imkonini beradi:

```jsx
setForm({ ...form, [name]: value });
```

## Amaliyot

1. `src/components/LikePanel.jsx`ni ikkita holat bilan yarating:

```jsx
import { useState } from "react";

function LikePanel() {
  const [likes, setLikes] = useState(0);
  const [favorite, setFavorite] = useState(false);

  const handleLike = () => setLikes((current) => current + 1);
  const handleFavorite = () => setFavorite(!favorite);

  return (
    <div>
      <button onClick={handleLike}>Layk · {likes}</button>
      <button onClick={handleFavorite}>
        {favorite ? "Sevimlilarda" : "Sevimlilarga qoʻshish"}
      </button>
    </div>
  );
}

export default LikePanel;
```

2. Paneni `src/App.jsx`da birinchi karta ostida ulang:

```jsx
import LikePanel from "./components/LikePanel";
import MovieCard from "./components/MovieCard";
import MovieFormPreview from "./components/MovieFormPreview";
import movies from "./data/movies";

function App() {
  return (
    <main>
      <h1>Kinolar katalogi</h1>
      <MovieCard movie={movies[0]} />
      <LikePanel />
      <MovieFormPreview />
    </main>
  );
}
```

3. Fayllarni saqlang va tugmalarni bosib koʻring: son oʻsadi, ikkinchi tugmaning matni oʻzgaradi. Panel qayta chiziladi, tepadagi karta esa oʻzgarishsiz qoladi.

4. Endi forma. `src/components/MovieFormPreview.jsx`ni yarating. Barcha maydonlar bitta obyektda saqlanadi, `handleChange` esa `name` atributi boʻyicha qaysi maydonni oʻzgartirishni tushunadi:

```jsx
import { useState } from "react";

const initialForm = { title: "", year: "", genre: "" };

function MovieFormPreview() {
  const [form, setForm] = useState(initialForm);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

  return (
    <form>
      <input name="title" value={form.title} onChange={handleChange} placeholder="Nomi" />
      <input name="year" value={form.year} onChange={handleChange} placeholder="Yili" />
      <input name="genre" value={form.genre} onChange={handleChange} placeholder="Janri" />
```

Shu faylning davomi:

```jsx
      <p>
        Oldindan koʻrish: {form.title || "Nomsiz"} ({form.year || "yil koʻrsatilmagan"}),
        janr — {form.genre || "tanlanmagan"}
      </p>
    </form>
  );
}

export default MovieFormPreview;
```

5. Saqlang va maydonlarga yozib koʻring — pastdagi oldindan koʻrish har bir belgida yangilanadi.

Eʼtibor bering: `value`da doim holat turadi, `onChange` esa kiritilganni darhol qayta yozadi. React maydonni boshidan oxirigacha nazorat qiladi. Buning haqida batafsil — keyingi darsda.

:::task Mashq qiling
`likes`ni nolga, `favorite`ni `false`ga qaytaradigan «Qayta tiklash» tugmasini qoʻshing. Soʻng formaga «Reyting» maydonini qoʻshing va uni oldindan koʻrishda chiqaring.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men oʻzgaruvchan maʼlumotlar uchun oddiy oʻzgaruvchining nima uchun mos kelmasligini tushuntira olaman
- [ ] Men `useState`ni chaqiraman va holatni setter funksiya orqali yangilayman
- [ ] Men holatdagi massiv yoki obyektni nima uchun toʻgʻridan-toʻgʻri oʻzgartirib boʻlmasligini tushunaman
- [ ] Men forma maydonlarini bitta obyektda saqlayman va bitta maydonni spread orqali yangilayman
- [ ] Men layklar paneli va jonli oldindan koʻrishga ega formani yigʻdim
