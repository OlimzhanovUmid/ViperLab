---
title: "Production build va GitHub Pagesga deploy qilish"
duration: 45
summary: "Dist papkasida nima paydo boʻlishini koʻramiz, kodni dinamik importlar bilan boʻlamiz, bundleni tahlil qilamiz va saytni toʻgʻri base bilan joylaymiz."
tags: [vite, build, deploy, github pages]
resources:
  - type: docs
    title: "Production uchun build"
    url: "https://vite.dev/guide/build"
    lang: en
    note: "Build, alohida chunklarni yuklash va bundle hajmini tahlil qilish haqidagi boʻlimlar — shu darsning nazariyasi."
  - type: docs
    title: "Statik saytni deploy qilish"
    url: "https://vite.dev/guide/static-deploy"
    lang: en
    note: "GitHub Actions uchun tayyor workflow bilan GitHub Pages boʻlimi — amaliyotdagi faylga deyarli oʻxshash."
  - type: docs
    title: "GitHub Pages"
    url: "https://pages.github.com/"
    lang: en
    note: "GitHub Pages nima va loyiha sayti qanday manzil oladi."
  - type: docs
    title: "Build opsiyalari"
    url: "https://vite.dev/config/build-options"
    lang: en
    note: "Build.outDir va build.sourcemap opsiyalari: chiqish papkasi va manba kod xaritalari."
---

Dev-server ishlash uchun qulay, lekin joylash kerak boʻlgan narsa manba kod emas, build: tez yuklanadigan bir nechta siqilgan fayl. Bu darsda siz `my-app`ni build qilasiz, ichida nima chiqqanini koʻrasiz, kodni qismlarga boʻlasiz va saytni internetga — GitHub Pagesga chiqarasiz.

## Nazariya

### npm run build vaqtida nima sodir boʻladi

`build` skripti ikki qadamdan iborat: `tsc -b` turlarni tekshiradi, soʻng `vite build` loyihani build qiladi. Bundler `index.html`dan boshlab barcha importlar boʻylab yuradi, modullarni birlashtiradi, ularni zamonaviy JavaScriptga oʻgiradi, ishlatilmaydigan kodni kesib tashlaydi va natijani siqadi. Yakun — `dist` papkasi:

```text title="dist papkasining mazmuni"
dist/
├── index.html
├── vite.svg
└── assets/
    ├── index-Ck2f3a1b.js
    ├── index-D9e4c2d7.css
    └── AboutPage-B7a1d0e3.js
```

Nomlardagi harflar va raqamlar — xesh, fayl mazmunining izi. Mazmun oʻzgardi — nom oʻzgardi, va brauzer yangi versiyani yuklab olish kerakligini tushunadi. Oʻzgarmadi — nom avvalgidek, va fayl keshdan olinadi.

### Dinamik importlar

Oddiy `import` fayl boshida boʻlsa, buildning asosiy fayliga tushadi. Lekin modulni talab boʻyicha ham yuklash mumkin:

```ts title="Modulni talab boʻyicha yuklash"
const module = await import("@/pages/AboutPage");
```

Vite bunday chaqiruvni koʻrib, `AboutPage`ni uning bogʻliqliklari bilan alohida faylga — chunkga chiqaradi. U faqat chaqiruv lahzasida yuklab olinadi. Reactda buning uchun `lazy` va `Suspense` bor: `lazy` promisdan komponent yaratadi, `Suspense` esa chunk yuklanayotganda zaxira matnini koʻrsatadi. Dinamik importlarni darhol kerak boʻlmagan narsalarga qoʻllash kerak: tugma bilan ochiladigan sahifalarga, ogʻir kutubxonalarga.

### Bundleni tahlil qilish

Vaqt oʻtishi bilan buildga ortiqcha narsalar tushadi va u ogʻirlashadi. U nimalardan iboratligini koʻrishda `rollup-plugin-visualizer` tahlilchisi yordam beradi: u interaktiv xarita chizadi, unda har bir modul — buildga qoʻshgan hissasiga teng oʻlchamdagi toʻrtburchak.

