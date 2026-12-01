---
title: "Katalog sozlamalari storeni Zustandda yaratish va localStorageda saqlash"
difficulty: normal
estimate: 80
summary: "Saralash, sahifa hajmi va qayta yuklashni boshdan kechiradigan almashtirgichga ega store"
---

## Vazifa

Postlar katalogining klient holatini Zustandda yigʻing: saralash, sahifadagi elementlar soni va post matnini koʻrsatish-koʻrsatmaslik. Sozlamalar sahifa qayta yuklanishini boshdan kechirishi kerak. Server maʼlumotlari TanStack Query keshida qoladi: ularni storega qoʻyish mumkin emas.

## Nima qilish kerak

- [ ] `sort`, `pageSize`, `showBody` maydonlari va uchta actionli holat turini belgilang.
- [ ] `create` orqali `useCatalogStore` storeni yarating.
- [ ] Ayni vaqtda joriy sahifani birinchisiga qaytaradigan `setSort` actionini qoʻshing.
- [ ] Saralash komponentini selektor orqali bitta maydonga obuna qiling.
- [ ] Ikki maydon kerak boʻlgan komponentda `useShallow`ni qoʻllang.
- [ ] `createJSONStorage(() => localStorage)` bilan `persist`ni ulang va qayta yuklashni tekshiring.
- [ ] React DevTools orqali saralash almashtirilganda faqat `showBody`ni oʻqiydigan komponent qayta chizilmasligiga ishonch hosil qiling.

## Tayyorlik mezonlari

- [ ] Sahifa qayta yuklangandan soʻng sozlamalar saqlanib qoladi.
- [ ] Komponentlar butun storeni emas, faqat kerakli maydonlarni oʻqiydi.
- [ ] Storeda serverdan kelgan maʼlumotlar yoʻq.
- [ ] Konsolda xatolar va ogohlantirishlar yoʻq.

## Maslahatlar

:::tip Qayerdan boshlash kerak
6-darsdagi `useFiltersStore` storeni kengaytiring va `useUiStore`dagi `persist`ni unga koʻchiring.
:::

:::note Eslab qoling
`useShallow`siz ikki maydonni bitta obyekt bilan tanlash mumkin emas: har bir render yangi obyekt yaratadi va komponent cheksiz tsiklga tushadi.
:::

## Qanday topshirish kerak

Loyihani joylang va ilova bilan repozitoriyaga havolalarni yuboring. READMEda storeda qaysi maydonlar turgani va nima uchun ekanligini yozing.
