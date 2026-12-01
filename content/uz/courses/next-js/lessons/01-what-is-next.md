---
title: "Next.js nima va u nima uchun kerak"
duration: 30
summary: "React ilovasiga server nima uchun kerakligi va Next.js sahifalarni qanday render qilishini tushunib olamiz, soʻng create-next-app orqali «Eslatmalar» loyihasini yaratamiz va ishga tushiramiz."
tags: [next, render-qilish, app-router, create-next-app]
resources:
  - type: docs
    title: "Oʻrnatish: create-next-app orqali loyiha yaratamiz"
    url: "https://nextjs.org/docs/app/getting-started/installation"
    lang: en
    note: "Tezkor boshlash va development serveri haqidagi boʻlim. Oʻrnatuvchi qanday savollar berishi — Create with the CLI blokida."
  - type: docs
    title: "Loyiha tuzilmasi"
    url: "https://nextjs.org/docs/app/getting-started/project-structure"
    lang: en
    note: "Top-level folders, Routing Files va Nested routes jadvallari: har bir papka va fayl nima uchun javob beradi."
  - type: tutorial
    title: "Next.js Learn: interaktiv kurs"
    url: "https://nextjs.org/learn"
    lang: en
    note: "Freymvork mualliflari bilan xuddi shu yoʻl. Oʻrnatish va birinchi sahifalar haqidagi boblardan boshlang."
---

Bu kursgacha sizning React ilovalaringiz bitta HTML faylda turardi: brauzer kodni yuklab olardi, maʼlumotlarni soʻrardi va faqat shundan soʻng sahifani chizardi. Bir sahifali ilovalar shunday ishlaydi va bu dasturchi uchun qulay. Next.js — React uchun freymvork: u sahifalarni serverda render qiladi va marshrutlar, maʼlumotlar va buildni oʻz zimmasiga oladi. Bu darsda buning nima uchun kerakligini tushunib olamiz va butun kursni oʻtish uchun «Eslatmalar» loyihasini yaratamiz.

## Nazariya

### React ilovasiga server nima uchun kerak

Bir sahifali ilovaning (SPA) uchta zaif tomoni bor:

- birinchi ekran faqat JavaScript va maʼlumotlar yuklangandan keyin paydo boʻladi;
- `/notes/5` kabi manzil sahifa yangilanganda faqat server alohida sozlanganda ishlaydi;
- qidiruv roboti matnni koʻrishidan oldin sizning kodingizni bajarishi kerak.

Next.js sahifani serverda render qiladi. Foydalanuvchi `/notes` ni soʻraydi, server HTMLni yigʻadi va yuboradi: matn darhol, JavaScript yuklanishidan ham oldin koʻrinadi. Havolalar orasidagi oʻtishlar esa SPAdagidek qayta yuklanishsiz amalga oshadi.

### Serverda render qilishning ikki turi

- Oldindan render qilish (prerendering). Sahifa oldindan tayyorlanadi: build paytida yoki kesh yangilanganda. Natija saqlanadi va barcha tashrif buyuruvchilarga beriladi.
- Dinamik render qilish. Sahifa soʻrovga javoban serverda yigʻiladi. Aniq soʻrovga bogʻliq boʻlgan hamma narsa shunday render qilinadi: `/notes/5` manzilidagi eslatma sahifasi, savatcha, profil.

Qaysi turi qoʻllanishini Next.js sahifa kodi boʻyicha aniqlaydi. Natija ikkala holatda ham bir xil: brauzer tayyor HTML oladi.

### App Router: manzillarni fayllar belgilaydi

Next.jsda manzillarni koddagi roʻyxat emas, fayl tizimi belgilaydi. Bunday yondashuv fayl tizimiga asoslangan marshrutlash deb ataladi. Biz App Router bilan ishlaymiz — unda marshrutlar `app` papkasida joylashadi:

- papka — manzilning bir qismi;
- papkadagi `page.tsx` fayli — shu manzildagi sahifa;
- `layout.tsx` fayli — shu papka va ichki papkalardagi sahifalar uchun umumiy qobiq.

`app/notes` papkasi `page.tsx` fayli bilan `/notes` manzilida ochiladi. Next.jsda yana eskiroq tizim ham bor — `pages` papkali Pages Router, — lekin yangi loyihalarda standart holatda App Router tanlanadi va butun kursimiz shu haqda.

### create-next-app va birinchi ishga tushirish

Loyihani create-next-app buyrugʻi yaratadi. Unga Node.js 20.9 yoki yangiroq versiya kerak.

```bash title="Terminal"
npx create-next-app@latest notes --yes
```

