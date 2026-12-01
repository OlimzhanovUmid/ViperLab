---
title: "Eslatma muharriri, teglar boʻyicha filtr va saqlash indikatori"
difficulty: normal
estimate: 100
summary: "Ilovani tahrirlash formasi, bir nechta teg boʻyicha filtr va avtosaqlash indikatori bilan toʻldirasiz — hammasi qatʼiy turlar bilan."
---

## Vazifa

Darsdagi ilova eslatma qoʻshish va oʻchirishni biladi. Haqiqiy interfeysdan boʻlmay turmaydigan uch narsani qoʻshing: joyida tahrirlash, darhol bir nechta teg boʻyicha filtr va «Saqlandi» indikatori. Har biri yangi turlarni talab qiladi: callbackli proplar, massiv-holat va tozalashli effekt.

## Nima qilish kerak

- [ ] `{ note: Note; onSave: (draft: NoteDraft) => void; onCancel: () => void }` proplarli `EditNoteForm` komponentini yarating; maydon qiymatlarini `useState`da saqlang, yuborishni `FormEvent<HTMLFormElement>` bilan qayta ishlang.
- [ ] `NoteCard`da `boolean` turidagi `isEditing` holatini qoʻshing va matn yoki formani koʻrsating.
- [ ] `{ tags: string[]; selected: string[]; onChange: (next: string[]) => void }` proplarli `TagsFilter` yozing; tanlangan teglarni `useState<string[]>`da saqlang.
- [ ] Eslatmalarni shunday filtrlangki, tanlangan teglardan kamida bittasiga ega eslatma mos kelsin.
- [ ] `children: ReactNode` xususiyatli `Layout` yarating.
- [ ] `useRef<HTMLDivElement>(null)` orqali roʻyxatni yangi eslatmagacha aylantiring, `useEffect` va `setTimeout` orqali esa taymerni tozalab, bir yarim soniya «Saqlandi» yozuvini koʻrsating.
- [ ] `npm run typecheck`da xatosiz natijaga erishing.

## Tayyorlik mezonlari

- [ ] `npm run typecheck` xato chiqarmaydi, kodda `any` yoʻq.
- [ ] Eslatma joyida tahrirlanadi, oʻzgarishlar qayta yuklashdan keyin ham saqlanadi.
- [ ] Filtr bir vaqtda bir nechta teg bilan ishlaydi.
- [ ] «Saqlandi» indikatori paydo boʻladi va yoʻqoladi, konsolda xatolar yoʻq.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Bir nechta teg boʻyicha filtr — bu `selected.length === 0 || note.tags.some((tag) => selected.includes(tag))`. Aylantirish uchun roʻyxat blokiga `ref`ni qoʻying va qoʻshishdan keyin `listRef.current?.scrollIntoView({ behavior: "smooth" })`ni chaqiring.
:::

:::note Eslab qoling
`useEffect`dan faqat biror narsa ishga tushirganingizda tozalash funksiyasini qaytaring: taymer, obuna. TypeScript effekt hech narsa yoki shunday funksiya qaytarishini tekshiradi.
:::

## Qanday topshirish kerak

Loyihani joylang va sahifa va repozitoriy havolalarini, shuningdek tahrirlash, filtr va indikator koʻrinadigan qisqa video yuboring.
