---
title: "Tema va dizayn tokenlari: ranglar, shriftlar, yumaloq burchaklar va qorongʻi rejim"
duration: 40
summary: "Brend ranglarini, shriftni va yumaloq burchaklarni @theme orqali temaga chiqarasiz, kabinetga qorongʻi rejim almashtirgichini qoʻshasiz va tasodifiy qiymatlarni tokenlar bilan almashtirasiz."
tags: [tailwind, dizayn-tokenlar, qorongʻi-rejim, tema]
resources:
  - type: docs
    title: "Tema oʻzgaruvchilari"
    url: https://tailwindcss.com/docs/theme
    lang: en
    note: "@theme ichidagi oʻzgaruvchilar qanday qilib klasslarga aylanadi: --color-brand-500 bg-brand-500 va text-brand-500 ga aylanadi"
  - type: docs
    title: "Qorongʻi rejim"
    url: https://tailwindcss.com/docs/dark-mode
    lang: en
    note: "Ikki usul: tizim sozlamasi boʻyicha va @custom-variant orqali klass boʻyicha"
  - type: docs
    title: "Ranglar"
    url: https://tailwindcss.com/docs/colors
    lang: en
    note: "Standart palitra qanday tuzilgan va har bir rangga nima uchun 50 dan 950 gacha ohanglar kerak"
  - type: docs
    title: "Shrift oʻlchami"
    url: https://tailwindcss.com/docs/font-size
    lang: en
    note: "text-xs … text-4xl shkalasi va --text-* oʻzgaruvchilari orqali oʻz qadamlaringizni qanday qoʻshish"
---

Oʻtgan darsda siz kabinet bloklarini joylashtirdingiz, lekin klasslardagi ranglar tasodifiy tanlangan: bir joyda `emerald-500`, boshqasida `slate-900`. Bu darsda siz tartib keltirasiz: brend ranglarini, shriftni va yumaloq burchaklarni Tailwind temasiga chiqarasiz, soʻng kabinetga qorongʻi rejimga almashtirishni oʻrgatasiz — tizim sozlamasi va tugma orqali.

## Nazariya

### Dizayn tokeni nima

Token — vizual tilning nomlangan qiymati: «brend rangi», «kartaning radiusi», «soya». Turli fayllarga sochilgan oʻn oltilik kodlar oʻrniga siz nomdan foydalanasiz. Dizayn oʻzgarganda bitta qatorni tuzatasiz — va butun interfeys oʻzgaradi.

:::definition Atama
Dizayn tokeni — nomli oʻzgaruvchi boʻlib, unda temaning bitta qiymati saqlanadi: rang, shrift oʻlchami, radius, soya. Klasslar va komponentlar qiymatning oʻziga emas, tokenga murojaat qiladi.
:::

### @theme orqali oʻz ranglaringiz

Tailwind v4da tema CSSda `@theme` direktivasi bilan tavsiflanadi:

```css title="src/index.css (fragment)"
@theme {
  --color-brand-500: #2f8f68;
}
```

Bitta qator butun klasslar oilasini yaratadi: `bg-brand-500`, `text-brand-500`, `border-brand-500`. Oʻzgaruvchi nomi `--color-` nomlar fazosidan va `brand-500` ohang nomidan iborat. Standart palitra ham shunday tuzilgan: `--color-slate-900` `bg-slate-900` va `text-slate-900` klasslarini beradi. Brend uchun toʻliq ohanglar toʻplamini amaliyotda qoʻshamiz.

### Shriftlar, yumaloq burchaklar, soyalar

`--color-*` dan tashqari boshqa nomlar fazolari ham bor. `--font-sans` oʻzgaruvchisi asosiy shriftni belgilaydi, `--radius-card` `rounded-card` klassini yaratadi, `--shadow-card` — `shadow-card` klassini, `--text-*` — oʻz shrift oʻlchamlaringizni. Qoida umumiy: oʻzgaruvchi nomidagi prefiks qaysi xususiyat uchun klass paydo boʻlishini aytadi.

### Qorongʻi rejim

Standart holatda `dark:` prefiksi operatsion tizimda qorongʻi tema tanlanganda yoqiladi — Tailwind `prefers-color-scheme` sozlamasini kuzatadi. Almashtirish tugmasi uchun bu yetarli emas: `dark:` sahifadagi klassga bogʻliq boʻlishi kerak. Buning uchun oʻz variantini tavsiflaydilar:

```css title="src/index.css (fragment)"
@custom-variant dark (&:where(.dark, .dark *));
```

Endi `dark:` li klasslar `<html>` da yoki istalgan ota-elementda `dark` klassi boʻlganda ishlaydi. Bu klassni qoʻshish va olib tashlashni oʻrganish qoldi — bundan React-komponent gʻamxoʻrlik qiladi.

```html title="Ikki tema uchun klasslar"
<p class="text-slate-900 dark:text-slate-100">Shaxsiy kabinet</p>
```

:::note Eslab qoling
`dark:` siz klasslar — yorugʻ tema, asos. `dark:` prefiksi butun qatorni almashtirmaydi, balki faqat qorongʻi rejimda yoqiladigan qoidalarni qoʻshadi. Shuning uchun deyarli har bir rang uchun juftlik yoziladi: `bg-white dark:bg-slate-900`.
:::

### Almashtirgich

Almashtirgich mantiqi bitta komponentga sigʻadi: holat `useState` da saqlanadi, bosilganda `document.documentElement` dan `dark` klassi qoʻyiladi yoki olinadi. Sahifa yuklanganda komponent tizimda nima tanlanganini koʻradi va holatni moslashtiradi.

