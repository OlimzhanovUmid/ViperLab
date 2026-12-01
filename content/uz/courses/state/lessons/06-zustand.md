---
title: "Zustand: store, selektorlar, actionlar va persist"
duration: 35
summary: "Filtrlar va interfeys sozlamalarini Zustand storega chiqaramiz va uni Context bilan solishtiramiz"
tags: [zustand, selektorlar, persist, klient holati]
resources:
  - type: docs
    title: "Zustand hujjatlari"
    url: https://zustand.docs.pmnd.rs/
    lang: en
    note: "Birinchi store haqidagi boʻlim va TypeScript haqidagi boʻlimdan boshlang: store yaratish va holat bilan actionlarning turlarini belgilash."
  - type: docs
    title: "Zustand: toʻliq hujjatlar bilan README"
    url: https://github.com/pmndrs/zustand/blob/main/README.md
    lang: en
    note: "Mundarija boʻyicha useShallow orqali bir nechta maydonni tanlash, persist middleware va boshqa kutubxonalar bilan solishtirishni toping."
  - type: docs
    title: "pmndrsdagi Zustand hujjatlari"
    url: https://pmndrs.github.io/zustand/
    lang: en
    note: "Qoʻllanmalar boʻlimi: store qachon oʻzini oqlaydi va qachon React hooklari yetarli."
---

2-darsdagi Context bizni provayderlarni boʻlishga va `useMemo`ni eslab qolishga majbur qildi. Zustand xuddi shu vazifani provaydersiz hal qiladi: store — bu `set` funksiyali oddiy hook. Komponent faqat oʻzi tanlagan holat qismi oʻzgarganda qayta chiziladi. Bu darsda biz treker filtrlari va interfeys sozlamalarini Zustandga chiqaramiz.

## Nazariya

### Store — bu hook

```ts title="Minimal store"
import { create } from "zustand";

const useCounterStore = create((set) => ({
  count: 0,
  increase: () => set((state) => ({ count: state.count + 1 })),
}));
```

`create` hook qaytaradi. Funksiyada boshlangʻich holat va actionlar yotadi. `set` uzatilgan obyektni joriy holat bilan birlashtiradi, shuning uchun spread yozish shart emas.

### Selektorlar

Komponent holat qismini selektor funksiya orqali tanlaydi: `useCounterStore((state) => state.count)`. `count` oʻzgardi — faqat uni oʻqiydiganlar qayta chiziladi. Bir nechta maydonni bitta obyekt bilan tanlash mumkin emas: har bir renderda yangi obyekt hosil boʻladi va komponent cheksiz qayta chiziladi. Buning uchun `useShallow` bor.

```tsx title="Bir nechta maydonni tanlash"
import { useShallow } from "zustand/react/shallow";

const { filter, userId } = useFiltersStore(
  useShallow((state) => ({ filter: state.filter, userId: state.userId })),
);
```

### Actionlar

Action — storedagi funksiya. U bir vaqtda bir nechta maydonni oʻzgartirishi mumkin: foydalanuvchi tanlovi filtrni bosh holatga qaytaradi.

### persist

`persist` storeni `localStorage`da saqlaydi va sahifa yuklanganda uni tiklaydi. Interfeys sozlamalari uchun aynan kerakli narsa.

### Zustand yoki Context

| Savol | Context | Zustand |
| --- | --- | --- |
| Provayder | kerak | kerak emas |
| Holatning bir qismiga obuna | bir nechta kontekst orqali | selektorlar |
| Actionlar holat yonida | yoʻq, reducer alohida | ha |
| localStoragega saqlash | qoʻlda | `persist` |
| React tashqarisida chaqirish | yoʻq | ha, `getState()` orqali |

Amaliyotdagi `useTheme` funksiyasi store oddiy React hooklari bilan qanday kelishishini koʻrsatadi. React tashqarisida ham store ishlaydi: `useCounterStore.getState()` joriy holatni qaytaradi, `setState` esa uni oʻzgartiradi — bu komponentlar tashqarisidagi handlerlarda qulay. Filtrni almashtiring va React DevToolsga qarang: `ThemeToggle` qayta chizilmaydi, chunki u boshqa storeni oʻqiydi. `persist` aynan nima saqlagani Application yorligʻida koʻrinadi.

:::note Eslab qoling
Zustand TanStack Query oʻrnini bosa olmaydi. Storega klient holati qoʻyiladi: filtrlar, mavzu, ochiq panellar. Server maʼlumotlari soʻrovlar keshida qoladi.
:::

## Amaliyot

1. Paketni oʻrnating.

```bash title="Terminal"
npm install zustand
```

2. Filtrlar storeni yarating: holat va actionlar bitta obyektda.

```ts title="src/store/useFiltersStore.ts"
import { create } from "zustand";
import type { Filter } from "../types";

type FiltersState = {
  filter: Filter;
  userId: number;
  setFilter: (filter: Filter) => void;
  setUserId: (userId: number) => void;
};

export const useFiltersStore = create<FiltersState>((set) => ({
  filter: "all",
  userId: 1,
  setFilter: (filter) => set({ filter }),
  setUserId: (userId) => set({ userId, filter: "all" }),
}));
```

