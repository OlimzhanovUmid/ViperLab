---
title: "«Dars jadvali» ekrani: bitta toʻplamda forma, jadval va dialog"
difficulty: normal
estimate: 120
summary: "Bitta UI kitda mashgʻulot qoʻshish formasi, jadval va oʻchirish dialogi bilan, klaviatura bilan boshqariladigan ekran yigʻasiz."
---

## Vazifa

8-darsda siz bitta ekranni uch toʻplamda yigʻdingiz. Endi — bitta toʻplamda yangi ekran, lekin haqiqiy mantiq bilan: forma mashgʻulotlarni jadvalga qoʻshadi, dialog esa ularni oʻchiradi. Bu yerda asosiysi — qulaylik: maydonlar bilan bogʻlangan xatolar va toʻgʻri xulq qiluvchi dialog.

## Nima qilish kerak

- [ ] Bitta toʻplamni tanlang va «Dars jadvali» sahifasini yarating.
- [ ] Mashgʻulot qoʻshish formasini yasang: nomi, sana va vaqt; tekshiruv — nom uch belgidan qisqa emas, sana toʻldirilgan.
- [ ] Xato xabarlarini maydonlar bilan bogʻlang (`helperText`, `errorText` yoki `aria-describedby`).
- [ ] Qoʻshilgan mashgʻulotlarni jadvalda koʻrsating; boʻsh roʻyxat uchun — «Hozircha mashgʻulotlar yoʻq» matni.
- [ ] Har bir satrga tasdiqlash dialogini ochuvchi «Oʻchirish» tugmasini qoʻshing.
- [ ] Dialog Escape, «Bekor qilish» va ostki qatlamga bosish bilan yopilishi kerak, fokus esa satr tugmasiga qaytishi kerak.
- [ ] Ekranni faqat klaviatura bilan oʻting va fokus tartibini yozib oling.

## Tayyorlik mezonlari

- [ ] Xatoli forma yuborilmaydi, xatolar esa oʻz maydonlari bilan bogʻlangan
- [ ] Tasdiqlangandan keyin satr jadvaldan yoʻqoladi
- [ ] Dialog uch usulda yopiladi va fokusni qaytaradi
- [ ] Butun ekran fokus «tushib ketmasdan» klaviatura bilan oʻtiladi

## Maslahatlar

:::tip Qayerdan boshlash kerak
Mashgʻulotlarni `useState` da `id` li obyektlar massivi sifatida saqlang. Oʻchirish — `id` boʻyicha `filter`, qoʻshish — `[...items, newItem]`. `id` uchun `crypto.randomUUID()` yetadi.
:::

:::warning Ehtiyot boʻling
Dialogni oddiygina uslublar orqali yashirib yopmang — shunday qilib fokusning qaytishi buziladi. Toʻplamning oʻz yopish mexanizmidan foydalaning: `onClose`, `ActionTrigger` yoki `DialogClose`.
:::

## Qanday topshirish kerak

Loyihani joylang va sahifa bilan repozitoriyaga havolani yuboring. Xabarga yozib olgan fokus tartibingizni va unda nimalarni tuzatishga toʻgʻri kelganini ilova qiling.
