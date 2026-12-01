---
title: "HTTP va REST: klient server bilan qanday muloqot qiladi"
duration: 30
summary: "Soʻrov va javob, metodlar, status kodlar, headerlar va JSONni koʻrib chiqamiz, soʻng curl va HTTP-klient orqali birinchi soʻrovlarni yuboramiz."
tags: [http, rest, api, json]
resources:
  - type: docs
    title: "HTTP protokoli sharhi"
    url: https://developer.mozilla.org/ru/docs/Web/HTTP/Overview
    lang: ru
    note: "Klient, server, soʻrov va javob: toʻliq oʻqib chiqishga arziydigan qisqa kirish."
  - type: docs
    title: "HTTP soʻrov metodlari"
    url: https://developer.mozilla.org/ru/docs/Web/HTTP/Methods
    lang: ru
    note: "GET, POST, PUT va DELETE nima qiladi: butun kurs davomida shu toʻrtta metoddan foydalanamiz."
  - type: docs
    title: "HTTP status kodlari"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Status
    lang: en
    note: "200, 201, 400, 401, 403 va 404 haqidagi boʻlimlar; qolganlarini hozircha tashlab ketish mumkin."
  - type: tool
    title: "httpbin.org: soʻrovlar uchun qum qutisi"
    url: https://httpbin.org/
    lang: en
    note: "Har qanday soʻrovga javob beruvchi oʻquv serveri. Amaliyotda asqotadi."
---

Har safar saytni ochganingizda brauzer serverga soʻrov yuboradi va javob oladi. Butun kurs davomida biz roʻyxatdan oʻtish va tizimga kirish imkoniyatiga ega «Qaydlar» serverini quramiz, oxirida esa unga shaxsiy kabinetli React-klientni ulaymiz. Serverni yozishdan oldin bu muloqot qanday koʻrinishda ekanligi va unda avtorizatsiya qaysi oʻrinni egallashi haqida kelishib olamiz.

## Nazariya

### Soʻrov va javob

HTTP — klient bilan server oʻrtasidagi muloqotni taʼminlaydigan protokol. Klient brauzer, mobil ilova yoki sizning skriptingiz boʻlishi mumkin. Klient doim birinchi boshlaydi: soʻrov yuboradi. Server javob beradi — va bu soʻrovni darhol unutadi.

Soʻrovning metodi, manzili, headerlari va baʼzan tanasi boʻladi. Javobning esa status kodi, headerlari va tanasi boʻladi.

```http title="Soʻrov: qayd yaratish"
POST /api/notes HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{ "title": "Buy milk" }
```

```http title="Javob: qayd yaratildi"
HTTP/1.1 201 Created
Content-Type: application/json

{ "id": "9c1f...", "title": "Buy milk" }
```

### Metodlar

Soʻrovning birinchi satridagi metod serverga resurs bilan nima qilish kerakligini aytadi.

| Metod | Nima qiladi | Kursimizdan misol |
| --- | --- | --- |
| GET | maʼlumotlarni oʻqiydi | qaydlar roʻyxatini olish |
| POST | yangisini yaratadi | roʻyxatdan oʻtish, qayd qoʻshish |
| PUT | mavjud boʻlganni almashtiradi | qayd matnini oʻzgartirish |
| DELETE | oʻchiradi | qaydni oʻchirish |

### Status kodlar

Kodning birinchi raqami javob sinfini bildiradi: 2xx — hammasi muvaffaqiyatli boʻldi, 4xx — klient biror narsani notoʻgʻri qildi, 5xx — server xato qildi. Bizga yetti kod kerak boʻladi.

- 200 OK — hammasi yaxshi, mana maʼlumotlar.
- 201 Created — yaratildi, odatda POST shunday javob beradi.
- 204 No Content — bajarildi, lekin javob berishga hech narsa yoʻq (masalan, oʻchirgandan soʻng).
- 400 Bad Request — klient notoʻgʻri maʼlumot yubordi.
- 401 Unauthorized — server sizning kimligingizni aniqlay olmadi: tizimga kirish kerak.
- 403 Forbidden — server sizning kimligingizni biladi, lekin sizga ruxsat yoʻq.
- 404 Not Found — bunday resurs yoʻq.

401 va 403 oʻrtasidagi farq — avtorizatsiyaning yuragi, shuning uchun uni hozirono eslab qoling.

