---
title: "Qanday tanlash kerak: TanStack Query, Zustand, Redux Toolkit yoki MobX"
duration: 30
summary: "Toʻrtta vositani solishtiramiz, kutubxona qachon kerak emasligini tahlil qilamiz va bitta ilovada TanStack Queryni store bilan birlashtiramiz"
tags: [arxitektura, kutubxona tanlovi, tanstack query, zustand]
resources:
  - type: docs
    title: "TanStack Query: SWR, Apollo, RTK Query va React Router bilan solishtirish"
    url: https://tanstack.com/query/latest/docs/framework/react/comparison
    lang: en
    note: "Imkoniyatlar jadvali: server maʼlumotlari uchun har bir vosita nima qila oladi."
  - type: docs
    title: "TanStack Query Redux va MobX oʻrnini bosa oladimi"
    url: https://tanstack.com/query/latest/docs/framework/react/guides/does-this-replace-client-state
    lang: en
    note: "Darsning asosiy dalili: server maʼlumotlari keshi va klient holati — turli vazifalar."
  - type: docs
    title: "MobXning mohiyati"
    url: https://mobx.js.org/the-gist-of-mobx
    lang: en
    note: "MobXning uchta prinsipi: holat, hosil qiymatlar va actionlar. Yondashuvlarni solishtirishda foydali boʻladi."
  - type: docs
    title: "Nima uchun Redux Toolkit — bu zamonaviy Redux"
    url: https://redux-toolkit.js.org/introduction/why-rtk-is-redux-today
    lang: en
    note: "Xulosa va Toolkit tarkibiga kiruvchilar roʻyxati: Redux moʻljallangan vazifalar doirasi."
---

Siz toʻrtta vosita bilan tanishdingiz va balki oʻzingizdan soʻrayapsiz: qaysi biri toʻgʻri? Hech qaysisi. Har biri oʻz vazifasini hal qiladi va oʻz haqini oladi. Bu darsda biz ularni amalda solishtiramiz va server bilan klient holati turli joylarda yashaydigan treker yigʻamiz.

## Nazariya

### Avval holatni ajrating

Birinchi savol «qaysi kutubxona» emas, «maʼlumotlar qayerda yashaydi». Server holati — soʻrovlar keshida. Klient holati — komponentda, agar u faqat oʻsha yerda kerak boʻlsa, aks holda storeda. Vositalar faqat javobdan soʻng tanlanadi.

### Solishtirish

| | TanStack Query | Zustand | Redux Toolkit | MobX |
| --- | --- | --- | --- | --- |
| Nima uchun | server holati | klient holati | klient holati | klient holati |
| Boshlash uchun kod | ozgina | juda kam | bir nechta fayl | oʻrtacha |
| Holat qismiga obuna | soʻrov kaliti boʻyicha | selektorlar | selektorlar | avtomatik |
| DevTools | bor | middleware orqali | oʻz sinfidagi eng yaxshisi | bor |
| Asinxronlik | kutubxonaning asosi | qoʻlda | thunk yoki RTK Query | qoʻlda |

Qachon nima tanlash kerak:

- maʼlumotlar serverdan keladi — TanStack Query deyarli har doim;
- qattiq qoidalarsiz kichik yoki oʻrta loyiha — Zustand;
- katta jamoa va hamma uchun yagona qoidalar — Redux Toolkit;
- klasslar va «sehrli» reaktivlik yoqadi — MobX.

### Kutubxona qachon kerak emas

- Bitta komponentda bitta qiymat — `useState`.
- Oʻzgarishlarning murakkab mantiqiga ega bir nechta bogʻliq qiymat — `useReducer`.
- Kam yangilanadigan, butun ilova uchun mavzu yoki til — Context.
- Hech kim yangilamaydigan bitta statik soʻrov — `useEffect`dagi `fetch` kifoya.

### Birlashtirish mumkinmi

Ha, va koʻpincha kerak: server uchun TanStack Query va klient uchun Zustand, Redux Toolkit yoki MobX. Mumkin emas — bitta ish uchun ikkita vosita ushlash: masalan, vazifalar roʻyxatini ham soʻrovlar keshida, ham storeda saqlash.

:::note Eslab qoling
Server maʼlumotlari storega snapshot sifatida tushishi mumkin — masalan, oflayn rejim uchun. Lekin unday holda snapshotning yagona egasi va yangilash qoidasi boʻlishi kerak. Standart holatda server maʼlumotlarining egasi — soʻrovlar keshi.
:::

