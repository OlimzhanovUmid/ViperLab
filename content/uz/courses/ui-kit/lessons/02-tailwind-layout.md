---
title: "Joylashtirish va adaptivlik: flex, grid, boʻshliqlar va breakpointlar"
duration: 40
summary: "Shaxsiy kabinet bloklarini flex va grid orqali joylashtirasiz, boʻshliqlar shkalasi va breakpointlar bilan tanishasiz va telefondan keng monitorgacha qayta quriladigan sahifa yasaysiz."
tags: [tailwind, flexbox, grid, adaptivlik]
resources:
  - type: docs
    title: "flex — Flexbox va Grid"
    url: https://tailwindcss.com/docs/flex
    lang: en
    note: "flex va grid klasslari: joylashtirishni qanday yoqish va flex-1, items-center, justify-between nima qiladi"
  - type: docs
    title: "Adaptiv dizayn"
    url: https://tailwindcss.com/docs/responsive-design
    lang: en
    note: "Mobile-first gʻoyasi va breakpoint kengliklari bilan sm:, md:, lg:, xl: prefikslari roʻyxati"
  - type: docs
    title: "Ichki boʻshliqlar (padding)"
    url: https://tailwindcss.com/docs/padding
    lang: en
    note: "p-2 … p-8 shkalasi, alohida tomonlar px-, pt- va klass nomidagi sonni qanday oʻqish"
  - type: docs
    title: "Kenglik (width)"
    url: https://tailwindcss.com/docs/width
    lang: en
    note: "Konteyner kengligini cheklash uchun w-full, w-64, w-1/3 va max-w-*"
---

Oʻtgan darsdagi karta sahifaning oʻrtasida yolgʻiz turibdi. Bu darsda siz butun shaxsiy kabinetni oʻz oʻrniga qoʻyasiz: yuqori qism, profil kartasi, uchta statistika kartasi va darslar jadvali. Shu bilan birga telefonda hammasi bitta ustunga yigʻilishi, kompyuterda esa ikkita ustunda turishi uchun nima qilish kerakligini ham bilib olasiz.

## Nazariya

### Boʻshliqlar va masofalar

Ichki boʻshliqni `p-4`, tashqi boʻshliqni `m-4` belgilaydi. Chiziqchadan keyingi harf taʼsirni tomonga yoki oʻqqa cheklaydi: `px-4` — chapda va oʻngda, `py-2` — tepada va pastda, `pt-6` — faqat tepada, `mt-4` — tepadagi boʻshliq. Son — bu 4 px qadamli shkalaning qadami.

Elementlar flex- yoki grid-konteynerda turganda, ular orasidagi masofani ota-elementdagi bitta klass bilan belgilash qulayroq: `gap-4`. Oddiy bloklar toʻplami uchun `space-y-6` bor — u birinchidan tashqari har bir bola-elementga boʻshliq qoʻshadi.

### Flex: qatorlar va ustunlar

`flex` klassi ota-elementda Flexboxni yoqadi, keyin esa CSSdan tanish xususiyatlar keladi: `items-center` koʻndalang oʻq boʻylab tekislaydi, `justify-between` elementlarni chetlarga suradi, `flex-wrap` joy yetmasa yangi qatorga oʻtishga ruxsat beradi.

```html title="Kabinetning yuqori qismi"
<header class="flex flex-wrap items-center justify-between gap-4">
  <h1 class="text-2xl font-bold">Shaxsiy kabinet</h1>
  <button class="rounded-lg bg-slate-900 px-4 py-2 text-sm text-white">Chiqish</button>
</header>
```

Flex kichik narsalar uchun ham mos keladi. Profil kartasida avatar va matn qator bilan ketadi: `flex items-center gap-4`. Avatar siqilmasligi uchun unga `shrink-0` qoʻyiladi, matnli blokka esa `min-w-0`, aks holda uzun nom `truncate` klassi bilan kesilmaydi.

