---
title: "Solishtirish va tanlov: hajmi, moslashtirish va ishlab chiqish tezligi"
duration: 30
summary: "Tailwind, Material UI, Chakra UI va shadcn/ui ni build hajmi, dizayn erkinligi va ishlash tezligi boʻyicha solishtirasiz va kutubxona umuman kerak boʻlmagan holatni aniqlaysiz."
tags: [ui-kit, solishtirish, tanlov, build]
resources:
  - type: docs
    title: "Material UI uslublar tizimiga umumiy nazar"
    url: https://mui.com/system/getting-started/overview/
    lang: en
    note: "Tizim proplari nima va ularning build hajmida narxi boʻlishining sababi"
  - type: docs
    title: "Tailwind CSS ni yangilash boʻyicha qoʻllanma"
    url: https://tailwindcss.com/docs/upgrade-guide
    lang: en
    note: "Asosiy versiya qancha oʻzgarish olib keladi — v4 ga oʻtish misolida"
  - type: docs
    title: "shadcn/ui reestri"
    url: https://ui.shadcn.com/docs/registry
    lang: en
    note: "shadcn/ui komponent manbalarini qanday tarqatadi va bu yangilanishlar uchun nima degani"
  - type: docs
    title: "shadcn/ui dagi temalar"
    url: https://ui.shadcn.com/docs/theming
    lang: en
    note: "Butun tema CSS oʻzgaruvchilar toʻplami boʻlganda moslashtirish qancha turadi"
---

Sizda bitta kabinetning toʻrtta versiyasi bor: Tailwindda va uch toʻplamda. Bu darsda siz ularni build hajmi boʻyicha oʻlchaysiz, sozlash erkinligi va tezlik boʻyicha solishtirasiz va qaysi vosita qaysi vazifalar uchun mos ekanligini — va kutubxona umuman qachon kerak emasligini aniqlaysiz.

## Nazariya

### Nimani solishtiramiz

Mezonlarsiz «qaysi yaxshiroq» degan solishtirish maʼnosiz. Toʻrttasini olamiz: build hajmi, dizayn erkinligi, ishlab chiqish tezligi va yangilanish narxi. Har bir vosita uchun ular oʻziga xos va har birining oʻzida eng yaxshi boʻladigan vazifasi bor.

### Build hajmi

Kabinet kabi kichik ilova uchun oriyentirlar quyidagicha. Emotion bilan Material UI — taxminan yuz kilobayt va undan koʻproq, chunki tema va uslublar JavaScript da ketadi. Chakra UI — xuddi shu sababdan oʻnlab kilobayt. shadcn/ui — bir necha baravar kam: faqat import qilganingiz va kerakli Radix primitivlari tushadi. Tailwind — bu CSS va uning hajmi noyob klasslar soniga bogʻliq: odatda 10–20 KB.

:::warning Ehtiyot boʻling
Raqamlar qaysi komponentlardan foydalanayotganingizga va yigʻuvchi sozlamalariga bogʻliq. Oriyentirlarni yod olmang — oʻz loyihangizni oʻlchang: bu bir necha daqiqa oladi, raqamlar esa sizniki boʻladi.
:::

### Moslashtirish

Tailwind toʻliq erkinlik beradi, lekin hammasini siz qilasiz. Material UI tema va `sx` orqali sozlanadi, biroq uning standart qiymatlari qatʼiy turadi: «Google dagidek koʻrinish» dan ketish uchun koʻp narsani qayta belgilashga toʻgʻri keladi. Chakra UI neytralroq, style props esa tashqi koʻrinishni oʻsha joyda tahrirlashga imkon beradi. shadcn/ui da komponent kodi sizniki: yangi variant — bu fayldagi bitta qator, lekin yangilanishlarni ham qoʻlda koʻchirishga toʻgʻri keladi.

### Ishlab chiqish tezligi

