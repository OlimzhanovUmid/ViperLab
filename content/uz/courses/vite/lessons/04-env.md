---
title: "Viteda muhit oʻzgaruvchilari va rejimlar"
duration: 35
summary: ".env fayllari, VITE_ prefiksi va import.meta.env obyektini koʻrib chiqamiz: development va production uchun turli sozlamalarni qanday berish va sirrlarni oshkor qilmaslik."
tags: [vite, muhit oʻzgaruvchilari, rejimlar, env]
resources:
  - type: docs
    title: "Muhit oʻzgaruvchilari va rejimlar"
    url: "https://vite.dev/guide/env-and-mode"
    lang: en
    note: "Butun sahifani oʻqing: .env fayllari, VITE_ prefiksi, rejimlar va TypeScript uchun turlar — bularning hammasi shu darsdan."
  - type: docs
    title: "Umumiy sozlama opsiyalari"
    url: "https://vite.dev/config/shared-options"
    lang: en
    note: "EnvPrefix va envDir opsiyalari: oʻzgaruvchilar prefiksi va env-fayllar papkasini qanday oʻzgartirish kerak."
  - type: docs
    title: "Vite sozlamasi"
    url: "https://vite.dev/config/"
    lang: en
    note: "Funksiya orqali sozlash haqidagi boʻlim: command va mode parametrlari va rejimga bogʻliq sozlamalar."
---

API manzili development rejimida va joylangan saytda deyarli har doim har xil boʻladi, ilova nomini esa yigirmata komponentda emas, bitta joyda yozish istagi bor. Buning uchun muhit oʻzgaruvchilari bor: loyiha yonidagi oddiy matn fayllari. Bu darsda siz ikki rejim uchun alohida sozlamalar yuritasiz va kodda hech narsani qayta yozmasdan ularni sahifada koʻrsatasiz.

## Nazariya

### Muhit oʻzgaruvchilari nima uchun kerak

Development bilan production farq qiladi: sizning kompyuteringizda server manzili bitta, joylangan saytda — boshqa. Manzilni toʻgʻridan-toʻgʻri kodga yozsangiz, har bir builddan oldin uni tuzatishga toʻgʻri keladi. Muhit oʻzgaruvchilari bunday sozlamalarni koddan fayllarga chiqaradi.

### .env fayllari

Vite loyiha ildizidan nomi `.env…` boʻlgan fayllarni oʻqiydi. Format sodda: `NOM=qiymat`, har qatorda bitta juftlik, # belgisi esa izohni boshlaydi.

- `.env` — barcha rejimlar uchun umumiy qiymatlar;
- `.env.development` — faqat `npm run dev` uchun;
- `.env.production` — faqat `npm run build` uchun;
- `.env.local` — gitga tushmaydigan shaxsiy qiymatlar.

Fayllar bir-birini toʻldiradi: `.env.development`dagi qiymat `.env`dagi shu nomdagi qiymatni ustidan yozadi.

```env title=".env"
VITE_APP_TITLE=Mini-blog
```

```env title=".env.development"
# Development rejimida soʻrovlar bizning dev-serverga ketadi
VITE_API_BASE=/api
```

```env title=".env.production"
VITE_API_BASE=https://jsonplaceholder.typicode.com
```

### VITE_ prefiksi

Vite kodga faqat nomi `VITE_` bilan boshlanadigan oʻzgaruvchilarni yetkazib beradi. Bu standart himoya: fayllarda boshqa sozlamalar, masalan server uchun, ham yotishi mumkin, ularga brauzerda qiladigan ish yoʻq. Oʻzgaruvchilar `import.meta.env` obyektidan oʻqiladi:

```ts title="src/lib/api.ts (fragment)"
const response = await fetch(`${import.meta.env.VITE_API_BASE}/posts`);
```

Bu yerda sozlamalar uchun hech qanday soʻrov yoʻq: ishga tushirishda yoki buildda Vite shunchaki `import.meta.env.VITE_API_BASE` oʻrniga fayldagi qatorni qoʻyadi.

### Rejimlar va import.meta.env

Rejim (mode) — muhitni tasvirlaydigan soʻz. `npm run dev`da rejim `development`, `npm run build`da esa `production`. Fayllardagi oʻzgaruvchilardan tashqari, `import.meta.env`da tayyor qiymatlar ham bor:

- `import.meta.env.MODE` — rejim nomi;
- `import.meta.env.DEV` va `import.meta.env.PROD` — «bu development» va «bu production» bayroqlari;
- `import.meta.env.BASE_URL` — `base` opsiyasidagi manzil prefiksi.

```ts title="Faqat development uchun kod"
if (import.meta.env.DEV) {
  console.log("Ishga tushirilgan rejim", import.meta.env.MODE);
}
```

### TypeScript uchun turlar

