---
title: "Postlar redaktori: mutatsiyalar, invalidatsiya va optimistik oʻchirish"
difficulty: hard
estimate: 100
summary: "Postlar roʻyxati, bunda oʻchirish serverni kutmasdan amalga oshiriladi va xatoda orqaga qaytariladi"
---

## Vazifa

Postlar roʻyxatiga oʻchirish va qayta nomlashni qoʻshing. Oʻchirish optimistik boʻlishi kerak: post darhol yoʻqoladi, xatoda esa oʻz joyiga qaytadi. Qayta nomlash — invalidatsiyali oddiy mutatsiya. JSONPlaceholder muvaffaqiyat bilan javob beradi, lekin oʻzgarishlarni saqlamaydi: tekshirishda buni hisobga oling.

## Nima qilish kerak

- [ ] `api` modulida `deletePost` va `updatePost`ni tasvirlang: `/posts/:id`ga DELETE va PATCH.
- [ ] `useDeletePost` yozing: `onMutate`da soʻrovlarni bekor qiling, avvalgi roʻyxatni saqlab qoʻying va postni keshdan olib tashlang.
- [ ] `onError`da saqlangan roʻyxatni qaytaring, `onSettled`da soʻrovni invalidatsiya qiling.
- [ ] `onSuccess` va `["posts"]` kaliti boʻyicha invalidatsiyali `useUpdatePost` yozing.
- [ ] Soʻrov ketayotganda tugmalarni `isPending`da bloklang.
- [ ] Postni oʻchirib boʻlmasa, uning yonida xato matnini koʻrsating.
- [ ] DevToolsda Offline rejimida orqaga qaytarishni tekshiring.

## Tayyorlik mezonlari

- [ ] Post server javobini kutmasdan, bosishdan soʻng darhol yoʻqoladi.
- [ ] Tarmoq oʻchirilganda post qaytadi va foydalanuvchi xatoni koʻradi.
- [ ] Qayta nomlashdan soʻng Networkda PATCH va undan keyingi GET koʻrinadi.
- [ ] Mutatsiyadan soʻng boshqa foydalanuvchilarning keshi buzilmaydi.

## Maslahatlar

:::tip Qayerdan boshlash kerak
5-darsdagi `useToggleTodo` hooki — tayyor andaza. Farqlar faqat soʻrov funksiyasida va `setQueryData`da roʻyxatning qanday oʻzgarishida.
:::

:::note Eslab qoling
Agar maʼlumotlar allaqachon mavjud boʻlsa, `setQueryData` `undefined` qaytarmasligi kerak, aks holda kesh tozalanadi. Roʻyxatni filtrlash uchun `old?.filter(...)` mos keladi.
:::

## Qanday topshirish kerak

Loyihani GitHubga yuklang, joylang va havolalarni yuboring. Qisqa skrinkast yozib oling: oʻchirish, Offline rejimidagi orqaga qaytarish, qayta nomlash.
