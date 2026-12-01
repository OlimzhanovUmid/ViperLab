---
title: "Build, muhit oʻzgaruvchilari va deploy qilish"
duration: 45
summary: "«Eslatmalar»ni npm run build buyrugʻi bilan yigʻamiz, .env.local va NEXT_PUBLIC_ ni tushunamiz, ilovani internetda joylaymiz va kursni yakunlaymiz."
tags: [next, build, deploy, muhit-oʻzgaruvchilari]
resources:
  - type: docs
    title: "Deploy qilish"
    url: "https://nextjs.org/docs/app/getting-started/deploying"
    lang: en
    note: "Node.js server va Adapters boʻlimlari: build va ishga tushirish buyruqlari, platformalar roʻyxati va output standalone variantiga havola."
  - type: docs
    title: "Maʼlumotlarni yuklash"
    url: "https://nextjs.org/docs/app/getting-started/fetching-data"
    lang: en
    note: "Kursdan keyingi qadam: xotiradagi massivni nima bilan almashtirish — maʼlumotlar bazalari va ORM."
  - type: tutorial
    title: "Next.js Learn: interaktiv kurs"
    url: "https://nextjs.org/learn"
    lang: en
    note: "Freymvork mualliflari bilan bir xil yoʻl: oʻtilganlarni takrorlang va bizning darslarimizda boʻlmagan mavzularga qarab chiqing."
---

«Eslatmalar» faqat sizning kompyuteringizda ishlaydi. Ilovani boshqalar ham koʻrishi uchun uni yigʻib, hostingda joylash kerak, maxfiy kalitni esa muhit oʻzgaruvchisiga chiqarish kerak. Soʻnggi darsda buni qilamiz va kursni yakunlaymiz.

## Nazariya

### Build: npm run build

`npm run dev` development serverni ishga tushiradi: u har bir sahifani soʻrovga qarab yigʻadi va optimizatsiyaga vaqt sarflamaydi. Joylashdan oldin loyiha butunlay yigʻiladi.

```bash
npm run build
```

Build har bir marshrutni productionga tayyorlaydi va loyihani tekshiradi. TypeScript turlaridagi xato buildni muvaffaqiyatsiz qiladi; Next.js qoidalari — masalan, bizning loyihada `<Suspense>` chegarasisiz `params` yoki `cookies()`ni oʻqish — ham. Oxirida u marshrutlar roʻyxatini chop etadi: uni oʻz marshrutlaringiz bilan solishtiring.

Yigʻilgan ilova `.next` papkasida yotadi. Uni `npm run start` buyrugʻi bilan ishga tushiriladi — bu Next.jsning barcha imkoniyatlarini qoʻllab-quvvatlaydigan Node.js serveri.

### Muhit oʻzgaruvchilari

Maxfiy kalit `AUTH_SECRET` koda yotmasligi kerak: kod Gitga tushadi, repozitoriyani esa boshqalar koʻrishlari mumkin. Bunday qiymatlar muhit oʻzgaruvchilarida saqlanadi. Lokalda ularni loyiha ildizidagi `.env.local` fayliga qoʻyishadi — uni Next.js oʻzi oʻqiydi. Hostingda oʻsha oʻzgaruvchilar loyiha sozlamalarida qoʻshiladi.

Nomdagi prefiks oʻzgaruvchi qayerda koʻrinishini belgilaydi:

- prefikssiz, `AUTH_SECRET` kabi, — faqat serverda: Route Handlers, Server Actions va server komponentlarida;
- `NEXT_PUBLIC_` bilan — brauzerda ham: build paytida qiymat toʻgʻridan-toʻgʻri klientga ketadigan JavaScriptga yoziladi.

Shuning uchun maxfiy kalitlarga hech qachon `NEXT_PUBLIC_` bilan nom qoʻyilmaydi.

:::warning Ehtiyot boʻling
`.env.local` fayli Gitga qoʻshilmaydi — u `.gitignore`da borligini tekshiring. Repozitoriyaga tushib qolgan maxfiy kalitni oʻgʻirlangan deb hisoblang va almashtiring.
:::

### Vercelga deploy qilish

Vercel — Next.js yaratuvchilarining hostingi. Siz Vercelda Git-repozitoriyani ulaysiz, servis Next.jsni taniydi, `npm run build`ni ishga tushiradi va natijani joylaydi. Asosiy branchga har bir push yangi deployni ishga tushiradi. Muhit oʻzgaruvchilari loyiha sozlamalarida qoʻshiladi — `AUTH_SECRET`siz «Eslatmalar»ga kirish ishlamaydi.

Serverless hostingda xotira saqlanmaydi: ilovaning har bir nusxasida u oʻziga xos va uzoq yashamaydi, shuning uchun eslatmalar yoʻqoladi. Bu deploy xatosi emas, balki xotirada saqlashning cheklovi.

### Node-hostingga deploy qilish

Node.js bilan istalgan hosting ham mos keladi. Node.js 20.9 yoki yangiroq va uchta buyruq kerak boʻladi:

```bash
npm install
npm run build
npm run start
```

Konteynerlar uchun `output: "standalone"` rejimi bor: u ishga tushirish uchun fayllarning minimal toʻplamini yigʻadi. U va boshqa platformalar haqida dars materiallaridagi «Deploy qilish» sahifasida oʻqing.

### Kurs yakuni va keyingi qadamlar

