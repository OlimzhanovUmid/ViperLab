---
title: "Postga kommentlar: normalizatsiyalangan kesh, shakl va aniq invalidatsiya"
difficulty: hard
estimate: 120
summary: "Normalizatsiyalangan kommentlar roʻyxati, qoʻshish shakli va faqat taʼsir etgan soʻrovlarni yangilash"
---

## Vazifa

Postga kommentlar blokini yarating. Kommentlarni (`/comments?postId=…`) `select` orqali normalizatsiyalangan koʻrinishda saqlang, `useMutation`li shakl orqali qoʻshing va qoʻshgandan soʻng faqat kerakli soʻrovlarni yangilang. Vazifa 11-darsning barcha usullarini birga tekshiradi.

## Nima qilish kerak

- [ ] `id`, `postId`, `name`, `body` maydonli `Comment` turini va `useComments(postId)` hookini tasvirlang.
- [ ] Massivni `{ byId, ids }` obyektiga aylantiruvchi `select` qoʻshing.
- [ ] Roʻyxatni `ids.map` orqali, matnni `byId`dan olib chiqaring.
- [ ] Ism va matnning boshqariladigan maydonlari bilan shakl yarating.
- [ ] Shaklni `useMutation` orqali yuboring: tugma `isPending`da bloklanadi, maydonlar muvaffaqiyatdan soʻng tozalanadi.
- [ ] Server javobini `setQueryData` orqali keshga yozing — lugʻat emas, massiv koʻrinishida.
- [ ] Optimistik yangilanish va orqaga qaytarish bilan komment oʻchirishni qoʻshing.
- [ ] Faqat joriy postning soʻrovini invalidatsiya qiling: `["comments", postId]`.

## Tayyorlik mezonlari

- [ ] Kommentlar serverni kutmasdan, bir zumda qoʻshiladi va yoʻqoladi.
- [ ] Xatoda shakl tozalanmaydi, yonida esa xato matni koʻrinadi.
- [ ] `select` keshdagi maʼlumotlarni oʻzgartirmaydi: `setQueryData` massiv bilan ishlaydi.
- [ ] Boshqa postlarning kommentlar keshi invalidatsiya qilinmaydi.

## Maslahatlar

:::tip Qayerdan boshlash kerak
11-darsdagi `NewTodoForm` va `useTodos` hookini tahlil qiling: ularni nusxalab, maʼlumotlar turini almashtirish kifoya.
:::

:::note Eslab qoling
JSONPlaceholder maʼlumotlarni saqlamaydi: fonda yangilanishdan soʻng yangi komment yoʻqoladi. Shuning uchun qoʻshgandan soʻng roʻyxatni invalidatsiya qilmang: server javobi allaqachon keshda.
:::

## Qanday topshirish kerak

Loyihani GitHubga yuklang, joylang va havolalarni yuboring. READMEda qaysi soʻrovlarni va nima uchun invalidatsiya qilishingizni yozing.
