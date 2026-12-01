---
title: "Maxsus hooklar, useRef, useMemo va useCallback"
duration: 45
summary: "Takrorlanuvchi mantiqni maxsus hooklarga chiqaramiz, renderlar orasida maʼlumotni useRefda saqlashni oʻrganamiz va hisob-kitoblar hamda funksiya uzatishni useMemo va useCallback bilan optimallashtiramiz."
tags: [react, hooks, useref, usememo, usecallback]
resources:
  - type: docs
    title: "Mantiqni maxsus hooklar orqali qayta ishlatish"
    url: "https://react.dev/learn/reusing-logic-with-custom-hooks"
    lang: en
    note: "Butun boʻlim: dublirlashgan ikki komponentdan oʻz useFetch hookigacha."
  - type: docs
    title: "useRef: qoʻllanma"
    url: "https://react.dev/reference/react/useRef"
    lang: en
    note: "Usage boʻlimlari: ref qiymati, DOM elementiga murojaat va render uchun kerak boʻlmagan mazmun."
  - type: docs
    title: "useMemo: qoʻllanma"
    url: "https://react.dev/reference/react/useMemo"
    lang: en
    note: "Usage boʻlimlari: qimmat hisob-kitoblarni keshlash va qayta renderni oʻtkazib yuborish, Pitfalls boʻlimi esa — bu nima uchun standart optimallashtirish emasligi."
  - type: docs
    title: "useCallback: qoʻllanma"
    url: "https://react.dev/reference/react/useCallback"
    lang: en
    note: "Usage boʻlimlari: qayta renderni oʻtkazib yuborish va keshlangan funksiyalarni yangilash."
---

Siz asosiy hooklarni bilasiz va loyihada takrorlar paydo boʻla boshlaydi: bir xil soʻrov ikki komponentga kerak, kartochkalar esa har bir klavish bosilganda qayta chiziladi. Mantiqni maxsus hooklarga qanday chiqarishni va `useRef`, `useMemo` va `useCallback` qachon haqiqatan kerak boʻlishini koʻrib chiqamiz.

## Nazariya

### Maxsus hook

Hook — nomi `use` bilan boshlanadigan funksiya. U ichida boshqa hooklarni chaqirishi mumkin, tashqaridan esa tayyor maʼlumot qaytaradigan oddiy funksiya kabi koʻrinadi:

```jsx
function useFetch(url) {
  const [data, setData] = useState(null);
  useEffect(() => {
    // url manzili boʻyicha yuklash
  }, [url]);
  return data;
}
```

Endi oʻsha `useFetch`ni istalgan komponentda chaqirish mumkin. Hooklar qoidalari umumiy: ularni faqat komponent yoki boshqa hookning eng yuqori darajasida chaqiring, shartlar, sikllar va ichma-ich funksiyalar ichida emas.

### useRef

`useRef` — bu renderlar orasida yashovchi `current` maydonli «quti». Statedan farqli oʻlaroq, `current`ni oʻzgartirish renderni chaqirmaydi. Ikkita asosiy qoʻllanish:

- `ref` atributi orqali DOM elementiga murojaat: fokus, skroll, oʻlchamlarni oʻlchash;
- renderlar orasida eslab qolish kerak, lekin koʻrsatish shart boʻlmagan qiymat: taymer identifikatori, propning oldingi qiymati.

```jsx
const inputRef = useRef(null);

useEffect(() => {
  inputRef.current.focus();
}, []);

<input ref={inputRef} />
```

### useMemo

`useMemo` hisoblash natijasini renderlar orasida eslab qoladi va uni faqat bogʻliqliklar oʻzgarganda qayta hisoblaydi. Bogʻliqliklar `useEffect`dagidek ishlaydi: kamida bittasi oʻzgarsa — hisoblash qaytadan bajariladi. U haqiqatan qimmat hisob-kitoblar uchun kerak: minglab yozuvni filtrlash, murakkab saralash. Oltita kinoda farq boʻlmaydi.

### useCallback

`useCallback` funksiya uchun xuddi shuni qiladi: bogʻliqliklar oʻzgarmaguncha renderlar orasida oʻsha funksiya qoladi. Bu `memo`ga oʻralgan farzand komponent funksiya olganda muhim: u proplarni taqqoslaydi va hech narsa oʻzgarmagan boʻlsa renderni oʻtkazib yuboradi. `useCallback`siz ota-onaning har bir renderi yangi funksiya yaratardi va `memo` yordam bermasdi.

:::warning Ehtiyot boʻling
`useMemo` va `useCallback` — standart holatda qoʻshiladigan bezaklar emas. Avval ularsiz yozing, optimallashtirishni esa faqat sekinlashishni sezganingizda qiling.
:::

## Amaliyot

