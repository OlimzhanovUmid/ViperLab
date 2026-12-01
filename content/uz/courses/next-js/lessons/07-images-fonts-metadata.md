---
title: "Rasmlar, shriftlar va metadata"
duration: 45
summary: "«Eslatmalar»ga next/image orqali rasm, next/font orqali kirill yozuvli shrift va metadata hamda generateMetadata orqali sahifa sarlavhalarini qoʻshamiz."
tags: [next, image, font, metadata]
resources:
  - type: docs
    title: "Rasmlar"
    url: "https://nextjs.org/docs/app/getting-started/images"
    lang: en
    note: "Local images va Remote images boʻlimlari: width va height nima uchun kerak va chet serverni qanday ruxsat beriladi."
  - type: docs
    title: "Shriftlar"
    url: "https://nextjs.org/docs/app/getting-started/fonts"
    lang: en
    note: "Google fonts va Local fonts misollari: shriftni ulash va uni ildiz maketida qoʻllash."
  - type: docs
    title: "Metadata va OG-rasmlar"
    url: "https://nextjs.org/docs/app/getting-started/metadata-and-og-images"
    lang: en
    note: "Static metadata, Generated metadata va Favicons boʻlimlari: metadata obyekti, generateMetadata funksiyasi va ikonka fayllari."
  - type: docs
    title: "generateMetadata: qoʻllanma"
    url: "https://nextjs.org/docs/app/api-reference/functions/generate-metadata"
    lang: en
    note: "%s shabloni bilan title maydoni — har bir sahifa sarlavhasiga sayt nomini qanday qoʻshish."
---

«Eslatmalar» allaqachon asosiy ishni qiladi, lekin qoʻlyozmadek koʻrinadi: rasmsiz, andoza shrifti bilan, brauzerning har bir varagʻida esa bir xil sarlavha. Foydalanuvchi ilova haqida birinchi ekranga qarab hukm chiqaradi, qidiruv tizimlari va messenjerlar — sahifa sarlavhasi va taʼrifiga qarab. Bu darsda «Eslatmalar»ga `next/image` orqali rasm qoʻshamiz, `next/font` orqali kirill yozuvli shrift ulaymiz va sahifa sarlavhalarini belgilaymiz.

## Nazariya

### Rasmlar: next/image

Oddiy `<img>` fayl yuklab olinmaguncha oʻz oʻlchamini bilmaydi, shuning uchun uning ostidagi matn yuklash paytida sakraydi. Bundan tashqari, u telefonga rasmni dastlabki oʻlchamda beradi — koʻpincha kerakligidan bir necha barobar kattaroq.

`next/image`dan `Image` komponenti ikkala muammoni ham hal qiladi. `width` va `height` atributlari nisbatlarni belgilaydi: rasm uchun joy oldindan ajratiladi va hech narsa sakramaydi. Faylni esa Next.js zamonaviy formatda va qurilma ekraniga mos oʻlchamda beradi. Brauzer oynasi chegarasidan tashqaridagi rasmlar faqat foydalanuvchi ulargacha yetib borganda yuklanadi.

```tsx
import Image from "next/image";

<Image
  src="/cover.jpg"
  alt="Stolda daftar va ruchkalar"
  width={800}
  height={400}
/>
```

`src` — manzil: `public` papkasidagi fayl nomi yoki internetdagi havola. `alt` — rasm taʼrifi, uni har doim koʻrsatish kerak. Agar faylni komponentga import qilsangiz, `import cover from "./cover.jpg"`, oʻlchamlarni Next.js undan oʻzi oladi.

Chet serverdagi rasmni Next.js oʻz optimizatoridan oʻtkazadi: yuklab oladi, kichraytiradi va yangi oʻlchamda beradi. Hech kim serveringiz orqali oʻzboshimchalik bilan narsalarni yuritmasligi uchun ruxsat etilgan manzillar `next.config.ts`dagi `remotePatterns`da sanab oʻtiladi.

```ts title="next.config.ts"
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "s3.amazonaws.com",
      },
    ],
  },
};

export default nextConfig;
```

Roʻyxatda yoʻq serverdagi rasmni `Image` koʻrsatmaydi.

### Shriftlar: next/font

Google Fonts shrifti odatda `<link>` tegi bilan ulanadi — va sahifa chet server javobini kutadi, matn esa shu vaqt ichida siljiydi. `next/font` moduli boshqacha ishlaydi: build paytida u shrift faylini yuklab olib loyihada saqlaydi. Brauzer shriftni sizning serveringizdan oladi, u yuklanmaguncha Next.js zaxira shriftni shunday koʻrsatadiki, matn sakramaydi.

Google Fonts shrifti shunday ulanadi:

```tsx
import { Roboto } from "next/font/google";

const roboto = Roboto({
  weight: ["400", "700"],
  subsets: ["latin", "cyrillic"],
});
```

`subsets` — belgilar toʻplamlari: ruscha matn uchun `cyrillic` kerak. `weight` — shrift qalinliklari: variativ shriftlarda uni koʻrsatmaslik mumkin, qolganlarida esa majburiy. Tayyor shriftni klass orqali qoʻllashadi: ildiz maketidagi `<html>` tegida `className={roboto.className}` — va u butun ilovaga taʼsir qiladi.

Oʻz shrift faylingizni `next/font/local` orqali ulaysiz. Yoʻl funksiya chaqirilgan fayldan hisoblanadi, faylni oʻzi esa loyihada istalgan joyda, masalan `app/fonts`da saqlash mumkin.

```tsx
import localFont from "next/font/local";

const myFont = localFont({
  src: "./fonts/my-font.woff2",
});
```

