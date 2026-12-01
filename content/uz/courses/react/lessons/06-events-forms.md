---
title: "Hodisalar va boshqariladigan formalar: onClick, onChange, onSubmit va validatsiya"
duration: 45
summary: "Hodisalarga ishlov berishni, forma maydonlarini holat bilan bogʻlashni, input, textarea va select bilan ishlashni va yuborishdan oldin maʼlumotlarni tekshirishni oʻrganamiz."
tags: [react, hodisalar, formalar, validatsiya]
resources:
  - type: docs
    title: "Hodisalarga reaksiya"
    url: "https://react.dev/learn/responding-to-events"
    lang: en
    note: "Butun boʻlim: funksiyalarni ishlov beruvchi sifatida uzatish va hodisa obyektini oʻqish."
  - type: docs
    title: "input: React-dagi hujjatlar"
    url: "https://react.dev/reference/react-dom/components/input"
    lang: en
    note: "Reference boʻlimlari: value va onChange proplari, maydon mazmunini boshqarish."
  - type: docs
    title: "Oddiy elementlar: div, button va boshqalar"
    url: "https://react.dev/reference/react-dom/components/common"
    lang: en
    note: "React-dagi barcha HTML elementlarining qanday umumiy proplari bor: hodisalar, className va ref."
---

Bosib boʻlmaydigan tugma va hech narsa yubormaydigan forma — bu shunchaki rasm. Bu darsda biz komponentlarni foydalanuvchi harakatlariga reaksiya koʻrsatishga oʻrgatamiz va yuborishdan oldin maʼlumotlar tekshiriladigan kino qoʻshish formasini yigʻamiz.

## Nazariya

### Hodisalarga ishlov berish

React-da hodisalar camelCase uslubidagi nomli proplar sifatida uzatiladi: `onClick`, `onChange`, `onSubmit`. Qiymat — funksiya, uning chaqiruvi emas:

```jsx
<button onClick={handleAdd}>Qoʻshish</button>
<button onClick={handleAdd()}>Qoʻshish</button>
```

Ikkinchi satr funksiyani render paytidayoq chaqiradi — bu xato. Ishlov beruvchining birinchi argumenti — hodisa obyekti. Unda `event.target` (biror narsa sodir boʻlgan element) va `event.preventDefault()` kabi metodlar bor.

### Boshqariladigan maydonlar

Maydon qiymati holatda saqlanib, nima koʻrsatishni React hal qilganda boshqariladigan deb ataladi. Buning uchun ikkita atribut yetarli:

```jsx
<input value={title} onChange={(event) => setTitle(event.target.value)} />
```

React yagona haqiqat manbaiga aylanadi: maydon qiymatini holatni aylanib oʻtib oʻzgartirib boʻlmaydi. `textarea`da qiymat ham `value` orqali uzatiladi, teg ichiga emas. `select`da `value` atributi selectning oʻziga qoʻyiladi, variantdagi `selected`ga emas.

```jsx
<textarea value={description} onChange={handleChange} />
<select name="genre" value={form.genre} onChange={handleChange}>
  <option value="">Janrni tanlang</option>
  <option value="fantastika">Fantastika</option>
</select>
```

Yana ikkinchi yondashuv ham bor — boshqarilmaydigan maydonlar: React qiymatni kuzatmaydi, uni yuborishda `ref` yoki `FormData` obyekti orqali oʻqiydi. U kamroq kod talab qiladi, lekin unda xatolarni jonli koʻrsatish va formani qayta tiklash qiyinroq, shuning uchun kursda biz boshqariladigan maydonlardan foydalanamiz.

### Yuborish va validatsiya

Formaga `onSubmit`da ishlov beriladi, sahifaning qayta yuklanishi esa `event.preventDefault()` chaqiruvi bilan bekor qilinadi. Maʼlumotlarni tekshirish ishlov beruvchida amalga oshiriladi: xatolar obyektga yigʻiladi va maydonlar yonida koʻrsatiladi.

```jsx
const handleSubmit = (event) => {
  event.preventDefault();
  const errors = validate();
  setErrors(errors);
  if (Object.keys(errors).length > 0) return;
  // maʼlumotlar yetarli — yuborish mumkin
};
```

:::note Eslab qoling
`noValidate` atributi brauzerning oʻrnatilgan koʻrsatmalarini oʻchiradi, shunda siz oʻz koʻrsatmalaringizni koʻrsatishingiz mumkin. `type="number"` esa oʻzi maʼlumotlarni tekshirmaydi — tekshirish sizning qoʻlingizda qoladi.
:::

## Amaliyot

