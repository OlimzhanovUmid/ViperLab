---
title: "useEffect: yon taʼsirlar, bogʻliqliklar, tozalash va maʼlumot yuklash"
duration: 45
summary: "Yon taʼsir nima ekanligini, bogʻliqliklar massivi va tozalash qanday ishlashini koʻrib chiqamiz va fetch orqali yuklash indikatori va xato xabari bilan maʼlumot yuklaymiz."
tags: [react, useeffect, fetch, yon-taʼsirlar]
resources:
  - type: docs
    title: "Effektlar orqali tashqi tizimlar bilan sinxronlashish"
    url: "https://react.dev/learn/synchronizing-with-effects"
    lang: en
    note: "«Effekt nima va u hodisadan nim bilan farq qiladi» boʻlimlari, bogʻliqliklar va fetch orqali maʼlumot yuklash."
  - type: docs
    title: "useEffect: qoʻllanma"
    url: "https://react.dev/reference/react/useEffect"
    lang: en
    note: "Usage boʻlimlari: bogʻliqliklar, cleanup va ogohlantirishlar. Amaliyot davomida sahifani ochiq tuting."
  - type: docs
    title: "Effektlarning hayot sikli"
    url: "https://react.dev/learn/lifecycle-of-reactive-effects"
    lang: en
    note: "«Effekt nima uchun qayta ishga tushadi» boʻlimi va tozalash sxemasi: StrictMode va ishlanishdagi ikki marta chaqiruvni tushuntiradi."
  - type: docs
    title: "Ehtimol, effekt kerak emas"
    url: "https://react.dev/learn/you-might-not-need-an-effect"
    lang: en
    note: "Boʻlim sarlavhalarini koʻzdan kechirib chiqing: qanday vazifalar useEffektsiz hal qilinadi. Bu uni keraksiz joyga qoʻymaslikka yordam beradi."
---

Serverdan maʼlumot yuklash, taymerlar, obunalar — bularning barchasi yon taʼsir: ular faqat razmetkaga emas, tashqi olamga ham taʼsir qiladi. Ularni toʻgʻridan-toʻgʻri komponent tanasida qilish mumkin emas. Buning uchun `useEffect` hooki bor, va u yordamida biz haqiqiy APIdan kinolar haqidagi sharhlarni yuklaymiz.

## Nazariya

### Yon taʼsir nima

Komponent tanasi toza boʻlishi kerak: bir xil proplar va state — bir xil JSX, boshqa hech narsa. Tanadagi serverga soʻrov yoki taymer bu qoidani buzadi va har bir renderda bajariladi. Yon taʼsirlar ikki joyga chiqariladi: effekt biror amalga reaksiya boʻlsa — hodisalar ishlovchilariga, effekt renderdan keyin ishlashi kerak boʻlsa — `useEffect`ga.

### Bogʻliqliklar massivi

```jsx
useEffect(() => {
  document.title = `Yoqganlar: ${likes}`;
}, [likes]);
```

`useEffect` funksiya va bogʻliqliklar massivini qabul qiladi. Funksiya renderdan keyin bajariladi, ammo aynan qachon — bu ikkinchi argumentga bogʻliq:

- massivsiz — har bir renderdan keyin;
- boʻsh massiv `[]` — komponent sahifada paydo boʻlganidan keyin bir marta;
- bogʻliqliklar bilan `[likes]` — birinchi renderdan keyin va `likes` har safar oʻzgarganda.

### Tozalash

Agar effekt biror narsani uzoq muddatga ishga tushirsa — taymer, obuna, soʻrov, — uni toʻxtata olishi kerak. Buning uchun tozalash funksiyasi qaytariladi:

```jsx
useEffect(() => {
  const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
  return () => clearInterval(timer);
}, []);
```

React uni effekt qayta ishga tushishidan oldin va komponent sahifadan yoʻqolganida chaqiradi.

### Maʼlumot yuklash

Effektdagi soʻrov — klassika, lekin ikkita majburiy tafsilot bilan. Birinchisi — holat: soʻrovning kamida uchta natijasi bor («yuklanmoqda», «tayyor», «xato»), va har biri uchun oʻz interfeysi kerak. Ikkinchisi — bekor qilish: javob komponent allaqachon oʻchirilganda yoki bogʻliqliklar oʻzgarib ulgurganda kelishi mumkin. Shuning uchun effektda tozalash almashtiradigan flag qoʻyiladi:

```jsx
useEffect(() => {
  let ignore = false;
  fetch(url)
    .then((response) => response.json())
    .then((data) => {
      if (!ignore) setData(data);
    });
  return () => {
    ignore = true;
  };
}, [url]);
```

:::warning Ehtiyot boʻling
Ishlanish rejimida `StrictMode` tozalashni tekshirish maqsadida har bir effekt ikki marta ishga tushiriladi. `ignore` flagi bilan bu xavfsiz, usiz esa soʻrov ikki marta ketadi.
:::

Keyinroq holatni boshqarish haqidagi kursda siz TanStack Query — yuklash, keshlash va qayta urinishlarni oʻz zimmasiga oladigan kutubxona — haqida bilib olasiz. Tamoyillar u yerda ham bir xil, shuning uchun boshida qoʻlda yozamiz.

## Amaliyot

Sahifaga «Tomoshabinlar sharhlari» blokini qoʻshamiz. Maʼlumotlarni oʻquv API JSONPlaceholderdan olamiz: u roʻyxatdan oʻtishsiz va kalitlarsiz yozuvlar roʻyxatini beradi.

1. `src/components/Reviews.jsx`ni uchta holat va effekt bilan yarating:

```jsx
import { useEffect, useState } from "react";

const REVIEWS_URL = "https://jsonplaceholder.typicode.com/posts?_limit=5";

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
```

2. Effektni davom ettiring: ichida soʻrov, bekor qilish flagi va tozalash:

```jsx
    let ignore = false;
    setStatus("loading");

    const load = async () => {
      try {
        const response = await fetch(REVIEWS_URL);
        if (!response.ok) throw new Error(`Xato ${response.status}`);
        const data = await response.json();
        if (!ignore) {
          setReviews(data);
          setStatus("success");
        }
      } catch {
        if (!ignore) setStatus("error");
      }
    };

    load();

    return () => {
      ignore = true;
    };
  }, [attempt]);
```

3. Razmetkaning uchta variantini qoʻshing — har bir status uchun bittadan:

```jsx
  if (status === "loading") return <p>Sharhlar yuklanmoqda…</p>;

  if (status === "error") {
    return (
      <p>
        Sharhlarni yuklab boʻlmadi.
        <button onClick={() => setAttempt((current) => current + 1)}>Qayta urinish</button>
      </p>
    );
  }

  return (
    <section>
      <h2>Tomoshabinlar sharhlari</h2>
      <ul>
        {reviews.map((review) => (
          <li key={review.id}>{review.title}</li>
        ))}
      </ul>
    </section>
  );
}

export default Reviews;
```

4. Blokni `src/App.jsx`da ulang: importni va `<Reviews />`ni `<main>` oxiriga, kartochkalar toʻridan keyin qoʻshing.

```jsx
import Reviews from "./components/Reviews";
```

5. Fayllarni saqlang. Bir lahzaga «Sharhlar yuklanmoqda…» chiqadi, soʻng beshta yozuv.

6. Internetni oʻchiring va sahifani yangilang: xato xabari va «Qayta urinish» tugmasi chiqadi. Internetni yoqing va tugmani bosing — yozuvlar yuklanadi.

Tugma `attempt`ni oshiradi, u esa bogʻliqliklar tarkibiga kiradi, shuning uchun effekt qaytadan ishga tushadi. Shu tarzda qayta soʻrovni bogʻliqliklar orqali boshqarishadi.

:::task Mashq qiling
`App.jsx`ga alohida effekt qoʻshing — u `document.title`ni «Kinolar katalogi» qilib qoʻysin. Unga qanday bogʻliqliklar massivi kerakligini va bu yerda nima uchun boʻsh massiv toʻgʻri ekanligini oʻylab koʻring.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men yon taʼsir nima ekanligini va uni nima uchun komponent tanasida yozmaslikni tushuntiraman
- [ ] Men bogʻliqliklar massivi effektning ishga tushishiga qanday taʼsir qilishini tushunaman
- [ ] Men tozalash funksiyasini yozaman va React uni qachon chaqirishini bilaman
- [ ] Men `useEffect`da bekor qilish flagi bilan maʼlumot yuklayman
- [ ] Men yuklanish holatini, xatoni va «Qayta urinish» tugmasini koʻrsataman
