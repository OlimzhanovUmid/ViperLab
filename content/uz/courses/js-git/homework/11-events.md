---
title: "Tezkor tugmalar bilan vazifalar roʻyxati"
difficulty: normal
estimate: 90
summary: "Vazifalar roʻyxati: unda vazifalarni qoʻshish, belgilash va oʻchirish mumkin, kiritish maydoni esa klaviaturadan boshqariladi."
---

## Vazifa

Darsdagi vazifalar roʻyxatini takomillashtiring: bajarilgan vazifalar hisoblagichini, roʻyxatni tozalashni va klaviatura bilan ishlashni qoʻshing. Vazifa `addEventListener`, `event` obyekti va `preventDefault` ni mustahkamlab beradi.

## Nima qilish kerak

- [ ] 11-darsdagi vazifalar roʻyxati loyihasini oling yoki uni qaytadan yigʻing: maydonli forma, roʻyxat va hisoblagich.
- [ ] Vazifani faqat tugma bilan emas, balki Enter tugmasi bilan ham qoʻshing — forma ichida bu avtomatik sodir boʻladi, tekshiring.
- [ ] Vazifa matnini bosganda `done` klassini qoʻshing yoki olib tashlang, «Oʻchirish» tugmasi bilan vazifani olib tashlang.
- [ ] `#` manzilli «Hammasini tozalash» havolasini qoʻshing. Bosilganda u barcha vazifalarni oʻchirishi va manzilga oʻtmasligi kerak — `preventDefault` lazim boʻladi.
- [ ] Kiritish maydonida Escape tugmasi bosilganda maydonni tozalang va `focus()` orqali fokusni qaytaring.
- [ ] `input` hodisasi maydon ostida kiritilgan belgilar sonini chop etishi kerak.
- [ ] Hisoblagichni «Jami: N, bajarildi: M» satrida koʻrsating va har bir amaldan soʻng yangilang.
- [ ] Boʻsh satrni roʻyxatga qoʻshmang: qoʻshishdan oldin `trim()` bilan tekshiring.

## Tayyorlik mezonlari

- [ ] Vazifa qoʻshilgandan va havola bosilgandan soʻng sahifa qayta yuklanmaydi.
- [ ] Escape va Enter tavsiflangandek ishlaydi.
- [ ] Hisoblagich doim sahifada koʻrinadigan narsaga mos keladi.
- [ ] Konsol toza: xato yoʻq.

## Maslahatlar

:::tip Qayerdan boshlash kerak
`updateCount()` funksiyasini har bir ishlovchining oxirida chaqiring. Bajarilgan vazifalar `list.querySelectorAll(".done").length` ifodasi bilan hisoblanadi.
:::

:::warning Ehtiyot boʻling
`#` manzilli havola `preventDefault` siz manzil qatoriga «#» belgisini qoʻshadi va sahifani boshiga oʻtqizib yuboradi. Aynan shu — brauzerning standart holatdagi harakati.
:::

## Qanday topshirish kerak

Loyihaning uchta faylini arxiv sifatida va qoʻshish, oʻchirish hamda tugmalar ishlashi koʻrinadigan qisqa videoni yuboring.