Toʻqqiz dars davomida «Eslatmalar» boʻsh papkadan asosiy ishni biladigan ilovaga aylandi:

- serverdagi sahifalar: papkalardan marshrutlar, dinamik segmentlar, maketlar, yuklash, 404 va xatolar;
- maʼlumotlar: async-komponentlar, parallel soʻrovlar, `<Suspense>` va kesh;
- oʻzgarishlar: Server Actions asosidagi formalar va Route Handlers asosidagi API;
- tizimga kirish: imzolangan tokenli httpOnly cookie va sahifalarni himoya qilish;
- joylash: build, muhit oʻzgaruvchilari va deploy qilish.

Bir vaʼda qilingan qadam chetda qoldi: 6-darsda haqiqiy saqlash joyi API haqidagi darslarda paydo boʻlishini aytgan edik. Route Handlers paydo boʻldi, maʼlumotlar esa hali ham server xotirasida yashaydi va qayta ishga tushirilganda yoʻqoladi. Keyingi qadam — maʼlumotlar bazasi.

Keyin nima:

- Maʼlumotlar bazasi: 5-dars materiallaridagi «Maʼlumotlarni yuklash» sahifasidan boshlang.
- Kutubxona orqali tizimga kirish: 8-darsdagi «Autentifikatsiya» qoʻllanmasi tayyor yechimlarni sanab oʻtadi — parollarni saqlash va ijtimoiy tarmoqlar orqali kirish bilan.
- `proxy.ts`da umumiy kirish tekshiruvi — har bir sahifada `redirect`ni takrorlamaslik uchun.
- Interaktiv Next.js Learn kursi — freymvork mualliflari bilan yoʻlni bosib oʻtish uchun.

:::tip Maslahat
Build muvaffaqiyatsiz boʻldimi? Birinchi xato xabarini oʻqing: qolganlari koʻpincha uning oqibatlari. Bizning holatda tipik sabab — `params` yoki `cookies()`ni oʻqish qoʻshgan joyingizda `<Suspense>` chegarasisiz `await`.
:::

:::task Mashq qiling
`.env.local`ga salomlashuv matni bilan `NEXT_PUBLIC_WELCOME` oʻzgaruvchisini qoʻshing va uni bosh sahifada `process.env.NEXT_PUBLIC_WELCOME` orqali chiqaring; development server uni sezmasa, uni qayta ishga tushiring. Salomlashuv matni kod bilan birga brauzerga ketdi — ommaviy qilib faqat maxfiy boʻlmagan oʻzgaruvchilar qilinadi.
:::

## Amaliyot

1. Loyihani yigʻing. Development serverni toʻxtatish shart emas.

```bash
npm run build
```

Tugashini kuting. Marshrutlar roʻyxatida `/`, `/notes`, `/notes/[id]`, `/notes/new`, `/login`, `/api/notes` va `/api/login` boʻlishi kerak. Xato boʻlsa — tuzating va takrorlang.

2. Yigʻilgan ilovani ishga tushiring. Development serverni toʻxtating (Ctrl+C) va bajaring:

```bash
npm run start
```

`http://localhost:3000`ni oching, tizimga kiring va eslatma qoʻshing: hammasi developmentdagi kabi ishlaydi.

3. Developmentga qayting: Ctrl+C va yana `npm run dev`.

4. Loyihani GitHubga yuboring. create-next-app andozasi odatda birinchi commit bilan Git repozitoriyasini yaratadi; agar `git status` bu repozitoriya emasligini aytsa, `git init`ni bajaring. `.env.local` commitga tushmasligini tekshiring va oʻzgarishlarni commit qiling:

```bash
git add .
git commit -m "Notes app for the Next.js course"
```

GitHubda boʻsh `notes` repozitoriyasini yarating va kodni yuboring — manzilni oʻzingiznikini qoʻying:

```bash
git remote add origin https://github.com/YOUR_LOGIN/notes.git
git branch -M main
git push -u origin main
```

5. Vercelga deploy qiling. vercel.comda `notes` repozitoriyasidan yangi loyiha yarating, sozlamalarda `AUTH_SECRET` oʻzgaruvchisini — `.env.local`dagi bilan bir xilini — qoʻshing va Deploy tugmasini bosing. Build tugagach, havolani oching, tizimga kiring va eslatma qoʻshing. Bir necha daqiqadan keyin sahifani yangilang: eslatma yoʻqolishi mumkin — serverless hostingda xotira shunday ishlaydi.

6. Node.jsli hostingni tanlagan boʻlsangiz, buyruqlar 2-qadamdagi kabi, `AUTH_SECRET`ni esa server sozlamalarida belgilang.

## Oʻz-oʻzini tekshirish

- [ ] Men loyihani `npm run build` buyrugʻi bilan yigʻaman va yigʻilganni `npm run start` orqali ishga tushiraman
- [ ] Men maxfiy kalitlarni qayerda saqlashni va `NEXT_PUBLIC_`li oʻzgaruvchining servernikidan nimasi bilan farq qilishini tushuntiraman
- [ ] Men ilovani Git-repozitoriyadan Vercelga deploy qilaman va hostingda muhit oʻzgaruvchilarini belgilayman
- [ ] Men xotiradagi maʼlumotlar deploydan keyin nima uchun yoʻqolishini va keyin nima oʻrganishni bilaman
