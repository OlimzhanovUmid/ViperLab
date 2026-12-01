---
title: "JSX: ifodalar, atributlar, shartli render va fragmentlar"
duration: 40
summary: "JavaScript-ni jingalak qavslar orqali razmetkaga qoʻshish, atributlarni className bilan berish, && va ternar operator orqali elementlarni koʻrsatish-yashirish va teglarni ortiqcha divsiz guruhlashni oʻrganamiz."
tags: [react, jsx, shartli-render, fragmentlar]
resources:
  - type: docs
    title: "JSX: razmetka yozish qoidalari"
    url: "https://react.dev/learn/writing-markup-with-jsx"
    lang: en
    note: "Butun boʻlim: HTML-ni JSX-ga aylantirish va JSX-ni HTML-dan farqlantiruvchi uchta qoida."
  - type: docs
    title: "JSX ichida JavaScript: jingalak qavslar"
    url: "https://react.dev/learn/javascript-in-jsx-with-curly-braces"
    lang: en
    note: "Oʻzgaruvchilarni uzatish, funksiya chaqirish va jingalak qavslardagi ifodalar haqidagi boʻlimlar."
  - type: docs
    title: "Shartli render"
    url: "https://react.dev/learn/conditional-rendering"
    lang: en
    note: "&& va ternar operator, shuningdek ular orasida qanday tanlash haqidagi boʻlimlar."
  - type: docs
    title: "Fragment: ortiqcha tugunsiz guruhlash"
    url: "https://react.dev/reference/react/Fragment"
    lang: en
    note: "Usage boʻlimlari: teg nomisiz qisqa yozuv va toʻliq Fragment yozuvi qachon kerak boʻladi."
---

Komponentlar qaytaradigan razmetka JSX deb ataladi. Bu na HTML, na satr — bu JavaScript tilining kengaytmasi boʻlib, Vite uni sahifani brauzerda koʻrsatishdan oldin oddiy funksiya chaqiruvlariga aylantiradi. JSX tanish koʻrinadi, lekin uning oʻz qoidalari bor va React bilan har qanday ish shulardan boshlanadi.

## Nazariya

### Jingalak qavslardagi ifodalar

JSX ichiga istalgan JavaScript ifodasini kiritish mumkin — oʻzgaruvchi, funksiya chaqiruvi, arifmetik amal:

```jsx
const year = 2010;

<h2>Boshlanish ({year})</h2>
<p>Oʻn yildan keyin {year + 10} boʻladi</p>
<p>{year > 2000 ? "Yangi kino" : "Klassika"}</p>
```

Jingalak qavslar — razmetkadan JavaScript-ga ochiladigan oyna. Ichida qiymat qaytaradigan ifoda boʻlishi kerak. `if` va `for`ni u yerga kiritib boʻlmaydi, ternar operator va massiv metodlarini esa boʻladi.

### Atributlar

Atributlar HTML-dagidek yoziladi, faqat JavaScript kalit soʻzlari bilan bir xil boʻlgan nomlardan tashqari:

```jsx
<div className="card">...</div>
<label htmlFor="title">Nomi</label>
<img src={poster} alt={title} />
```

`class` `className`ga, `for` esa `htmlFor`ga aylanadi. Bir necha soʻzdan iborat atributlar camelCase uslubida yoziladi: `onClick`, `tabIndex`, `maxLength`. Qoʻshtirnoqdagi qiymat — satr, jingalak qavslardagi — son, oʻzgaruvchi yoki ifoda. Har qanday teg yopilishi kerak, jumladan `<img />` va `<input />`.

:::warning Ehtiyot boʻling
JSX ifodasi bitta ildiz element qaytaradi. Agar yonma-yon ikkita element qaytarish kerak boʻlsa, ularni fragmentga oʻrang — u haqda pastda.
:::

### Shartli render

Shartli render — element sahifada faqat shart bajarilganda paydo boʻlishi. `&&` bilan usul variantlar ikkita boʻlganda mos keladi: «koʻrsatish yoki yoʻq».

```jsx
{isTop && <span className="badge">Top</span>}
```

