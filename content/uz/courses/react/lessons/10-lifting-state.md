---
title: "Umumiy holat: stateni koʻtarish va callbacklarni pastga uzatish"
duration: 45
summary: "Forma va roʻyxat birga ishlashi uchun: holatni umumiy ota-onada saqlaymiz, maʼlumot va callbacklarni props orqali uzatamiz va roʻyxatni yangilaymiz."
tags: [react, state, lifting, props]
resources:
  - type: docs
    title: "Komponentlarning umumiy holati"
    url: "https://react.dev/learn/sharing-state-between-components"
    lang: en
    note: "Butun boʻlim akkordeon misolida: stateni koʻtarib, callback uzatamiz. Misol boshqa, usul esa bir xil."
  - type: docs
    title: "Holat: komponent xotirasi"
    url: "https://react.dev/learn/state-a-components-memory"
    lang: en
    note: "Stateda obyektlar va massivlarni yangilash haqidagi boʻlimlarni takrorlang."
  - type: docs
    title: "Holatni boshqarish"
    url: "https://react.dev/learn/managing-state"
    lang: en
    note: "State tuzilishi va «holatni takrorlamang» tamoyili haqidagi boʻlimlar."
---

Oʻtgan darsda forma maʼlumotlarni tekshira oladi, lekin qoʻshilgan kino yoʻqoladi: roʻyxat u haqida bilmaydi. Forma va roʻyxat — qoʻshnilar, va har birining oʻz holati bor. Buni bitta usul bilan tuzatish mumkin: holatni umumiy ota-onaga koʻtarish.

## Nazariya

### Qoʻshnilar muammosi

Reactda maʼlumotlar props orqali pastga oqadi. Farzand komponent ota-ona yoki qardoshining holatini oʻzgartira olmaydi — faqat undan buni soʻrashi mumkin. Agar ikki komponentga bir xil maʼlumot kerak boʻlsa, uni eng yaqin umumiy ota-onada saqlashadi. Bu «holatni koʻtarish» deb ataladi.

Tasavvur qiling: roʻyxat `MovieList`da yashaydi, forma esa kino qoʻshmoqchi. Uni begona holatga yozishi mumkin emas, formadagi massiv nusxasi esa darhol asl nusxadan ajralib ketardi.

### Maʼlumot pastga, hodisalar yuqoriga

Ota-ona kinolar massivini saqlaydi va farzandlarga props orqali uzatadi:

- roʻyxatga — kinolarning oʻzi;
- formaga — `onAdd` funksiyasini, forma uni yangi kino bilan chaqiradi;
- kartochkaga — `onDelete` funksiyasini.

Farzandga biror narsa haqida xabar berishi uchun uzatiladigan funksiya callback deyiladi. Farzand ota-onaning holati haqida hech narsa bilmaydi: u shunchaki `onAdd(movie)`ni chaqiradi.

### Yangilash qoidalari

Roʻyxatni faqat yangi massivlar bilan yangilaydilar: qoʻshish — `[...movies, movie]`, oʻchirish — `movies.filter(...)`. Yangi kinoning identifikatorini mavjudlarning eng kattasiga bitta qoʻshib hisoblashadi — shunda kalitlar noyob boʻlib qoladi.

:::note Eslab qoling
Agar holat bitta komponentga kerak boʻlsa — uni shu yerda saqlang. Faqat haqiqatan bir nechtasiga kerak boʻlgan narsani koʻtaring. Koʻtarilgan holatni farzandlarda takrorlash mumkin emas: aks holda maʼlumotlar bir-biridan ajralib ketadi.
:::

### Maʼlumot oqimi bir yoʻnalishda

Doira hosil boʻladi: ota-onaning holati → props → farzandlarning razmetkasi → hodisa → callback → ota-onaning yangi holati. Maʼlumot faqat bitta yoʻnalishda ketadi, shuning uchun xulq-atvorni kuzatish oson: kino qayerdan kelganini tushunish uchun `onAdd`ni kim chaqirayotganini topish kifoya.