1. `src/components/MovieForm.jsx`ni yarating. Holatlar — kinoning oʻzi, xatolar va muvaffaqiyat xabari:

```jsx
import { useState } from "react";

const genres = ["fantastika", "drama", "jinoyat", "multfilm"];
const initialForm = { title: "", year: "", genre: "", rating: "", description: "" };
const currentYear = new Date().getFullYear();

function MovieForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const validate = () => {
    const next = {};
    if (form.title.trim().length < 2) next.title = "Nomini kiriting";
    const year = Number(form.year);
    if (!year || year < 1895 || year > currentYear) next.year = "Yilni 1895 dan " + currentYear + " gacha koʻrsating";
    if (!form.genre) next.genre = "Janrni tanlang";
    const rating = Number(form.rating);
    if (!rating || rating < 1 || rating > 10) next.rating = "Reyting — 1 dan 10 gacha";
    if (form.description.trim().length < 10) next.description = "Kamida 10 ta belgi";
    return next;
  };
```

2. Ishlov beruvchilarni qoʻshing. `handleChange` barcha maydonlar uchun universal, `handleSubmit` esa maʼlumotlarni tekshiradi va hammasi joyida boʻlsa yuboradi:

```jsx
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setMessage(`«${form.title.trim()}» kinosi qoʻshildi`);
    setForm(initialForm);
  };
```

3. Matn maydonlarini tasvirlang. Har birida — `name`, `value` va `onChange`, maydon ostida — xato xabari:

```jsx
  return (
    <form onSubmit={handleSubmit} noValidate>
      <label>
        Nomi
        <input name="title" value={form.title} onChange={handleChange} />
        {errors.title && <span className="error">{errors.title}</span>}
      </label>
      <label>
        Yili
        <input name="year" type="number" value={form.year} onChange={handleChange} />
        {errors.year && <span className="error">{errors.year}</span>}
      </label>
      <label>
        Reyting
        <input name="rating" type="number" value={form.rating} onChange={handleChange} />
        {errors.rating && <span className="error">{errors.rating}</span>}
      </label>
```

4. Select, matn maydonini (textarea), tugmani va muvaffaqiyat xabarini qoʻshing:

```jsx
      <label>
        Janri
        <select name="genre" value={form.genre} onChange={handleChange}>
          <option value="">Janrni tanlang</option>
          {genres.map((genre) => (
            <option key={genre} value={genre}>{genre}</option>
          ))}
        </select>
        {errors.genre && <span className="error">{errors.genre}</span>}
      </label>
      <label>
        Tavsifi
        <textarea name="description" value={form.description} onChange={handleChange} />
        {errors.description && <span className="error">{errors.description}</span>}
      </label>
      <button type="submit">Kinoni qoʻshish</button>
      {message && <p>{message}</p>}
    </form>
  );
}

export default MovieForm;
```

5. Formani `src/App.jsx`da ulang. `MovieFormPreview.jsx` faylini va uning importini oʻchirib tashlang — u endi kerak emas.

```jsx
import MovieCard from "./components/MovieCard";
import MovieForm from "./components/MovieForm";
import movies from "./data/movies";

function App() {
  return (
    <main>
      <h1>Kinolar katalogi</h1>
      <MovieForm />
      <MovieCard movie={movies[0]} />
      <MovieCard movie={movies[1]} />
    </main>
  );
}

export default App;
```

6. Boʻsh formani yuboring — har bir maydon ostida xato paydo boʻladi, forma esa tozalanmaydi. Hammasini toʻgʻri toʻldiring — qoʻshilganlik haqidagi xabar chiqadi, maydonlar boʻshashadi.

Kinolar roʻyxati hozircha oʻzgarmaydi: forma yangi kinoni uzatadigan joy yoʻq. Umumiy holat haqidagi darsda buni callback yordamida hal qilamiz.

:::task Mashq qiling
«Allaqachon koʻrdim» checkboxini qoʻshing: uning qiymati `event.target.checked`dan oʻqiladi, shuning uchun universal `handleChange` mos kelmaydi — alohida ishlov beruvchi yozing. Checkbox holatini muvaffaqiyat xabarida chiqaring.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men ishlov beruvchini `on…` prop orqali ulayman va funksiya uzataman, uning chaqiruvini emas
- [ ] Men maydonni `value` va `onChange` orqali boshqariladigan qilaman
- [ ] Men React-da `textarea` va `select` bilan ishlayman
- [ ] Men formaning yuborilishini bekor qilaman va maʼlumotlarni yuborishdan oldin tekshiraman
- [ ] Men xato xabarlari bilan formani yigʻdim