### Grid: kartalar toʻri

Grid elementlar ikkita oʻq boʻylab joylashtirilganda kerak. `grid grid-cols-1 gap-4` klassi katakchalar orasida 16 px masofa bilan bitta ustunli toʻr yaratadi. Boshqa ekran kengligida ustunlar sonini oʻzgartirish — prefiksli bitta klassning ishi.

```html title="Statistika toʻri"
<section class="grid grid-cols-1 gap-4 sm:grid-cols-3">
  <div class="rounded-xl bg-white p-5">Oʻtilgan darslar</div>
  <div class="rounded-xl bg-white p-5">Mashgʻulot soatlari</div>
  <div class="rounded-xl bg-white p-5">Yechilgan masalalar</div>
</section>
```

### Mobile-first va breakpointlar

Prefiksli barcha klasslar bitta qoida boʻyicha ishlaydi: ular ekran belgilangan kenglikdan kichik boʻlmaganida yoqiladi va undan keng barcha ekranlarda qoladi.

| Prefiks | Minimal ekran kengligi |
| --- | --- |
| `sm:` | 640 px |
| `md:` | 768 px |
| `lg:` | 1024 px |
| `xl:` | 1280 px |

:::note Eslab qoling
Prefikssiz klass — bu telefon uchun uslub. Prefiks «faqat shu kenglikda» degani emas: `md:grid-cols-2` 768 px dan boshlab yuqorida ishlaydi, to `lg:` yoki `xl:` uni qayta belgilamaguncha.
:::

### Qanday tanlash: flex yoki grid

Flex elementlarni bitta oʻq boʻylab — qator yoki ustun — joylashtiradi. Grid ikkita oʻq bilan bir vaqtda ishlaydi va ustunlar sonini qayta qura oladi. Yuqori qism, profil kartasi va «sarlavha — havola» juftligi uchun flex ni oling, bir xil kartalar qatorlari uchun — grid ni.

:::tip Maslahat
Agar oʻzingizni «elementlar yangi qatorga oʻtishi va toʻr boʻylab tekislanishi kerak» degan fikrda ushlasangiz — bu grid. Agar «ikkita elementni chetlarga qoʻyish kerak» boʻlsa — flex.
:::

### Kabinet skeleti

Butun sahifa cheklangan kenglik `max-w-5xl` va `mx-auto` bilan `<main>` ichiga sigʻadi, chunki katta monitorda kontent butun ekran choʻzilmasin. Ichida — yuqori qism va ikki ustunli toʻr: chapda 280 px kenglikdagi profil kartasi, oʻngda statistika va jadval. Telefonda bitta ustun.

## Amaliyot

1. `src/components` papkasini yarating, `src` ildizida esa `src/data.ts` faylini kabinet maʼlumotlari bilan yarating. Maʼlumotlarni alohida saqlaymiz, chunki komponentlar faqat tashqi koʻrinish bilan shugʻullansin.

```ts title="src/data.ts"
export const stats = [
  { label: "Oʻtilgan darslar", value: "4" },
  { label: "Mashgʻulot soatlari", value: "12" },
  { label: "Yechilgan masalalar", value: "27" },
];

export const lessons = [
  { title: "Nima uchun Tailwind", status: "Tayyor", date: "12 noy" },
  { title: "Joylashtirish va adaptivlik", status: "Jarayonda", date: "14 noy" },
  { title: "Tema va tokenlar", status: "Boshlanmagan", date: "—" },
];
```

2. `src/components/ProfileCard.tsx` ni yarating — profil kartasi. Fotosurat oʻrniga hozircha doiradagi inisiallar.

