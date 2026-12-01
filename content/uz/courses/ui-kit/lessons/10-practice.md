---
title: "Amaliyot: shaxsiy kabinet sahifasi Tailwind va tanlangan bitta toʻplamda"
duration: 45
summary: "Yakuniy shaxsiy kabinet sahifasini yigʻasiz — avval toza Tailwindda, soʻng Material UI, Chakra UI yoki shadcn/ui da — va ikkala variantni solishtirasiz."
tags: [tailwind, ui-kit, shaxsiy kabinet, amaliyot]
resources:
  - type: playground
    title: "Tailwind Play"
    url: https://play.tailwindcss.com/
    lang: en
    note: "Klasslarni loyihaga koʻchirishdan oldin ular bilan tez tajribalar"
  - type: docs
    title: "Hover, focus va boshqa holatlar"
    url: https://tailwindcss.com/docs/hover-focus-and-other-states
    lang: en
    note: "Tugmalar va jadval satrlari uchun hover:, focus-visible:, disabled: va group-hover: holatlari"
  - type: docs
    title: "Material UI dagi Grid komponenti"
    url: https://mui.com/material-ui/react-grid/
    lang: en
    note: "Agar Material UI ni tanlagan boʻlsangiz: yangi Grid @mui/material/Grid dan import qilinadi"
  - type: docs
    title: "shadcn/ui da qorongʻi rejim"
    url: https://ui.shadcn.com/docs/dark-mode
    lang: en
    note: "Agar shadcn/ui ni tanlagan boʻlsangiz: tayyor tema almashtirgichi"
---

Bu darsda kabinet tayyor sahifaga aylanadi: tema almashtirgichi va chiqishni tasdiqlash bilan yuqori qism, navigatsiyali yon panel, statistika va jadval. Siz uni toza Tailwindda yigʻasiz, soʻng uch toʻplamdan birida takrorlaysiz — va farqni solishtirish jadvalida emas, oʻz ishingizda koʻrasiz.

## Nazariya

### Sahifa rejasi

Sahifa besh blokdan iborat va barchasi allaqachon tanish: `Header`, `Sidebar`, `StatCard`, `LessonsTable` va chiqish dialogi. Yangi faqat bitta narsa — yon paneldagi navigatsiya va toza Tailwinddagi dialog.

### Navigatsiya

Havolalar roʻyxati — oddiy `nav`, `ul` va `a`. Joriy boʻlim `aria-current="page"` atributi bilan belgilanadi: u skrinriderlar uchun ham xizmat qiladi va u faol uslub uchun ham shart. Faol va oddiy havola uchun klasslarni `className` ichidagi shart tanlaydi.

:::note Eslab qoling
`aria-current="page"` atributi — bezak emas. Skrinrider «joriy sahifa» deb eʼlon qiladi va foydalanuvchi qayerda turganini tushunadi. Vizual faol uslub xuddi shu belgiga ilinadi, ikkita haqiqat manbai saqlanmasligi uchun.
:::

### Toza Tailwinddagi dialog

Kutubxonasiz dialogni tayyor `<dialog>` elementida qilish qulay. `showModal()` metodi uni sahifa ustida ochadi, aylantirishni bloklaydi va fokusni ushlaydi; Escape tugmasi oynani oʻzi yopadi, fokus esa tugmaga qaytadi. `::backdrop` pseudo-elementi — ostki qatlam, Tailwind uni `backdrop:` varianti bilan uslublantiradi.

### Xuddi shuni toʻplamda qanday yigʻish

| Kabinet bloki | Material UI | Chakra UI | shadcn/ui |
| --- | --- | --- | --- |
| Yuqori qism | `AppBar` va `Toolbar` | `display="flex"` li `Box` | Tailwind da `header` |
| Yon panel | `Box` va `List` | `Box` va `Stack` | Tailwind da `Card` |
| Profil kartasi | `Card`, `CardHeader`, `Avatar` | `Box` va `Avatar` | `Card` va `CardHeader` |
| Statistika kartasi | `Card` va `CardContent` | style props li `Box` | `Card` va `CardContent` |
| Darslar jadvali | `Table` va uning qismlari | `Table.Root` va uning qismlari | `Table` va uning qismlari |
| Chiqish dialogi | `Dialog` (boshqariladigan) | `Dialog.Root` | `Dialog` va `DialogTrigger` |

Maʼlumotlar va sahifa tuzilishi oʻzgarmaydi: faqat har bir blokning nima bilan chizilgani oʻzgaradi. Ikkala versiyani solishtirganda siz aynan vositalarni solishtirasiz, har xil maketlarni emas.

## Amaliyot

1. `cabinet` ni oching va `src/data.ts` faylini navigatsiya havolalari bilan toʻldiring.

```ts title="src/data.ts (qoʻshimcha)"
export const navLinks = [
  { label: "Mening kurslarim", href: "#", current: true },
  { label: "Dars jadvali", href: "#", current: false },
  { label: "Yutuqlar", href: "#", current: false },
  { label: "Sozlamalar", href: "#", current: false },
];
```

