---
title: "Roʻyxatlar va kalitlar: massivlarni render qilish, key, filtrlash va saralash"
duration: 40
summary: "map yordamida massivdan kinolar kartochkalarini chiqaramiz, key nima uchun kerakligini tushunamiz va roʻyxatni filtrlash, qidirish va saralashni oʻrganamiz."
tags: [react, roʻyxatlar, key, filtrlash]
resources:
  - type: docs
    title: "Roʻyxatlarni render qilish"
    url: "https://react.dev/learn/rendering-lists"
    lang: en
    note: "Butun boʻlim, ayniqsa key haqidagi qism: kalitlarni qayerdan olish kerak va massiv indeksi nima uchun yaramasligi."
  - type: docs
    title: "Holatni saqlash va qayta tiklash"
    url: "https://react.dev/learn/preserving-and-resetting-state"
    lang: en
    note: "Birinchi ikki boʻlim: state nima uchun daraxtdagi oʻringa bogʻlangan va key qanday qilib Reactga elementlarni farqlashga yordam beradi."
  - type: docs
    title: "Reactcha oʻylash"
    url: "https://react.dev/learn/thinking-in-react"
    lang: en
    note: "3-qadam: state minimal toʻplamini toping. Oʻsha yerda filtrlangan roʻyxat nima uchun state emasligi tushuntiriladi."
---

Katalogda oʻnlab kinolar bor, va har biri uchun `MovieCard`ni qoʻlda chaqirish — yomon gʻoya. Reactda roʻyxatlar massivdan `map` metodi yordamida chiqariladi, React esa oʻzgarishlar davomida elementlarni kuzatishi uchun har biriga kalit kerak.

## Nazariya

### Massivni render qilish

`map` yangi massiv qaytaradi, React esa JSX elementlar massivini chiqara oladi:

```jsx
const cards = movies.map((movie) => <MovieCard movie={movie} key={movie.id} />);
return <div>{cards}</div>;
```

Xuddi shuni bevosita razmetkada ham yozish mumkin:

```jsx
<ul>
  {movies.map((movie) => (
    <li key={movie.id}>{movie.title}</li>
  ))}
</ul>
```

### key nima uchun kerak

Kalit — elementning noyob identifikatori; React keyingi renderda elementni aynan shu orqali taniydi. Agar birinchi kinoni oʻchirib tashlasangiz, React aynan shu kino yoʻqolganini, oxirgisi emas, va qolgan kartochkalarni qayta qurish shart emasligini tushunishi kerak. Elementlar ichidagi holat ham bunga bogʻliq: kalitlarsiz formadagi kiritilgan qiymat qoʻshni elementga «sakrab oʻtishi» mumkin. Masalan: uch kinodan iborat roʻyxatda siz birinchisini oʻchirasiz. Indeks-kalitlar bilan React ikkinchi va uchinchi kinoning maʼlumotlari oʻzgargan, oxirgi element esa yoʻqolgan deb hisoblaydi — va satrlarga bogʻlangan holat notoʻgʻri joyga suriladi.

Qoidalar oddiy:

- kalit qoʻshnilar orasida noyob va renderlar orasida oʻzgarmaydi;
- maʼlumotlardagi `id` yaraydi, massiv indeksi va `Math.random()` yarasmaydi;
- kalit `map` qaytaradigan eng tashqi elementga qoʻyiladi.

:::warning Ehtiyot boʻling
Massiv indeksini kalit sifatida ishlatishga faqat roʻyxat hech qachon saralanmasa, filtrlanmasa va undan elementlar oʻchirilmasa ruxsat beriladi. Boshqa hollarda indeks ushlash qiyin boʻlgan xatolarga olib keladi.
:::

### Filtrlash va saralash

Filtrlangan roʻyxat — bu holat emas, holatdan hisoblangan natija. Uni toʻgʻridan-toʻgʻri render paytida hisoblaydilar:

```jsx
const visible = genre === "hammasi" ? movies : movies.filter((m) => m.genre === genre);
```

