---
title: "Redux Toolkit: configureStore, createSlice va DevTools"
duration: 40
summary: "Redux Toolkitda store yigʻamiz: filtrlar sliceʼi, Provider, turlari belgilangan hooklar va vaqt boʻylab sayohat"
tags: [redux, redux toolkit, createSlice, klient holati]
resources:
  - type: docs
    title: "Redux Toolkit: ishni boshlash"
    url: https://redux-toolkit.js.org/introduction/getting-started
    lang: en
    note: "Store yaratish va uni Reactga ulash boʻlimlari: bular dars amaliyotining qadamlari."
  - type: docs
    title: "createSlice: qoʻllanma"
    url: https://redux-toolkit.js.org/api/createSlice
    lang: en
    note: "createSlice nima yaratadi: reducer va action yaratuvchilari. Nima uchun reducerlar ichida holatni oʻzgartirish mumkin."
  - type: docs
    title: "Redux Toolkit va TypeScript"
    url: https://redux-toolkit.js.org/usage/usage-with-typescript
    lang: en
    note: "useSelector va useDispatch hooklarining turlarini belgilash boʻlimi: useAppSelector va useAppDispatch nima uchun kerak."
  - type: docs
    title: "configureStore: qoʻllanma"
    url: https://redux-toolkit.js.org/api/configureStore
    lang: en
    note: "configureStore nimalarni avtomatik sozlaydi: DevTools va standart middleware."
---

Redux — eng mashhur holat kutubxonasi. Avval uni shablon kodning koʻpligi uchun tanqid qilishardi, bugun esa «sof» Reduxda emas, Redux Toolkitda yozishadi: u storeni bitta funksiya bilan yigʻadi va takroriy ishlardan xalos qiladi. Bu darsda biz treker filtrlarini Redux storega koʻchiramiz va har bir actionni Redux DevTools kengaytmasida koʻrib chiqamiz.

## Nazariya

### Reduxning uchta gʻoyasi

1. Holat — faqat oʻqish uchun moʻljallangan, oddiy obyektlardan iborat bitta daraxt.
2. Biror narsani oʻzgartirish uchun komponent action yuboradi: `type` maydoniga ega obyekt.
3. Sof reducer funksiya `(state, action) => newState` keyingi holatni hisoblaydi.

Bularning barchasi `useReducer`da allaqachon boʻlgan. Farqi shundaki, store butun ilova uchun bitta, komponentlar esa u bilan hooklar orqali muloqot qiladi.

### createSlice

Slice bitta sohaning holati va uning reducerlarini birlashtiradi. Toolkit funksiya nomlaridan action yaratuvchilarni oʻzi generatsiya qiladi: `setFilter` `filters/setFilter` turidagi actionni yaratadi. Reducerlar ichida holatni «oʻzgartirish» mumkin: ichkarida Immer kutubxonasi yangi obyekt yaratadi, shuning uchun oʻzgarmaslik qoidasi buzilmaydi.

### Store, Provider va hooklar

- `configureStore({ reducer: { filters: filtersReducer } })` — store; obyekt kaliti holat tarmogʻiga aylanadi.
- `<Provider store={store}>` — storeni Reactga uzatadi.
- `useSelector((state) => state.filters.filter)` — holatni oʻqiydi.
- `useDispatch()` — action yuboradi.

`useAppSelector` va `useAppDispatch` hooklari storengiz turlarini eslab qoladi, shunda ularni har bir komponentda yozish shart boʻlmaydi.

### Selektorlar va DevTools

Selektor — holatni qabul qiluvchi funksiya. Agar u son yoki satr qaytarsa, komponent faqat shu qiymat oʻzgarganda qayta chiziladi. Agar selektor har safar yangi massiv yaratsa, komponent har qanday actionda qayta chiziladi — bunday holda natijani `createSelector` orqali eslab qolishadi.

Redux DevTools kengaytmasi actionlar roʻyxatini va har birining oldingi va keyingi holatini koʻrsatadi, orqaga oʻtkazish tugmalari esa ilovani bitta qadam orqaga qaytaradi. «Bosh holatga qaytarish» tugmasini bosing va tarixda `filters/reset` actionini toping.

Selektor — daraxtdan kerakli tarmoqni tanlaydigan funksiya. Kichik slice faylidan darhol ikki narsa olinadi: store uchun reducer va komponentlar uchun action yaratuvchilari. Provayderlarning ichma-ichligi muhim emas: ikkalasi ham storelarni daraxt boʻylab tarqatadi, shuning uchun `Provider` va `QueryClientProvider` tartibini almashtirish mumkin.

:::warning Ehtiyot boʻling
Holatni faqat reducerlar ichida oʻzgartirish mumkin. Komponent yoki selektordagi `state.filters.filter = "all"` qatori yangilanishlarni buzadi.
:::

