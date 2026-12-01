---
title: "vite.config sozlamasi: alias, plaginlar, base va outDir"
duration: 40
summary: "vite.config.ts faylini oʻqishni va toʻldirishni oʻrganamiz: plaginlarni ulaymiz, alias orqali import yoʻllarini qisqartiramiz va build papkasini oʻzgartiramiz."
tags: [vite, sozlama, alias, plaginlar]
resources:
  - type: docs
    title: "Vite sozlamasi"
    url: "https://vite.dev/config/"
    lang: en
    note: "Sahifaning boshi: Vite sozlama faylini qanday qidiradi, defineConfig nima va sozlama qachon funksiya koʻrinishida yoziladi."
  - type: docs
    title: "Umumiy sozlama opsiyalari"
    url: "https://vite.dev/config/shared-options"
    lang: en
    note: "Base va resolve.alias opsiyalari: turlar, standart holatdagi qiymatlar va misollar. Bu darsning asosiy qismi."
  - type: docs
    title: "Vite plaginlar katalogi"
    url: "https://vite.dev/plugins/"
    lang: en
    note: "Rasmiy plaginlar roʻyxati va ularning tavsiflarini koʻring — loyihaga umuman nima qoʻshish mumkinligi ayon boʻladi."
  - type: docs
    title: "Build opsiyalari"
    url: "https://vite.dev/config/build-options"
    lang: en
    note: "Faqat build.outDir opsiyasi: u qayerda tasvirlangan va standart holatda qanday qiymat turadi."
---

`react-ts` shabloni allaqachon `vite.config.ts` faylini yaratadi, lekin biz hozirgacha unga tegmaganmiz. Bu darsda siz uni ochasiz va har bir qatorni tushunasiz, soʻng oʻzingiznikini qoʻshasiz: alias orqali importlarning qisqa yoʻllarini sozlaysiz, plaginlar nima ekanligini tushunasiz va istalgan boshqa opsiyani qayerdan qidirishni bilib olasiz. `my-app` loyihasi qulayroq boʻladi, sozlama esa endi qoʻrqitmaydi.

## Nazariya

### vite.config.ts qanday tuzilgan

```ts title="vite.config.ts"
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
});
```

Bu standart holatda sozlamalar obyektini eksport qiladigan oddiy TypeScript moduli. Vite uni ishga tushirishda bir marta oʻqiydi — `npm run dev`, `npm run build` yoki `preview` ekanligi muhim emas. `defineConfig` funksiyasi hech narsani oʻzgartirmaydi: u faqat tahrirchiga turlarni xabar beradi, tahrirchi esa opsiyalar nomlarini taklif qiladi.

### Plaginlar

Plagin Vite imkoniyatlarini kengaytiradi: unga yangi fayl formatini oʻrgatadi, tekshiruvlar qoʻshadi yoki build vaqtida biror narsa yaratadi. `@vitejs/plugin-react` shablonda allaqachon ulangan: u Vitening React uchun sozlamasini yoʻlga qoʻyadi va komponentlarning tez yangilanishini yoqadi. Plaginlar `plugins` massivida sanab oʻtiladi va ular bir nechta boʻlishi mumkin — tartib muhim.

### Yoʻllar uchun alias

Papkalar koʻpayganda importlar choʻzilib ketadi: `../../../../components/Header`. Alias (taxallus) uzun yoʻlni qisqa belgi bilan almashtiradi:

```ts title="vite.config.ts (fragment)"
resolve: {
  alias: {
    "@": fileURLToPath(new URL("./src", import.meta.url)),
  },
},
```

Endi `@/components/Header` `src/components/Header` maʼnosini anglatadi. Qator koʻrinishidan koʻra oddiyroq: `import.meta.url` — sozlama faylining oʻzining manzili, `new URL("./src", ...)` — uning yonidagi `src` papkasining manzili, `fileURLToPath` esa manzilni Windows hamda macOS uchun ham yaroqli oddiy yoʻlga aylantiradi. TypeScript `node:url` modulining turlarini tushunishi uchun `@types/node` paketi kerak boʻladi.

### base va outDir

Joylashda kerak boʻladigan ikkita opsiya.

`base` — sayt joylashgan manzilning prefiksi. Standart holatda `/`: sayt toʻgʻridan-toʻgʻri domen ildizidan ochiladi. Agar sayt quyi papkada yotgan boʻlsa, masalan `https://alex.github.io/my-app/`, `base: "/my-app/"` kerak boʻladi, aks holda brauzer fayllarni notoʻgʻri joydan qidiradi.

`build.outDir` — build uchun papka, standart holatda `dist`.

```ts title="vite.config.ts (fragment)"
base: "/my-app/",
build: {
  outDir: "dist",
},
```

### Obyekt oʻrniga funksiya

Baʼzan sozlama rejimga bogʻliq boʻladi. Unda muhitni qabul qilib, obyekt qaytaradigan funksiya eksport qilinadi:

```ts title="vite.config.ts"
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  server: {
    open: mode === "development",
  },
}));
```

Bu yerda `mode` — `npm run dev`da `development`, `npm run build`da esa `production`, `server.open` esa Vitega brauzerni oʻzi ochishni buyradi.

### Sozlamani hujjatda qanday oʻqish kerak

Vite sozlamalari sahifasi boʻlimlarga boʻlingan: umumiy opsiyalar, dev-server opsiyalari, build opsiyalari va boshqalar. Har bir opsiyada tur, standart holatdagi qiymat va misol koʻrsatilgan. Tartib sodda: opsiyani topdik, tur va standart qiymatni oʻqidik, sozlamaga qoʻshdik, natijani tekshirdik. Opsiyalar koʻp va bu normal — haqiqiy loyihada ulardan faqat bir nechtasi kerak boʻladi.

:::note Eslab qoling
Vite sozlamani faqat ishga tushirishda oʻqiydi. `vite.config.ts`ni oʻzgartirdingizmi — dev-serverni qayta ishga tushiring.
:::

:::warning Ehtiyot boʻling
Alias ikki joyda sozlanadi: Vite uchun `vite.config.ts`da, TypeScript uchun esa `tsconfig.app.json`da. Ikkinchi sozlamasiz tahrirchi importni taglaydi, `npm run build` esa xato bilan toʻxtaydi.
:::

## Amaliyot

`my-app`ga `@` aliasini qoʻshamiz va birinchi komponentni alohida papkaga chiqaramiz.

1. Node.js turlarini oʻrnating — ular `node:url` moduli uchun kerak:

   ```bash title="Terminal"
   npm install -D @types/node
   ```

2. `vite.config.ts`ni butunlay almashtiring:

   ```ts title="vite.config.ts"
   import { fileURLToPath, URL } from "node:url";
   import react from "@vitejs/plugin-react";
   import { defineConfig } from "vite";

   // https://vite.dev/config/
   export default defineConfig({
     plugins: [react()],
     resolve: {
       alias: {
         "@": fileURLToPath(new URL("./src", import.meta.url)),
       },
     },
   });
   ```

3. `tsconfig.app.json` faylini oching va `compilerOptions`ga `paths` maydonini qoʻshing:

   ```json title="tsconfig.app.json (fragment)"
   {
     "compilerOptions": {
       "paths": {
         "@/*": ["./src/*"]
       }
     }
   }
   ```

   Fayldagi qolgan sozlamalarga tegmang.

4. `src/components` papkasini yarating, unda esa `InfoCard.tsx` faylini yarating:

   ```tsx title="src/components/InfoCard.tsx"
   type InfoCardProps = {
     title: string;
     value: string;
   };

   export function InfoCard({ title, value }: InfoCardProps) {
     return (
       <article>
         <h2>{title}</h2>
         <p>{value}</p>
       </article>
     );
   }
   ```

5. `src/App.tsx`ni almashtiring. Import endi nuqtadan emas, `@`dan boshlanadi:

   ```tsx title="src/App.tsx"
   import "./App.css";
   import { InfoCard } from "@/components/InfoCard";

   function App() {
     return (
       <main>
         <h1>Mini-blog</h1>
         <InfoCard title="Vosita" value="Vite + React + TypeScript" />
         <InfoCard title="Dars" value="Sozlama" />
       </main>
     );
   }

   export default App;
   ```

6. `npm run dev`ni ishga tushiring va sahifada ikkita karta borligiga ishonch hosil qiling. Soʻng serverni toʻxtating va `npm run build`ni bajaring — build tur xatolarisiz oʻtishi kerak.

7. Chiqish papkasi bilan tajriba oʻtkazing. Sozlamaga shu blokni qoʻshing, loyihani yana bir marta build qiling va nima oʻzgarganini koʻring:

   ```ts title="vite.config.ts (fragment)"
   build: {
     outDir: "build",
   },
   ```

   `build` papkasi paydo boʻladi, `dist` esa oʻtgan ishga tushirishdan qoladi: Vite faqat oʻzining chiqish papkasini tozalaydi. `"dist"`ni qaytaring — keyingi darslarda build aynan shu yerda yotadi.

Endi loyihadagi importlar qisqa, siz esa hujjatdagi istalgan opsiyani sozlamaga qanday qoʻshishni bilasiz.

## Oʻz-oʻzini tekshirish

- [ ] Men `defineConfig` nima qilishini va sozlama nima uchun shunchaki JavaScript moduli ekanligini tushuntira olaman.
- [ ] Men `@` aliasini sozladim va komponentlarni `@/...` orqali tahrirchida ham, build vaqtida ham xatosiz import qilaman.
- [ ] Men `base` va `build.outDir` nima uchun kerakligini bilaman.
- [ ] Men Vite hujjatida nomaʼlum opsiyani topib, uning turini va standart holatdagi qiymatini tushuna olaman.
