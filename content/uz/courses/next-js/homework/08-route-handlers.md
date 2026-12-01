---
title: "Hisobdan chiqish va yopiq boʻlim"
difficulty: normal
estimate: 75
summary: "«Chiqish» tugmasi, kirishni biladigan yuqori qism va mehmonlardan butunlay yopilgan — API bilan birga — eslatmalar boʻlimi."
---

## Vazifa

Darsda faqat eslatma sahifasi yopiq qoldi, hisobdan chiqish esa mumkin emas. Tizimga kirishni oxirigacha yetkazing: chiqishni qoʻshing, yuqori qismda kim kirganini koʻrsating va butun boʻlimni, API bilan birga, mehmonlardan yoping. Birga kirish tekshiruvini bitta funksiyaga chiqarasiz.

## Nima qilish kerak

- [ ] `POST` metodi bilan `app/api/logout/route.ts`ni yarating: `Origin` tekshiruvi va `store.delete("session")` buyrugʻi bilan cookieni oʻchirish
- [ ] `app/notes/logout-button.tsx` klient komponentini yarating: «Chiqish» tugmasi `/api/logout`ga `fetch` qiladi, soʻng `router.push("/login")` va `router.refresh()`ni chaqiradi
- [ ] Yuqori qismni `<Suspense>` ichidagi `async`-komponentga chiqaring: kirgan foydalanuvchiga u login va chiqish tugmasini, mehmonga — «Kirish»ni koʻrsatadi
- [ ] `/notes` va `/notes/new`ni darsdagi `redirect("/login")`li tekshiruv bilan mehmonlardan yoping; tekshiruvlarni maketga emas, sahifalarga qoʻying
- [ ] `GET /api/notes` mehmonga 401 statusi bilan javob bersin
- [ ] `/login`da allaqachon kirgan foydalanuvchini `redirect` orqali `/notes`ga yuboring; `cookies()`ni oʻqishni `<Suspense>` chegarasi ichida tuting
- [ ] Hammasini oddiy oynada va incognito oynasida tekshiring

## Tayyorlik mezonlari

- [ ] «Chiqish» tugmasi bosilgandan keyin siz `/login`dasiz, `/notes` va `/notes/1` esa faqat qayta kirgandan keyin ochiladi
- [ ] Yuqori qism mehmonga «Kirish»ni, kirgan foydalanuvchiga esa login va chiqish tugmasini koʻrsatadi
- [ ] `/api/notes` incognito oynasida «Tizimga kirish kerak» xatosi bilan JSON javob beradi
- [ ] Kirgan foydalanuvchi `/login`ni ochganda `/notes`ga tushadi
- [ ] Terminalda xato yoʻq

## Maslahatlar

:::tip Qayerdan boshlash kerak
Cookieni oʻchirish — uch qator: `const store = await cookies();`, `store.delete("session");` va `return Response.json({ ok: true });`. Sahifalardagi tekshiruvni esa `getSessionLogin()` funksiyasi bilan almashtiring.
:::

:::warning Tez-tez uchraydigan xato
`redirect` maxsus xato tashlaydi — uni `try/catch`ga qoʻymang. Va kirish tekshiruvini `layout.tsx`da yashirmang: maket oʻtishlarda qayta render qilinmaydi, tekshiruv esa har bir marshrutda ishlamaydi.
:::

:::tip Qayerga qarash kerak
Yuqori qismdagi kirish maʼlumotlarini nima uchun `<Suspense>` ichida tutishini 8-dars materiallaridagi «Autentifikatsiya» qoʻllanmasining Auth and streaming boʻlimi tushuntiradi.
:::

## Qanday topshirish kerak

Loyihani GitHubga push qiling va repozitoriyaga havolani hamda qisqa ekran yozuvini yuboring: kirish, loginli yuqori qism, chiqish va mehmonning `/notes/1`ni ochishga urinishi.
