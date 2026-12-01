---
title: "Jonli kartalar: hover-effektlar va paydo boʻlish"
difficulty: normal
estimate: 75
summary: "Kursorga silliq javob beradigan kartalar va yuklashda paydo boʻladigan sarlavha bilan sahifa."
---

## Vazifa

Harakatni yordam beradigan, chalgʻitmaydigan qilib qoʻshishni oʻrganish. Siz bir nechta kartali sahifani olasiz va uchta effekt qoʻshasiz: silliq hover, yuklashda paydo boʻlish va kalit kadrlar boʻyicha animatsiya. Har bir effekt qisqa va maʼnoli boʻlishi kerak — va oʻquvchi kamroq harakat soʻrasa, oʻchib qolishi kerak.

## Nima qilish kerak

- [ ] Sarlavha va toʻrtta kartadan iborat setkali `cards.html` sahifasini yarating.
- [ ] Kartalarga `transform` va `box-shadow` uchun 0.3 soniyalik `transition` qoʻshing.
- [ ] Kursor kartaning ustiga kelganda karta 4 piksel koʻtariladi va soya oladi.
- [ ] Karta ichidagi tugma yoki havolaga fon rangi uchun 0.2 soniyalik `transition` qoʻshing.
- [ ] Sarlavhaning paydo boʻlishi uchun `@keyframes`ni tasvirlang: shaffoflik va pastga siljishdan oddiy holatga.
- [ ] Sarlavhaga 0.8 soniyalik animatsiyani qoʻllang.
- [ ] Kalit kadrlar boʻyicha bitta urgʻuli effekt qoʻshing — masalan, uch marta biroz kattalashadigan belgi (badge).
- [ ] Animatsiyalar va oʻtishlarni oʻchiradigan `prefers-reduced-motion: reduce` media soʻrovini qoʻshing.

## Tayyorlik mezonlari

- [ ] Effektlar silliq, sakrashlarsiz; kursor kartaning ustiga kelganda kartalar qoʻshnilarga tegmaydi.
- [ ] Faqat `transform`, `opacity`, ranglar va soya animatsiyalanadi, `width`, `height` va `top` esa emas.
- [ ] Hech qanday animatsiya cheksiz takrorlanmaydi.
- [ ] Tizimda kamaytirilgan harakat yoqilganda barcha effektlar oʻchadi.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Oʻtishni elementning oddiy holatida, kursor kelishidan oldin belgilang. Agar `transition`ni `:hover` ichida yozsangiz, effekt faqat kursor kelganda ishlaydi, kursor ketganda esa oʻzgarish bir zumda boʻladi.
:::

## Qanday topshirish kerak

Loyiha papkasining arxivini va kartaga kursor olib borilishi hamda sarlavha paydo boʻlishi koʻrinadigan qisqa ekran yozuvini yuboring.
