---
title: "Loyiha yaratish: Node.js, npm, Vite va birinchi komponent"
duration: 35
summary: "Node.js-ni oʻrnatamiz, Vite-da loyiha yaratamiz, papkalar tuzilmasini tushunamiz, development serverni ishga tushiramiz va kinolar katalogining birinchi komponentini yozamiz."
tags: [react, vite, npm, sozlash]
resources:
  - type: docs
    title: "Tezkor boshlash: React boʻyicha rasmiy kirish"
    url: "https://react.dev/learn"
    lang: en
    note: "Oʻrnatish haqidagi boʻlimdan va komponentlar haqidagi birinchi boʻlimlardan boshlang: ularni oʻz loyihangiz bilan solishtiring."
  - type: docs
    title: "JSX: razmetka yozish qoidalari"
    url: "https://react.dev/learn/writing-markup-with-jsx"
    lang: en
    note: "Birinchi ikki boʻlim: JSX HTML-dan qanday farq qiladi va uning qoidalari qanday. Keyingi darsda asqotadi."
  - type: docs
    title: "React API boʻyicha qoʻllanma"
    url: "https://react.dev/reference/react"
    lang: en
    note: "Hooks boʻlimini varaqlab koʻring: use bilan boshlanuvchi barcha funksiyalarning hujjati shu yerda. Holat haqidagi darsda yana shu yerga qaytasiz."
---

React-ilovani HTML faylni ikki marta bosish bilan ochib boʻlmaydi: JSX-dagi razmetkani avval oddiy JavaScript-ga aylantirish kerak. Bundan bundler masʼul, biz esa Vite-ni tanlaymiz — boshlashning eng tez yoʻli. Bu darsda siz «Kinolar katalogi» loyihasini yaratyasiz, development serverni ishga tushirasiz va birinchi komponentni yozasiz.

## Nazariya

### Node.js va npm nima uchun kerak

Node.js — JavaScript brauzerdan tashqarida bajariladigan muhit. Loyihamizda u bundler va development server ishlashi uchun kerak. npm — paket menejeri: u kutubxonalarni (React, Vite) yuklab oladi va `package.json` faylida yozilgan buyruqlarni ishga tushiradi.

### Loyihani yaratamiz

```bash title="Terminal"
node -v
npm -v
npm create vite@latest movie-app -- --template react
```

Birinchi ikki buyruq Node.js va npm oʻrnatilganini tekshiradi: ular versiyalarni chop etadi. Uchinchisi Vite generatorini yuklab oladi va `movie-app` papkasini React shabloni boʻyicha yaratadi. Ikkita defis shablonga moʻljallangan argumentlarni ajratib turadi: loyiha nomini va `--template react`ni.

### Papkada nimalar bor

```text title="Loyiha tuzilmasi"
movie-app/
├── index.html        ilovaning yagona HTML sahifasi
├── package.json      bogʻliqliklar va buyruqlar roʻyxati
├── vite.config.js    bundlerning sozlamalari
└── src/
    ├── main.jsx      kirish nuqtasi: React-ni sahifaga ulaydi
    ├── App.jsx       ildiz komponent
    ├── App.css       ildiz komponentning uslublari
    └── index.css     umumiy uslublar
```

Bu yerda asosiysi — `src` papkasi, sizning butun kodingiz shu yerda. `package.json`da `scripts` boʻlimi bor, u yerda buyruqlar yoziladi: `dev` development serverni ishga tushiradi, `build` tayyor versiyani `dist` papkasiga yigʻadi, `preview` uni mahalliy koʻrsatadi. `node_modules` papkasini ochmaydi ham, Git-ga ham yuklamaydi — u allaqachon `.gitignore`ga yozib qoʻyilgan.

### Kirish nuqtasi va birinchi komponent

```jsx title="src/main.jsx"
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

`createRoot` `index.html`da `#root` elementini topadi va React-ga qayerda chizishni aytadi. `render` metodi nimani chizish kerakligini koʻrsatadi — `App` komponentini. `StrictMode` — ishlanma uchun oʻram: u qoʻshimcha tekshiruvlar va ogohlantirishlarni yoqadi.

