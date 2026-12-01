---
title: "MobX: observable, computed, action va observer"
duration: 40
summary: "Treker holatini makeAutoObservable bilan klassda tasvirlaymiz va uni observer, autorun va reaction orqali Reactga ulaymiz"
tags: [mobx, observer, computed, reaktivlik]
resources:
  - type: docs
    title: "MobX va React oʻn daqiqada"
    url: https://mobx.js.org/getting-started
    lang: en
    note: "Butun boʻlim: kuzatiladigan holat, hisoblanadigan qiymatlar, actionlar va observer komponent. Dars amaliyoti shu qadamlar boʻyicha boradi."
  - type: docs
    title: "MobX: React bilan integratsiya"
    url: https://mobx.js.org/react-integration
    lang: en
    note: "observer komponentni qanday qilib reaktiv qilishi va render vaqtida nimalarni kuzatishi haqidagi boʻlim."
  - type: docs
    title: "MobX: reaktivlik qanday ishlaydi"
    url: https://mobx.js.org/understanding-reactivity
    lang: en
    note: "Kuzatiladigan maʼlumotlarga reaksiyalar va hisoblanadigan qiymatlar haqidagi boʻlimlar: nima va qachon qayta hisoblanadi."
---

Zustand va Redux sizdan holatning qaysi qismini tanlashni va qachon qayta chizilishni oʻzingiz hal qilishingizni soʻraydi. MobX boshqa tomondan keladi: siz holatni tasvirlaysiz, kutubxona esa kim nimalarni oʻqigani kuzatadi. Komponent aynan u koʻrsatgan narsa oʻzgarganda qayta chiziladi. Bu darsda biz treker holatini MobX uslubida qayta yozamiz.

## Nazariya

### Toʻrtta tushuncha

- `observable` — kuzatiladigan holat. Konstruktordagi `makeAutoObservable(this)` chaqiruvi klassning barcha maydonlarini shunday qiladi.
- `computed` — hisoblanadigan qiymat, getter. Faqat bogʻliqliklar oʻzgarganda qayta hisoblanadi va natijani eslab qoladi.
- `action` — holatni oʻzgartiruvchi metod. Kuzatiladigan maydonni action tashqarisida oʻzgartirish mumkin emas: standart holatda MobX buni konsolda ogohlantiradi.
- `observer` — `mobx-react-lite`dan oʻram. U komponentni render vaqtida oʻqigan hamma narsasiga obuna qiladi.

```ts title="Klassdagi holat"
class CounterStore {
  count = 0;

  constructor() {
    makeAutoObservable(this);
  }

  get double() {
    return this.count * 2;
  }

  increase() {
    this.count += 1;
  }
}
```

### Reaksiyalar

`autorun` darhol va oʻqigan maʼlumotlari har safar oʻzgarganda ishga tushadi. `reaction` aniq bitta qiymatni kuzatadi va ikkinchi funksiyani faqat u oʻzgarganda ishga tushiradi. Farq muhim: `autorun` oʻqib ulgurgan hamma narsaga, `reaction` esa faqat birinchi funksiya qaytargan narsaga reaksiya qiladi. Shunday qilib holat React tashqarisidagi narsalar bilan bogʻlanadi: konsol, `localStorage`, animatsiya.

```ts
autorun(() => console.log(store.filter));

reaction(
  () => store.filter,
  (filter) => localStorage.setItem("filter", filter),
);
```

### Asinxronlik va runInAction

`await`dan soʻng siz allaqachon action tashqarisidasiz va kuzatiladigan maydonlarga toʻgʻridan-toʻgʻri qiymat tayinlash mumkin emas. `runInAction` oʻrami yangi action ochadi va ogohlantirishni olib tashlaydi.

### MobX va server maʼlumotlari

MobX klient holatini boshqaradi. Server maʼlumotlarini ham storega qoʻyish mumkin, lekin yuklash, kesh va qaytalarni qoʻlda yozishga toʻgʻri keladi. Shuning uchun MobX va TanStack Query juftligi tez-tez uchraydi. Biz ham shunday qilamiz: storeda filtrlar yotadi, vazifalarni yuklash esa qoʻlda yozilgan.

Amaliyotdagi `loadTodos`ni tahlil qiling. `await`gacha `status` oʻzgaradi — bu ruxsat etilgan, kod hali ham action ichida bajarilmoqda. `await`dan soʻng oʻzgarishlar `runInAction`ga oʻralgan. Hammasi ishlay boshlagach, filtrlarni bosib koʻring va konsolda kuzating: `autorun` har bir oʻzgarishda chop etadi, chunki u ham `filter`, ham `visibleTodos`ni oʻqiydi. `reaction` esa `localStorage`ga jim yozadi — Application varagʻida `saved-filter` kalitini tekshiring.

:::tip Maslahat
Har bir ilovaga store klassining bitta ekzemplyari. Uni oʻsha yerda, store faylida yarating va eksport qiling — MobX hujjatlarida shunday qilinadi.
:::

## Amaliyot

1. Paketlarni oʻrnating.

```bash title="Terminal"
npm install mobx mobx-react-lite
```

2. Store yarating: maydonlar va hisoblanadigan qiymatlar.

