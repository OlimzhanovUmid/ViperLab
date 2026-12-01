---
title: "Nima uchun Tailwind: utility-first yondashuv, Viteda oʻrnatish va birinchi klasslar"
duration: 30
summary: "Utilit klasslar oddiy CSSdan nimasi bilan farq qilishini bilib olasiz, Tailwind CSS v4ni Vite loyihasiga ulaysiz va shaxsiy kabinetning birinchi kartasini yigʻasiz."
tags: [tailwind, css, vite, utility-first]
resources:
  - type: docs
    title: "Tailwind CSSni Vite bilan oʻrnatish"
    url: https://tailwindcss.com/docs/installation/using-vite
    lang: en
    note: "@tailwindcss/vite plagini haqidagi boʻlim — aynan shu plaginni biz vite.config.ts faylida ulaymiz"
  - type: playground
    title: "Tailwind Play — onlayn qumdon"
    url: https://play.tailwindcss.com/
    lang: en
    note: "Darsdagi klassli HTMLni shu yerga qoʻying va hech narsa oʻrnatmasdan darhol natijani koʻrasiz"
  - type: docs
    title: "Uslublarni qayta ishlatish"
    url: https://tailwindcss.com/docs/reusing-styles
    lang: en
    note: "Bitta elementdagi klasslar juda koʻpayib, ularni React-komponentga chiqarish vaqti kelganda"
---

Bu darsda siz Tailwind CSSni Vite loyihasiga ulaysiz va shaxsiy kabinetning birinchi bloklarini — yuqori qismni va «Kurs progressi» kartasini yigʻasiz. Bu kabinet butun kurs boʻylab oʻtadi: avval siz uni faqat utilit klasslar bilan yigʻasiz, soʻng esa Material UI, Chakra UI va shadcn/ui da — vositalarni bir xil interfeysda solishtirish uchun.

## Nazariya

### Oddiy CSS muammosi

Klassik yondashuvda siz klasslar uchun nom oʻylab topasiz, ularni razmetkaga yozasiz, uslublarni esa alohida faylga. Fayl kichik boʻlsa, hammasi qulay. Lekin loyiha oʻsadi: uslublar jadvali yuzlab qatorlarga aylanadi, `card-title-wrapper` kabi klasslar paydo boʻladi va tugmadagi boʻshliq qayerdan kelishini tushunish uchun bir nechta faylni ochishga toʻgʻri keladi.

```html title="Oddiy CSS"
<button class="logout-button">Chiqish</button>

<style>
  .logout-button {
    padding: 8px 16px;
    border-radius: 8px;
    background: #0f172a;
    color: #ffffff;
    font-weight: 500;
  }
  .logout-button:hover {
    background: #334155;
  }
</style>
```

### Utility-first nima

Tailwind boshqa yoʻl taklif qiladi: klasslar oʻylab topmasdan, tashqi koʻrinishni kichik «gʻishtlar»dan yigʻish. Har bir utilit klass bitta xususiyat uchun javob beradi: `px-4` — gorizontal boʻshliq, `rounded-lg` — burchaklarni yumaloqlashtirish, `font-medium` — qalinlik. Oʻsha shu tugma, oʻz CSSidan bitta qator ham yoʻq:

```html title="Xuddi shu tugma utilit klasslar bilan"
<button class="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700">
  Chiqish
</button>
```

Boshida `class` atributida buncha soʻzni koʻrish odatga qarshi. Buning evaziga siz uch narsaga ega boʻlasiz. Elementning tashqi koʻrinishi toʻgʻridan-toʻgʻri razmetkada koʻrinadi, hech qayerga oʻtish shart emas. Nom oʻylab topish shart emas. Yakuniy CSSga faqat loyihada haqiqatan ishlatiladigan klasslar tushadi.

:::definition Atama
Utilit klass — bitta CSS xususiyatini yoki uning bitta variantini belgilovchi klass. Utility-first yondashuv — interfeysni oʻz uslublar jadvali bor «yirik» klasslar oʻrniga shu kabi klasslardan yigʻish.
:::

### Tailwind loyihaga qanday kiradi

Tailwind — bu `<link>` tegi bilan ulanadigan tayyor CSS fayl emas. Bu build vositasi. Vite uchun plagin loyiha fayllarini oʻqiydi, ularda klass nomlarini topadi va CSSni faqat ular uchun generatsiya qiladi. Shuning uchun buildda minglab ishlatilmaydigan qoidalar yoʻq, yangi klass esa siz uni yozishingiz bilanoq ishlay boshlaydi.

### Vite loyihasiga oʻrnatish

`cabinet` loyihasini yaratamiz — kurs oxirigacha shu loyihada ishlaymiz.