1. `src/hooks` papkasini va `useFetch.js` faylini yarating. Hook yon taʼsirlar darsidagi holat va effektni oʻziga oladi. Birinchi qism:

```js
import { useEffect, useState } from "react";

function useFetch(url) {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let ignore = false;
    setStatus("loading");

    const load = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Xato ${response.status}`);
        const json = await response.json();
        if (!ignore) {
          setData(json);
          setStatus("success");
        }
      } catch {
        if (!ignore) setStatus("error");
      }
    };
```

Ikkinchi qism — soʻrovni ishga tushirish, tozalash va qiymatlarni qaytarish:

```js
    load();

    return () => {
      ignore = true;
    };
  }, [url, attempt]);

  return { data, status, retry: () => setAttempt((current) => current + 1) };
}

export default useFetch;
```

2. `src/components/Reviews.jsx`ni hook chaqiruviga va uchta razmetka variantiga qadar soddalashtiring:

```jsx
import useFetch from "../hooks/useFetch";

function Reviews() {
  const { data, status, retry } = useFetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5",
  );

  if (status === "loading") return <p>Sharhlar yuklanmoqda…</p>;
  if (status === "error") {
    return (
      <p>
        Sharhlarni yuklab boʻlmadi.
        <button onClick={retry}>Qayta urinish</button>
      </p>
    );
  }

  return (
    <section>
      <h2>Tomoshabinlar sharhlari</h2>
      <ul>
        {data.map((review) => (
          <li key={review.id}>{review.title}</li>
        ))}
      </ul>
    </section>
  );
}

export default Reviews;
```

3. `src/components/SearchField.jsx`ni yarating: sahifada paydo boʻlganda maydon oʻzi fokus oladi.

```jsx
import { useEffect, useRef } from "react";

function SearchField({ value, onChange }) {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleChange = (event) => onChange(event.target.value);

  return (
    <input
      ref={inputRef}
      value={value}
      onChange={handleChange}
      placeholder="Nom boʻyicha qidirish"
    />
  );
}

export default SearchField;
```

4. `src/App.jsx`ni yigʻing. Hooklarga eʼtiborni jamlash uchun formani hozircha olib tashlaymiz:

```jsx
import { useCallback, useMemo, useState } from "react";
import MovieList from "./components/MovieList";
import Reviews from "./components/Reviews";
import SearchField from "./components/SearchField";
import initialMovies from "./data/movies";

function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [query, setQuery] = useState("");

  const visibleMovies = useMemo(() => {
    const text = query.trim().toLowerCase();
    return movies.filter((movie) => movie.title.toLowerCase().includes(text));
  }, [movies, query]);

  const handleDelete = useCallback((id) => {
    setMovies((current) => current.filter((movie) => movie.id !== id));
  }, []);

  return (
    <main>
      <h1>Kinolar katalogi</h1>
      <SearchField value={query} onChange={setQuery} />
      <MovieList movies={visibleMovies} onDelete={handleDelete} />
      <Reviews />
    </main>
  );
}

export default App;
```

5. Kartochka faqat oʻz proplari oʻzgarganda qayta chizilishi uchun `MovieCard`ni `memo`ga oʻrang:

```jsx
import { memo } from "react";
import Card from "./Card";

const MovieCard = memo(function MovieCard({ movie, onDelete }) {
  return (
    <Card title={movie.title} highlighted={movie.rating >= 8.6}>
      <p>
        {movie.genre} · {movie.year} · reyting {movie.rating}
      </p>
      <p>{movie.description}</p>
      <button onClick={() => onDelete(movie.id)}>Oʻchirish</button>
    </Card>
  );
});

export default MovieCard;
```

6. Fayllarni saqlang. Yuklashda fokus qidiruv maydonida turadi, sharhlar va oʻchirish avvalgidek ishlaydi. Qidiruv maydonida yozing: kartochkalar qayta chizilmaydi, chunki ularning proplari oʻzgarmagan. Buni React DevToolsda qayta chizishlarni yoritishni yoqib tekshirish mumkin.

:::task Mashq qiling
Holatni `localStorage`da saqlaydigan `useLocalStorage(key, initialValue)` hookini yozing. Oʻqish — `useState(() => ...)`ning lazy inicializatsiyasi, yozish — qiymatga bogʻliq effekt.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men oʻz hookimni yarataman va uning nomi `use` bilan boshlanishi kerakligini tushunaman
- [ ] Men hooklar qoidalarini ayta olaman va ularni buzmayman
- [ ] Men `useRef`dan DOMga murojaat qilish va render chaqirmasdan qiymat saqlash uchun foydalanaman
- [ ] Men `useMemo` va `useCallback` nima qilishini va ular qachon kerak boʻlishini tushuntiraman
- [ ] Men `memo`ni farzand komponentga qoʻlladim va u renderni qachon oʻtkazib yuborishini bilaman
