---
title: "shadcn/ui: nega bu kutubxona emas, CLI orqali oʻrnatish va komponentning tuzilishi"
duration: 45
summary: "shadcn/ui ni CLI orqali ulaysiz, tugma manba kodini tarkibiy qismlarga ajratib koʻrasiz va CSS oʻzgaruvchilari orqali kabinet temasini oʻzgartirasiz."
tags: [shadcn, tailwind, radix, cli]
resources:
  - type: docs
    title: "Viteda shadcn/ui ni oʻrnatish"
    url: https://ui.shadcn.com/docs/installation/vite
    lang: en
    note: "Vite loyihasiga qadam-baqadam oʻrnatish: @ aliasi, init buyrugʻi va birinchi komponent"
  - type: docs
    title: "shadcn komandalar qatori interfeysi"
    url: https://ui.shadcn.com/docs/cli
    lang: en
    note: "init va add buyruqlari va ularning flaglari"
  - type: docs
    title: "Button komponenti"
    url: https://ui.shadcn.com/docs/components/button
    lang: en
    note: "Tugma variantlari va oʻlchamlari, sahifa oxirida esa — uning manba kodi"
  - type: docs
    title: "shadcn/ui dagi temalar"
    url: https://ui.shadcn.com/docs/theming
    lang: en
    note: "Ranglar qanday qilib :root va .dark ichida oʻzgaruvchilar bilan berilgan va ularni oʻzgartirsangiz nima boʻlishi"
---

Uchinchi toʻplam boshqacha ishlaydi: shadcn/ui tayyor kutubxona sifatida npm dan oʻrnatilmaydi. Uning buyruqlari komponentlarning manba kodini toʻgʻridan-toʻgʻri loyihangizga nusxalaydi. Bu darsda siz Tailwinddagi kabinetga CLI orqali shadcn/ui ni oʻrnatasiz, tugmaning manba kodiga qaraysiz va u nimalardan yigʻilganini koʻrasiz, soʻng esa temani oʻzgartirasiz.

## Nazariya

### Nega bu «kutubxona emas»

shadcn/ui da `dependencies` ga qoʻshadigan paketingiz yoʻq. Buning oʻrniga `add` buyrugʻi `src/components/ui` papkasiga oddiy `.tsx` fayllarni olib keladi — va ular sizniki. Tugmaga uchinchi variant kerakmi — uni toʻgʻridan-toʻgʻri faylga qoʻshib yozing, TypeScript yangi qiymatni darhol taklif qiladi.

Har bir komponentning tagida ikki qism bor. Radix UI primitivlari xulq-atvor va qulaylik uchun javob beradi: dialogdagi fokus, Escape bilan yopilish, skrinriderlar uchun atributlar. Tailwind klasslari tashqi koʻrinish uchun javob beradi. Natijada «xulq-atvor begona, koʻrinish oʻzimningiki» — va bularning barchasi sizning repozitoriyangizda yotadi.

### 1-qadam. Alias @

CLI fayllarni nusxalaydi va ularni qisqa `@/...` yoʻli orqali bir-biriga ulaydi. Uni ishga tushirishdan oldin yigʻuvchiga va TypeScriptga `@` — bu `src` papkasi ekanligini tushuntiring. Avval Node uchun turlarni oʻrnating, ular Vite konfiguratsiyasida kerak boʻladi:

```bash title="Terminal"
npm install -D @types/node
```

Keyin `compilerOptions` ga `baseUrl` va `paths` ni qoʻshing — ham `tsconfig.app.json`, ham ildizdagi `tsconfig.json` da:

```json title="tsconfig.app.json (fragment)"
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

Va xuddi shu — Vite uchun:

```ts title="vite.config.ts"
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
```

### 2-qadam. init va add

```bash title="Terminal"
npx shadcn@latest init
npx shadcn@latest add button card dialog input
```

`init` buyrugʻi bir nechta savol beradi (bazaviy rang, CSS oʻzgaruvchilardan foydalanish kerakmi) va temani tayyorlaydi. `add` buyrugʻi sanab oʻtilgan komponentlarni ularning bogʻliqliklari bilan birga yuklab oladi va kerakli paketlarni oʻrnatadi.

### Komponentning tuzilishi

`src/components/ui/button.tsx` faylini oching. U koʻringanidan qisqaroq: mana qisqartirilgan versiyasi.

```tsx title="src/components/ui/button.tsx (fragment)"
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        ghost: "hover:bg-accent hover:text-accent-foreground",
      },
      size: { default: "h-9 px-4 py-2", sm: "h-8 rounded-md px-3 text-xs", icon: "size-9" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}
```

Bu yerda uchta yangi narsa bor. `cva` (class-variance-authority) bazaviy va tanlangan variantlardan klasslar qatorini yigʻadi — aslida bu 4-darsda oʻz tugmangiz uchun yozgan xuddi shu `variants` obyekti. `cn` klasslarni yopishtiradi va ziddiyatlarni olib tashlaydi: agar siz `className="w-full"` uzatgan boʻlsangiz va bazaviy klasslarda `w-40` boʻlsa, sizniki qoladi. `Slot` `asChild` uzatilganda tugma klasslarini bola elementiga aralashtiradi — tugmadan havola shunday yasaladi.

```ts title="src/lib/utils.ts"
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

