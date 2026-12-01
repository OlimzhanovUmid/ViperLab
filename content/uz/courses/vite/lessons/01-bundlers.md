---
title: "Bundler nima uchun kerak: modullar, dev-server va bundle"
duration: 30
summary: "Nima uchun brauzer koʻplab fayldan iborat loyihani ishga tushira olmasligi, bundler nima qilishi va Vite development rejimida Webpackdan nimasi bilan farq qilishini koʻrib chiqamiz."
tags: [vite, bundler, modullar]
resources:
  - type: docs
    title: "Vite nima uchun kerak"
    url: "https://vite.dev/guide/why"
    lang: en
    note: "Butun sahifani oʻqing: unda anʼanaviy bundlerlarning muammolari va Vite qurilgan tamoyillar tushuntiriladi."
  - type: docs
    title: "Vite bilan ishni boshlash"
    url: "https://vite.dev/guide/"
    lang: en
    note: "Loyihani yaratish, index.html fayli va npm buyruqlari haqidagi boʻlimlar — kursda koʻrib chiqadigan narsalarimizning qisqa xaritasi."
  - type: docs
    title: "Bogʻliqliklarni oldindan build qilish"
    url: "https://vite.dev/guide/dep-pre-bundling"
    lang: en
    note: "Vite uchinchi tomon paketlarini nima uchun oldindan build qilishi va development rejimida bu nima uchun butun loyihani build qilishdan tezroq ekanligini oʻqing."
  - type: docs
    title: "Vite imkoniyatlari"
    url: "https://vite.dev/guide/features"
    lang: en
    note: "Roʻyxatni koʻzdan kechiring: CSS, statik fayllar, JSON, dinamik importlar — Vite bularning hammasini sozlamasiz tushunadi."
---

Hozirgacha siz loyihalarni `npm run dev` buyrugʻi bilan ishga tushirgansiz va, ehtimol, uning ortida nima sodir boʻlishi haqida oʻylab koʻrmagansiz. Aslida sizning fayllaringiz bilan brauzer oʻrtasida butun bir mexanizm turadi: u TSXni oddiy JavaScriptga aylantiradi, `node_modules` ichidan paketlarni topadi va oʻzgarishlarni kuzatadi. Bu mexanizm bundler deb ataladi, bizning kursimizda bu Vite. Uni sozlashdan oldin u qanday vazifalarni hal qilishini koʻrib chiqamiz.

## Nazariya

### Brauzer faqat JavaScriptni tushunadi

Zamonaviy brauzer modullarni `<script type="module">` tegi orqali ulaydi va `import` hamda `export`ni tushunadi. Lekin faqat importda faylning haqiqiy manzili yozilgan boʻlsa: `./math.js` — yaxshi, `react` — esa yoʻq. Bundan tashqari, brauzer na TypeScriptni, na JSXni, na JavaScriptdan import qilingan uslublarni biladi.