Holatda faqat foydalanuvchi tanlagan narsa saqlanadi: janr, soʻrov, saralash usuli. Saralash uchun massivni nusxalang, chunki `sort` uni oʻz joyida oʻzgartiradi: `[...visible].sort(...)`.

## Amaliyot

1. `src/App.jsx`ni almashtiring. Layklar paneli va formani hozircha olib tashlaymiz — komponentlar orasida maʼlumot uzatishni oʻrganganimizda ular qaytadi. Holat — janr, soʻrov va saralash, roʻyxat esa ulardan hisoblanadi:

```jsx
import { useState } from "react";
import MovieCard from "./components/MovieCard";
import movies from "./data/movies";

const genres = ["hammasi", "fantastika", "drama", "kriminal", "multfilm"];

function App() {
  const [genre, setGenre] = useState("hammasi");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("default");

  const text = query.trim().toLowerCase();
  const visible = movies.filter((movie) => {
    const matchesGenre = genre === "hammasi" || movie.genre === genre;
    const matchesQuery = movie.title.toLowerCase().includes(text);
    return matchesGenre && matchesQuery;
  });
```

2. Saralashni qoʻshing. U har doim nusxa bilan ishlaydi va asl massivga tegmaydi:

```jsx
  const sorted = [...visible].sort((a, b) => {
    if (sort === "rating") return b.rating - a.rating;
    if (sort === "year") return b.year - a.year;
    if (sort === "title") return a.title.localeCompare(b.title);
    return 0;
  });
```

3. Razmetkani yozing: qidiruv hamda janr tugmalari va saralash selecti bilan panel:

```jsx
  return (
    <main>
      <h1>Kinolar katalogi</h1>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Nom boʻyicha qidirish"
      />
      <div className="filters">
        {genres.map((item) => (
          <button
            key={item}
            className={item === genre ? "filter filter--active" : "filter"}
            onClick={() => setGenre(item)}
          >
            {item === "hammasi" ? "Hammasi" : item}
          </button>
        ))}
```

4. Panelni yakunlang va kartochkalar toʻrini chiqaring. Xabar boʻsh toʻr oʻrnida koʻrsatiladi:

```jsx
        <select value={sort} onChange={(event) => setSort(event.target.value)}>
          <option value="default">Standart holatda</option>
          <option value="rating">Reyting boʻyicha</option>
          <option value="year">Yil boʻyicha</option>
          <option value="title">Nom boʻyicha</option>
        </select>
      </div>
      {sorted.length === 0 && <p>Hech narsa topilmadi</p>}
      <div className="grid">
        {sorted.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </main>
  );
}

export default App;
```

5. `src/index.css` oxiriga toʻr va filtrlar panelini qoʻshing:

```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 16px 0;
}
```

6. Fayllarni saqlang va tekshiring. «fantastika»ni bosing — uchta kino qoladi. «Reyting boʻyicha»ni tanlang — birinchi oʻrinda «Shoushenkdan qochish» turadi. Qidiruvga «mat» deb kiriting — faqat bitta «Matritsa» qoladi, «oy» deb kiritsangiz «Hech narsa topilmadi» chiqadi.

Eʼtibor bering: stateda faqat foydalanuvchi tanlagan uch qiymat bor. `sorted` roʻyxati har safar qaytadan hisoblanadi, shuning uchun filtrlar doimo oʻzaro mos keladi.

:::task Mashq qiling
Roʻyxat ostiga «M tadan N tasi koʻrsatildi» satrini va «Faqat reytingi 8.5 va undan yuqori» belgilash katagchasini qoʻshing. Yangi holat — bitta mantiqiy qiymat, filtrga esa yana bitta shart qoʻshiladi.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men `map` orqali elementlar massivini chiqaraman
- [ ] Men `key` nima uchun kerakligini va massiv indeksi nima uchun yomon kalit ekanligini tushuntiraman
- [ ] Men filtrlangan roʻyxatni render paytida hisoblayman va uni holatda saqlamayman
- [ ] Men massivning nusxasini saralayman va asl maʼlumotlarni oʻzgartirmayman
- [ ] Men qidiruv, janr boʻyicha filtr va saralash bilan katalog yaratdim
