---
title: "Reactda stillar: oddiy CSS, CSS modullari va shartli klasslar"
duration: 35
summary: "Global CSS va CSS modullarini koʻrib chiqamiz, maʼlumotlarga qarab klasslarni oʻzgartirishni oʻrganamiz va kinolar katalogini tartibga keltiramiz."
tags: [react, css, css-modullari, stillar]
resources:
  - type: docs
    title: "Oddiy elementlar: div, button va boshqalar"
    url: "https://react.dev/reference/react-dom/components/common"
    lang: en
    note: "className va style boʻlimlari: bu atributlar oʻrnatilgan elementlarda qanday qiymatlarni qabul qiladi."
  - type: docs
    title: "Shartli render qilish"
    url: "https://react.dev/learn/conditional-rendering"
    lang: en
    note: "Bu boʻlimdagi && va ternar operator bilan ishlaydigan usullar className atributida ham ishlaydi: ularni misollarda takrorlang."
---

Stilsiz komponentlar ishlaydi, lekin ulardan foydalanish yoqimsiz. Reactda stillar oddiy CSSda yoziladi — yangi til oʻrganish shart emas, — ammo ularni maxsus usulda ulashadi. Ikki yondashuvni koʻrib chiqamiz va klasslarni shartga qarab oʻzgartirishni oʻrganamiz.

## Nazariya

### Oddiy CSS

`index.css` fayli `main.jsx`da ulangan va butun ilovaga taʼsir qiladi: bunday stillar global deyiladi. Ular asosiy narsalar — shriftlar, fon, matn rangi, sahifa oʻrami — uchun mos keladi. Selektorlar — oddiy klasslar, ular `className` orqali yoziladi. Nomlar toʻqnashmasligi uchun «blok — element — modifikator» sxemasidan foydalaning: `card`, `card__title`, `card--top`. Global stillar komponentga bogʻlanmagan: `index.css`dagi `card` klassi ilovadagi istalgan kartochkaga taʼsir qiladi. Shuning uchun global qoidalar qancha kam boʻlsa, bezak qayerdan kelganini tushunish shuncha oson.

### CSS modullari

Har bir komponentning `.module.css` bilan tugaydigan oʻz stil fayli boʻlishi mumkin. Undagi klass nomlari faqat komponent ichida koʻrinadi, shuning uchun `Card`dagi `title` va `MovieForm`dagi `title` bir-biri bilan toʻqnashmaydi.

```jsx
import styles from "./Card.module.css";

<h2 className={styles.title}>Boshlanish</h2>
```

Vite klasslarni noyob nomlarga aylantiradi va ularni `styles` obyekti koʻrinishida beradi, bunda kalit — fayldagi klass nomi. Nuqta orqali murojaat qilish uchun moduldagi klasslarni tuya registrida (`filterButton`) yozing. Aks holda `styles["filter-button"]` deb yozishga toʻgʻri keladi.

### Shartli klasslar

Koʻpincha klass maʼlumotlarga bogʻliq: mashhur kinoni ajratish, faol filtrni yoritish. Satrni ternar operator bilan yigʻish eng oson:

```jsx
const className = isTop ? `${styles.card} ${styles.top}` : styles.card;
```

Shartlar koʻp boʻlganda klasslar massivga yigʻiladi, boʻshlari olib tashlanadi va birlashtiriladi:

```jsx
const className = [styles.card, isTop && styles.top, isCompact && styles.compact]
  .filter(Boolean)
  .join(" ");
```

Katta loyhalarda buning uchun `clsx` kabi kichik kutubxona oʻrnatiladi, lekin hozircha bu usullar yetarli.

:::tip Maslahat
Reactda inline stillar obyekt orqali uzatiladi: `style={{ color: "red" }}`. Ular ishlash paytida hisoblanadigan qiymatlar, masalan indikator kengligi, uchun mos keladi. Qolgan hamma narsa uchun — klasslar.
:::

## Amaliyot

1. `src/index.css`ni yangilang: asosiy stillar va kartochkalar uchun toʻr global boʻlib qoladi.