`--yes` bayrogʻi: savol berma, tavsiya etilgan sozlamalarni ol degani. Ularga TypeScript, ESLint, Tailwind CSS va App Router kiradi; `src/` papkasi boʻlmaydi, import taxallusi esa `@/*` boʻladi. Bundler — Turbopack, Next.jsda u ham development, ham build uchun standart holatda ishlaydi.

Bogʻliqliklar oʻrnatilgach, development serverini ishga tushiring.

```bash title="Terminal"
cd notes
npm run dev
```

Server `http://localhost:3000` manzilida ishga tushadi va fayllarni kuzatadi: sahifani saqladingizmi — brauzer oʻzi yangilanadi.

### Loyihada nimalar bor

```txt title="Loyihaning asosiy fayllari"
notes/
├── app/
│   ├── layout.tsx
│   └── page.tsx
├── public/
├── next.config.ts
├── package.json
└── tsconfig.json
```

- `app/` — ilovaning barcha marshrutlari. Koʻpincha aynan shu yerda ishlaymiz.
- `app/layout.tsx` — ildiz maket (layout): barcha sahifalar uchun umumiy `<html>` va `<body>` teglari.
- `app/page.tsx` — `/` manzilidagi asosiy sahifa.
- `public/` — statik fayllar: rasmlar, shriftlar.
- `next.config.ts` — Next.js sozlamalari.
- `package.json` — loyihaning bogʻliqliklari va buyruqlari.

`package.json` faylida uchta asosiy buyruq bor.

```json title="package.json"
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  }
}
```

`dev` development serverini ishga tushiradi, `build` ilovani production uchun yigʻadi, `start` esa yigʻilganini ishga tushiradi. Build va deploy qilish haqida soʻnggi darsda gaplashamiz.

Marshrutlardan chalgʻib qolmaslik uchun darslarda uslublarga deyarli tegmaymiz. Chiroyliroq koʻrinishni xohlasangiz — Tailwind klasslarini qoʻshing: u loyihada allaqachon sozlangan.

:::tip Maslahat
Agar `app` papkasi `src/` ichida boʻlib qolsa, oʻrnatuvchi sizning avvalgi sozlamalaringizni eslab qolgan. Qoʻrqishning keragi yoʻq: darslardagi barcha yoʻllarga `src/` ni qoʻshib yuring.
:::

:::note Eslab qoling
Next.js sahifalarni serverda render qiladi, marshrutlarni esa `app` papkasining tuzilmasi belgilaydi. Sahifa — oʻz papkasidagi `page.tsx` fayli.
:::

## Amaliyot

«Eslatmalar» loyihasini yaratamiz va asosiy sahifani oʻzimizniki bilan almashtiramiz.

1. Node.js versiyasini tekshiring: 20.9 yoki yangiroq boʻlishi kerak.

```bash title="Terminal"
node -v
```

2. Loyihalaringiz turgan papkada loyihani yarating va oʻrnatish tugashini kuting.

```bash title="Terminal"
npx create-next-app@latest notes --yes
```

3. Loyiha papkasiga oʻting va development serverini ishga tushiring.

```bash title="Terminal"
cd notes
npm run dev
```

4. `http://localhost:3000` manzilini oching — shablonning boshlangʻich sahifasini koʻrasiz.
5. Redaktorda `app/page.tsx` faylini oching va uning butun mazmunini almashtiring.

```tsx title="app/page.tsx"
export default function Home() {
  return (
    <main>
      <h1>Eslatmalar</h1>
      <p>Shaxsiy eslatmalar: roʻyxatlar, gʻoyalar va eslab qolish kerak boʻlgan narsalar.</p>
    </main>
  );
}
```

6. Faylni saqlang — brauzerdagi sahifa oʻzi yangilanadi.
7. Sahifa serverdan kelganini tekshiring. Ctrl+U (macOSda — Cmd+Option+U) ni bosing va sahifa kodida «Eslatmalar» soʻzini qidirib toping. U allaqachon HTMLda bor, JavaScript ishga tushgandan keyin paydo boʻlmagan.

:::task Mashq qiling
Asosiy sahifaga abzas va haftalik uch ishdan iborat raqamlangan roʻyxat qoʻshing. Sahifa kodini yana oching: yangi matn allaqachon HTMLda.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men serverdan kelgan sahifa bir sahifali ilova sahifasidan nimasi bilan farq qilishini tushuntiraman
- [ ] Men serverda render qilishning ikki turini ayta olaman: oldindan render qilish va dinamik render qilish
- [ ] Men bilamanki, `app` ichidagi papka — manzilning bir qismi, `page.tsx` esa sahifa
- [ ] Men «Eslatmalar» loyihasini yaratdim va uni `npm run dev` buyrugʻi bilan ishga tushirdim
- [ ] Men oʻz sahifamning matnini brauzerdagi sahifa manba kodida topdim