```ts title="src/App.tsx — brauzer buni shu holicha ishga tushira olmaydi"
import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

Bu yerda uchta muammo bor: `react` soʻzi — manzil emas, `<button>` konstruksiyasi — bu JSX, JavaScript emas, va loyihada bunday fayllar yuzlab boʻlishi mumkin. Aynan bundler shu fayllar bilan ishlaydi.

### Bundler nima qiladi

Bundler loyihaning fayllarini oʻqiydi, kirish nuqtasidan importlar boʻylab yuradi va ulardan brauzer bajara oladigan narsani yigʻadi. Yoʻl davomida u TypeScript va JSXni JavaScriptga oʻgiradi, uchinchi tomon paketlarini topadi, uslublarni va rasmlarni ulaydi, kodni siqadi va undagi ortiqcha qismlarni kesib tashlaydi.

### Dev-server va bundle — ikki xil rejim

Development rejimida boshqa narsa muhimroq: loyihani bir soniyada ishga tushirish va tuzatishlarni darhol koʻrish. Shuning uchun Vite development rejimida deyarli build qilmaydi. Brauzer kerakli fayllarni oʻzi soʻraydi, dev-server esa ularni joyida oʻzgartirib turib yetkazib beradi. Faqat uchinchi tomon paketlari oldindan qayta ishlanadi — aks holda brauzer bitta kutubxona uchun minglab soʻrov yuborishga majbur boʻlardi.

Joylashdan oldin manzara oʻzgaradi: `npm run build` buyrugʻi hamma narsani `dist` papkasidagi bir nechta faylga yigʻadi. Ular siqilgan, minifikatsiya qilingan va internet orqali yuklashga tayyor.

```text title="Vitening ikki rejimi"
Development:  brauzer → dev-server → alohida fayllar, joyida oʻzgartiriladi
Build:        barcha modullar → bundler → dist/index.html + dist/assets/*.js, *.css
```

:::note Eslab qoling
`npm run dev` — bu dev-server: fayllar bittadan yetkazib beriladi va joyida yangilanadi. `npm run build` — toʻliq build: butun loyiha `dist` papkasiga aylanadi.
:::

### Loyiha nimalardan iborat

- `index.html` — yagona sahifa, hamma narsa undan boshlanadi;
- `src/` — sizning manba kodingiz: komponentlar, uslublar, funksiyalar;
- `package.json` — bogʻliqliklar va buyruqlar roʻyxati;
- `node_modules/` — yuklab olingan paketlar;
- `vite.config.ts` — vositaning sozlamalari;
- `public/` — buildga oʻzgarishsiz kiritiladigan fayllar.

### Vite Webpackdan nimasi bilan farq qiladi

Webpack ham development rejimida loyihani butunlay build qiladi: avval bundle yaratadi, soʻng oʻzgarishlarni kuzatadi. Loyiha qanchalik katta boʻlsa, ishga tushirish shunchalik uzoq va yangilanishlar shunchalik sekin boʻladi.

Vite brauzerdagi modullarning oʻrnatilgan qoʻllab-quvvatlashiga tayandi: development rejimida u manba kodni deyarli oldindan build qilmasdan yetkazib beradi, shuning uchun ishga tushirish vaqti loyiha hajmiga kam bogʻliq. Issiq yangilanish ham vaqt oʻtishi bilan sekinlashmaydi — faqat oʻzgargan modul yangilanadi. Production build uchun Vite Rollupdan, yangi versiyalarda esa Rolldowndan foydalanadi. Webpack ulkan ekotizimga ega yetuk vosita boʻlib qolmoqda, Rollupning koʻplab plaginlari esa Vite uchun ham mos keladi.

:::definition Atama
HMR (Hot Module Replacement), issiq yangilanish — oʻzgargan modulni ochiq sahifada uning qayta yuklanishisiz almashtirish.
:::

## Amaliyot

Vite dev-serverini amalda koʻrishning eng qisqa yoʻli — uchta fayl va bitta ham sozlama qatori yoʻq.

1. `modules-demo` papkasini yarating, unda esa bitta funksiyaga ega `math.js` faylini yarating:

   ```js title="math.js"
   export function sum(a, b) {
     return a + b;
   }
   ```

2. Yoniga funksiyani import qilib, natijani sahifada chiqaradigan `hello.js` faylini qoʻshing:

   ```js title="hello.js"
   import { sum } from "./math.js";

   const result = document.querySelector("#result");
   result.textContent = `2 + 3 = ${sum(2, 3)}`;
   console.log("hello.js moduli bajarildi");
   ```

3. Shu papkada `index.html` faylini yarating:

   ```html title="index.html"
   <!doctype html>
   <html lang="uz">
     <head>
       <meta charset="UTF-8" />
       <title>Bundlersiz modullar</title>
     </head>
     <body>
       <h1>Modullar va brauzer</h1>
       <p id="result">Yuklanmoqda...</p>
       <script type="module" src="./hello.js"></script>
     </body>
   </html>
   ```

4. `index.html` faylini ikki marta bosib oching. «Yuklanmoqda...» yozuvi oʻzgarmaydi, brauzer konsolida (F12) esa xato boʻladi: modullar diskdan, `file://` protokoli orqali yuklanmaydi — ularga server kerak.

5. `modules-demo` papkasida terminalni oching va ishga tushiring:

   ```bash title="Terminal"
   npx vite
   ```

   Paketni oʻrnatish haqidagi savolga `y` deb javob bering va terminalda koʻrsatilgan manzilni oching — odatda `http://localhost:5173`. Sahifada «2 + 3 = 5» paydo boʻladi.

6. `hello.js` faylidagi `sum(2, 3)`ni `sum(40, 2)`ga almashtiring va saqlang. Sahifa oʻzi yangilanadi.

7. DevToolsda Network varagʻini oching va sahifani yangilang. Ikkita alohida soʻrov koʻrasiz — `hello.js` va `math.js`. Ana shu dev-server buildsisiz yetkazib beradigan nativ modullardir.

Tayyor: sizda nativ modullar asosida ishlaydigan sahifa bor, va siz brauzer fayllarni qanday qilib bittadan soʻrashini oʻz koʻzingiz bilan koʻrdingiz.

## Oʻz-oʻzini tekshirish

- [ ] Men brauzer nima uchun bundlersiz `import { useState } from "react"`ni bajarmasligini tushuntira olaman.
- [ ] Men dev-server production builddan nimasi bilan farq qilishini bilaman.
- [ ] Men `npx vite` orqali nativ modullarda sahifani ishga tushirdim va Networkda ikkita alohida soʻrovni koʻrdim.
- [ ] Men Vite bilan Webpack oʻrtasidagi ikkita farqni ayta olaman.