:::tip Maslahat
`next/font/google` fayllarni build paytida yuklab oladi, shuning uchun unga Google Fonts ga kirish kerak. Kirish boʻlmasa, `next/font/local` va qoʻlda yuklab olingan shrift faylini oling.
:::

### Metadata: sarlavha va taʼrif

Varagʻ sarlavhasi, qidiruv tizimi uchun taʼrif va messenjerlar uchun karta `metadata` obyekti bilan tasvirlanadi. Uni `layout.tsx` yoki `page.tsx`dan — faqat server komponentlaridan — eksport qiladi. Next.js obyektni oʻzi `<head>` ichidagi teglarga aylantiradi.

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Eslatmalar",
    template: "%s | Eslatmalar",
  },
  description: "Shaxsiy eslatmalar: roʻyxatlar, gʻoyalar va reminderlar",
};
```

`default` — oʻz sarlavhasini belgilamagan sahifalar uchun sarlavha. `template` shabloni ichki sahifalarning sarlavhalarini toʻldiradi: `%s` ularning nomiga almashtiriladi, sahifaga esa `title: "Roʻyxat"` deb yozish kifoya.

Sarlavha maʼlumotlarga bogʻliq boʻlsa, obyekt oʻrniga `generateMetadata` funksiyasini eksport qiladi — uni biz eslatma sahifasi uchun yozamiz. Favicon va ijtimoiy tarmoqlar uchun rasmni fayllar orqali belgilaydi: `app/favicon.ico` va `app/opengraph-image.jpg`.

:::note Eslab qoling
Rasm uchun real oʻlchamlarni koʻrsating, ruscha matnli shrift uchun `cyrillic` toʻplami kerak, `metadata` va `generateMetadata` esa faqat server komponentlarida ishlaydi.
:::

## Amaliyot

1. Shriftni ulang. `app/layout.tsx` mazmunini almashtiring. `import "./globals.css"` qatorini olib tashlamang: u loyiha uslublarini ulaydi.

```tsx title="app/layout.tsx"
import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  weight: ["400", "700"],
  subsets: ["latin", "cyrillic"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz" className={roboto.className}>
      <body>{children}</body>
    </html>
  );
}
```

2. Rasm qoʻshing. Taxminan 800 piksel kenglikdagi fotosuratni `public/cover.jpg` sifatida saqlang va uning oʻlchamlarini aniqlang — ular fayl xususiyatlarida yozilgan. `app/notes/page.tsx`ni almashtiring, `800` va `400` oʻrniga oʻz oʻlchamlaringizni qoʻying:

```tsx title="app/notes/page.tsx"
import Image from "next/image";
import type { Metadata } from "next";
import { getNotes } from "./data";
import { NotesSearch } from "./notes-search";

export const metadata: Metadata = {
  title: "Roʻyxat",
  description: "Barcha eslatmalar bir joyda",
};

export default async function NotesPage() {
  const notes = await getNotes();

  return (
    <main>
      <Image
        src="/cover.jpg"
        alt="Stolda daftar va ruchkalar"
        width={800}
        height={400}
      />
      <h1>Barcha eslatmalar</h1>
      <NotesSearch notes={notes} />
    </main>
  );
}
```

3. Umumiy sarlavhani belgilang. Importni `app/layout.tsx`da qolgan importlar bilan birga qoʻying, obyektni — shriftni ulash qatorlaridan keyin:

```tsx title="app/layout.tsx"
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Eslatmalar",
    template: "%s | Eslatmalar",
  },
  description: "Shaxsiy eslatmalar: roʻyxatlar, gʻoyalar va reminderlar",
};
```

`/notes`ni oching: varagʻ «Roʻyxat | Eslatmalar» deb ataladi, rasm esa yuklanishidan oldin oʻz joyini egallaydi.

4. Eslatma sahifasi uchun metadata yozing. `app/notes/[id]/page.tsx`da importlar roʻyxatiga `import type { Metadata } from "next";` qatorini qoʻshing, importlardan keyin esa funksiyani:

```tsx title="app/notes/[id]/page.tsx"
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const note = await getNote(id);

  return {
    title: note?.title ?? "Eslatma topilmadi",
    description: note?.text ?? "Bunday eslatma yoʻq",
  };
}
```

Istalgan eslatmani oching: uning sarlavhasi endi varagʻ nomida. Eslatma maʼlumotlari bu yerda qayta soʻraladi — ortiqcha soʻrov qilmaslik haqida dars materiallaridagi «Metadata» sahifasida soʻz boradi.

5. Sahifa kodini tekshiring: Ctrl+U (macOSda — Cmd+Option+U). `<head>` ichida `<title>` va `<meta name="description">` teglari bor.

:::task Mashq qiling
`/notes/new` sahifasiga sarlavha belgilang: `export const metadata: Metadata = { title: "Yangi eslatma" };`. Varagʻ «Yangi eslatma | Eslatmalar»ni koʻrsatadi — shablon ishladi.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men `Image`ga `width` va `height` nima uchun kerakligini va Next.js rasmni koʻrsatishdan oldin unga nima qilishini tushuntiraman
- [ ] Men `next/font/google` orqali `cyrillic` toʻplami bilan shrift ulayman va uni butun ilovada qoʻllayman
- [ ] Men chet serverdagi rasmlarga `next.config.ts`dagi `remotePatterns` orqali ruxsat beraman
- [ ] Men `export const metadata` va `%s` shabloni orqali sahifa sarlavhasi va taʼrifini belgilayman
- [ ] Men eslatma sahifasi uchun `generateMetadata` yozaman va unda `params`ni kutaman
