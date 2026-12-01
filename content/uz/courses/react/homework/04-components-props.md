---
title: "Kino chiptasi: props va children bilan komponent"
difficulty: normal
estimate: 60
summary: "Standart holatdagi qiymatlar, oʻram va sahifadagi uch xil chipta bilan qayta ishlatiladigan chipta komponenti."
---

## Vazifa

Darsda biz kino kartasini yasadik. Endi komponentingizni noldan yasaysiz — kino chiptasini — va bitta detal turli maʼlumotlarni koʻrsata olishini tekshirasiz. Bu darsning asosiy koʻnikmasi: bitta komponent, koʻp variant.

## Nima qilish kerak

- [ ] Vite da loyiha yarating va 2-darsdagi kabi shablon qoliplarini oʻchiring
- [ ] Maʼlumotlarni `src/data/tickets.js` fayliga chiqaring: `id`, `title`, `hall`, `row`, `seat` va `price` maydonlari bilan uchta obyektdan iborat massiv
- [ ] `src/components` papkasida `Ticket` komponentini yarating: u bu maʼlumotlarni props orqali qabul qiladi
- [ ] `hall` ni ixtiyoriy qilib, standart qiymatini «Katta zal» qiling, `price` uchun esa 300 ni belgilang
- [ ] `Ticket` ichida darsdagi kabi `children` propi bilan `Card` oʻramidan foydalaning
- [ ] Razmetkada kinoni, zalni, qatorni, oʻrinni va narxni chiqaring
- [ ] Chiptalardan biriga `children` orqali izoh uzating, masalan «Seans bekor qilindi»
- [ ] `App.jsx` da uchta chipta chiqaring, bittasiga `hall` va `price` ni uzatmang

## Tayyorlik mezonlari

- [ ] Uchala chipta ham koʻrsatiladi, `hall` va `price` uzatilmagan chiptada standart qiymatlar turibdi
- [ ] `Ticket` komponentida kinolar haqidagi maʼlumotlar yoʻq, faqat props bor
- [ ] `children` orqali uzatilgan izoh chipta mazmunining ostida chiqadi
- [ ] Komponentlar ichida DOM ga murojaatlar yoʻq, `tickets` massivi oʻzgartirilmaydi

## Maslahatlar

:::tip Qayerdan boshlash kerak
Darsdagi `Card.jsx` ni nusxalang. Proplarni parametrlarda ajratib olish: `function Ticket({ title, hall = "Katta zal", row, seat, price = 300, children })`.
:::

:::tip Tekshirish
`Ticket` ichida `price = 0` deb yozib koʻring. Kod ishdan chiqadi yoki ogohlantiradi: proplar faqat oʻqish uchun. Qatorni oʻchiring.
:::

## Qanday topshirish kerak

Loyihani GitHub ga push qiling va repozitoriya havolasini yuboring. README da chiptaning qaysi proplari majburiy, qaysilari majburiy emasligini yozing.