Eng tez boshlanadigani Material UI: unda ellikdan ortiq komponent bor va tipik admin panelini bir kechada yigʻish mumkin. Chakra UI ni Tailwind dan keyin tezroq oʻzlashtirasiz — xuddi shu shkalalar, xuddi shu «uslublar oʻsha joyda» tamoyili. shadcn/ui Tailwind ni ishonchli bilishni talab qiladi va hech narsani «qutidan» bilmaydi: kalendar yoki dropdown ni alohida CLI orqali qoʻshishga toʻgʻri keladi.

### Kutubxona qachon kerak emas

Muallif dizaynli landing, portfolio, ikki tugma va bitta kartali sahifa — bu yerda oʻrganish narxi va ortiqcha kilobaytlar oʻzini oqlamaydi. Kutubxona kerak emasligining yaxshi belgisi: siz ikki-uch komponentdan foydalanyapsiz va baribir uning uslublari bilan kurashyapsiz.

### Qanday tanlash

| Mezon | Tailwind | Material UI | Chakra UI | shadcn/ui |
| --- | --- | --- | --- | --- |
| Boshdagi koʻrinish | hech qanday, hammasi oʻzingiz | tanish Material | neytral | neytral, Tailwind asosida |
| Hajmi | kichik CSS | katta JS | oʻrta JS | faqat ishlatilgan |
| Moslashtirish | toʻliq | tema va `sx` | tema va style props | toʻliq kod |
| Nima oʻrganiladi | klasslar | komponentlar APIsi | API va style props | Tailwind va Radix |
| Yangilanishlar | Tailwind versiyalari boʻyicha | MUI versiyalari boʻyicha | Chakra versiyalari boʻyicha | qoʻlda, fayllar sizniki |

:::note Eslab qoling
Vositani tanlash — bu nima uchun toʻlayotganingizni tanlash: vaqt, hajm yoki erkinlik. Eng arzonga turgan vosita — kamchiliklari loyiha vazifasi bilan mos kelmaydigan vosita.
:::

## Amaliyot

1. Toʻrtala loyihaning har biriga `scripts/size.mjs` skriptini qoʻying. U build papkasini oʻqiydi va har bir faylning hajmi hamda jami hajmni chop etadi — siqishdan oldingi, shuning uchun raqamlar foydalanuvchi koʻradiganidan katta boʻladi.

```js title="scripts/size.mjs"
import { readdirSync, statSync } from "node:fs";

const files = readdirSync("dist/assets");
let total = 0;

for (const file of files) {
  const size = statSync(`dist/assets/${file}`).size;
  total += size;
  console.log(`${(size / 1024).toFixed(1).padStart(7)} KB  ${file}`);
}

console.log(`${(total / 1024).toFixed(1).padStart(7)} KB  jami`);
```

2. Har bir loyihada build qiling va oʻlchang:

```bash title="Terminal"
npm run build
node scripts/size.mjs
```

3. Natijalarni jadvalga yozing: loyiha, CSS hajmi, JS hajmi, jami. Alohida belgilang, shadcn/ui variantida Tailwind fayli build ga tushdimi — u yerda CSS va JS ishni boʻlishadi.

4. His-tuygʻularingiz bilan solishtiring. Har bir loyiha uchun uchta savolga javob bering: nechta faylni qoʻlda yozishga toʻgʻri keldi, oʻrnatishdan keyin nimalarni tuzatishga toʻgʻri keldi, nima kutilgangidan osonroq boʻldi.

5. Uchta qaror qabul qiling va har biri uchun bitta qator yozing:
   - uch sahifali maktab sayt-vizitkasi;
   - oʻnta jadval va formali oʻqituvchi paneli;
   - oʻz brend palitrasiga ega dizaynerli startap.

:::tip Maslahat
Qaror odatga emas, mezonga asoslanishi kerak. Panellar uchun tezlik hal qiladi, vizitka uchun — hajm va dizayn erkinligi, startap uchun — moslashtirish osonligi.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men toʻrtala loyihaning build hajmini oʻlchadim va farq qayerdan kelishini tushuntira olaman
- [ ] Men har bir vositaning kuchli va zaif tomonini bitta gap bilan aytishim mumkin
- [ ] Men UI kutubxonasi kerak boʻlmagan loyihaning uchta belgisini bilaman
- [ ] Men uch ssenariy uchun qarorlarni asoslab yozdim