```tsx title="src/components/ProfileCard.tsx"
export default function ProfileCard() {
  return (
    <article className="flex items-center gap-4 rounded-xl bg-white p-5 shadow-sm">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-lg font-semibold text-emerald-700">
        AS
      </div>
      <div className="min-w-0">
        <h2 className="truncate text-lg font-semibold text-slate-900">Alina Smirnova</h2>
        <p className="text-sm text-slate-500">«Frontend-kuz» guruhi</p>
      </div>
    </article>
  );
}
```

3. `src/components/StatCard.tsx` ni yarating. Qiymatlar proplar orqali keladi, shuning uchun bitta komponent istalgan raqamni koʻrsatadi.

```tsx title="src/components/StatCard.tsx"
type StatCardProps = {
  label: string;
  value: string;
};

export default function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-slate-900">{value}</p>
    </div>
  );
}
```

4. `src/components/LessonsTable.tsx` ni yarating. `overflow-x-auto` li oʻrovchi element tor ekranda jadvalga gorizontal aylantirish beradi, `last:border-0` esa oxirgi qator ostidagi chiziqni olib tashlaydi.

```tsx title="src/components/LessonsTable.tsx"
import { lessons } from "../data";

export default function LessonsTable() {
  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 text-slate-500">
          <tr>
            <th className="px-4 py-3 font-medium">Dars</th>
            <th className="px-4 py-3 font-medium">Holat</th>
            <th className="px-4 py-3 font-medium">Sana</th>
          </tr>
        </thead>
        <tbody>
          {lessons.map((lesson) => (
            <tr key={lesson.title} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
              <td className="px-4 py-3 text-slate-900">{lesson.title}</td>
              <td className="px-4 py-3">{lesson.status}</td>
              <td className="px-4 py-3 text-slate-500">{lesson.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

5. Yuqori qismni `src/components/Header.tsx` ga chiqaring — keyingi darsda u yerga tema almashtirgichi qoʻshiladi.

```tsx title="src/components/Header.tsx"
export default function Header() {
  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-2xl font-bold text-slate-900">Shaxsiy kabinet</h1>
      <button
        type="button"
        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
      >
        Chiqish
      </button>
    </header>
  );
}
```

6. Hammasini `src/App.tsx` da yigʻing. Toʻrtburchak qavslar ichidagi `lg:grid-cols-[280px_1fr]` qiymati — bu «ihtiyoriy qiymat»: chapda qatʼiy 280 px, oʻngda qolgan hammasi.

```tsx title="src/App.tsx"
import Header from "./components/Header";
import LessonsTable from "./components/LessonsTable";
import ProfileCard from "./components/ProfileCard";
import StatCard from "./components/StatCard";
import { stats } from "./data";

export default function App() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl bg-slate-100 p-4 sm:p-6 lg:p-8">
      <Header />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
        <ProfileCard />
        <div className="space-y-6">
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <StatCard key={stat.label} label={stat.label} value={stat.value} />
            ))}
          </section>
          <LessonsTable />
        </div>
      </div>
    </main>
  );
}
```

7. `npm run dev` ni ishga tushiring va oynani sekin toraytiring. 1024 px dan keng boʻlganda profil chapda turadi, planshetda statistika kartalari uch ustun bilan ketadi, telefonda hammasi bitta ustunga yigʻiladi.

:::task Mashq qiling
`stats` massiviga toʻrtinchi yozuvni qoʻshing va 1280 px dan boshlab qatorda toʻrtta karta boʻlishini qiling. Soʻng dasturchi vositalarini oching, qurilma rejimini yoqing va 360, 768 va 1440 px kenglikni tekshiring.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men `gap` ning `space-y` dan nimasi bilan farq qilishini va qaysi birini qachon qoʻllashni tushuntira olaman
- [ ] Men toʻrtta breakpointni yod bilaman va yondashuv nega mobile-first deb atalishini tushunaman
- [ ] Men yuqori qism, profil, uchta karta va jadvaldan iborat kabinet yigʻdim
- [ ] Mening sahifam telefonda gorizontal aylantirishsiz bitta ustunga qayta quriladi
