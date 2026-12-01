---
title: "Navigatsiya: React Router, marshrutlar, Link, parametrlar va 404 sahifasi"
duration: 50
summary: "Katalogni koʻp sahifali ilovaga aylantiramiz: React Routerni sozlaymiz, marshrutlar va umumiy maket yaratamiz, parametr boʻyicha kino sahifasi va 404 sahifani qilamiz."
tags: [react, react-router, marshrutlash, spa]
resources:
  - type: docs
    title: "React Routerni oʻrnatish"
    url: "https://reactrouter.com/start/declarative/installation"
    lang: en
    note: "Paketni oʻrnatish va deklarativ rejim uchun ilovaga ulash haqidagi boʻlimlar."
  - type: docs
    title: "Outlet: qoʻllanma"
    url: "https://reactrouter.com/api/components/Outlet"
    lang: en
    note: "Usage boʻlimlari: ichma-ich marshrutlar ota-ona ichida qanday chiziladi."
  - type: docs
    title: "NavLink: qoʻllanma"
    url: "https://reactrouter.com/api/components/NavLink"
    lang: en
    note: "className va isActive funksiyasi haqidagi boʻlim: u faol bandni yoritish uchun kerak."
  - type: docs
    title: "useParams: qoʻllanma"
    url: "https://reactrouter.com/api/hooks/useParams"
    lang: en
    note: "Usage boʻlimlari: marshrut parametrlarini oʻqish. Eʼtibor bering, parametrlar satr shaklida keladi."
---

Bizning katalog bitta ekranda yashaydi, haqiqiy ilova esa bir nechta sahifa: roʻyxat, kino sahifasi, sevimlilar. Shu bilan birga manzil oʻzgarib turishi kerak, chunki havolani ulashish mumkin boʻlishi kerak. Bu vazifani React Router — React uchun standart marshrutlash kutubxonasi — hal qiladi.

## Nazariya

### Klient tomonda marshrutlash

Bir sahifali ilovada server bir xil HTMLni beradi, brauzer esa qayta yuklanmaydi. Router manzil qatorini kuzatib turadi va manzilga mos keladigan komponentni koʻrsatadi. `/movies/3` kabi manzil marshrut deyiladi, `3` soni esa marshrut parametri deyiladi.

### Oʻrnatish va ulash

```bash
npm install react-router
```

Yettinchi versiyada paket `react-router` deb ataladi, klassik sayt uchun esa deklarativ rejimdan foydalaniladi. `BrowserRouter` komponenti butun ilovani oʻraydi va marshrutlarni manzil qatori bilan bogʻlaydi.

### Marshrutlar va ichma-ichlik

Marshrutlar deklarativ tarzda, ichma-ich qilib yoziladi:

```jsx
<Routes>
  <Route path="/" element={<Layout />}>
    <Route index element={<HomePage />} />
    <Route path="movies/:id" element={<MoviePage />} />
  </Route>
</Routes>
```

`Routes` manzil bilan mos tushgan bitta marshrutni tanlaydi. Farzand marshrutlar `Layout`da `<Outlet />` turgan joyda chiziladi: sarlavha va menyu barcha sahifalar uchun umumiy, faqat mazmun oʻzgaradi. `index` — aynan `/` uchun marshrut. `path="*"` yozuvi marshruti yoʻq istalgan manzilni ushlaydi.

### Link, NavLink va parametrlar

Oddiy `<a>` tegi sahifani qayta yuklaydi, shuning uchun React Routerda `Link`dan foydalaniladi:

```jsx
<Link to={`/movies/${movie.id}`}>Batafsil</Link>
```

`NavLink` — xuddi shu havola, lekin u hozir faol ekanligini biladi va menyu uchun mos keladi. Manzildagi parametr hook orqali olinadi:

```jsx
const { id } = useParams();
const movie = movies.find((item) => item.id === Number(id));
```

Parametrlar har doim satr shaklida keladi, shuning uchun ularni songa oʻtkazadilar.

:::note Eslab qoling
Oʻtishlar faqat havolalar orqali boʻlmaydi. `useNavigate` hooki dasturiy tarzda oʻtish imkonini beradi: kinoni oʻchirgandan keyin — `navigate("/")`, bir qadam orqaga — `navigate(-1)`.
:::

## Amaliyot

1. Kutubxonani oʻrnating. Ishlab chiqish serverini qayta ishga tushirish shart emas.

```bash title="Terminal"
npm install react-router
```

2. `src/main.jsx`da `App`ni `BrowserRouter`ga oʻrang:

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
```

3. `src/components/Layout.jsx`ni yarating — sarlavha va menyu bilan umumiy ramka:

```jsx
import { NavLink, Outlet } from "react-router";

const linkClass = ({ isActive }) => (isActive ? "link link--active" : "link");