Tahrirchi qaysi oʻzgaruvchilar mavjudligini bilsin deb, ular `src/vite-env.d.ts`da sanab oʻtiladi:

```ts title="src/vite-env.d.ts"
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string;
  readonly VITE_API_BASE: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
```

### Mijoz kodiga nima qoʻyib boʻlmaydi

`VITE_` bilan boshlanadigan hamma narsa buildning JavaScript fayliga tushadi, uni esa saytning istalgan tashrif buyuruvchisi ochishi mumkin. Shuning uchun parollar, API maxfiy kalitlari va tokenlar mijoz kodida umuman saqlanmaydi — na kodda, na `.env`da. Ular joyi — brauzer tayyor maʼlumot uchun murojaat qiladigan serverda.

:::warning Ehtiyot boʻling
`VITE_` prefiksi «brauzerga koʻrsatish mumkin» degani. Agar qiymat maxfiy boʻlsa, u bu prefiks bilan boshlanmasligi va, ayniqsa, repozitoriyga tushmasligi kerak.
:::

:::tip Maslahat
Vite env-fayllarni faqat ishga tushirishda oʻqiydi. Faylni oʻzgartirdingizmi — dev-serverni qayta ishga tushiring yoki loyihani qaytadan build qiling.
:::

## Amaliyot

1. `my-app`ning ildizida, `package.json` yonida shu mazmunga ega uchta fayl yarating:

   ```env title=".env"
   VITE_APP_TITLE=Mini-blog
   ```

   ```env title=".env.development"
   VITE_API_BASE=/api
   ```

   ```env title=".env.production"
   VITE_API_BASE=https://jsonplaceholder.typicode.com
   ```

2. TypeScript oʻzgaruvchilar haqida bilishi uchun `src/vite-env.d.ts`ni almashtiring:

   ```ts title="src/vite-env.d.ts"
   /// <reference types="vite/client" />

   interface ImportMetaEnv {
     readonly VITE_APP_TITLE: string;
     readonly VITE_API_BASE: string;
   }

   interface ImportMeta {
     readonly env: ImportMetaEnv;
   }
   ```

3. Sozlamalarni sahifada koʻrsatadigan komponent yarating — `src/components/AppHeader.tsx`:

   ```tsx title="src/components/AppHeader.tsx"
   export function AppHeader() {
     return (
       <header>
         <h1>{import.meta.env.VITE_APP_TITLE}</h1>
         <p>
           Rejim: {import.meta.env.MODE}. API manzili:{" "}
           {import.meta.env.VITE_API_BASE}
         </p>
       </header>
     );
   }
   ```

4. Uni `src/App.tsx`da ulang:

   ```tsx title="src/App.tsx"
   import "./App.css";
   import { AppHeader } from "@/components/AppHeader";
   import { InfoCard } from "@/components/InfoCard";

   function App() {
     return (
       <main>
         <AppHeader />
         <InfoCard title="Dars" value="Muhit oʻzgaruvchilari" />
       </main>
     );
   }

   export default App;
   ```

5. `npm run dev`ni ishga tushiring. Sahifada: «Mini-blog» sarlavhasi, `development` rejimi va `/api` manzili.

6. Himoyani tekshiring. `.env`ga `SECRET_TOKEN=super-secret` qatorini qoʻshing, `App` funksiyasining boshiga `console.log(import.meta.env.SECRET_TOKEN);`ni qoʻying. Dev-serverni qayta ishga tushiring: konsolda `undefined` boʻladi — `VITE_` prefiksiz oʻzgaruvchi kodga tushmaydi. Ikkala qatorni ham oʻchirib tashlang.

7. Loyihani build qiling va buildni koʻrishni ishga tushiring:

   ```bash title="Terminal"
   npm run build
   npm run preview
   ```

   `http://localhost:4173` sahifasida rejim `production`ga almashadi, API manzili esa ochiq serverning toʻliq manziliga oʻzgaradi. Qisqa `/api` manzilini tasodifan qoldirmaganmiz: development rejimida uni proxy ushlaydi, buning haqda keyingi dars.

Tayyor: bir xil ilova rejimga qarab turli sozlamalarni koʻrsatadi, kodda esa qoʻlda yozilgan bitta ham manzil yoʻq.

## Oʻz-oʻzini tekshirish

- [ ] Men `development` va `production` rejimlarida qaysi env-fayllar yuklanishini bilaman.
- [ ] Men `import.meta.env` orqali oʻzgaruvchini oʻqishni va uning turini `vite-env.d.ts`da tasvirlashni bilaman.
- [ ] Men `VITE_` prefiksiz oʻzgaruvchining kodda mavjud emasligini tekshirdim.
- [ ] Men sirrlarni nima uchun mijoz kodida saqlab boʻlmasligini tushuntira olaman.
