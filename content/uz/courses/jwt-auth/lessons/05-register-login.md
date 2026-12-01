---
title: "Roʻyxatdan oʻtish va tizimga kirish: foydalanuvchilarni saqlash va parollarni xeshlash"
duration: 40
summary: "Serverga haqiqiy roʻyxatdan oʻtish va tizimga kirishni qoʻshamiz: foydalanuvchilarni saqlaymiz, parollarni bcryptjs bilan xeshlaymiz, parolni tekshiramiz va JWT beramiz."
tags: [registratsiya, bcrypt, parollar, jwt]
resources:
  - type: docs
    title: "bcrypt.js repozitoriyasi"
    url: https://github.com/dcodeIO/bcrypt.js
    lang: en
    note: "Usage boʻlimi: hash va compare funksiyalari qanday ishlaydi."
  - type: docs
    title: "Parollarni saqlash: OWASP shpargalkasi"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
    lang: en
    note: "Parollar nima uchun xeshlangan koʻrinishda saqlanadi, tuz nima va nima uchun tuzsiz oddiy xesh qutqarmaydi."
  - type: docs
    title: "node-jsonwebtoken repozitoriyasi"
    url: https://github.com/auth0/node-jsonwebtoken
    lang: en
    note: "jwt.sign() va expiresIn opsiyasi."
  - type: docs
    title: "Autentifikatsiya: OWASP shpargalkasi"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
    lang: en
    note: "Parollarga qoʻyiladigan talablar va kirish xatoligida foydalanuvchiga nima yozish kerak."
---

3-darsda kirish faqat email bilan ishlagan — bu vaqtinchalik stub edi. Bugun haqiqiysini qilamiz: foydalanuvchi email va parol bilan roʻyxatdan oʻtadi, server parolni faqat xeshlangan koʻrinishda saqlaydi, tizimga kirgandan soʻng esa 4-darsdagi JWTni beradi.

## Nazariya

### Foydalanuvchilar qayerda yashaydi

Foydalanuvchi — bu `{ id, email, passwordHash }` obyekti. Oʻquv loyihasida biz ularni server xotirasidagi massivda saqlaymiz. Qayta ishga tushirilganda massiv tozalanadi — darslar uchun bu normal va hatto qulay.

:::note Eslab qoling
Xotiradagi massiv faqat oʻquv loyihasi uchun mos keladi. Haqiqiy loyihada foydalanuvchilarni maʼlumotlar bazasida saqlashadi: u qayta ishga tushirishda yoʻqolmaydi, email boʻyicha yozuvni tez topadi va ilovaning barcha serverlari uchun umumiy hisoblanadi.
:::

### Parollarni xeshlash

Xesh — bir tomonlama oʻzgartirish: paroldan xesh olinadi, lekin xeshdan parolni qaytarib olish mumkin emas. Bundan tashqari, bcrypt tasodifiy tuz qoʻshadi, shuning uchun bir xil parollarning xeshlari har xil boʻladi. Va yana bcrypt ataylab sekin: parollarni taxmin qilish qimmatga tushadi.

Parolni tekshirish ham xeshlashdir: `bcrypt.compare` kiritilgan parolni xuddi shu tuz bilan xeshlaydi va ikkita xeshni taqqoslaydi.

```js title="bcrypt misolda"
import bcrypt from "bcryptjs";

const hash = await bcrypt.hash("my-secret-password", 10);
console.log(hash); // $2 bilan boshlanuvchi uzun satr
console.log(await bcrypt.compare("my-secret-password", hash)); // true
console.log(await bcrypt.compare("wrong-password", hash)); // false
```

10 soni — narx (cost): bitta xeshga qancha ish kiritilganini bildiradi. U qancha katta boʻlsa, taxmin qilish shuncha sekin boʻladi.

### Roʻyxatdan oʻtish

Tartib quyidagicha: maʼlumotlarni tekshirish (aks holda 400), email boʻsh ekanligiga ishonch hosil qilish (aks holda 409 Conflict), parolni xeshlash, foydalanuvchini saqlash, token berish va 201 bilan javob berish.

### Tizimga kirish va parolni tekshirish

Foydalanuvchini email boʻyicha topish, parolni `bcrypt.compare` orqali tekshirish va muvaffaqiyat boʻlsa token berish. Email yoki parol notoʻgʻri boʻlsa — bir xil 401 javobi.

### Token berish

`createAccessToken` funksiyasi `userId` bilan payloadni bir soatga imzolaydi. Server javobi — `{ accessToken, user }`: token va foydalanuvchining ommaviy maʼlumotlari. Tokenni darhol access deb nomladik, chunki 7-darsda unga ikkinchisi — refresh qoʻshiladi.

## Amaliyot

1. Alohida faylda mashq qiling: xeshlash boʻlimidagi kod bilan `bcrypt-demo.js` faylini yarating va uni ishga tushiring.