`isTop` rost boʻlsa, React belgini chiqaradi, yolgʻon boʻlsa — hech narsa. Ternar operator variantlar ikkita va ikkalasi ham razmetkali boʻlganda kerak boʻladi:

```jsx
{movie.hasTrailer ? <button>Treyler</button> : <p>Treyler hali yoʻq</p>}
```

Koʻp uchraydigan tuzoq: `&&` belgisidan chap tomonda mantiqiy (boolean) qiymat boʻlishi kerak. `{count && <p>...</p>}` yozuvi `count === 0` boʻlganda sahifaga `0` chiqaradi. Oshkor solishtiring: `{count > 0 && ...}`.

### Fragmentlar

Baʼzan oʻram kerak emas: masalan, `App` `<header>` va `<main>`ni yonma-yon qaytaradi, ortiqcha `div` esa uslublarni buzadi. Fragment elementlarni DOM-ga hech narsa qoʻshmasdan guruhlaydi:

```jsx
return (
  <>
    <header>...</header>
    <main>...</main>
  </>
);
```

`<>` va `</>` — qisqa yozuv. Toʻliq yozuv — `react` paketidagi `<Fragment>...</Fragment>`, u faqat fragmentga `key` atributi kerak boʻlganda lozim.

## Amaliyot

Bitta kino sahifasini JSX-da yigʻamiz.

1. `src/App.jsx`ni oching, avvalgi kodni oʻchirib tashlang va kino maʼlumotlarini oddiy obyekt sifatida tasvirlang:

```jsx title="src/App.jsx"
const movie = {
  title: "Boshlanish",
  year: 2010,
  genre: "fantastika",
  rating: 8.7,
  description: "Oʻgʻri sirlarni oʻgʻirlash uchun boshqalarning tushlariga kiradi.",
};
```

2. Maʼlumotlarni jingalak qavslarda chiqaradigan, shartlarni esa `return`dan oldin hisoblaydigan komponent qoʻshing:

```jsx
function App() {
  const isTop = movie.rating >= 8.6;
  const ratingLabel = movie.rating >= 8.5 ? "baland" : "oʻrta";

  return (
    <>
      <header>
        <h1>Kinolar katalogi</h1>
      </header>
      <main>
        <article className="card">
          <h2>{movie.title}</h2>
          <p className={isTop ? "meta meta--top" : "meta"}>
            {movie.genre} · {movie.year} · reyting {ratingLabel}
          </p>
          {isTop && <span className="badge">Baland reyting</span>}
          <p>{movie.description}</p>
        </article>
      </main>
    </>
  );
}

export default App;
```

3. Faylni saqlang va sahifani tekshiring: nomi, janri, yili, belgisi va tavsifi oʻz joyida.

4. Reytingni 8.2 ga oʻzgartiring — belgi va `meta--top` klassi yoʻqoladi, yozuv «oʻrta»ga almashadi. Soʻng 8.7 ni qaytaring.

5. Obyektga `hasTrailer: true` maydonini, tavsif ostiga esa ternar operatorli shart qoʻshing:

```jsx
{movie.hasTrailer ? (
  <button>Treylerni koʻrish</button>
) : (
  <p>Treyler hali yoʻq</p>
)}
```

`hasTrailer: false` qoʻying — tugma matn bilan almashadi.

:::task Mashq qiling
Obyektga `duration` maydonini qoʻshing (daqiqalarda davomiylik). `return`dan oldin soat va daqiqani hisoblang va nom ostidan «2 soat 28 daqiqa» satrini chiqaring. Ishora: `Math.floor` va boʻlinmaning qoldigʻi.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men JavaScript ifodalarini razmetkaga jingalak qavslar bilan kiritaman
- [ ] Men JSX-da nima uchun `className` va `htmlFor` yozilishini bilaman
- [ ] Men elementni `&&` va ternar operator orqali shartga koʻra koʻrsataman
- [ ] Men `{count && ...}` nima uchun `0` chiqarishi mumkinligini tushunaman
- [ ] Men elementlarni ortiqcha `div` yaratmasdan fragment bilan guruhlayman
- [ ] Men kino sahifasini JSX-da yigʻdim