function Layout() {
  return (
    <>
      <header className="header">
        <NavLink to="/" className="logo">
          ViperLab Movies
        </NavLink>
        <nav>
          <NavLink to="/" end className={linkClass}>
            Katalog
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            Loyiha haqida
          </NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
```

4. Sarlavha stillarini `src/index.css` oxiriga qoʻshing:

```css
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  border-bottom: 1px solid #2d3742;
}

.header a {
  color: #e6e6e6;
  text-decoration: none;
}

.header nav a {
  margin-left: 16px;
}

.logo {
  color: #f5c518;
  font-weight: 700;
}

.link--active {
  color: #f5c518;
}
```

5. `src/pages` papkasini va uning ichida `HomePage.jsx` faylini yarating. `App`da boʻlgan hamma narsa — forma va roʻyxat — shu yerda yashaydi. Maʼlumot props orqali keladi.

```jsx
import MovieForm from "../components/MovieForm";
import MovieList from "../components/MovieList";

function HomePage({ movies, onAdd }) {
  return (
    <>
      <h1>Kinolar katalogi · {movies.length}</h1>
      <MovieForm onAdd={onAdd} />
      <MovieList movies={movies} />
    </>
  );
}

export default HomePage;
```

6. `src/components/MovieList.jsx`ni soddalashtiring: kinolarni kino sahifasida oʻchiramiz, shuning uchun roʻyxatga callback endi kerak emas.

```jsx
import MovieCard from "./MovieCard";

function MovieList({ movies }) {
  if (movies.length === 0) {
    return <p>Katalogda hozircha kinolar yoʻq</p>;
  }

  return (
    <div className="grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default MovieList;
```

7. `src/pages/MoviePage.jsx`ni qoʻshing. U kinoni parametr boʻyicha topadi, u yoʻq boʻlsa — xabar koʻrsatadi:

```jsx
import { Link, useParams, useNavigate } from "react-router";

function MoviePage({ movies, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find((item) => item.id === Number(id));

  if (!movie) {
    return (
      <p>
        Kino topilmadi. <Link to="/">Katalogga qaytish</Link>
      </p>
    );
  }

  const handleDelete = () => {
    onDelete(movie.id);
    navigate("/");
  };
```

Davomi — sahifa razmetkasi:

```jsx
  return (
    <article>
      <h1>{movie.title}</h1>
      <p>
        {movie.genre} · {movie.year} · reyting {movie.rating}
      </p>
      <p>{movie.description}</p>
      <button onClick={handleDelete}>Kinoni oʻchirish</button>
      <Link to="/">Orqaga</Link>
    </article>
  );
}

export default MoviePage;
```

8. Ikki qisqa sahifa qoʻshing — `src/pages/AboutPage.jsx` va `src/pages/NotFoundPage.jsx`:

```jsx
function AboutPage() {
  return (
    <>
      <h1>Loyiha haqida</h1>
      <p>ViperLab uchun React kursining oʻquv kinolar katalogi.</p>
    </>
  );
}

export default AboutPage;
```

```jsx
function NotFoundPage() {
  return <h1>404 — bunday sahifa yoʻq</h1>;
}

export default NotFoundPage;
```

9. Marshrutlarni `src/App.jsx`da yozing. Kinolar holati shu yerda qoladi va sahifalarga props orqali ketadi:

```jsx
import { useState } from "react";
import { Route, Routes } from "react-router";
import Layout from "./components/Layout";
import AboutPage from "./pages/AboutPage";
import HomePage from "./pages/HomePage";
import MoviePage from "./pages/MoviePage";
import NotFoundPage from "./pages/NotFoundPage";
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
```

Davomi — marshrutlar daraxti:

```jsx
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage movies={movies} onAdd={handleAdd} />} />
        <Route path="about" element={<AboutPage />} />
        <Route
          path="movies/:id"
          element={<MoviePage movies={movies} onDelete={handleDelete} />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
```

10. `src/components/MovieCard.jsx`da oʻchirish tugmasini kino sahifasiga havola bilan almashtiring:

```jsx
import { Link } from "react-router";
import Card from "./Card";

function MovieCard({ movie }) {
  return (
    <Card title={movie.title} highlighted={movie.rating >= 8.6}>
      <p>
        {movie.genre} · {movie.year} · reyting {movie.rating}
      </p>
      <Link to={`/movies/${movie.id}`}>Batafsil</Link>
    </Card>
  );
}

export default MovieCard;
```

11. Fayllarni saqlang va tekshiring. «Batafsil»ni bosing — manzil `/movies/1`ga oʻzgaradi va kino sahifasi ochiladi. `/movies/99`ni kiriting — xabarni koʻrasiz, `/hello`ni kiritsangiz — 404 sahifani.

:::task Mashq qiling
Asosiy sahifada roʻyxat ostiga «Tasodifiy kino» havolasini qoʻshing: massivdan kinoni `movies[Math.floor(Math.random() * movies.length)]` orqali tanlang va uning `id`sin `Link`ga uzating.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men marshrutlashning bir sahifali ilovada qanday ishlashini tushuntiraman
- [ ] Men marshrutlarni yozaman, ularni ichma-ich joylashtiraman va ota-onada `Outlet`dan foydalanaman
- [ ] Men `Link` va `NavLink` orqali qayta yuklamasdan sahifalar orasida oʻtaman
- [ ] Men `useParams` orqali marshrut parametrini oʻqiyman va unga koʻra maʼlumotni topaman
- [ ] Men 404 sahifani va `useNavigate` orqali oʻtishni qildim
