---
title: "Birinchi Express serveri: marshrutlar, middleware va CORS"
duration: 40
summary: "Express 5 asosida loyiha yaratamiz, qaydlar serverini ishga tushiramiz, GET va POST marshrutlarini yozamiz, express.json(), CORS va avtomatik qayta ishga tushirishni ulaymiz."
tags: [nodejs, express, middleware, cors]
resources:
  - type: docs
    title: "Expressni oʻrnatish"
    url: https://expressjs.com/en/starter/installing.html
    lang: en
    note: "package.jsonni qanday yaratish va Expressni qanday oʻrnatish kerakligi: amaliyotning birinchi qadamlari bilan solishtiring."
  - type: docs
    title: "Expressda marshrutlashtirish"
    url: https://expressjs.com/en/guide/routing.html
    lang: en
    note: "Basic routing va Route paths boʻlimlari: soʻrov manzili oʻz ishlovchisini qanday topishi."
  - type: docs
    title: "Middlewaredan foydalanish"
    url: https://expressjs.com/en/guide/using-middleware.html
    lang: en
    note: "app.use() funksiyalarni zanjirga qanday ulashi va next() chaqirilganda nima boʻlishi."
  - type: docs
    title: "MDNdagi CORS"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS
    lang: en
    note: "Brauzerga Access-Control-Allow-Origin headeri nima uchun kerakligi va manba (origin) nima ekanligi."
---

Oʻtgan darsda siz begona serverga soʻrovlar yuborgan edingiz. Endi oʻzimiznikini yozamiz: u soʻrovlarni qabul qiladi, JSONni tahlil qiladi va javob beradi. Aynan shu serverga keyinroq roʻyxatdan oʻtish, tizimga kirish va qaydlarni himoyalashni qoʻshamiz.

## Nazariya

### Express va marshrutlar

Express — Node.jsdagi serverlar uchun eng mashhur freymvork. U rutin ishlarni oʻz zimmasiga oladi: ulanishlarni qabul qilish, manzilni tahlil qilish, javob yuborish. Sizga marshrutlarni tasvirlash qoladi.

Marshrut — «metod + manzil + ishlovchi» bogʻlamidir. Ishlovchi ikkita obyekt oladi: `req` (nima keldi) va `res` (nima javob berish kerak). `res.json()` metodi JSON yuboradi va `Content-Type` headerini oʻzi qoʻyadi, `res.status()` esa status kodni belgilaydi.

```js title="Bitta marshrut"
app.get("/api/notes", (req, res) => {
  res.json(notes);
});
```

### Middleware

Middleware — soʻrov bilan ishlovchi oʻrtasida turadigan va uchta argument oladigan funksiya: `req`, `res` va `next`. `next()` funksiyasini chaqirsa, soʻrovni zanjir boʻylab oʻtkazib yuboradi. Chaqirmasa — oʻzi javob beradi va ishlovchi ishlamaydi. Middleware `app.use()` buyrugʻi bilan ulanadi.

```js title="Eng sodda middleware"
function logRequest(req, res, next) {
  console.log(req.method, req.url);
  next();
}
```

Ushbu darsda asosiy middleware — `express.json()`. U soʻrov tanasini oʻqiydi, JSONni tahlil qiladi va natijani `req.body` ga joylaydi. Unsiz POST ishlovchisi boʻsh obyekt oladi.

### GET va POST

GET maʼlumot beradi, POST yangilarini yaratadi. Hammasi yaxshi boʻlsa, POST 201 kodi bilan javob beradi. Klient notoʻgʻri maʼlumot yuborganda — 400 va xatolik xabari.

### CORS

Brauzer sahifaga boshqa manbaga soʻrov yuborishni taqiqlaydi. Manba (origin) — bu sxema, domen va port: `localhost:5173` va `localhost:3000` — turli manbalar. Bizning React-klientimiz bitta portda, server esa boshqa portda ishlaydi, shuning uchun brauzer soʻrovlarni bloklashni boshlaydi.

CORS — serverga bunday soʻrovlarga ruxsat berish usuli: u javobga ishonadigan sahifaning manzili bilan `Access-Control-Allow-Origin` headerini qoʻshadi. `cors` paketi buni bitta satr bilan bajaradi.

## Amaliyot

1. Loyiha papkasini va `package.json` faylini yarating.