## Amaliyot

1. Paketlarni oʻrnating.

```bash title="Terminal"
npm install @reduxjs/toolkit react-redux
```

2. Filtrlar sliceʼini yarating.

```ts title="src/store/filtersSlice.ts"
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Filter } from "../types";

type FiltersState = {
  filter: Filter;
  userId: number;
};

const initialState: FiltersState = { filter: "all", userId: 1 };

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<Filter>) {
      state.filter = action.payload;
    },
    setUserId(state, action: PayloadAction<number>) {
      state.userId = action.payload;
      state.filter = "all";
    },
    reset() {
      return initialState;
    },
  },
});

export const { setFilter, setUserId, reset } = filtersSlice.actions;
export default filtersSlice.reducer;
```

3. Storeni yigʻing va uning turlarini belgilang.

```ts title="src/store/store.ts"
import { configureStore } from "@reduxjs/toolkit";
import filtersReducer from "./filtersSlice";

export const store = configureStore({
  reducer: {
    filters: filtersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

4. Turlari belgilangan hooklarni qoʻshing.

```ts title="src/store/hooks.ts"
import { useDispatch, useSelector } from "react-redux";
import type { TypedUseSelectorHook } from "react-redux";
import type { AppDispatch, RootState } from "./store";

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export const useAppDispatch: () => AppDispatch = useDispatch;
```

5. `main.tsx`da `Provider`ni ulang. U `QueryClientProvider`ni ham oʻraydi: server maʼlumotlari TanStack Queryda qoladi.

```tsx title="src/main.tsx"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { store } from "./store/store";
import "./index.css";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </Provider>
  </StrictMode>,
);
```

6. Komponentlar holatni selektorlar orqali oʻqiydi va action yuboradi.

```tsx title="src/components/Controls.tsx"
import { reset, setFilter, setUserId } from "../store/filtersSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import type { Filter } from "../types";

const FILTERS: Filter[] = ["all", "active", "done"];

export function FilterBar() {
  const dispatch = useAppDispatch();
  const filter = useAppSelector((state) => state.filters.filter);

  return (
    <div>
      {FILTERS.map((item) => (
        <button
          key={item}
          disabled={item === filter}
          onClick={() => dispatch(setFilter(item))}
        >
          {item}
        </button>
      ))}
      <button onClick={() => dispatch(reset())}>Bosh holatga qaytarish</button>
    </div>
  );
}
```

7. Shu faylga foydalanuvchi tanlovini qoʻshing.

```tsx title="src/components/Controls.tsx (davomi)"
const USERS = [1, 2, 3];

export function UserPicker() {
  const dispatch = useAppDispatch();
  const userId = useAppSelector((state) => state.filters.userId);

  return (
    <div>
      {USERS.map((id) => (
        <button
          key={id}
          disabled={id === userId}
          onClick={() => dispatch(setUserId(id))}
        >
          Foydalanuvchi {id}
        </button>
      ))}
    </div>
  );
}
```

8. `App`ni yigʻing. `useTodos` hooki va `filterTodos` funksiyasi oldingi darslardan qolgan.

```tsx title="src/App.tsx"
import { FilterBar, UserPicker } from "./components/Controls";
import { TodoList } from "./components/TodoList";
import { useTodos } from "./hooks/useTodos";
import { filterTodos } from "./lib/filterTodos";
import { useAppSelector } from "./store/hooks";

function VisibleTodoList() {
  const filter = useAppSelector((state) => state.filters.filter);
  const userId = useAppSelector((state) => state.filters.userId);
  const query = useTodos(userId);

  if (query.isPending) return <p>Yuklanmoqda…</p>;
  if (query.isError) return <p>Xato: {query.error.message}</p>;
  return <TodoList todos={filterTodos(query.data, filter)} userId={userId} />;
}

export default function App() {
  return (
    <main>
      <h1>Vazifalar</h1>
      <FilterBar />
      <UserPicker />
      <VisibleTodoList />
    </main>
  );
}
```

9. Redux DevTools kengaytmasini oʻrnating, uning varagʻini oching va filtrlarni bosib koʻring. Har bir action roʻyxatda paydo boʻladi, pastdagi slayder esa holatni orqaga qaytaradi.

## Oʻz-oʻzini tekshirish

- [ ] Men Reduxning uchta gʻoyasini tushuntiraman: yagona holat, actionlar, reducer.
- [ ] Men slice yarataman va `setFilter` bilan action turining qayerdan kelishini bilaman.
- [ ] Men `Provider` va turlari belgilangan hooklarni ulayman.
- [ ] Men Redux DevToolsda actionlar tarixini koʻrdim va holatni orqaga surdim.
