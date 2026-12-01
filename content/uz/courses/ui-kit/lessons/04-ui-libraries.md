---
title: "UI kutubxonalar: tayyor yechim, bogʻliqlik narxi va MUI, Chakra, shadcn/ui sharhi"
duration: 30
summary: "Komponentlar toʻplami nimalardan iborat, hajmi va qoʻllab-quvvatlashda qancha turadi hamda Material UI, Chakra UI va shadcn/ui bir-biridan nimasi bilan farq qilishini bilib olasiz."
tags: [ui-kit, react, komponentlar, tanlov]
resources:
  - type: docs
    title: "Material UI dan foydalanish"
    url: https://mui.com/material-ui/getting-started/usage/
    lang: en
    note: "Ulashning minimal misoli va komponentlarni toʻgʻridan-toʻgʻri import qilish"
  - type: docs
    title: "Chakra UI ni oʻrnatish"
    url: https://chakra-ui.com/docs/get-started/installation
    lang: en
    note: "Qaysi paketlar oʻrnatiladi va ilova ildizida ChakraProvider nima uchun kerak"
  - type: docs
    title: "shadcn/ui ga kirish"
    url: https://ui.shadcn.com/docs
    lang: en
    note: "Birinchi boʻlimlar: bu nega kutubxona deb atalmasligi va komponentlar kodi loyihaga qanday tushishi"
  - type: docs
    title: "Radix primitivlariga kirish"
    url: https://www.radix-ui.com/primitives/docs/overview/introduction
    lang: en
    note: "Uslubsiz qulay primitivlar nima va qanday ishni oʻz zimmalariga olishlari"
---

Tailwind maket yigʻishni tezlashtiradi, lekin tugma, dialog yoki jadvalni baribir qoʻl bilan yigʻishga toʻgʻri keladi — va fokus, klaviatura va qulay foydalanish atributlarini oʻzingiz eslab turishga. UI kutubxonalar tayyor yechimni taklif qiladi. Bu darsda siz ular nima berishini, buning uchun qancha soʻrashini va uchta mashhur toʻplam bir-biridan nimasi bilan farq qilishini bilib olasiz.

## Nazariya

### Toʻplamning ichida nima bor

UI-kit — bu faqat «chiroyli tugmalar» emas. Odatda unda toʻrt qavat bor. Komponentlarning oʻzlari tayyor xulqga ega: dialog Escape bilan yopiladi, fokusni ushlaydi va uni tugmaga qaytaradi, jadval kursorni ustiga olib kelishga javob beradi. Tema — ranglar, shriftlar va boʻshliqlar uchun tokenlar toʻplami. Brauzerlar xulqini tenglashtiruvchi bazaviy uslublar. Va misollar bilan hujjatlashtirish.

Dialogni olaylik: Tailwindda uni oʻzingiz yozishga toʻgʻri keladi — overlay, joylashtirish, fokus tuzogʻi, aylantirishni bloklash. Komponentlar toʻplamida esa bu bir nechta qismli bitta qator.

### Bogʻliqlik narxi

Tayyor yechim bepul boʻlmaydi va gap pul haqida emas. Toʻplam buildga kilobaytlar qoʻshadi — baʼzida butun kodingizdan koʻproq. Siz uning APIsini oʻrganasiz: proplar nomlari har bir kutubxonada oʻziga xos. Yangilanishlar maketni buzishi mumkin. Va tema oʻzgartirilmasa, ilova «hammaniki kabi» chiqadi.

:::note Eslab qoling
Kutubxona tejab qoladigan narsa tashqi koʻrinish emas — uni siz baribir yigʻasiz. U xulq va qulay foydalanishni tejab qoladi: fokus, klaviatura, skrinriderlar uchun atributlar. Aynan shu ish eng zerikarli va aynan shuning uchun build hajmi bilan toʻlashga arziydi.
:::

### Uchta toʻplam bilan tanishuv

Material UI — eng katta toʻplam: Googlening Material Design ruhidagi ellikdan ortiq komponent. Hammasi tema obyekti orqali temalanadi, uslublar esa Emotion kutubxonasi yordamida JavaScriptda yoziladi. Admin panellar uchun juda mos, lekin sozlamasiz «Googledagidek» koʻrinadi.

Chakra UI — biroz kichikroq va neytralroq toʻplam. Uning oʻziga xosligi — style props: boʻshliqlar, ranglar va oʻlchamlar toʻgʻridan-toʻgʻri JSXda belgilanadi (`<Box p="4" bg="bg.subtle" rounded="md">`). Agar siz allaqachon utilit klasslarga oʻrganib qolgan boʻlsangiz, tez oʻzlashtiriladi.

shadcn/ui — odatdagi maʼnoda umuman kutubxona emas. Uning buyruqlari komponentlarning manba kodini loyihangizning `src/components/ui` papkasiga nusxalaydi. Tashqarida — Tailwind, ichida — Radix UI qulaylik primitivlari. Kod sizning: xohlagancha tuzating.

