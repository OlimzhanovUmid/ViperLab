---
title: "Viteda react-ts shabloni bilan loyiha yaratamiz"
duration: 35
summary: "npm create vite buyrugʻi bilan loyiha yaratamiz, papkalar tuzilmasi, package.jsondagi skriptlar va uchta ish rejimini koʻrib chiqamiz: dev, build va preview."
tags: [vite, npm, nodejs, loyiha]
resources:
  - type: docs
    title: "Node.jsga kirish"
    url: "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs"
    lang: en
    note: "Umumiy koʻrib chiqishdagi boʻlimlar: Node.js nima, u V8 dvigateli bilan qanday bogʻliq va npm nima uchun kerak."
  - type: docs
    title: "npm hujjatlari"
    url: "https://docs.npmjs.com/"
    lang: en
    note: "Asosiy sahifani va npm install, npm run hamda npm create buyruqlari haqidagi boʻlimni — ular ishda doim uchrashib turadi."
  - type: docs
    title: "package.json qanday yaratiladi"
    url: "https://docs.npmjs.com/creating-a-package-json-file"
    lang: en
    note: "Name, scripts, dependencies va devDependencies maydonlari — aynan shular darsda koʻrib chiqiladi."
  - type: docs
    title: "Vite bilan ishni boshlash"
    url: "https://vite.dev/guide/"
    lang: en
    note: "Loyihani yaratish, index.html fayli va npm buyruqlari haqidagi boʻlimlar — aynan shularni amaliyotda qilamiz."
---

`npm create vite@latest` buyrugʻi oʻn soniyada tayyor loyihani beradi, lekin u aynan nima qilganini tushunish foydali. Bu darsda siz loyihani noldan yaratasiz, qanday fayllar paydo boʻlganini va har biri nima uchun javob berishini koʻrasiz, soʻng uni uchala buyruqdan oʻtkazasiz: development, build va buildni koʻrish. Bu loyiha kurs oxirigacha siz bilan qoladi.

## Nazariya

### Node.js va npm

Node.js — JavaScript brauzerdan tashqarida: terminalda, sizning kompyuteringizda bajariladigan muhit. Unda Vite, TypeScript va deyarli barcha frontend vositalari ishlaydi. npm Node.js bilan birga keladi: u kutubxonalarni umumiy ombordan yuklab oladi va loyihada tasvirlangan buyruqlarni ishga tushiradi.

```bash title="Terminal"
node -v
npm -v
```

Ikkala buyruq ham versiya raqamini chiqaradi. Agar Node.js oʻrnatilmagan boʻlsa, joriy LTS versiyasini oʻrnating — vositalar aynan uning bilan eng ishonchli ishlaydi.

### npm create vite buyrugʻi

```bash title="Terminal"
npm create vite@latest my-app -- --template react-ts
```

Qismlarga boʻlib koʻraylik. `create` — `init`ning qisqartmasi: npm nomi `create-` bilan boshlanadigan paketni, yaʼni `create-vite`ni ishga tushiradi. `@latest` — generatorning eng soʻnggi versiyasini olamiz. `my-app` — papka va kelajakdagi loyihaning nomi. Qoʻsh chiziq `--` shuni anglatadi: oʻng tomonda yozilgan hamma narsani npm oʻzi tahlil qilmay, toʻgʻridan-toʻgʻri vositaga uzatadi. `--template react-ts` esa andozani tanlaydi — TypeScript bilan React.

Agar `--template` koʻrsatilmasa, generator savollar beradi: qaysi freymvork va TypeScript kerakmi yoki yoʻq. Shablonlar koʻp: `vanilla`, `vue`, `react`, `svelte`, `solid`, `preact` va boshqalar, deyarli har birida `-ts` bilan variant bor.

### Loyihaning tuzilmasi

```text title="my-app papkasida nima paydo boʻldi"
my-app/
├── public/            buildga oʻzgarishsiz kiritiladigan fayllar
├── src/
│   ├── App.tsx        ilovaning asosiy komponenti
│   ├── App.css        App komponentining uslublari
│   ├── index.css      umumiy uslublar
│   ├── main.tsx       kirish nuqtasi: Reactni sahifaga ulaydi
│   └── vite-env.d.ts  TypeScript uchun Vite turlari
├── index.html         saytning yagona sahifasi
├── package.json       bogʻliqliklar va skriptlar
├── tsconfig.json      TypeScript sozlamalari
└── vite.config.ts     Vite sozlamasi
```