2. `src/components/Sidebar.tsx` faylini yarating: tepada profil kartasi, ostida — boʻlimlar roʻyxati. Faol havola maʼlumotlardagi `current` orqali aniqlanadi.

```tsx title="src/components/Sidebar.tsx"
import ProfileCard from "./ProfileCard";
import { navLinks } from "../data";

export default function Sidebar() {
  return (
    <aside className="space-y-6">
      <ProfileCard />
      <nav aria-label="Kabinet boʻlimlari">
        <ul className="space-y-1">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                aria-current={link.current ? "page" : undefined}
                className={`block rounded-lg px-4 py-2 text-sm font-medium ${
                  link.current
                    ? "bg-brand-100 text-brand-700 dark:bg-brand-900 dark:text-brand-100"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
```

3. `src/components/Button.tsx` ni yangilang: komponent tugmaning istalgan atributlarini — `onClick`, `disabled` va qolganlarini — qabul qiladi va ularni `...props` orqali uzoqroqqa uzatadi.

```tsx title="src/components/Button.tsx"
import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger";
};

const variants = {
  primary: "bg-brand-500 text-white hover:bg-brand-600 focus-visible:outline-brand-500",
  secondary: "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100",
  danger: "bg-red-600 text-white hover:bg-red-700 focus-visible:outline-red-600",
};

export default function Button({ variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${variants[variant]}`}
      {...props}
    />
  );
}
```

4. `src/components/LogoutDialog.tsx` faylini yarating: tugma tayyor `<dialog>` ni ochadi, ichidagi ikkala tugma uni yopadi. `m-auto` klassi oynani markazlashtiradi, `p-0` standart boʻshliqni olib tashlaydi.

```tsx title="src/components/LogoutDialog.tsx"
import { useRef } from "react";
import Button from "./Button";

export default function LogoutDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <>
      <Button onClick={() => dialogRef.current?.showModal()}>Chiqish</Button>
      <dialog
        ref={dialogRef}
        className="m-auto w-80 rounded-card bg-white p-0 text-slate-900 shadow-card backdrop:bg-slate-900/50 dark:bg-slate-900 dark:text-slate-100"
      >
        <div className="p-6">
          <h2 className="text-lg font-semibold">Kabinetdan chiqasizmi?</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Progress saqlanadi.</p>
          <div className="mt-4 flex justify-end gap-2">
            <Button variant="secondary" onClick={close}>Bekor qilish</Button>
            <Button onClick={close}>Chiqish</Button>
          </div>
        </div>
      </dialog>
    </>
  );
}
```

5. `src/components/Header.tsx` ni soddalashtiring: chiqish tugmasi dialogga koʻchdi, sarlavha va tema almashtirgichi qoldi.

```tsx title="src/components/Header.tsx"
import LogoutDialog from "./LogoutDialog";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Shaxsiy kabinet</h1>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <LogoutDialog />
      </div>
    </header>
  );
}
```

6. Sahifani `src/App.tsx` da yigʻing: yolgʻiz profil kartasi oʻrnida endi butun yon panel.

```tsx title="src/App.tsx"
import Header from "./components/Header";
import LessonsTable from "./components/LessonsTable";
import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import { stats } from "./data";

export default function App() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl bg-slate-100 p-4 sm:p-6 lg:p-8 dark:bg-slate-950">
      <Header />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
        <Sidebar />
        <div className="space-y-6">
          <section aria-label="Statistika" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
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

7. `npm run dev` ni ishga tushiring va uchta narsani tekshiring: telefonda panel yonida emas, tepada turadi, dialog Escape bilan yopiladi va fokusni «Chiqish» ga qaytaradi, qorongʻi tema dialog ham dahil barcha sirtlarni qayta ranglaydi.

8. Endi bitta toʻplamni tanlang va uning loyihasini oching: `cabinet-mui`, `cabinet-chakra` yoki shadcn/ui li `cabinet`. Nazariyadagi jadval boʻyicha xuddi shu sahifani yigʻing, maʼlumotlarni xuddi shulardan oling.

9. Natijalarni solishtiring: ikkala versiyani yonma-yon oching. Bloklar tartibi, telefonda qayta qurilish, dialog va tema almashtirgichi xulq-atvori mos keladimi? Farqlarni yozib oling — ular uy vazifasida asqotadi.

:::tip Maslahat
Versiyalarni ajralmas qilishga urinmang: har bir vositaning oʻz xarakteri bor va solishtirishning mohiyati shunda. Muhimi — tuzilma, maʼlumotlar va xulq-atvor mos kelishi.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men toza Tailwindda kabinet yigʻdim: yuqori qism, navigatsiyali panel, statistika, jadval va dialog
- [ ] Mening `<dialog>` dagi dialogim Escape bilan yopiladi va fokusni qaytaradi
- [ ] Men sahifani toʻplamlardan birida takrorladim va jarayondagi uchta farqni aytishim mumkin
- [ ] Ikkala versiya ham telefonda qayta quriladi va qorongʻi temada ishlaydi