```bash title="Terminal"
node bcrypt-demo.js
```

Ikki marta ishga tushiring: xesh har safar yangi, lekin tekshiruv baribir `true` beradi. Faylni oʻchirish mumkin.

2. `server.js`ni toʻliq almashtiring. Quyida u uch blokka boʻlingan — ularni ketma-ket qoʻying. Birinchi blok: sozlamalar, omborlar va token uchun funksiyalar.

```js title="server.js: 1-blok"
import "dotenv/config";
import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { randomUUID } from "node:crypto";

const app = express();
const secret = process.env.JWT_SECRET;
if (!secret) throw new Error("JWT_SECRET berilmagan: .env faylini tekshiring");

app.use(express.json());
app.use(cors());

const users = [];
const notes = [];

function createAccessToken(userId) {
  return jwt.sign({ userId }, secret, { expiresIn: "1h" });
}

function authResponse(user) {
  return {
    accessToken: createAccessToken(user.id),
    user: { id: user.id, email: user.email },
  };
}
```

Maxfiy kalit ishga tushishda bir marta oʻqiladi, tekshiruv esa `.env`ni unutganda darhol xabar beradi. `authResponse` funksiyasi javobni yigʻadi: yangi token va foydalanuvchining ommaviy maʼlumotlari.

3. Ikkinchi blok: roʻyxatdan oʻtish va tizimga kirish.

```js title="server.js: 2-blok"
app.post("/api/auth/register", async (req, res) => {
  const { email, password } = req.body ?? {};
  const valid = typeof email === "string" && typeof password === "string" && password.length >= 8;
  if (!valid) {
    return res.status(400).json({ error: "Email va kamida 8 belgidan iborat parol kerak" });
  }
  const exists = users.some((user) => user.email === email);
  if (exists) {
    return res.status(409).json({ error: "Bu email bilan allaqachon roʻyxatdan oʻtilgan" });
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const user = { id: randomUUID(), email, passwordHash };
  users.push(user);
  res.status(201).json(authResponse(user));
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  const user = users.find((item) => item.email === email);
  const passwordOk =
    user && typeof password === "string" && (await bcrypt.compare(password, user.passwordHash));
  if (!passwordOk) {
    return res.status(401).json({ error: "Email yoki parol notoʻgʻri" });
  }
  res.json(authResponse(user));
});
```

4. Uchinchi blok: qaydlar marshrutlari, xatoliklar ishlovchisi va ishga tushirish.

```js title="server.js: 3-blok"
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

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Serverning ichki xatoligi" });
});

app.listen(3000, () => {
  console.log("Server ishga tushdi: http://localhost:3000");
});
```

Xatoliklar ishlovchisi — toʻrtta argumentli middleware. Express 5 versiyasida asinxron ishlovchi ichidagi xatolik oʻzi shu yerga tushadi va klient osilib qolgan soʻrov oʻrniga tushunarli 500 oladi.

5. Birinchi foydalanuvchini roʻyxatdan oʻtkazing.

```bash title="Terminal"
curl -i -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "anya@example.com", "password": "password-anya"}'
```

Javobda — 201 kodi, `accessToken` maydoni va parsiz foydalanuvchi.

6. Rad etishlarni tekshiring: shu email bilan qayta roʻyxatdan oʻtish 409 beradi, sakkiz belgidan qisqa parol — 400. Soʻng notoʻgʻri parol (401) va toʻgʻri parol bilan tizimga kiring.

```bash title="Terminal"
curl -i -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "anya@example.com", "password": "password-anya"}'
```

7. Javobdagi tokenni jwt.ioga qoʻying: payloadda `userId`, `iat` va `exp`ni koʻrasiz — `iat`dan aynan bir soat keyin.

:::warning Ehtiyot boʻling
Parollarni ochiq matn koʻrinishida saqlash va loglarga yozish mumkin emas — faqat xesh. Va `passwordHash`ni klientga qaytarmang: javobda biz faqat `id` va `email` bilan alohida obyekt yigʻamiz.
:::

:::tip Maslahat
Server har safar fayl saqlanganda qayta ishga tushadi va foydalanuvchilar yoʻqoladi. Anya va Borisni tezda qaytadan roʻyxatdan oʻtkazish uchun ushbu darsdagi curl buyruqlarini qoʻlingiz ostida tuting.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men parollar nima uchun xeshlangan koʻrinishda saqlanishini va tuz nima ekanligini tushuntira olaman.
- [ ] Mening serverim foydalanuvchini roʻyxatdan oʻtkazadi va 201 bilan tokenni qaytaradi.
- [ ] Notoʻgʻri parol bilan tizimga kirish 401 beradi, toʻgʻri parol bilan — token.
- [ ] Men oʻquv loyihasida foydalanuvchilarni xotirada saqlash mumkin, haqiqiy loyihada esa mumkin emas ekanligining sababini bilaman.
