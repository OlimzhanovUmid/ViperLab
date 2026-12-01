---
title: "Katalog va «Koʻraman» roʻyxati: umumiy holat"
difficulty: normal
estimate: 75
summary: "Umumiy ota komponentda yagona holatga ega boʻlgan ikki bogʻlangan filmlar roʻyxati va qoʻshish formasi."
---

## Vazifa

Undan filmlarni «Koʻraman» roʻyxatiga qoʻshib qoʻyish mumkin boʻlgan katalogni va katalogni toʻldiradigan formani yasang. Roʻyxatlar qoʻshni komponentlardir, shuning uchun hamma holat `App` ga koʻtariladi, bolalarga esa maʼlumotlar va callbacklar uzatiladi.

## Nima qilish kerak

- [ ] `App` da ikkita holat yarating: maʼlumotlar faylidan `movies` va boʻsh `watchlist`
- [ ] `Catalog` komponentiga filmlarni, tanlanganlar roʻyxatini va `onAddToWatchlist` callbackini uzating
- [ ] `Watchlist` komponentiga tanlanganlar roʻyxatini va `onRemove` callbackini uzating
- [ ] Katalog kartasiga «Koʻraman» tugmasini qoʻshing, roʻyxat kartasiga — «Olib tashlash»
- [ ] Filmni roʻyxatga ikki marta qoʻshishni taqiqlang: buni callback ichida tekshiring
- [ ] 6-darsdagi `MovieForm` formasiga `onAdd` callbackini uzating, u katalogni toʻldirsin
- [ ] Agar film allaqachon qoʻshilgan boʻlsa, tugamani «Roʻyxatda» deb oʻzgartiring va nofaol qiling
- [ ] Massivlarni faqat yangi nusxalar bilan yangilang, `push`, `splice` va maydonlarni oʻzgartirishsiz

## Tayyorlik mezonlari

- [ ] Hech qaysi bola komponent filmlarni ichki holatida saqlamaydi
- [ ] Forma orqali qoʻshilgan film darhol katalogda paydo boʻladi
- [ ] Bitta filmni roʻyxatga ikki marta qoʻshib boʻlmaydi
- [ ] Roʻyxatdan olib tashlangan film yana qoʻshish uchun mavjud
- [ ] «Koʻraman» roʻyxati sarlavhasida filmlar soni koʻrsatiladi

## Maslahatlar

:::tip Qayerdan boshlash kerak
Darsdagi `App` dan boshlang va ikkinchi holatni qoʻshing. Dubl tekshiruvi: `if (watchlist.some((item) => item.id === id)) return;`.
:::

:::tip Nofaol tugma
`Catalog` ga tanlanganlar roʻyxatini uzating va kartada `const inList = watchlist.some((item) => item.id === movie.id);` deb hisoblang. Tugma matni va `disabled` atributi `inList` dan bogʻliq.
:::

## Qanday topshirish kerak

Loyihani GitHub ga push qiling va repozitoriya havolasini ikkala roʻyxat ham koʻrinadigan skrinshot bilan birga yuboring.
