---
title: "Shaxsiy kabinet: eslatmalarni tahrirlash va tushunarli xatolar"
difficulty: hard
estimate: 120
summary: "Klientni takomillashtiramiz: eslatmalarni tahrirlash, yuklanish holatlari, tushunarli xatolar va xabar bilan chiqish."
---

## Vazifa

Darsdagi klient tizimga kirishni, eslatma qoʻshishni va oʻchirishni biladi. Undan qulay ilova yasang: joyida tahrirlash, yuklanish indikatorlari, tushunarli xato xabarlari. Shu bilan birga tokenni avtomatik yangilash interfeysga xalaqit bermasligiga ishonch hosil qiling.

## Nima qilish kerak

- [ ] Serverga `auth` bilan `PUT /api/notes/:id` qoʻshing: eslatmani faqat uning muallifi oʻzgartirishi mumkin.
- [ ] `Cabinet` ga tahrirlash rejimini qoʻshing: «Oʻzgartirish» tugmasi eslatmani «Saqlash» va «Bekor qilish» tugmalari bilan maydonga aylantiradi.
- [ ] Eslatmalar yuklanayotganda yuklanish holatini qoʻshing va soʻrov davomida forma tugmasini oʻchirib qoʻying.
- [ ] Soʻrov xato qaytarsa (2xx emas), roʻyxat ustida `error` maydonidagi xabarni koʻrsating.
- [ ] Boʻsh eslatmalarni yubormang va muvaffaqiyatsiz soʻrovda matnni yoʻqotmang.
- [ ] Chiqishdan keyin `/login` da «Siz tizimdan chiqdingiz» xabarini koʻrsating.
- [ ] Nomaʼlum manzillar uchun shaxsiy kabinetga havola bilan stub-marshrut qoʻshing.
- [ ] Access-token muddatini `"30s"` qilib qoʻying va 30 soniyadan keyin soʻrovlar qayta kirishsiz oʻtishini tekshiring.

## Tayyorlik mezonlari

- [ ] Eslatmalarni tahrirlash, qoʻshish va oʻchirish sahifani qayta yuklamasdan ishlaydi.
- [ ] Server mavjud boʻlmaganda boʻsh ekran emas, tushunarli xabar koʻrinadi.
- [ ] Access-token muddati tugagandan keyin soʻrovlar qayta kirishsiz oʻtadi.
- [ ] Begona eslatmani oʻzgartirib boʻlmaydi: server 403 javob beradi.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Eslatmani ikki komponentga ajrating: `Note` (matn va tugmalar) va `NoteEdit` (maydon va tugmalar). Hozir tahrirlanayotgan eslatmaning identifikatorini `Cabinet` holatida saqlang.
:::

:::tip Chiqishdan keyingi xabar
Chiqishdan oldin `sessionStorage` ga bayroq yozing, kirish formasi esa uni oʻqiydi, xabarni koʻrsatadi va oʻchiradi. Shunday qilib matn boshqa sahifaga oʻtishdan keyin ham saqlanib qoladi.
:::

## Qanday topshirish kerak

Ikkala loyihani `notes-server` va `notes-client` papkalari bilan bitta repozitoriyga joylang. Qisqa video yozing yoki skrinshotlar oling: eslatmani tahrirlash va server oʻchirilgandagi xato xabari. Havola va materiallarni yuboring.