## Amaliyot

1. `src/App.jsx`ni almashtiring: kinolar holati shu yerda yashaydi, farzandlarga esa maʼlumot va callbacklar ketadi. Chalgʻimaslik uchun qidiruv va filtrlarni hozircha olib tashlaymiz.

```jsx
import { useState } from "react";
import MovieForm from "./components/MovieForm";
import MovieList from "./components/MovieList";
import initialMovies from "./data/movies";

function App() {
  const [movies, setMovies] = useState(initialMovies);

  const handleAdd = (movie) => {
    const nextId = Math.max(...movies.map((item) => item.id), 0) + 1;
    setMovies([...movies, { ...movie, id: nextId }]);
  };

  const handleDelete = (id) => {
    setMovies(movies.filter((item) => item.id !== id));
  };

  return (
    <main>
      <h1>Kinolar katalogi · {movies.length}</h1>
      <MovieForm onAdd={handleAdd} />
      <MovieList movies={movies} onDelete={handleDelete} />
    </main>
  );
}

export default App;
```

2. `src/components/MovieList.jsx`ni yarating. U toʻr chizadi, boʻsh katalog uchun esa xabar koʻrsatadi:

```jsx
import MovieCard from "./MovieCard";

function MovieList({ movies, onDelete }) {
  if (movies.length === 0) {
    return <p>Katalogda hozircha kinolar yoʻq</p>;
  }

  return (
    <div className="grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default MovieList;
```

3. `src/components/MovieCard.jsx`ni yangilang: kinoning `id`si bilan callback chaqiradigan oʻchirish tugmasini qoʻshing.

```jsx
import Card from "./Card";

function MovieCard({ movie, onDelete }) {
  return (
    <Card title={movie.title} highlighted={movie.rating >= 8.6}>
      <p>
        {movie.genre} · {movie.year} · reyting {movie.rating}
      </p>
      <p>{movie.description}</p>
      <button onClick={() => onDelete(movie.id)}>Oʻchirish</button>
    </Card>
  );
}

export default MovieCard;
```

4. `MovieForm.jsx`da `onAdd` propini qoʻshing va uni `handleSubmit`da chaqiring. `message` holatini, uning razmetkadagi chiqishini va `const [message, setMessage] = useState("")` satrini oʻchirib tashlang — endi natija roʻyxatda koʻrinadi.

```jsx
function MovieForm({ onAdd }) {
  // holatlar va validate — oʻzgarishsiz

  const handleSubmit = (event) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    onAdd({
      title: form.title.trim(),
      year: Number(form.year),
      genre: form.genre,
      rating: Number(form.rating),
      description: form.description.trim(),
    });
    setForm(initialForm);
  };
```

5. Fayllarni saqlang. Forma orqali kino qoʻshing — u roʻyxatda paydo boʻladi. «Oʻchirish»ni bosing — kino yoʻqoladi, sarlavhadagi hisoblagich esa oʻzgaradi.

Forma avvalgidek roʻyxat haqida hech narsa bilmaydi, roʻyxat esa forma haqida. Ularning yagona umumiy markazi `App` boʻldi.

:::task Mashq qiling
Kartochkaga kinoning `favorite` maydonini oʻzgartiradigan «Sevimlilarga» tugmasini qoʻshing. `onToggleFavorite` callbacki kinoni `id` orqali topadi va uni massivda `map` orqali yangi versiya bilan almashtiradi.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men ikki qoʻshni komponent nima uchun holatni toʻgʻridan-toʻgʻri boʻlisha olmasligini tushuntiraman
- [ ] Men holatni eng yaqin umumiy ota-onaga koʻtaraman
- [ ] Men callbackni props orqali uzataman va uni farzand komponentdan chaqiraman
- [ ] Men massivlarni mutatsiyasiz yangilayman
- [ ] Men forma va roʻyxat birga ishlaydigan ilova yaratdim