```ts title="src/store/TodosStore.ts"
import { makeAutoObservable, runInAction } from "mobx";
import { fetchTodos } from "../api/todos";
import type { Filter, Todo } from "../types";

export class TodosStore {
  todos: Todo[] = [];
  status: "idle" | "loading" | "error" = "loading";
  filter: Filter = "all";
  userId = 1;

  constructor() {
    makeAutoObservable(this);
  }

  get visibleTodos(): Todo[] {
    if (this.filter === "active") {
      return this.todos.filter((todo) => !todo.completed);
    }
    if (this.filter === "done") {
      return this.todos.filter((todo) => todo.completed);
    }
    return this.todos;
  }

  get leftCount(): number {
    return this.todos.filter((todo) => !todo.completed).length;
  }
```

3. Actionlarni qoʻshib yozing va ekzemplyar yarating.

```ts title="src/store/TodosStore.ts (davomi)"
  setFilter(filter: Filter) {
    this.filter = filter;
  }

  setUserId(userId: number) {
    this.userId = userId;
    void this.loadTodos();
  }

  async loadTodos() {
    this.status = "loading";
    try {
      const todos = await fetchTodos(this.userId);
      runInAction(() => {
        this.todos = todos;
        this.status = "idle";
      });
    } catch {
      runInAction(() => {
        this.status = "error";
      });
    }
  }
}

export const todosStore = new TodosStore();
```

4. Reaksiyalarni tasvirlang: biri konsolga yozadi, ikkinchisi filtrni saqlaydi.

```ts title="src/store/reactions.ts"
import { autorun, reaction } from "mobx";
import { todosStore } from "./TodosStore";

autorun(() => {
  const count = todosStore.visibleTodos.length;
  console.log("Filtr:", todosStore.filter, "koʻrinadigan vazifalar:", count);
});

reaction(
  () => todosStore.filter,
  (filter) => localStorage.setItem("saved-filter", filter),
);

const savedFilter = localStorage.getItem("saved-filter");
if (savedFilter === "active" || savedFilter === "done" || savedFilter === "all") {
  todosStore.setFilter(savedFilter);
}
```

5. Reaksiyalarni `main.tsx`da ulang: `import "./store/reactions";` qatorini boshqa importlar yoniga qoʻshing.

6. Komponentlarni yarating. `observer` ularni store obunachilariga aylantiradi.

```tsx title="src/components/Controls.tsx"
import { observer } from "mobx-react-lite";
import { todosStore } from "../store/TodosStore";
import type { Filter } from "../types";

const FILTERS: Filter[] = ["all", "active", "done"];

export const FilterBar = observer(function FilterBar() {
  return (
    <div>
      {FILTERS.map((item) => (
        <button
          key={item}
          disabled={item === todosStore.filter}
          onClick={() => todosStore.setFilter(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
});
```

7. Shu faylga foydalanuvchi tanlovini qoʻshing.

```tsx title="src/components/Controls.tsx (davomi)"
const USERS = [1, 2, 3];

export const UserPicker = observer(function UserPicker() {
  return (
    <div>
      {USERS.map((id) => (
        <button
          key={id}
          disabled={id === todosStore.userId}
          onClick={() => todosStore.setUserId(id)}
        >
          Foydalanuvchi {id}
        </button>
      ))}
    </div>
  );
});
```

8. Va hisoblanadigan qiymatlarni oʻqiydigan vazifalar roʻyxati.

```tsx title="src/components/Controls.tsx (davomi)"
export const TodoBoard = observer(function TodoBoard() {
  const { status, visibleTodos, leftCount } = todosStore;
  if (status === "loading") return <p>Yuklanmoqda…</p>;
  if (status === "error") return <p>Vazifalarni yuklab boʻlmadi</p>;

  return (
    <>
      <p>Qoldi: {leftCount}</p>
      <ul>
        {visibleTodos.map((todo) => (
          <li key={todo.id}>
            {todo.completed ? "[x]" : "[ ]"} {todo.title}
          </li>
        ))}
      </ul>
    </>
  );
});
```

9. `App`ni yigʻing.

```tsx title="src/App.tsx"
import { useEffect } from "react";
import { FilterBar, TodoBoard, UserPicker } from "./components/Controls";
import { todosStore } from "./store/TodosStore";

export default function App() {
  useEffect(() => {
    void todosStore.loadTodos();
  }, []);

  return (
    <main>
      <h1>Vazifalar</h1>
      <FilterBar />
      <UserPicker />
      <TodoBoard />
    </main>
  );
}
```

10. Konsolni oching va filtrlarni bosib koʻring: `autorun` har bir oʻzgarishda chop etadi. Sahifani qayta yuklang — filtr saqlangan, uni `reaction` qaytardi.

## Oʻz-oʻzini tekshirish

- [ ] Men `makeAutoObservable`, `computed` va `action` nima qilishini tushuntiraman.
- [ ] Men komponentlarni `observer`ga oʻrayman va ularning qanday yangilanishini koʻraman.
- [ ] Men `await`dan soʻng `runInAction` nima uchun kerakligini bilaman.
- [ ] Men `autorun` va `reaction` yozdim va ularning konsolda ishlashini koʻrdim.