Qolgan fayllar — TypeScript va ESLint sozlamalari, README — hozircha muhim emas. Eʼtibor bering: `index.html` ildizda yotadi, `public` ichida emas. Bu loyihaning kirish nuqtasi, va uning ichida `main.tsx` ulanadi.

```html title="index.html"
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>my-app</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### package.json va skriptlar

```json title="package.json (qisqartirilgan)"
{
  "name": "my-app",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  }
}
```

Haqiqiy faylda yana ikkita roʻyxat bor: `dependencies` — ilovaga brauzerda kerak boʻladigan narsalar (`react`, `react-dom`) va `devDependencies` — development vositalari (`vite`, `typescript`, `eslint`). Ularning versiyalari bu yerda chalgʻitmaslik uchun qisqartirilgan.

`npm run nom` `scripts`dagi buyruqni bajaradi. `build` skripti ikki qadamdan iborat: `tsc -b` turlarni tekshiradi va shundangina keyin `vite build` loyihani build qiladi.

### dev, build va preview

- `npm run dev` — ish uchun dev-server: manba kod joyida yetkazib beriladi, oʻzgarishlar darhol koʻrinadi.
- `npm run build` — `dist` papkasiga joylash uchun build.
- `npm run preview` — tayyor buildni koʻrsatadigan lokal server. Bu joylash uchun mashq: siz foydalanuvchilar koʻradigan narsani koʻrasiz.

:::tip Maslahat
Har safar joylashdan oldin `npm run preview`ni tekshiring. Buildda dev-server yoʻq, va baʼzi muammolar faqat unda koʻrinadi.
:::

:::warning Ehtiyot boʻling
`node_modules` papkasi yuzlab megabayt ogʻirlikda va gitda saqlanmaydi — u allaqachon `.gitignore`ga yozib qoʻyilgan. Yangi kompyuterda `npm install`ni bajarish kifoya.
:::

## Amaliyot

1. Oʻquv loyihalarini saqlaydigan papkangizda terminalni oching va Node.js bilan npm oʻrinida ekanligini tekshiring:

   ```bash title="Terminal"
   node -v
   npm -v
   ```

2. Loyihani yarating:

   ```bash title="Terminal"
   npm create vite@latest my-app -- --template react-ts
   ```

   Agar generator qoʻshimcha savollar bersa, Enter tugmasini bosing: standart holatdagi qiymatlar mos keladi.

3. Papkaga oʻting va bogʻliqliklarni oʻrnating:

   ```bash title="Terminal"
   cd my-app
   npm install
   ```

   `node_modules` papkasi va `package-lock.json` fayli paydo boʻladi — oʻrnatilgan versiyalarning aniq roʻyxati.

4. Dev-serverni ishga tushiring:

   ```bash title="Terminal"
   npm run dev
   ```

   `http://localhost:5173` manzilini oching — Vite va Reactning boshlangʻich sahifasini koʻrasiz.

5. `src/App.tsx` faylini oching, `<h1>Vite + React</h1>` qatorini toping va uni `<h1>Mening Vite loyiham</h1>` bilan almashtiring. Saqlang: sahifa qayta yuklanishsiz darhol yangilanadi.

6. Brauzer konsoliga qarang. Unda Vitedan ikkita qator bor — `[vite] connecting...` va `[vite] connected.`: sahifa dev-server bilan ulanish oʻrnatdi.

7. Serverni `Ctrl+C` kombinatsiyasi bilan toʻxtating va loyihani build qiling:

   ```bash title="Terminal"
   npm run build
   ```

   Terminalda tayyor fayllar roʻyxati paydo boʻladi, loyihada esa `index.html` va `assets` papkasi bilan `dist` papkasi paydo boʻladi.

8. Buildni koʻrishni ishga tushiring:

   ```bash title="Terminal"
   npm run preview
   ```

   `http://localhost:4173` manzilini oching va sayt development rejimidagidek koʻrinishiga ishonch hosil qiling.

Natijada sizda ishga tushadigan, build qilinadigan va koʻrsatiladigan `my-app` loyihasi bor — aynan shuni keyingi darslarda sozlaymiz.

## Oʻz-oʻzini tekshirish

- [ ] Men `my-app` loyihasini `react-ts` shabloni boʻyicha yaratdim va uni `npm run dev` buyrugʻi bilan ishga tushirdim.
- [ ] Men `index.html`, `src/main.tsx`, `package.json` va `node_modules` nima uchun javob berishini bilaman.
- [ ] Men `scripts` blokidagi har bir buyruqni tushuntira olaman.
- [ ] Men loyihani build qildim va buildni `npm run preview` orqali koʻrdim.