:::tip Maslahat
Tanlovni `localStorage` da eslab qoling. Buning sizsiz qayta yuklangandan soʻng sahifa yana tizim sozlamasiga amal qiladi va foydalanuvchi oʻz tanlovini yoʻqotadi.
:::

## Amaliyot

1. `src/index.css` ni almashtiring: Tailwindni ulash, oʻz `dark` varianti, besh brend ohangi, shrift, kartaning radiusi va soyasi. Inter shrifti tizimda oʻrnatilgan boʻlsa, avtomatik qoʻllanadi, aks holda brauzer `system-ui` ni oladi.

```css title="src/index.css"
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --color-brand-50: #eef7f3;
  --color-brand-100: #d5ede3;
  --color-brand-500: #2f8f68;
  --color-brand-600: #257354;
  --color-brand-700: #1d5c43;
  --color-brand-900: #0f3b2b;

  --font-sans: "Inter", system-ui, sans-serif;

  --radius-card: 1rem;
  --shadow-card: 0 1px 3px rgb(15 23 42 / 0.08), 0 4px 12px rgb(15 23 42 / 0.06);
}
```

2. `src/components/ThemeToggle.tsx` ni yarating. `useEffect` ichida komponent saqlangan tanlovni oʻqiydi, u boʻlmasa — tizim sozlamasini. `toggle` funksiyasi holatni, `<html>` dagi klassni va xotiradagi yozuvni bir vaqtda oʻzgartiradi.

```tsx title="src/components/ThemeToggle.tsx"
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const preferDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const dark = saved === "dark" || (saved === null && preferDark);
    setIsDark(dark);
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  function toggle() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="rounded-card border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
    >
      {isDark ? "Yorugʻ tema" : "Qorongʻi tema"}
    </button>
  );
}
```

3. `src/components/Header.tsx` ni yangilang: almashtirgichni qoʻshing, chiqish tugmasiga esa temadan brend rangini bering.

```tsx title="src/components/Header.tsx"
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Shaxsiy kabinet</h1>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <button
          type="button"
          className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white hover:bg-brand-600"
        >
          Chiqish
        </button>
      </div>
    </header>
  );
}
```

4. `src/components/StatCard.tsx` ni yangilang: karta temadan radius va soya oldi, raqam esa brend rangini.

```tsx title="src/components/StatCard.tsx"
type StatCardProps = {
  label: string;
  value: string;
};

export default function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="rounded-card bg-white p-5 shadow-card dark:bg-slate-900">
      <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-brand-700 dark:text-brand-100">{value}</p>
    </div>
  );
}
```

5. `src/components/StatusBadge.tsx` ni yarating. Eʼtibor bering: klasslarning barcha toʻliq nomlari obyektda yotadi, boʻlaklardan yigʻilmaydi — shunday qilib Tailwind ularni topadi.

```tsx title="src/components/StatusBadge.tsx"
type StatusBadgeProps = {
  status: string;
};

const styles: Record<string, string> = {
  "Tayyor": "bg-brand-100 text-brand-700 dark:bg-brand-900 dark:text-brand-100",
  "Jarayonda": "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100",
  "Boshlanmagan": "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${styles[status] ?? styles["Boshlanmagan"]}`}>
      {status}
    </span>
  );
}
```

6. `src/components/LessonsTable.tsx` ni yangilang: oq sirtlar qorongʻi tema uchun juftlik oladi, holat matni esa belgichga aylanadi.

```tsx title="src/components/LessonsTable.tsx"
import { lessons } from "../data";
import StatusBadge from "./StatusBadge";

export default function LessonsTable() {
  return (
    <div className="overflow-x-auto rounded-card bg-white shadow-card dark:bg-slate-900">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <tr>
            <th className="px-4 py-3 font-medium">Dars</th>
            <th className="px-4 py-3 font-medium">Holat</th>
            <th className="px-4 py-3 font-medium">Sana</th>
          </tr>
        </thead>
        <tbody>
          {lessons.map((lesson) => (
            <tr key={lesson.title} className="border-b border-slate-100 last:border-0 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50">
              <td className="px-4 py-3 text-slate-900 dark:text-slate-100">{lesson.title}</td>
              <td className="px-4 py-3"><StatusBadge status={lesson.status} /></td>
              <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{lesson.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

7. Qolganlarini tugating: `src/App.tsx` da `<main>` ga `dark:bg-slate-950` qoʻshing, `ProfileCard.tsx` da esa fon, nom va tavsif uchun juftliklarni jadvaldagi namuna boʻyicha takrorlang. Soʻng `npm run dev` ni ishga tushiring va «Qorongʻi tema» ni bosing — sahifa butunlay qayta ranglanishi va qayta yuklangandan keyin tanlovni saqlashi kerak.

## Oʻz-oʻzini tekshirish

- [ ] Men dizayn tokeni nima ekanligini va u klassga toʻgʻridan-toʻgʻri yozilgan rangdan nimasi bilan yaxshi ekanligini tushuntira olaman
- [ ] Men `@theme` ga oʻz ranglarimni, shriftni, radiusni va soyani qoʻshdim va ularni klasslarda ishlataman
- [ ] Men tanlovni eslab qoladigan qorongʻi rejim almashtirgichini yigʻdim
- [ ] Mening kabinetimda `dark:` ni unutgan sirtlar va matn yoʻq