```bash title="Terminal"
npm install -D rollup-plugin-visualizer
```

```ts title="vite.config.ts (fragment)"
import { visualizer } from "rollup-plugin-visualizer";

// ...
plugins: [react(), visualizer({ open: true })],
```

`npm run build`dan keyin tahlilchi oʻzi build xaritasi bilan `stats.html` faylini ochadi.

### Quyi papkada joylash uchun base

GitHub Pages loyihalarga `https://alex.github.io/my-app/` koʻrinishidagi manzil beradi: sayt `my-app` quyi papkasida yotadi. Agar `base: "/"`ni qoldirsangiz, Vite `index.html`ga domen ildizidan yoʻllarni yozadi — `/assets/index-….js`. Brauzer `https://alex.github.io/assets/...`ni soʻraydi, `404` oladi va sahifa oq boʻlib qoladi. `base: "/my-app/"` bilan barcha yoʻllar kerakli prefiksni oladi.

:::warning Ehtiyot boʻling
`base`da repozitoriyning aniq nomini, harflar registri bilan koʻrsating. Konsolda `404` xatolari bilan oq sahifa — deyarli har doim notoʻgʻri `base`.
:::

### GitHub Pagesga deploy qilish

GitHub Pages — statik saytlar uchun bepul xosting: u fayllarni toʻgʻridan-toʻgʻri repozitoriydan yetkazib beradi. Odatda uning uchun loyiha build qilinadi va `dist` papkasi joylanadi. Biz qulay yoʻl bilan ketamiz — GitHub Actions, repozitoriydagi har bir oʻzgarishda ishga tushadigan GitHub avtomatikasi orqali. Workflow faylida ikki qadamni tasvirlaymiz: loyihani build qilish va buildni joylash. Keyin hamma narsa oʻzi sodir boʻladi.

:::note Eslab qoling
`base` faqat buildga taʼsir qiladi. Uni lokal tekshirish `npm run preview` buyrugʻi bilan mumkin: sayt oʻsha prefiksli manzilda ochiladi.
:::

## Amaliyot

1. `src/pages` papkasini yarating, unda esa talab boʻyicha yuklanadigan sahifani — `AboutPage.tsx`ni:

   ```tsx title="src/pages/AboutPage.tsx"
   export default function AboutPage() {
     return (
       <article>
         <h2>Loyiha haqida</h2>
         <p>
           Bu Vite va React asosidagi oʻquv ilovasi. Sahifa alohida faylda yotadi
           va faqat siz uni ochganingizda yuklanadi.
         </p>
         <p>Build rejimi: {import.meta.env.MODE}</p>
       </article>
     );
   }
   ```

2. `src/App.tsx`ni almashtiring: sahifalar almashtirgichi va lazy yuklashni qoʻshamiz:

   ```tsx title="src/App.tsx"
   import { Suspense, lazy, useState } from "react";
   import "./App.css";
   import { AppHeader } from "@/components/AppHeader";
   import { PostList } from "@/components/PostList";

   const AboutPage = lazy(() => import("@/pages/AboutPage"));

   function App() {
     const [page, setPage] = useState("posts");

     return (
       <main>
         <AppHeader />
         <nav>
           <button onClick={() => setPage("posts")}>Yozuvlar</button>
           <button onClick={() => setPage("about")}>Loyiha haqida</button>
         </nav>
         {page === "posts" && <PostList />}
         {page === "about" && (
           <Suspense fallback={<p>Sahifa yuklanmoqda...</p>}>
             <AboutPage />
           </Suspense>
         )}
       </main>
     );
   }

   export default App;
   ```

3. `src/App.css`ning oxiriga almashtirgich uslublarini qoʻshing:

   ```css title="src/App.css (oxiriga qoʻshish)"
   nav {
     display: flex;
     gap: 12px;
     margin-bottom: 24px;
   }
   ```