## Amaliyot

6-darsdan keyingi loyihaga qayting: unda allaqachon Zustand va TanStack Query bor. Bogʻliq soʻrov qoʻshamiz — profil paneli ochiq boʻlganda holda yuklanadigan foydalanuvchi profili.

1. Filtrlar storega `isProfileOpen` maydonini va `toggleProfile` actionini qoʻshing.

```ts title="src/store/useFiltersStore.ts"
import { create } from "zustand";
import type { Filter } from "../types";

type FiltersState = {
  filter: Filter;
  userId: number;
  isProfileOpen: boolean;
  setFilter: (filter: Filter) => void;
  setUserId: (userId: number) => void;
  toggleProfile: () => void;
};

export const useFiltersStore = create<FiltersState>((set) => ({
  filter: "all",
  userId: 1,
  isProfileOpen: false,
  setFilter: (filter) => set({ filter }),
  setUserId: (userId) => set({ userId, filter: "all" }),
  toggleProfile: () => set((state) => ({ isProfileOpen: !state.isProfileOpen })),
}));
```

2. Profil soʻrovini `api` moduliga chiqaring.

```ts title="src/api/users.ts"
export type User = {
  id: number;
  name: string;
  email: string;
};

export async function fetchUser(
  userId: number,
  signal?: AbortSignal,
): Promise<User> {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users/" + userId,
    { signal },
  );
  if (!response.ok) {
    throw new Error("Foydalanuvchini yuklab boʻlmadi");
  }
  return (await response.json()) as User;
}
```

3. `useUser` hooki `enabled` bayrogʻini qabul qiladi: u yolgʻon boʻlib turguncha soʻrov ketmaydi.

```ts title="src/hooks/useUser.ts"
import { useQuery } from "@tanstack/react-query";
import { fetchUser } from "../api/users";

export function useUser(userId: number, enabled: boolean) {
  return useQuery({
    queryKey: ["user", userId],
    queryFn: ({ signal }) => fetchUser(userId, signal),
    enabled,
    staleTime: 60_000,
  });
}
```

4. Profil komponentlarini yarating. Klient holati server holatini yuklash kerakmi yoki yoʻqmi deb aytadi.

```tsx title="src/components/Profile.tsx"
import { useUser } from "../hooks/useUser";
import { useFiltersStore } from "../store/useFiltersStore";

export function ProfileToggle() {
  const toggleProfile = useFiltersStore((state) => state.toggleProfile);
  return <button onClick={toggleProfile}>Profil</button>;
}

export function Profile() {
  const userId = useFiltersStore((state) => state.userId);
  const isProfileOpen = useFiltersStore((state) => state.isProfileOpen);
  const query = useUser(userId, isProfileOpen);

  if (!isProfileOpen) return null;
  if (query.isPending) return <p>Profil yuklanmoqda…</p>;
  if (query.isError) return <p>Xato: {query.error.message}</p>;
  return <p>{query.data.name}</p>;
}
```

5. `App.tsx`da `ProfileToggle` va `Profile`ni import qiling va `main` ichida ularni shunday joylashtiring:

```tsx title="src/App.tsx (main ichiga)"
<h1>Vazifalar</h1>
<ProfileToggle />
<FilterBar />
<UserPicker />
<Profile />
```

6. Networkni oching: siz «Profil»ni bosmaguncha `/users`ga soʻrov yoʻq. Bosing — bitta soʻrov ketadi, qayta bosishlar uni takorlamaydi.

7. Loyihaning holatlar xaritasini namuna boʻyicha toʻldiring — u yakuniy loyihada foydali boʻladi.

| Maʼlumotlar | Turi | Qayerda yashaydi |
| --- | --- | --- |
| Foydalanuvchining vazifalar roʻyxati | server | TanStack Query keshi |
| Foydalanuvchi nomi | server | TanStack Query keshi |
| «Faol» filtri | klient | Zustand |
| Dizayn mavzusi | klient | Zustand va `persist` |
| Kiritish maydonidagi fokus | lokal | DOM |

## Oʻz-oʻzini tekshirish

- [ ] Men kutubxonani tanlashdan oldin holatni server va klient holatiga ajrataman.
- [ ] Men `useState`, `useReducer` yoki Context kifoya qiladigan holatni ayta olaman.
- [ ] Men TanStack Queryni store bilan birlashtirdim va storega nima qoʻyib boʻlmasligini bilaman.
- [ ] Men oʻz loyiham uchun holatlar xaritasini yozdim.
