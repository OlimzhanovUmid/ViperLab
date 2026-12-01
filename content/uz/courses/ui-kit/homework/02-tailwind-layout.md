---
title: "«Mening kurslarim» boʻlimi: kartalar uchun adaptiv grid"
difficulty: normal
estimate: 60
summary: "Kabinetda kurslar kartalari bilan boʻlim paydo boʻladi, u bitta ustundan uchtaga qayta quriladi."
---

## Vazifa

2-darsdagi kabinetda asosiy narsa yetishmaydi — kurslar roʻyxati. Siz «Mening kurslarim» boʻlimini qoʻshasiz: nomi, progressi va «Davom etish» tugmasi bilan oltita kartadan iborat grid. Vazifa real maket uchun flex va grid orasida tanlashni va barcha breakpointlarda qayta qurilishni tekshirishni oʻrgatadi.

## Nima qilish kerak

- [ ] `src/data.ts` faylini oltita obyektdan iborat `courses` massivi bilan toʻldiring: `title`, `progress` (0 dan 100 gacha son), `status`.
- [ ] Sarlavha, tavsif, progress-panel va tugmali `CourseCard` komponentini yarating.
- [ ] Progress-panelni ikki blokdan yasang: `h-2 rounded-full` li kulrang ostki qatlam va ichida rangli chiziq.
- [ ] Chiziq kengligini `style={{ width: `${progress}%` }}` inline uslubi bilan bering — Tailwind maʼlumotlardagi sonlarni bilmaydi.
- [ ] Boʻlim sarlavhasini qoʻshing: chapda «Mening kurslarim», oʻngda «Barcha kurslar» havolasi, ularni flex bilan joylashtiring.
- [ ] `gap-4` bilan `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` gridini yasang.
- [ ] Boʻlimni darslar jadvali ostiga joylashtiring va sahifani 360, 768 va 1280 px kengliklarda tekshiring.

## Tayyorlik mezonlari

- [ ] Telefonda kartalar bitta ustunda, 640 px dan — ikkitada, 1024 px dan — uchtada
- [ ] Progress chizigʻining kengligi maʼlumotlardagi songa mos keladi
- [ ] 360 px da gorizontal aylantirish yoʻq, uzun nomlar gridni buzmaydi
- [ ] Karta — alohida komponent, hamma narsani proplar orqali oladi

## Maslahatlar

:::tip Qayerdan boshlash kerak
Avval maʼlumotsiz bitta karta yasang, soʻng uni alohida komponentga koʻchiring va `map` orqali chiqaring. Uzun nom katakchani choʻzmasligi uchun kartaga `min-w-0`, sarlavhaga `truncate` yoki `line-clamp-2` qoʻshing.
:::

## Qanday topshirish kerak

Loyihani GitHub Pages, Netlify Drop yoki Vercel da joylang va sahifa bilan repozitoriyaga havolani yuboring. Xabarda maketni tekshirgan uchta kenglikni koʻrsating.
