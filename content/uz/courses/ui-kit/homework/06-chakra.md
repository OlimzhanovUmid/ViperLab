---
title: "Chakra UI dagi kabinet: joylashtirish, jadval va qoʻshish dialogi"
difficulty: normal
estimate: 90
summary: "Chakra UI da kabinetni toʻliq yigʻasiz va maydonni tekshirib, jadvalga qoʻshimcha qiladigan dialog qoʻshasiz."
---

## Vazifa

6-darsda siz kartalar va qidiruvdan iborat kabinet yigʻdingiz. Uni toʻliq sahifagacha toʻldiring: ikki ustunli joylashtirish, darslar jadvali va maydonni tekshiruvchi «Dars qoʻshish» dialogi. Shunday qilib siz tarkibiy komponentlar — `Table` va `Dialog` — bilan va real maketda style props bilan mashq qilasiz.

## Nima qilish kerak

- [ ] `cabinet-chakra` loyihasini davom ettiring: joylashtirishni `Box` va `Stack` da yigʻing — chapda profil, oʻngda kontent, telefonda bitta ustunda.
- [ ] Profil kartasini yasang: `Box` da inisiallar bilan avatar, yonida ism va guruh.
- [ ] Darslar jadvalini `striped` bilan `Table.Root`, `Table.Header`, `Table.Row`, `Table.Cell` da chiqaring.
- [ ] Holatni `Badge` orqali koʻrsating, holat qiymatiga qarab `colorPalette` ni tanlang.
- [ ] Ikkita `Field` li — nomi va sana — «Dars qoʻshish» dialogini `Dialog.Root` da qoʻshing.
- [ ] Nomni tekshiring: uch belgidan qisqa boʻlsa, maydon `invalid` va `errorText` oladi.
- [ ] `Dialog.Footer` dagi «Qoʻshish» tugmasi `Dialog.ActionTrigger` orqali oynani yopadi va jadvalga satr qoʻshadi.

## Tayyorlik mezonlari

- [ ] Telefonda profil kontent ustida, kompyuterda — chapda turadi
- [ ] Xatoli forma dialogni yopmaydi va boʻsh satr qoʻshmaydi
- [ ] Dialog Escape va «Bekor qilish» tugmasi bilan yopiladi
- [ ] Loyihada bitta ham CSS fayli yoʻq: faqat style props

## Maslahatlar

:::tip Qayerdan boshlash kerak
Darslar roʻyxatini `useState` da saqlang va proplar orqali pastga uzating. Adaptiv joylashtirish uchun `direction={{ base: "column", md: "row" }}` li bitta `Stack` yetadi — alohida grid kerak emas.
:::

## Qanday topshirish kerak

Loyihani joylang va sahifa bilan repozitoriyaga havolani yuboring. Qaysi style propsdan eng koʻp foydalanganingizni yozib oling.