3. `persist` bilan interfeys sozlamalari storeni yarating.

```ts title="src/store/useUiStore.ts"
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type UiState = {
  theme: "light" | "dark";
  toggleTheme: () => void;
};

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      theme: "light",
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
    }),
    {
      name: "ui-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
```

4. Filtr komponenti storedan aynan ikkita maydonni oʻqiydi: qiymat va action.

```tsx title="src/components/Controls.tsx"
import { useShallow } from "zustand/react/shallow";
import { useFiltersStore } from "../store/useFiltersStore";
import { useUiStore } from "../store/useUiStore";
import type { Filter } from "../types";

const FILTERS: Filter[] = ["all", "active", "done"];

export function FilterBar() {
  const filter = useFiltersStore((state) => state.filter);
  const setFilter = useFiltersStore((state) => state.setFilter);

  return (
    <div>
      {FILTERS.map((item) => (
        <button key={item} disabled={item === filter} onClick={() => setFilter(item)}>
          {item}
        </button>
      ))}
    </div>
  );
}
```

5. Shu faylga foydalanuvchi tanlovi va mavzu almashtirgichni qoʻshing. `UserPicker` ikkita maydonni bir vaqtda oladi — bu yerda `useShallow` kerak.

```tsx title="src/components/Controls.tsx (davomi)"
const USERS = [1, 2, 3];

export function UserPicker() {
  const { userId, setUserId } = useFiltersStore(
    useShallow((state) => ({ userId: state.userId, setUserId: state.setUserId })),
  );

  return (
    <div>
      {USERS.map((id) => (
        <button key={id} disabled={id === userId} onClick={() => setUserId(id)}>
          Foydalanuvchi {id}
        </button>
      ))}
    </div>
  );
}

export function ThemeToggle() {
  const theme = useUiStore((state) => state.theme);
  const toggleTheme = useUiStore((state) => state.toggleTheme);

  return (
    <button onClick={toggleTheme}>
      {theme === "light" ? "Toʻq mavzuni yoqish" : "Yorugʻ mavzuni yoqish"}
    </button>
  );
}
```

6. Roʻyxatni filtrlash — sof funksiya, uni alohida testlash qulay.

```ts title="src/lib/filterTodos.ts"
import type { Filter, Todo } from "../types";

export function filterTodos(todos: Todo[], filter: Filter): Todo[] {
  if (filter === "active") {
    return todos.filter((todo) => !todo.completed);
  }
  if (filter === "done") {
    return todos.filter((todo) => todo.completed);
  }
  return todos;
}
```

7. Mavzu hooki sozlamani sahifaga qoʻllaydi.

```ts title="src/hooks/useTheme.ts"
import { useEffect } from "react";
import { useUiStore } from "../store/useUiStore";

export function useTheme() {
  const theme = useUiStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
}
```

8. `App`ni yigʻing. Vazifalar roʻyxati 5-darsdan qolgan.

```tsx title="src/App.tsx"
import { FilterBar, ThemeToggle, UserPicker } from "./components/Controls";
import { TodoList } from "./components/TodoList";
import { useTodos } from "./hooks/useTodos";
import { useTheme } from "./hooks/useTheme";
import { filterTodos } from "./lib/filterTodos";
import { useFiltersStore } from "./store/useFiltersStore";

export default function App() {
  useTheme();
  const filter = useFiltersStore((state) => state.filter);
  const userId = useFiltersStore((state) => state.userId);
  const query = useTodos(userId);

  return (
    <main>
      <ThemeToggle />
      <h1>Vazifalar</h1>
      <FilterBar />
      <UserPicker />
      {query.isPending && <p>Yuklanmoqda…</p>}
      {query.isError && <p>Xato: {query.error.message}</p>}
      {query.isSuccess && (
        <TodoList todos={filterTodos(query.data, filter)} userId={userId} />
      )}
    </main>
  );
}
```

9. `src/index.css` oxiriga qoida qoʻshing: toʻq mavzu tizim elementlarining ranglarini oʻzgartiradi.

```css title="src/index.css (fayl oxiriga qoʻshing)"
:root[data-theme="dark"] {
  color-scheme: dark;
}
```

10. Mavzuni almashtiring va sahifani qayta yuklang — mavzu saqlanib qoladi. DevToolsda Application yorligʻida localStorage omborini toping: u yerda `ui-storage` kaliti paydo boʻldi.

## Oʻz-oʻzini tekshirish

- [ ] Men store yarataman va uning holati bilan actionlarining turlarini belgilayman.
- [ ] Men `useShallow` orqali bir nechta maydonni tanlayman va bu nima uchun kerakligini bilaman.
- [ ] Men `persist`ni ulayman va `localStorage`dagi maʼlumotlarni koʻraman.
- [ ] Men server maʼlumotlarini storega qoʻymayman.