4. `vite.config.ts`ni almashtiring. `base`da kelajakdagi repozitoriyangizning nomini koʻrsating:

   ```ts title="vite.config.ts"
   import { fileURLToPath, URL } from "node:url";
   import react from "@vitejs/plugin-react";
   import { defineConfig } from "vite";

   // https://vite.dev/config/
   export default defineConfig({
     base: "/my-app/",
     plugins: [react()],
     resolve: {
       alias: {
         "@": fileURLToPath(new URL("./src", import.meta.url)),
       },
     },
     server: {
       port: 5174,
       strictPort: true,
       proxy: {
         "/api": {
           target: "https://jsonplaceholder.typicode.com",
           changeOrigin: true,
           rewrite: (path) => path.replace(/^\/api/, ""),
         },
       },
     },
   });
   ```

5. Loyihani build qiling:

   ```bash title="Terminal"
   npm run build
   ```

   Fayllar roʻyxatida `AboutPage-….js` uchun alohida qator paydo boʻladi — ana shu chunk. Yonida Vite har bir faylning siqishdan oldingi va keyingi hajmini chiqaradi.

6. Buildni lokal tekshiring:

   ```bash title="Terminal"
   npm run preview
   ```

   Sayt `http://localhost:4173/my-app/` manzilida ochiladi — GitHub Pagesda boʻladigan oʻsha prefiks bilan. Networkni oching, «Loyiha haqida» tugmasini bosing va `AboutPage-….js` faylining soʻrovini toping: u faqat endi yuklandi.

7. Kodni joylang. GitHubda README va `.gitignore` boʻlmagan boʻsh `my-app` repozitoriyasini yarating, soʻng loyiha papkasida oʻz loginigingizni qoʻyib, buyruqlarni bajaring:

   ```bash title="Terminal"
   git init
   git add .
   git commit -m "Birinchi commit"
   git branch -M main
   git remote add origin https://github.com/SIZNING-LOGININGIZ/my-app.git
   git push -u origin main
   ```

8. Avtomatik joylashni qoʻshing: `.github/workflows/deploy.yml` faylini yarating. Faylning boshi:

   ```yaml title=".github/workflows/deploy.yml — boshi"
   name: Publish to GitHub Pages

   on:
     push:
       branches: [main]

   permissions:
     contents: read
     pages: write
     id-token: write

   jobs:
     build:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: 22
             cache: npm
         - run: npm ci
         - run: npm run build
         - uses: actions/upload-pages-artifact@v3
           with:
             path: ./dist
   ```

   `build` bloki ostida darrov, oʻsha ikki probeldan iborat chekinish bilan `deploy` blokini qoʻshing:

   ```yaml title=".github/workflows/deploy.yml — davomi"
     deploy:
       needs: build
       runs-on: ubuntu-latest
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       steps:
         - id: deployment
           uses: actions/deploy-pages@v4
   ```

9. Repozitoriyada Settings → Pages ni oching va Source: GitHub Actions ni tanlang. Soʻng faylni GitHubga yuboring:

   ```bash title="Terminal"
   git add .
   git commit -m "GitHub Pagesga joylashni qoʻshdim"
   git push
   ```

10. Actions varagʻini oching: u yerda ikki qadam paydo boʻladi. Ikkalasi yashil belgilarni olgach, sayt `https://SIZNING-LOGININGIZ.github.io/my-app/` manzilida mavjud boʻladi.

Tayyor: loyiha build qilindi, qismlarga boʻlindi va internetda joylandi.

## Oʻz-oʻzini tekshirish

- [ ] Men `dist` papkasida nima yotishini va fayl nomlarida xesh nima uchun kerakligini bilaman.
- [ ] Men sahifani dinamik import bilan alohida chunkga chiqardim va u qanday qilib talab boʻyicha yuklanishini koʻrdim.
- [ ] Men `base` nima uchun kerakligini va usiz nima boʻlishini tushuntira olaman.
- [ ] Mening saytim GitHub Pagesda uslublar va maʼlumotlar bilan ochiladi.
