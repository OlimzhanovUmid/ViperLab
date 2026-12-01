---
title: "Kutubxonasiz: useReducer va Context"
duration: 35
summary: "Filtrlar va foydalanuvchi tanlovini useReducer bilan Contextga koʻchiramiz va bu yondashuv qayerda qulay, qayerda esa muammolar boshlanishini ochiq koʻramiz"
tags: [react, kontekst, useReducer, klient holati]
resources:
  - type: docs
    title: "Redux Essentials: sharh va tushunchalar"
    url: https://redux.js.org/tutorials/essentials/part-1-overview-concepts
    lang: en
    note: "Actionlar, reducerlar va store haqidagi boʻlimlar: useReducer qurilgan gʻoyalar bilan bir xil. Redux haqidagi darslarda asqotadi."
  - type: docs
    title: "Redux: holatni qanday tashkil etish"
    url: https://redux.js.org/faq/organizing-state
    lang: en
    note: "Ichma-ich va oʻzaro bogʻliq maʼlumotlarni qanday saqlash haqidagi savol: holat nima uchun tekis lugʻat shaklida tuziladi."
  - type: docs
    title: "Redux Toolkit nima uchun zamonaviy Reduxdir"
    url: https://redux-toolkit.js.org/introduction/why-rtk-is-redux-today
    lang: en
    note: "Dastlabki boʻlimlar: Toolkit qoʻlda sozlashdagi qanday muammolarni hal qiladi. Xuddi shu qiyinchiliklar oʻz qoʻli bilan yigʻilgan Contextni ham kutadi."
---

Klient holati uch-besh komponentga kerak boʻlganda uni proplar orqali uzatish zeriktirib qoʻyadi. Reactda buning uchun oʻrnatilgan vositalar bor: `useReducer` barcha oʻzgarishlarni bitta joyda toʻplaydi, Context esa natijani daraxt boʻylab tarqatadi. Kutubxonalar kerak emas. Bu darsda biz treker filtrlarini Contextga koʻchiramiz va bu yondashuv qayerda qulay, qayerda esa muammolar boshlanishini ochiq koʻramiz.

## Nazariya

### useReducer: barcha oʻzgarishlar bitta joyda

`useState` holat bitta qiymat boʻlganda yaxshi ishlaydi. Agar oʻzaro bogʻliq maydonlar bir nechta boʻlsa, oʻzgarishlar mantiqi komponentlar boʻylab tarqalib ketadi. `useReducer` uni sof `(state, action) => newState` funksiyasiga yigʻadi. Komponent faqat action yuboradi — «filtrni oʻrnating», — holat qanday oʻzgarishini esa reducer hal qiladi.

Bu nima beradi:

- oʻzgarishlar mantiqi bitta faylda yotadi, uni oʻqish va testlash oson;
- `Action` turi umuman yuzaga kelishi mumkin boʻlgan hamma narsani sanab oʻtadi;
- TypeScript reducer birorta actionni ham unutmaganini tekshirib beradi.

### Context: holat uchun pochta qutisi

`createContext` kanal yaratadi, `Provider` unga qiymat qoʻyadi, `useContext` esa provayder ostidagi istalgan komponentda shu qiymatni oladi. Proplarni endi har bir qavatdan oʻtkazish shart emas.

### Bu qachon yetarli

- holatlar koʻp emas va hammasi bitta sohaga tegishli: mavzu, til, ochiq panel;
- yangilanishlar kam, isteʼmolchi komponentlar esa oʻntadan kam;
- actionlar tarixi kerak emas.

### Muammolar qayerda boshlanadi

1. Context holatning bir qismiga obuna boʻlishni bilmaydi: bitta filtr oʻzgardi — `useContext`ni chaqirgan hamma qayta chiziladi. Bir nechta kontekstga boʻlishga toʻgʻri keladi.
2. Asinxronlik qoʻlda yoziladi: yuklanmoqda holati, xato va soʻrovni bekor qilish komponentlarda qoladi.
3. Provayder har bir renderda yangi `value` obyektini yaratadi, agar `useMemo`ni eslab qolmasangiz.
4. Actionlar tarixi va orqaga surish yoʻq: xatolarni `console.log` orqali izlaymiz.
5. Har bir test komponentni provayderga oʻraydi.

:::tip Maslahat
Holat konteksti va `dispatch` kontekstini ajrating. `dispatch` funksiyasi renderlar orasida oʻzgarmaydi, shuning uchun faqat action yuboradigan komponentlar ortiqcha qayta chizilmaydi.
:::

## Amaliyot

Filtr, qidiruv va foydalanuvchi tanlovini `App`dan Contextga chiqaramiz.

1. `useTodos` hookiga `userId` qabul qilishni oʻrgating — endi roʻyxat klient holatiga bogʻliq.

```ts title="src/hooks/useTodos.ts"
import { useEffect, useState } from "react";
import type { Todo } from "../types";

export function useTodos(userId: number) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?userId=" + userId)
      .then((response) => response.json() as Promise<Todo[]>)
      .then((data) => setTodos(data))
      .finally(() => setIsLoading(false));
  }, [userId]);

  return { todos, isLoading };
}
```

2. Klient holatini yarating: turlar, actionlar va reducer.