### Temalar — bu CSS oʻzgaruvchilar

Tugma klasslariga qarang: `bg-primary`, `text-primary-foreground`, `border-input`. Bular ranglar emas, `init` `src/index.css` ga yozgan oʻzgaruvchilarning nomlari.

```css title="src/index.css (fragment)"
:root {
  --radius: 0.625rem;
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --primary: #2f8f68;
  --primary-foreground: #ffffff;
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --primary: oklch(0.922 0 0);
  --primary-foreground: oklch(0.205 0 0);
}
```

`--primary` ni oʻzgartirsangiz — barcha tugmalar, havolalar va faol elementlar oʻzgaradi, chunki har bir komponent oʻzgaruvchiga murojaat qiladi. Qorongʻi rejim ham bu yerda allaqachon tayyor: `.dark` bloki xuddi shu oʻzgaruvchilarni qayta belgilaydi.

:::note Eslab qoling
Komponent kodi sizga tegishli. Yangi variant, boshqa radius, oʻz oʻlchamingiz — bularning barchasi `src/components/ui` dagi tahrir, begona kutubxona proplari bilan kurashish emas.
:::

:::warning Ehtiyot boʻling
`init` buyrugʻi `src/index.css` ni oʻzgartiradi: unga shadcn/ui oʻzgaruvchilarini va `@custom-variant dark` ning oʻz versiyasini qoʻshadi. Ishga tushirgandan keyin faylni oching: agar unda 3-darsdagi temalar qolmagan boʻlsa, oʻz tokenlaringizni fayl boshiga qaytaring. Asosiysi — faylda `dark` variantining ikkita taʼrifi qolmasligi kerak.
:::

## Amaliyot

1. `cabinet` loyihasiga qayting. `@types/node` ni oʻrnating, ikkala `tsconfig` va `vite.config.ts` ga alias qoʻshing — yuqoridagi kod.

2. `npx shadcn@latest init` buyrugʻini bajaring. Savollarga rozi boʻlib javob bering, bazaviy rangni istalganini tanlang.

3. `npx shadcn@latest add button card dialog input` buyrugʻini bajaring. `src/components/ui` papkasiga qarang — u yerda fayllar paydo boʻldi, `package.json` da esa — Radix, `cva`, `clsx` va `tailwind-merge` paketlari.

4. `Card` asosida `src/components/StatCard.tsx` faylini yarating. Tailwinddagidek yigʻing, faqat klasslarni tayyor elementlarga yozing.

```tsx title="src/components/StatCard.tsx"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type StatCardProps = {
  label: string;
  value: string;
};

export default function StatCard({ label, value }: StatCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-normal text-muted-foreground">{label}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-semibold">{value}</p>
      </CardContent>
    </Card>
  );
}
```

5. `src/components/Header.tsx` ni almashtiring: tugmalar endi shadcn/ui dan. Agar `rounded-card` klassi ishlashni toʻxtatgan boʻlsa — `init` `src/index.css` ni qayta yozgan — yoki `--radius-card` tokenini `@theme` blokiga qaytaring, yoki `ThemeToggle.tsx` da `rounded-card` ni `rounded-lg` ga almashtiring.

```tsx title="src/components/Header.tsx"
import ThemeToggle from "./ThemeToggle";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-2xl font-bold">Shaxsiy kabinet</h1>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Button variant="outline">Qoralama</Button>
        <Button>Chiqish</Button>
      </div>
    </header>
  );
}
```

6. `src/index.css` faylini oching va `:root` dagi `--primary` qiymatini `#2f8f68` ga, `--primary-foreground` ni esa `#ffffff` ga almashtiring. Saqlang.

7. `npm run dev` ni ishga tushiring: «Chiqish» tugmasi bitta ham komponent oʻzgartirilmasdan yashil boʻldi. Qorongʻi temaga oʻting — ranglar yana almashinadi, bu safar `.dark` blokidagi qiymatlar bilan.

8. Tugmaga yangi variant qoʻshing. `src/components/ui/button.tsx` faylida `variant` obyektiga `brand: "bg-teal-700 text-white hover:bg-teal-800"` qatorini qoʻshib yozing va undan foydalaning: `<Button variant="brand">Qoralama</Button>`. TypeScript qoʻshimcha sozlamalarsiz yangi qiymatni qabul qiladi.

## Oʻz-oʻzini tekshirish

- [ ] Men shadcn/ui nima uchun «kutubxona emas» deb atalishini va «komponent kodi sizniki» degani nima ekanligini tushuntira olaman
- [ ] Men shadcn/ui ni CLI orqali Vite loyihasiga oʻrnatdim va `@` aliasi nima uchun kerakligini bilaman
- [ ] Men tugmani qismlarga ajratib koʻrdim: `cva`, `cn`, `Slot`
- [ ] Men CSS oʻzgaruvchi orqali tema rangini oʻzgartirdim va oʻz tugma variantimni qoʻshdim