```bash title="Terminal"
mkdir notes-server && cd notes-server
npm init -y
```

2. Papkani muharrirda oching va `package.json` mazmunini almashtiring.

```json title="package.json"
{
  "name": "notes-server",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "node --watch server.js",
    "start": "node server.js"
  }
}
```

`"type": "module"` satri zamonaviy `import` sintaksisini yoqadi. `--watch` flagi — avtomatik qayta ishga tushirish: faylni saqlaganingizda server oʻzi qayta ishga tushadi.

3. Bogʻliqliklarni oʻrnating. Oxirgi ikki paket parollar va tokenlar haqidagi darslarda kerak boʻladi — bunga boshqa qaytmaslik uchun darhol oʻrnatamiz.

```bash title="Terminal"
npm install express cors bcryptjs jsonwebtoken
```

4. Bitta marshrutli `server.js` faylini yarating.

```js title="server.js"
import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("Qaydlar serveri ishlayapti");
});

app.listen(3000, () => {
  console.log("Server ishga tushdi: http://localhost:3000");
});
```

5. Serverni ishga tushiring va brauzerda http://localhost:3000 manzilini oching. Serverni Ctrl+C kombinatsiyasi bilan toʻxtatiladi.

```bash title="Terminal"
npm start
```

6. JSONni tahlil qilishni va ikkita marshrut qoʻshing. Fayl toʻliq:

```js title="server.js"
import express from "express";
import { randomUUID } from "node:crypto";

const app = express();
app.use(express.json());

const notes = [{ id: randomUUID(), title: "Birinchi qayd" }];

app.get("/", (req, res) => {
  res.send("Qaydlar serveri ishlayapti");
});

app.get("/api/notes", (req, res) => {
  res.json(notes);
});

app.post("/api/notes", (req, res) => {
  const { title } = req.body ?? {};
  if (!title) {
    return res.status(400).json({ error: "title maydoni majburiy" });
  }
  const note = { id: randomUUID(), title };
  notes.push(note);
  res.status(201).json(note);
});

app.listen(3000, () => {
  console.log("Server ishga tushdi: http://localhost:3000");
});
```

`req.body ?? {}` yozuvi tanasiz soʻrovdan himoya qiladi: bunday soʻrovda `req.body` qiymati `undefined` boʻladi.

7. Serverni ishlab chiqish rejimida ishga tushiring va marshrutlarni boshqa terminalda tekshiring.

```bash title="Terminal"
npm run dev
```

```bash title="Terminal"
curl http://localhost:3000/api/notes
```

```bash title="Terminal"
curl -i -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy milk"}'
```

Siz 201 va yaratilgan qaydni uning `id` bilan birga olasiz. Tanadan `title`ni olib tashlang — server 400 javob beradi. `server.js`da biror narsani oʻzgartiring va saqlang: terminalda qayta ishga tushirish haqida xabar paydo boʻladi, ikkinchi soʻrov esa allaqachon ikkita qaydni koʻrsatadi.

8. CORSni ulang: fayl boshiga `import cors from "cors";` qoʻshing, `app.use(express.json());` yoniga esa `app.use(cors());` satrini qoʻshing.

:::note Eslab qoling
Middleware yuqoridan pastga bajariladi. `express.json()` `req.body`ni oʻqiydigan marshrutlardan yuqorida turishi kerak, aks holda ishlovchi boʻsh obyekt oladi.
:::

:::tip Maslahat
Server javobini brauzerda ham koʻrish mumkin: http://localhost:3000/api/notes manzilini oching — bu oddiy GET-soʻrov.
:::

:::warning Ehtiyot boʻling
`EADDRINUSE` xatoligi 3000 porti band ekanligini bildiradi — ehtimol, server allaqachon boshqa terminalda ishga tushirilgan. Uni Ctrl+C kombinatsiyasi bilan toʻxtating va qaytadan ishga tushiring.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men loyihani yaratdim va serverni `npm run dev` buyrugʻi bilan ishga tushiraman.
- [ ] Men middleware nima ekanligini va `express.json()` nima uchun kerakligini tushuntira olaman.
- [ ] Mening serverim GET orqali qaydlarni beradi va POST orqali 201 kodi bilan ularni yaratadi.
- [ ] Men React-klientga CORS nima uchun kerak boʻlishini bilaman.