```jsx title="src/App.jsx"
function App() {
  return (
    <main>
      <h1>Kinolar katalogi</h1>
      <p>ViperLab versiyasiga koʻra eng yaxshi kinolar</p>
      <ul>
        <li>Boshlanish, 2010</li>
        <li>Interstellar, 2014</li>
        <li>Matritsa, 1999</li>
      </ul>
    </main>
  );
}

export default App;
```

Komponent — razmetka qaytaruvchi funksiya. `export default` satri uni boshqa fayllarda ishlatiladigan qiladi. Komponentlarni keyingi darslarda batafsil koʻrib chiqamiz, hozircha matnni oʻzgartirib nima chiqqanini koʻramiz.

### Development server

Development server fayllarni kuzatib turadi: `App.jsx`ni saqladingiz — sahifa brauzerda oʻzi yangilandi. Bunga issiq qayta yuklash (hot reload) deyiladi. Xatlar ham terminalda, ham toʻgʻridan-toʻgʻri brauzerda koʻrsatiladi. Serverni Ctrl+C birikmasi bilan toʻxtatish mumkin.

:::tip Maslahat
Server ishlayotgan terminalni ish davomida doim ochiq tuting. Agar sahifa birdan yangilanishni toʻxtatsa, terminalga qarang: ehtimol, u yerda sintaksis xatosi bor.
:::

## Amaliyot

1. Terminalni oching va Node.js hamda npm versiyalarini tekshiring. Agar buyruqlar topilmasa, rasmiy saytdan Node.js (LTS versiyasini) oʻrnating va terminalni qayta ishga tushiring.

2. Loyihani yarating, papkaga oʻting, bogʻliqliklarni oʻrnating va serverni ishga tushiring.

```bash title="Terminal"
npm create vite@latest movie-app -- --template react
cd movie-app
npm install
npm run dev
```

3. Terminalda koʻrsatilgan manzilni oching — odatda `http://localhost:5173`. Siz React logotipi bilan Vite boshlangʻich sahifasini koʻrasiz.

4. Loyihani tahrirlovchida oching va `src/main.jsx`ni toping. Uni oʻzgartirish shart emas, lekin u nima qilayotganini tushunish foydali.

5. `src/App.jsx` mazmunini birinchi komponent bilan almashtiring:

```jsx
function App() {
  return (
    <main>
      <h1>Kinolar katalogi</h1>
      <p>ViperLab versiyasiga koʻra eng yaxshi kinolar</p>
      <ul>
        <li>Boshlanish, 2010</li>
        <li>Interstellar, 2014</li>
        <li>Matritsa, 1999</li>
        <li>Shoushenkdan qochish, 1994</li>
      </ul>
    </main>
  );
}

export default App;
```

6. Shablonning tayyor qismlarini oʻchirib tashlang: `src/App.css` faylini, `src/assets` papkasini va `public/vite.svg`ni. `index.html`da `<title>`ni «Kinolar katalogi»ga oʻzgartiring va ikonka bilan satrni olib tashlang.

7. `src/index.css`ni yangilang:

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
```

8. Fayllarni saqlang. Qoray fondda sarlavha, izoh va toʻrt kinodan iborat roʻyxat paydo boʻldi. `App.jsx`dagi istalgan matnni oʻzgartiring — brauzer oʻzi yangilanadi.

:::task Mashq qiling
Roʻyxatga beshinchi kinoni, roʻyxat ostiga esa «Katalogda 5 ta kino» degan paragrafni qoʻshing. Hozircha bu oddiy razmetka: roʻyxatlar haqidagi darsda uni massivdan chiqarishni oʻrganamiz.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men Node.js, npm va Vite nima uchun kerakligini tushuntira olaman
- [ ] Men `npm create vite@latest` buyrugʻi bilan loyiha yaratdim va uni ishga tushirdim
- [ ] Men loyiha tuzilmasida yoʻl-yoʻriqni bilaman va `src`dagi har bir fayl nima uchun javob berishini bilaman
- [ ] Men birinchi komponentni yozdim va uni brauzerda koʻrdim
- [ ] Men development serverni qanday toʻxtatishni bilaman
