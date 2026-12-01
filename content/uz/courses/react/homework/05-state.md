---
title: "Bufet buyurtmasini yigʻish: hisoblagichlar va forma"
difficulty: normal
estimate: 60
summary: "Plus va minus, porsiya togglesi, forma va jonli xulosasi bilan popkorn buyurtmasi paneli."
---

## Vazifa

Mini buyurtma konstruktorni yasang: tashrif buyuruvchi porsiyalar sonini va oʻlchamini tanlaydi, ism bilan telefonini qoldiradi, pastda esa darhol natijani koʻradi. Hammasi holatga tayanadi: son, toggle va forma maydonlari uchun bitta obyekt.

## Nima qilish kerak

- [ ] `count` holati bilan `OrderBuilder` komponentini yarating (boshlangʻich qiymati 1)
- [ ] «−» va «+» tugmalarini qoʻshing: miqdor 1 dan pastga tushmaydi va 10 dan yuqoriga koʻtarilmaydi
- [ ] Mantiqiy `large` holatini va bitta porsiya narxini oʻzgartiruvchi «Katta porsiya» toggleni qoʻshing
- [ ] «Ism» va «Telefon» maydonlarini bitta `order` obyektida saqlang va `name` atributi boʻyicha bitta umumiy funksiya bilan yangilang
- [ ] Umumiy narxni render qilish paytida `count` va `large` dan hisoblang, uni holatda saqlamang
- [ ] Xulosani chiqaring: nima buyurtma qilindi, qancha summa va kim uchun
- [ ] Barcha holatlarni boshlangʻich qiymatlariga qaytaruvchi «Qayta tiklash» tugmasini qoʻshing
- [ ] Obyektga uchinchi maydonni qoʻshing — `select` orqali zal — va uni xulosada koʻrsating

## Tayyorlik mezonlari

- [ ] Bittada «−» hech narsa qilmaydi, oʻnda — «+»
- [ ] Umumiy summa har qanday oʻzgarishda qayta hisoblanadi
- [ ] Maydonlar boshqariladigan: qiymat holatga teng, `onChange` uni yangilaydi
- [ ] «Qayta tiklash» formani, hisoblagichni va toggleni birga tozalaydi
- [ ] Holat faqat setter funksiyalari orqali oʻzgaradi

## Maslahatlar

:::tip Qayerdan boshlash kerak
Narxni konstanta qilib belgilang: oddiy porsiya uchun `const PRICE = 250;`. Natija: `count * (large ? PRICE * 1.5 : PRICE)`.
:::

:::warning Koʻp uchraydigan xato
`order.name = value` render qilishni ishga tushirmaydi. `setOrder({ ...order, [name]: value })` kerak — yangi obyekt.
:::

## Qanday topshirish kerak

Loyihani GitHub ga push qiling va havolani yuboring. Xohlasangiz, ishlayotgan tugmalar bilan skrinshot yoki qisqa ekran yozuvi qoʻshing.
