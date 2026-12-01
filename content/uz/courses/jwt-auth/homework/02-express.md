---
title: "Expressda shaxsiy API: marshrutlar, tekshiruvlar va 404 javobi"
difficulty: easy
estimate: 60
summary: "Oʻz mavzuingiz uchun Expressda mini-server: GET, POST, maʼlumotlarni tekshirish va nomaʼlum manzillar uchun tushunarli javob."
---

## Vazifa

Darsda biz eslatmalar serverini yozdik. Endi xuddi shu sxema boʻyicha oʻzingiznikini yarating, lekin sizga qiziq boʻlgan mavzuda: oʻyinlar toʻplami, odatlar trekeri, mashqlar jadvali. Maqsad — marshrutlar, middleware va toʻgʻri kodlar bilan javoblarni mustahkamlash.

## Nima qilish kerak

- [ ] `"type": "module"` va `node --watch` asosidagi `dev` skripti bilan yangi loyiha yarating.
- [ ] Express va cors paketlarini oʻrnating, `express.json()` va `cors()` ni ulang.
- [ ] Xotirada uch-beshta boshlangʻich yozuvli massiv yarating.
- [ ] `GET /api/<resurs>` ni qiling — barcha yozuvlarni qaytaring.
- [ ] `GET /api/<resurs>/:id` ni qiling — bitta yozuvni yoki 404 ni qaytaring.
- [ ] `POST /api/<resurs>` ni qiling — yozuv qoʻshing va 201 javob bering.
- [ ] Majburiy maydonlar boʻlmasa — xato xabari bilan 400 javob bering.
- [ ] Nomaʼlum manzillar uchun JSON formatida 404 javob beruvchi middleware qoʻshing.

## Tayyorlik mezonlari

- [ ] Server `npm run dev` buyrugʻi bilan ishga tushadi va fayl saqlanganda qayta ishga tushadi.
- [ ] Barcha stsenariylar (roʻyxat, bitta yozuv, yaratish, xatolar) curl bilan kutilgan kodlar asosida tekshirilgan.
- [ ] Server javoblari doim JSON formatida, 404 sahifasi ham.

## Maslahatlar

:::tip Qayerdan boshlash kerak
1-darsdagidek «metod, manzil, harakat» jadvalini yozib chiqing. 404 uchun barcha marshrutlardan keyin turuvchi `app.use((req, res) => {...})` yordam beradi: unga faqat hech kim ishlamagan soʻrovlar yetib boradi.
:::

:::tip Id boʻyicha qanday qidirish kerak
`items.find((item) => item.id === req.params.id)` yozuv boʻlmasa `undefined` qaytaradi — bu 404 javob berish signalidir.
:::

## Qanday topshirish kerak

Loyihani GitHubdagi repozitoriyga joylang. READMEda marshrutlar jadvalini va tekshirish uchun curl buyruqlarini keltiring. Repozitoriy havolasini yuboring.