```bash title="Terminal"
npm create vite@latest cabinet -- --template react-ts
cd cabinet
npm install
npm install tailwindcss @tailwindcss/vite
```

Shablonda allaqachon React va TypeScript bor. Oxirgi buyruq Tailwindning oʻzini va uning Vite uchun plaginini oʻrnatadi. Endi plaginni ulaymiz:

```ts title="vite.config.ts"
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

`src/index.css` mazmunini bitta qator bilan almashtirish qoldi:

```css title="src/index.css"
@import "tailwindcss";
```

`@import "tailwindcss"` direktivasi uslublarni qayta oʻrnatishni ulaydi va Tailwindga generatsiya qilingan utilitlarni qayerga qoʻshishni aytadi.

### Birinchi klasslar

Bir nechta klass oilasini yodda tutish foydali — keyin ular doim uchraydi:

| Klasslar | Nima qiladi |
| --- | --- |
| `text-2xl`, `text-sm` | shrift oʻlchami |
| `text-slate-900`, `text-white` | matn rangi |
| `bg-slate-100`, `bg-white` | fon |
| `px-4`, `py-2`, `p-6` | ichki boʻshliqlar |
| `mt-4`, `mb-6` | tashqi boʻshliqlar |
| `rounded-lg`, `rounded-xl` | burchaklarni yumaloqlashtirish |
| `shadow` | soya |
| `hover:` | kursor ustiga olib borganda klassni qoʻllash |

:::tip Maslahat
Hali oʻrganayotganingizda Tailwind Playni ochiq tuting: u yerga klassli HTMLni qoʻying, natija darhol paydo boʻladi. Boʻshliqlar shkalasi esa sodda — har bir qadam 4 px ga teng, yaʼni `p-2` — bu 8 px, `p-4` — 16 px, `p-6` — 24 px.
:::

:::warning Ehtiyot boʻling
Tailwind klass nomlarini fayllarda oddiy matn sifatida qidiradi. Konkatenatsiya orqali yigʻilgan klass (`"bg-" + color + "-500"`) ishlamaydi: manbada bunday nom yoʻq, demak, CSSda ham yoʻq. Toʻliq nomlar yozing va ular orasida shart bilan tanlang.
:::

## Amaliyot

1. Loyihani yarating va bogʻliqliklarni oʻrnating — buyruqlar oʻrnatish boʻlimidan.

2. `vite.config.ts` ni oʻsha boʻlimdagi kod bilan almashtiring: Tailwind plagini `plugins` roʻyxatida `react()` yonida turishi kerak.

3. `src/index.css` ni `@import "tailwindcss";` bitta qatori bilan almashtiring.

4. `src/App.css` faylini oʻchirib tashlang — uslublar klasslarda boʻlganda u kerak emas. `src/main.tsx` fayli allaqachon `./index.css` ni import qiladi, unga tegish shart emas.

5. `src/App.tsx` ni butunlay almashtiring:

```tsx title="src/App.tsx"
export default function App() {
  return (
    <main className="min-h-screen bg-slate-100 p-6">
      <header className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Shaxsiy kabinet</h1>
        <button
          type="button"
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        >
          Chiqish
        </button>
      </header>
      <section className="max-w-sm rounded-xl bg-white p-6 shadow">
        <h2 className="text-lg font-semibold text-slate-900">Kurs progressi</h2>
        <p className="mt-1 text-sm text-slate-500">10 darsdan 4 tasi oʻtilgan</p>
        <div className="mt-4 h-2 rounded-full bg-slate-200">
          <div className="h-2 w-2/5 rounded-full bg-emerald-500"></div>
        </div>
      </section>
    </main>
  );
}
```

6. `npm run dev` ni ishga tushiring va terminaldagi manzilni oching. Kursorni «Chiqish» tugmasiga olib boring — fon yengilroq boʻlishi kerak.

Progress barga eʼtibor bering: bu ikkita ichma-ich blok, tashqarisida kulrang fon va `h-2` balandlik, ichkirisida esa yashil fon va `w-2/5` kenglik, yaʼni ota-elementning beshdan ikki qismi. Hech qanday oʻz uslubi yoʻq — faqat razmetkadagi klasslar.

## Oʻz-oʻzini tekshirish

- [ ] Men utilit klassning oddiy CSS klassidan nimasi bilan farq qilishini tushuntira olaman
- [ ] Men Tailwind CSS v4ni `@tailwindcss/vite` plagini orqali Vite loyihasiga uladim
- [ ] Men yuqori qismni va «Kurs progressi» kartasini, oʻz CSSimning bitta qatorini ham yozmasdan yigʻdim
- [ ] Men klasslarni matn boʻlaklaridan nega yigʻib boʻlmasligini bilaman
