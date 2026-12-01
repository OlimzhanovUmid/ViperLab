---
title: "RTK Queryda postlar API: teglar, mutatsiyalar va bitta thunk"
difficulty: hard
estimate: 110
summary: "Server maʼlumotlari RTK Query orqali yuklanadigan va teglar boʻyicha invalidatsiya qilinadigan Redux store"
---

## Vazifa

JSONPlaceholder postlari uchun APIni `createApi` orqali tasvirlang: roʻyxatni olish, post qoʻshish va oʻchirish. Mutatsiyalar eskirgan maʼlumotlarni teglar boʻyicha invalidatsiya qilishi kerak. Qoʻshimcha ravishda ikkala yondashuvni amalda solishtirish uchun foydalanuvchini yuklash uchun bitta thunk yozing.

## Nima qilish kerak

- [ ] `fetchBaseQuery` va JSONPlaceholderning bazaviy manzili bilan `postsApi` yarating.
- [ ] `userId` argumenti va `Post` tegi bilan `getPosts` endpointini tasvirlang.
- [ ] `invalidatesTags` bilan `addPost` va `deletePost` mutatsiyalarini tasvirlang.
- [ ] API reducerni va `middleware`ni storega ulang.
- [ ] `useGetPostsQuery` va `useDeletePostMutation`dan foydalanuvchi komponent yozing.
- [ ] `createAsyncThunk` orqali `loadUser` yozing va `extraReducers`da uchta actionni qayta ishlang.
- [ ] Izohda solishtiring: thunk qancha kod, RTK Query qancha kod olgan.

## Tayyorlik mezonlari

- [ ] Post oʻchirilgandan soʻng roʻyxat sahifa qayta yuklanmasdan yangilanadi.
- [ ] Redux DevToolsda `postsApi/executeQuery` actionlari va mutatsiyalar koʻrinadi.
- [ ] `configureStore`da `middleware`siz soʻrovlar ketmaydi: siz buni tekshirdingiz va qatorni oʻz joyiga qaytardingiz.
- [ ] Thunkda `pending`, `fulfilled` va `rejected` qayta ishlangan.

## Maslahatlar

:::tip Qayerdan boshlash kerak
8-darsdagi `todosApi`ni oling va endpointlarni almashtiring.
:::

:::note Eslab qoling
Post qoʻshish bitta elementni emas, butun roʻyxatni oʻzgartiradi. Soʻrovni umumiy teg `{ type: "Post", id: "LIST" }` bilan belgilang va uni `addPost`da invalidatsiya qiling.
:::

## Qanday topshirish kerak

Loyihani joylang, ilova va repozitoriyaga havolalarni yuboring va ular bilan birga ikkala yondashuvni solishtiruvchi izohni ham yuboring.