### Headerlar

Headerlar — «nom: qiymat» koʻrinishidagi qoʻshimcha maʼlumotlar. `Content-Type: application/json` soʻrov tanasi JSON formatida yozilganini bildiradi. `Authorization` headeri keyinroq asqotadi: klient unda tokenni uzatadi. `Cookie` headerini esa brauzer oʻzi qoʻshadi.

### REST nima

REST — API qanday ishlashi oldindan maʼlum boʻlishini taʼminlaydigan qoidalar toʻplami: manzillar resurslarni ot bilan nomlaydi, harakat esa metod bilan belgilanadi. Bizning APImiz shunday koʻrinadi. `:id` — manzilning oʻzgaruvchan qismi, muayyan qaydning identifikatori.

| Harakat | Metod | Manzil |
| --- | --- | --- |
| Roʻyxatdan oʻtish | POST | /api/auth/register |
| Tizimga kirish | POST | /api/auth/login |
| Tizimdan chiqish | POST | /api/auth/logout |
| Oʻz qaydlarini olish | GET | /api/notes |
| Qayd yaratish | POST | /api/notes |
| Qaydni oʻchirish | DELETE | /api/notes/:id |

:::definition Atama
API (application programming interface) — dasturlar bir-biri bilan qanday muloqot qilishi haqidagi kelishuv. Veb uchun bu server tushunadigan manzillar, metodlar va maʼlumot formatlari roʻyxati.
:::

## Amaliyot

Biz httpbin.org oʻquv serveriga ikki usulda soʻrov yuboramiz: terminalda curl orqali va interfeysga ega HTTP-klient orqali.

1. Terminalni oching (Windowsda — Git Bash, VS Codeda uni terminal roʻyxatidan tanlash mumkin) va curl oʻrnatilganini tekshiring.

```bash title="Terminal"
curl --version
```

2. GET-soʻrov yuboring. `-i` flagi javob headerlarini koʻrsatadi.

```bash title="Terminal"
curl -i https://httpbin.org/get
```

3. JSON formatidagi tanali POST soʻrov yuboring: metodni `-X`, headerni `-H`, tanani `-d` belgilaydi.

```bash title="Terminal"
curl -i -X POST https://httpbin.org/post \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy milk"}'
```

httpbin soʻrov tanasini `json` maydonida qaytarib yuboradi — shunday qilib server aynan nima olganini koʻrish mumkin.

4. Serverdan turli status kodlar soʻrang va javoblarning birinchi satrlarini taqqoslang.

```bash title="Terminal"
curl -i https://httpbin.org/status/201
curl -i https://httpbin.org/status/404
```

5. Hoppscotch saytini oching — bu toʻgʻridan-toʻgʻri brauzerda ishlaydigan HTTP-klient. POST metodini tanlang, `https://httpbin.org/post` manzilini kiriting, Body varagʻida JSONni belgilang va `{"title": "Buy milk"}` qiymatini qoʻying. Send tugmasini bosing: siz status, headerlar va javob tanasini koʻrasiz. Bu yerda soʻrovlarni saqlash qulay — oʻz serverimizni debug qilganimizda asqotadi.

:::task Mashq qiling
curl orqali httpbindan 403 va 500 kodli javoblarni oling. Soʻng Hoppscotchda soʻrovga `Bearer test` qiymatli `Authorization` headerini qoʻshing va uni javobning `headers` maydonida toping — klient aynan shu tarzda tokenni uzatadi.
:::

:::warning Ehtiyot boʻling
httpbin unga yuborilgan hamma narsani qaytaradi: soʻrov mazmuni begona serverdan oʻtadi. Begona xizmatlarga hech qachon haqiqiy parol va tokenlarni yubormang — faqat toʻqib chiqarilgan oʻquv maʼlumotlarini.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men soʻrov va javobning qismlarini nomlay olaman va ularning farqini tushuntira olaman.
- [ ] Men 200, 201, 204, 400, 401, 403 va 404 kodlari nima anglatishini bilaman.
- [ ] Men curl va HTTP-klient orqali GET- va POST-soʻrovlarni yubordim va javoblarni tahlil qildim.
- [ ] Men APIni «metod, manzil, harakat» jadvali orqali tasvirlay olaman.