```css title="src/index.css"
body {
  margin: 0;
  font-family: system-ui, sans-serif;
  background: #14181c;
  color: #e6e6e6;
}

main {
  max-width: 960px;
  margin: 0 auto;
  padding: 24px;
}

button,
input,
select,
textarea {
  font: inherit;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}
```

2. `src/components/Card.module.css` faylini yarating va unda kartochkani, sarlavhani va yuqori reytingli kinolar uchun modifikatorni yozing:

```css title="src/components/Card.module.css"
.card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  border: 1px solid #2d3742;
  border-radius: 12px;
  background: #1f262e;
  transition: border-color 0.2s;
}

.card:hover {
  border-color: #4a5563;
}

.top {
  border-color: #f5c518;
}

.title {
  margin: 0;
  font-size: 20px;
}
```

3. Modulni `src/components/Card.jsx`da ulang va modifikatorni yoqadigan `highlighted` propini qoʻshing:

```jsx
import styles from "./Card.module.css";

function Card({ title, highlighted = false, children }) {
  const className = highlighted ? `${styles.card} ${styles.top}` : styles.card;

  return (
    <section className={className}>
      <h2 className={styles.title}>{title}</h2>
      {children}
    </section>
  );
}

export default Card;
```

4. `src/components/MovieCard.jsx`ni yangilang: `Card` ajralib koʻrina oladi, `MovieCard` esa buni qachon kerak ekanligini biladi.

```jsx
import Card from "./Card";

function MovieCard({ movie, compact = false }) {
  return (
    <Card title={movie.title} highlighted={movie.rating >= 8.6}>
      <p>
        {movie.genre} · {movie.year} · reyting {movie.rating}
      </p>
      {!compact && <p>{movie.description}</p>}
    </Card>
  );
}

export default MovieCard;
```

5. Filtrlar paneli uchun `src/App.module.css` faylini yarating:

```css title="src/App.module.css"
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 16px 0;
}

.button {
  padding: 6px 12px;
  border: 1px solid #2d3742;
  border-radius: 999px;
  background: transparent;
  color: #e6e6e6;
  cursor: pointer;
}

.active {
  border-color: #f5c518;
  color: #f5c518;
}
```

6. Modulni `src/App.jsx`da ulang va filtrlar panelini almashtiring:

```jsx
import styles from "./App.module.css";

// return ichida, qidiruv maydonidan keyin
<div className={styles.filters}>
  {genres.map((item) => (
    <button
      key={item}
      className={item === genre ? `${styles.button} ${styles.active}` : styles.button}
      onClick={() => setGenre(item)}
    >
      {item === "hammasi" ? "Hammasi" : item}
    </button>
  ))}
  <select value={sort} onChange={(event) => setSort(event.target.value)}>
    <option value="default">Standart holatda</option>
    <option value="rating">Reyting boʻyicha</option>
    <option value="year">Yil boʻyicha</option>
    <option value="title">Nom boʻyicha</option>
  </select>
</div>
```

7. Fayllarni saqlang. Kartochkalar toʻrga joylandi, reytingi 8.6 va undan yuqori boʻlgan kinolar oltin ramka oldi, faol janr yoritilgan.

Endi har bir komponentning oʻz stillari bor: ularni razmetka bilan birga loyihalar orasida koʻchirish mumkin.

:::task Mashq qiling
`Card.module.css`ga kichikroq chekka boʻshliqlar bilan `compact` modifikatorini qoʻshing va `MovieCard`dagi `compact` propi rost boʻlganda uni yoqing. Buning uchun shartni `MovieCard`dan `Card`ga yana bitta prop orqali uzating.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men global stillarni ulayman va ular nima uchun mosligini tushunaman
- [ ] Men CSS modul yarataman va uning klasslariga `styles` orqali murojaat qilaman
- [ ] Men moduldagi klass nomlarini nima uchun tuya registrda yozish yaxshiroq ekanligini bilaman
- [ ] Men klassni shartga qarab yigʻaman va bir nechta klassni birlashtira olaman
- [ ] Men kartochkalar toʻri va faol filtr yoritilishi bilan katalog yaratdim