Xuddi shu bitta tugma uch toʻplamda shunday koʻrinadi:

```tsx title="Xuddi shu tugma uch toʻplamda"
import Button from "@mui/material/Button";
import { Button as ChakraButton } from "@chakra-ui/react";
import { Button as ShadcnButton } from "@/components/ui/button";

<Button variant="contained" color="secondary">Kirish</Button>
<ChakraButton colorPalette="teal" variant="solid">Kirish</ChakraButton>
<ShadcnButton variant="outline">Kirish</ShadcnButton>
```

### Tayyor yechimni qachon olish kerak

Toʻplamni oling, agar loyihada koʻp formalar, jadvallar, dialoglar va dropdownlar boʻlsa — yaʼni xulq noyob koʻrinishdan muhimroq boʻlgan interfeyslar. Olmang, agar sizda muallif dizaynli landing sahifa boʻlsa yoki ikkita tugma va karta kerak boʻlsa: oʻrganish va hajm narxi oʻzini oqlamaydi.

:::definition Atama
UI-kit (komponentlar toʻplami) — umumiy tema va bazaviy uslublar bilan tayyor interfeys elementlari kutubxonasi. Siz nima koʻrsatishni tavsiflaysiz, koʻrinish va xulqni esa kutubxona oʻz zimmasiga oladi.
:::

### Toʻplamlar nega aralashtirilmaydi

Texnik jihatdan loyihaga Material UI va Chakra UI ni bir vaqtda oʻrnatishga hech narsa toʻsqinlik qilmaydi. Amalda ularning tokenlari, uslublarni qayta oʻrnatishlari va tipografiyani tushunishlari har xil — ular bir-biri bilan bahslasha boshlaydi. Bitta loyiha — bitta toʻplam.

:::warning Ehtiyot boʻling
«Bittasidan tugma, boshqasidan dialog olaman» deyish deyarli doim soatlab debug qilish bilan tugaydi. Agar boshqa toʻplamning komponenti juda kerak boʻlsa — uning tashqi koʻrinishini oʻz toʻplamingizga koʻchiring, ikkinchi kutubxonani ulamang.
:::

## Amaliyot

Etalonni yigʻamiz — toza Tailwindda uch variantli tugma. Keyingi uch darsda siz unga toʻplamlardagi tugmalarni solishtirasiz: kod hajmi, sarflanadigan mehnat va qancha tushuntirish kerakligi boʻyicha.

1. `cabinet` loyihasida `npm run build` buyrugʻini ishga tushiring va `dist/assets` papkasidagi fayllar hajmini yozib oling — bu bazaviy nuqta, undan biz toʻplamlardagi kabinet variantlarini solishtiramiz.

2. `src/components/Button.tsx` ni yarating. Variantlar toʻliq klass nomlari bilan obyektda yotadi, shuning uchun Tailwind ularni topadi.

```tsx title="src/components/Button.tsx"
import type { ReactNode } from "react";

type ButtonProps = {
  variant?: "primary" | "secondary" | "danger";
  children: ReactNode;
};

const variants = {
  primary: "bg-brand-500 text-white hover:bg-brand-600 focus-visible:outline-brand-500",
  secondary: "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100",
  danger: "bg-red-600 text-white hover:bg-red-700 focus-visible:outline-red-600",
};

export default function Button({ variant = "primary", children }: ButtonProps) {
  return (
    <button
      type="button"
      className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${variants[variant]}`}
    >
      {children}
    </button>
  );
}
```

3. `src/components/Header.tsx` ni almashtiring: chiqish tugmasi endi bizning komponentimiz, yonida esa solishtirish uchun ikkinchi variant.

```tsx title="src/components/Header.tsx"
import Button from "./Button";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Shaxsiy kabinet</h1>
      <div className="flex flex-wrap items-center gap-2">
        <ThemeToggle />
        <Button variant="secondary">Qoralama</Button>
        <Button>Chiqish</Button>
      </div>
    </header>
  );
}
```

4. `npm run dev` ni ishga tushiring, Tab ni bir necha marta bosing va ikkala tugmada ham koʻrinadigan fokus konturi paydo boʻlishiga ishonch hosil qiling.

## Oʻz-oʻzini tekshirish

- [ ] Men UI-kit qaysi toʻrt qavatdan iboratligini va aynan qaysi ishda vaqt tejashini tushuntira olaman
- [ ] Men komponentlar toʻplami loyihaga zarar yetkazishi mumkin boʻlgan uchta sababni bilaman
- [ ] Men shadcn/ui ning Material UI va Chakra UI dan asosiy farqini aytib bera olaman
- [ ] Men Tailwindda etalon tugmani yigʻdim va bazaviy build hajmini yozib oldim