```tsx title="src/state/clientState.tsx"
import { createContext, useContext, useReducer } from "react";
import type { Dispatch, ReactNode } from "react";
import type { Filter } from "../types";

export type ClientState = {
  filter: Filter;
  userId: number;
  search: string;
};

export type ClientAction =
  | { type: "filter/set"; payload: Filter }
  | { type: "user/set"; payload: number }
  | { type: "search/set"; payload: string };

const initialState: ClientState = { filter: "all", userId: 1, search: "" };

function clientReducer(state: ClientState, action: ClientAction): ClientState {
  switch (action.type) {
    case "filter/set":
      return { ...state, filter: action.payload };
    case "user/set":
      return { ...state, userId: action.payload };
    case "search/set":
      return { ...state, search: action.payload };
  }
}
```

3. Shu faylga ikkita kontekst va provayderni qoʻshing.

```tsx title="src/state/clientState.tsx (davomi)"
const StateContext = createContext<ClientState | null>(null);
const DispatchContext = createContext<Dispatch<ClientAction> | null>(null);

export function ClientStateProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(clientReducer, initialState);

  return (
    <StateContext.Provider value={state}>
      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>
    </StateContext.Provider>
  );
}
```

4. Va tekshiruvli ikkita hook: ularni provayder tashqarisida chaqirish mumkin emas.

```tsx title="src/state/clientState.tsx (davomi)"
export function useClientState(): ClientState {
  const state = useContext(StateContext);
  if (state === null) {
    throw new Error("useClientState ClientStateProvider tashqarisida chaqirildi");
  }
  return state;
}

export function useClientDispatch(): Dispatch<ClientAction> {
  const dispatch = useContext(DispatchContext);
  if (dispatch === null) {
    throw new Error("useClientDispatch ClientStateProvider tashqarisida chaqirildi");
  }
  return dispatch;
}
```

5. Komponentlarni yarating. Har biri kontekstdan oʻziga kerakligini oladi, lekin obuna baribir butun obyektga amalga oshiriladi.

```tsx title="src/components/Dashboard.tsx"
import { useTodos } from "../hooks/useTodos";
import { useClientDispatch, useClientState } from "../state/clientState";
import type { Filter } from "../types";

const FILTERS: Filter[] = ["all", "active", "done"];

export function FilterBar() {
  const dispatch = useClientDispatch();
  const { filter } = useClientState();

  return (
    <div>
      {FILTERS.map((item) => (
        <button
          key={item}
          disabled={item === filter}
          onClick={() => dispatch({ type: "filter/set", payload: item })}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
```

6. Shu faylga qidiruv maydonini qoʻshing.

```tsx title="src/components/Dashboard.tsx (davomi)"
export function SearchBox() {
  const dispatch = useClientDispatch();
  const { search } = useClientState();

  return (
    <input
      value={search}
      onChange={(event) =>
        dispatch({ type: "search/set", payload: event.target.value })
      }
      placeholder="Noma boʻyicha qidirish"
    />
  );
}
```

Endi foydalanuvchi tanlovi.

```tsx title="src/components/Dashboard.tsx (davomi)"
const USERS = [1, 2, 3];

export function UserPicker() {
  const dispatch = useClientDispatch();
  const { userId } = useClientState();

  return (
    <div>
      {USERS.map((id) => (
        <button
          key={id}
          disabled={id === userId}
          onClick={() => dispatch({ type: "user/set", payload: id })}
        >
          Foydalanuvchi {id}
        </button>
      ))}
    </div>
  );
}
```

7. Va server maʼlumotlariga filtr va qidiruvni qoʻllaydigan roʻyxat.

```tsx title="src/components/Dashboard.tsx (davomi)"
export function TodoBoard() {
  const { filter, search, userId } = useClientState();
  const { todos, isLoading } = useTodos(userId);

  if (isLoading) return <p>Yuklanmoqda…</p>;

  const query = search.toLowerCase();
  const visibleTodos = todos.filter((todo) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "active" && !todo.completed) ||
      (filter === "done" && todo.completed);
    return matchesFilter && todo.title.toLowerCase().includes(query);
  });

  return (
    <ul>
      {visibleTodos.map((todo) => (
        <li key={todo.id}>
          {todo.completed ? "[x]" : "[ ]"} {todo.title}
        </li>
      ))}
    </ul>
  );
}
```

8. Ilovani provayderga oʻrang.

```tsx title="src/App.tsx"
import { FilterBar, SearchBox, TodoBoard, UserPicker } from "./components/Dashboard";
import { ClientStateProvider } from "./state/clientState";

export default function App() {
  return (
    <ClientStateProvider>
      <main>
        <h1>Vazifalar</h1>
        <FilterBar />
        <SearchBox />
        <UserPicker />
        <TodoBoard />
      </main>
    </ClientStateProvider>
  );
}
```

9. Har bir komponent funksiyasining birinchi qatoriga `console.log("render")` qoʻshing, konsolni oching va tugmalarni bir necha marta bosing. Barcha toʻrtta komponent chop etadi — bu butun holatga obuna. Loglarni olib tashlang.

## Oʻz-oʻzini tekshirish

- [ ] Men reducer nima qilishini va `type` maydoni nima uchun kerakligini tushuntira olaman.
- [ ] Men filtrlar Contextda saqlanadigan ilova yigʻdim.
- [ ] Men kontekstning barcha isteʼmolchilari har qanday oʻzgarishda qayta chizilishini koʻrdim.
- [ ] Men Zustand yoki Redux Toolkit oʻrnatilishiga sabab boʻladigan uchta muammoni ayta olaman.
