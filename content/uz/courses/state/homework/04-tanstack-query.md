---
title: "Albomlarni koʻrish: kalitlar, bogʻliq soʻrov va staleTime"
difficulty: normal
estimate: 75
summary: "Ikki panelli koʻruvchi, bunda albomlar va tanlangan albomning fotolari useQuery orqali yuklanadi"
---

## Vazifa

Ikki panelli koʻruvchi yarating: chapda foydalanuvchining albomlari (`/albums?userId=…`), oʻngda tanlangan albomning fotolari (`/photos?albumId=…`). Kalitlarni toʻgʻri tasvirlash, maʼlumotlar yangiligini sozlash va ikkinchi soʻrovni birinchidagi tanlov bilan bogʻlash kerak.

## Nima qilish kerak

- [ ] `QueryClientProvider`ni ulang va `Album` bilan `Photo` turlarini belgilang.
- [ ] `["albums", userId]` kalitli va `staleTime` bir daqiqa boʻlgan `useAlbums(userId)` yozing.
- [ ] `["photos", albumId]` kalitli `usePhotos(albumId)` yozing.
- [ ] Albom tanlanmaguncha foto soʻrovi ketmasligi kerak: `enabled` qoʻshing.
- [ ] Ikkala roʻyxat uchun ham `isPending`, `isError` va `isSuccess`ni koʻrsating.
- [ ] `isFetching` indikatorini qoʻshing: u fonda yangilanishda koʻrinadi.
- [ ] Networkda tekshiring: albomga qayta bosish soʻrov yubormaydi.

## Tayyorlik mezonlari

- [ ] Fotolar har doim tanlangan albomga mos keladi, tez almashtirishda ham.
- [ ] Albom tanlanmaguncha `/photos`ga soʻrov yoʻq.
- [ ] Har bir soʻrovning kaliti u bogʻliq boʻlgan barcha maʼlumotlarni oʻz ichiga oladi.
- [ ] Yuklash xatosi boʻsh ekran emas, matn bilan koʻrsatiladi.

## Maslahatlar

:::tip Qayerdan boshlash kerak
4-darsdagi `App.tsx`ni asos qilib oling va `number | null` turidagi `selectedAlbumId` holatini qoʻshing.
:::

:::note Eslab qoling
Agar `albumId` `null` boʻlishi mumkin boʻlsa, `queryFn` ichida turni toraytiring: `if (albumId === null)` tekshiruvi boʻsh massiv qaytaradi, `enabled` esa soʻrovning ketishiga yoʻl qoʻymaydi.
:::

## Qanday topshirish kerak

Loyihani StackBlitzda yoki Vercelga deploy bilan GitHubda joylang. Havolani va Network varagʻining skrinshotini yuboring.
