---
title: "Kinoteatr jadvali: React Router asosidagi ilova"
difficulty: normal
estimate: 90
summary: "Afisha, seanslar bilan film sahifasi, kinoteatr haqida sahifa va 404 — umumiy maket, aktiv menyu va qayta yuklanmasdan oʻtishlar bilan."
---

## Vazifa

React Router da kinoteatr jadvalini yasang: afisha bilan asosiy sahifa, seanslar bilan film sahifasi, «Kinoteatr haqida» sahifasi va 404. Siz `Outlet` bilan umumiy maketni, dinamik marshrutlarni, aktiv menyu va qayta yuklanmasdan oʻtishlarni mustahamlaysiz.

## Nima qilish kerak

- [ ] Vite da loyiha yarating, `react-router` ni oʻrnating va `App` ni `BrowserRouter` bilan oʻrang
- [ ] Sarlavha qismi, `NavLink` dan iborat menyu va `<Outlet />` bilan `Layout` yasang
- [ ] `/`, `about` va `movies/:id` ichki marshrutlarini tasviflang, `*` esa — 404 sahifasi uchun
- [ ] Asosiy sahifada massivdan afishani chiqaring: kamida oltita film, ularning sahifalariga `Link` havolalari bilan
- [ ] Film sahifasida `id` ni `useParams` orqali oling va filmni massivdan toping
- [ ] Tavsif va seanslar jadvalini chiqaring; film topilmasa — xabar va orqaga havola
- [ ] Aktiv menyu punktlarini `NavLink` orqali ajratib koʻrsating
- [ ] `useNavigate(-1)` orqali ishlaydigan «Orqaga» tugmasini qoʻshing

## Tayyorlik mezonlari

- [ ] Havolalar boʻyicha oʻtishlar sahifa qayta yuklanmasdan amalga oshiriladi
- [ ] `/movies/2` manziliga toʻgʻridan-toʻgʻri oʻtish film sahifasini ochadi
- [ ] Mavjud boʻlmagan manzil 404 sahifasini koʻrsatadi
- [ ] Sarlavha qismi va menyu barcha sahifalarda, jumladan 404 da ham koʻrinadi
- [ ] Aktiv menyu punkti vizual jihatdan qolganlaridan farq qiladi

## Maslahatlar

:::tip Qayerdan boshlash kerak
Darsdagi `Layout.jsx`, `App.jsx` va `main.jsx` ni asos qilib oling. Seanslarni toʻgʻridan-toʻgʻri film obyektida saqlang: `sessions: ["10:00", "14:30", "19:00"]`.
:::

:::tip Ichki marshrutlar
404 sahifasi `Layout` ning bola komponenti boʻlishi kerak, shunda sarlavha qismi joyida qoladi: `<Route path="*" element={<NotFoundPage />} />` ota marshrut ichida.
:::

## Qanday topshirish kerak

Loyihani GitHub ga push qiling va repozitoriya havolasini hamda toʻrtala sahifaning skrinshotlarini yuboring.
