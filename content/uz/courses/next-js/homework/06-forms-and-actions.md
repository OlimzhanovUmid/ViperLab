---
title: "Eslatmani tahrirlash: yana bir Server Action"
difficulty: normal
estimate: 75
summary: "/notes/[id]/edit sahifasi mavjud eslatmani oʻzgartiradigan va uning sahifasiga qaytaradigan forma bilan."
---

## Vazifa

Darsda forma eslatma yaratgan. Endi tahrirlash sahifasini qiling: joriy sarlavha va matn bilan maydonlar, saqlash eslatmani oʻzgartiradi va foydalanuvchi uning sahifasiga qaytadi. Usul oʻsha, lekin uzatish kerak boʻlgan narsa koʻproq: server funksiyasi qaysi eslatmani oʻzgartirishni bilishi kerak.

## Nima qilish kerak

- [ ] `app/notes/[id]/edit` papkasini `page.tsx` fayli bilan yarating: sahifa `params`ni oʻqiydi, eslatmani `getNote` orqali yuklaydi va u boʻlmasa `notFound()`ni chaqiradi
- [ ] Eslatmani yangi `app/notes/[id]/note-edit-form.tsx` klient komponentiga uzating
- [ ] Joriy qiymatlarni `defaultValue` orqali maydonlarga qoʻying
- [ ] Formaga identifikatorli yashirin maydon qoʻshing: `<input type="hidden" name="id" defaultValue={note.id} />`
- [ ] `app/notes/actions.ts`ga `createNote`dagidek tekshiruvli `updateNote` funksiyasini qoʻshing
- [ ] Eslatmani formadagi identifikator boʻyicha toping, uning `title` va `text`ini oʻzgartiring, soʻng `revalidatePath("/notes")` va eslatma sahifasiga `redirect`ni chaqiring
- [ ] Eslatma sahifasiga `/notes/{id}/edit` manziliga «Tahrirlash» havolasini qoʻshing

## Tayyorlik mezonlari

- [ ] `/notes/1/edit` toʻldirilgan maydonlar bilan ochiladi
- [ ] Saqlagandan keyin siz eslatma sahifasidasiz, roʻyxatda esa yangi sarlavha
- [ ] Ikkita belgidan iborat sarlavha saqlanmaydi, forma ostida xato xabari koʻrinadi
- [ ] `/notes/99/edit` 404 sahifasini koʻrsatadi
- [ ] Terminalda xato yoʻq

## Maslahatlar

:::tip Qayerdan boshlash kerak
Forma deyarli `NoteForm`ning nusxasi, sahifa esa 5-darsdagi eslatma sahifasining nusxasi, faqat `<main>` ichida forma bor. `edit` papkasidan maʼlumotlarga yoʻl — `../../data`.
:::

:::warning Tez-tez uchraydigan xato
Eslatma identifikatorini server funksiyasida `formData.get("id")`dan oʻqing, u yerga prop uzatishga urinmang: serverdagi funksiya brauzer holati haqida hech narsa bilmaydi. Va `redirect`ni `try/catch`ga qoʻymang.
:::

:::tip Qayerga qarash kerak
Oʻtish manzilini shablon satr bilan yarating: `` redirect(`/notes/${id}`) ``. «Tahrirlash» havolasini esa `app/notes/[id]/page.tsx`dagi `NoteView` komponentiga, «Eslatmalarga qaytish» yoniga qoʻying.
:::

## Qanday topshirish kerak

Loyihani GitHubga push qiling va repozitoriyaga havolani hamda uchta skrinshotni yuboring: toʻldirilgan maydonli forma, saqlashdan keyingi eslatma sahifasi va xato xabari.
