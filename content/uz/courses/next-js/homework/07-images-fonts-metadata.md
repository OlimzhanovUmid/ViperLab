---
title: "Eslatma muqovalari, ikkinchi shrift va ijtimoiy tarmoqlar uchun karta"
difficulty: normal
estimate: 75
summary: "Eslatmalarda public va chet serverdan muqovalar, sarlavhalar uchun shrift, favicon va sayt rasmi paydo boʻladi."
---

## Vazifa

Darsda biz bitta rasm, bitta shrift va sahifa sarlavhalarini qoʻshdik. «Eslatmalar»ni oʻzingiz bezang: har bir eslatmaga — muqova, sarlavhalarga — oʻz shrifti, saytga — ikonka va ijtimoiy tarmoqlar uchun rasm. Birga amaliyotda boʻlmagan yoʻlni bosib oʻtasiz: chet serverdagi rasmlarga ruxsat bering.

## Nima qilish kerak

- [ ] `Note` turiga ixtiyoriy `cover` maydonini qoʻshing — `public/covers`dagi fayl nomi; u yerga ikkita rasm qoʻying va ularni ikkita eslatmaga belgilang
- [ ] Eslatma sahifasida maydon toʻldirilgan boʻlsa muqovani `Image` orqali koʻrsating; oʻlchamlarni real oling
- [ ] Kirill yozuvli ikkinchi shriftni ulang va uning klassini roʻyxat va eslatma sahifasi sarlavhalariga qoʻllang
- [ ] Istalgan saytdan rasm tanlang, uning serverini `next.config.ts`dagi `remotePatterns`da ruxsat bering va rasmni bosh sahifada koʻrsating
- [ ] `/notes/new`ga sarlavha va taʼrif bilan `export const metadata` qoʻshing
- [ ] `app`ga `favicon.ico` va `opengraph-image.jpg` fayllarini qoʻying
- [ ] Eslatma sahifasi kodida uning nomidan hosil boʻlgan sarlavhani va uning matnidan tuzilgan taʼrifni toping

## Tayyorlik mezonlari

- [ ] Muqova matn siljimasdan yuklanadi, muqovasiz eslatmada rasmli blok yoʻq
- [ ] Masofadagi rasm koʻrsatiladi, uning serveri `remotePatterns`dan oʻchirilgandan keyin esa yoʻq
- [ ] Sahifa sarlavhalari «… | Eslatmalar» shabloni boʻyicha ketadi, favicon varagʻda koʻrinadi
- [ ] Terminalda va brauzer konsolida xato yoʻq

## Maslahatlar

:::tip Qayerdan boshlash kerak
Maydonni ixtiyoriy qiling: `cover?: string`. `NoteView`da — shartli render: `{note.cover && <Image src={note.cover} alt={note.title} width={400} height={300} />}`; oʻlchamlarni oʻzingiznikini yozing.
:::

:::warning Tez-tez uchraydigan xato
`src`ga sayt ildizidan yoʻl yozing — `/covers/note-1.jpg`, `public` soʻzisiz. `remotePatterns`dagi serverni esa protokolsiz va yoʻlsiz koʻrsatishadi: `hostname: "images.example.com"`.
:::

:::tip Qayerga qarash kerak
Ikonkalar va ijtimoiy tarmoqlar uchun rasmlar haqida — dars materiallaridagi «Metadata» sahifasidagi Favicons va Static Open Graph images boʻlimlari.
:::

## Qanday topshirish kerak

Loyihani GitHubga push qiling va repozitoriyaga havolani hamda uchta skrinshotni yuboring: muqovali eslatma sahifasi, masofadagi rasmli bosh sahifa va favicon bilan sarlavha koʻrinadigan brauzer varagʻi.
