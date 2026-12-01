---
title: "Refresh-tokenlar: qisqa access, uzoq refresh va chiqish"
duration: 40
summary: "Tokenni qisqa access va uzoq refreshga ajratamiz, refreshni httpOnly cookieda saqlaymiz, tokenni yangilash va tokenni bekor qilish bilan chiqishni qoʻshamiz."
tags: [refresh-token, jwt, cookie, sessiyalar]
resources:
  - type: docs
    title: "Auth0 hujjatlarida refresh-tokenlar"
    url: https://auth0.com/docs/secure/tokens/refresh-tokens
    lang: en
    note: "Yangilash uchun alohida token nima uchun kerak va uning hayotiy sikli qanday koʻrinishda."
  - type: docs
    title: "Auth0 hujjatlarida access-tokenlar"
    url: https://auth0.com/docs/secure/tokens/access-tokens
    lang: en
    note: "Access-token nima uchun haftalar emas, daqiqalar yashaydi."
  - type: docs
    title: "HTTP cookie haqida MDN maqolasi"
    url: https://developer.mozilla.org/ru/docs/Web/HTTP/Cookies
    lang: ru
    note: "HttpOnly, Secure, SameSite va Max-Age atributlari."
  - type: docs
    title: "Sessiyalarni boshqarish: OWASP tezkor qoʻllanmasi"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
    lang: en
    note: "Sessiyani yangilash va tugatish: chiqishda nima boʻlishi kerak."
---

Hozir tizimga kirgandan keyin bitta token bir soatga beriladi. Agar uni oʻgʻirlab olishsa, hujumchi soat davomida akkaundan foydalana oladi, biz esa tokenni bekor qila olmaymiz. Uni ikkitaga ajratamiz: soʻrovlar uchun qisqa access va serverda saqlanadigan uzoq refresh — shu sababli uni bekor qilish mumkin.

## Nazariya

### Ikki token nima uchun kerak

JWTni muddatidan oldin bekor qilib boʻlmaydi. Tokenni qisqa — 15 daqiqalik — qilish mumkin, lekin u holda foydalanuvchi har 15 daqiqada qayta kirishga majbur boʻladi. Yechim — token juftligi.

Access-token daqiqalar yashaydi va har bir soʻrovga biriktiriladi. Refresh-token kunlar yashaydi va bitta maqsadda ishlatiladi: eskisi muddati tugaganda yangi access-token olish. Agar access oʻgʻirlangan boʻlsa — zarar oʻn besh daqiqa bilan cheklanadi. Kirish huquqini toʻsish kerak boʻlsa — refreshni bekor qilamiz va 15 daqiqadan keyin hujumchida hech narsa qolmaydi.

### Sxema

1. Tizimga kirganda server access-tokenni JSONda, refresh-tokenni esa httpOnly cookieda beradi.
2. Har bir soʻrovni klient access-token bilan imzolaydi.
3. Access muddati tugaganda server 401 «Token muddati tugagan» javobini beradi.
4. Klient kirish formasiz, foydalanuvchiga sezdirmasdan `POST /api/auth/refresh` ni chaqiradi.
5. Server refresh-tokenni tekshiradi va yangi access beradi.

Bizning refresh-tokenimiz JWT emas, balki tasodifiy `randomUUID()` satridir. Server uni `Map` kolleksiyasida foydalanuvchi va amal qilish muddati bilan birga eslab qoladi. 3-darsdagi sessiya paydo boʻldi, faqat u cookieda yashaydi va faqat yangilash uchun kerak.

### Chiqishda bekor qilish

Chiqish — bu ikkita operatsiya: `Map` kolleksiyasidan refresh-token yozuvini oʻchirish va brauzerdan cookieni oʻchirishni soʻrash. Klientda access-token qoladi, lekin koʻpi bilan 15 daqiqadan keyin oʻladi — bu qabul qilinadigan narx.

### Tokenlarni klientda qayerda saqlash

| Token | Qayerda saqlanadi | Nima uchun |
| --- | --- | --- |
| access | sahifa xotirasidagi oʻzgaruvchida | qayta yuklashda yoʻqoladi, lekin tez tiklanadi |
| refresh | httpOnly cookieda | brauzer uni oʻzi yuboradi, sahifa JavaScripti uni koʻrmaydi |

:::note Eslab qoling
`httpOnly` JavaScriptga cookieni oʻqishni taqiqlaydi. Hujumchi sahifada oʻz skriptini bajara olgan taqdirda ham (bundan 9-darsda gaplashamiz) refresh-tokenni oʻqiy olmaydi.
:::

## Amaliyot

1. Cookieni oʻqish uchun paketni oʻrnating va `server.js` boshidagi importlarni yangilang.

```bash title="Terminal"
npm install cookie-parser
```

```js title="server.js: importlar"
import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { randomUUID } from "node:crypto";
```

`app.use(cors());` yoniga `app.use(cookieParser());` qoʻshing — endi cookie `req.cookies` da mavjud.

2. `const notes = [];` satridan darhol keyin refresh-tokenlar omborini qoʻshing.

```js title="server.js: ombor"
const refreshTokens = new Map(); // refreshToken -> { userId, expiresAt }
const REFRESH_TTL = 7 * 24 * 60 * 60 * 1000; // 7 kun millisekundlarda
```

3. Access-tokenning umrini qisqartiring: `createAccessToken` funksiyasida `"1h"` oʻrniga `"15m"` qoʻying. Undan darhol keyin refresh-token berishni qoʻshing.

```js title="server.js: refresh-token berish"
function issueRefreshToken(res, userId) {
  const refreshToken = randomUUID();
  const expiresAt = Date.now() + REFRESH_TTL;
  refreshTokens.set(refreshToken, { userId, expiresAt });
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    maxAge: REFRESH_TTL,
  });
}
```

4. `register` ishlovchisida `res.status(201).json(authResponse(user));` dan roppa-rosa oldin `issueRefreshToken(res, user.id);` satrini qoʻshing. `login` ishlovchisida — xuddi shu satrni `res.json(authResponse(user));` dan oldin qoʻshing.

5. `login` dan keyin ikkita marshrut qoʻshing.

```js title="server.js: yangilash va chiqish"
app.post("/api/auth/refresh", (req, res) => {
  const token = req.cookies.refreshToken;
  const session = token ? refreshTokens.get(token) : undefined;
  const user = session && users.find((item) => item.id === session.userId);
  if (!user || session.expiresAt < Date.now()) {
    return res.status(401).json({ error: "Sessiya muddati tugadi, qayta kiring" });
  }
  res.json(authResponse(user));
});

app.post("/api/auth/logout", (req, res) => {
  refreshTokens.delete(req.cookies.refreshToken);
  res.clearCookie("refreshToken");
  res.status(204).end();
});
```

Chiqish access-token talab qilmaydi: agar u allaqachon muddati tugagan boʻlsa ham, foydalanuvchi baribir chiqish imkoniyatiga ega boʻlishi kerak.

6. Tizimga kiring va cookieni faylga saqlang.

```bash title="Terminal"
curl -c cookies.txt -i -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "anya@example.com", "password": "password-anya"}'
```

Headerlar orasida qiymati `refreshToken=...` va bayroqlari `HttpOnly`, `SameSite=Strict` boʻlgan `Set-Cookie` ni toping. Brauzer uni oʻzi saqlaydi.

7. Tokenni yangilang — javobda yangi `accessToken` keladi.

```bash title="Terminal"
curl -b cookies.txt -X POST http://localhost:3000/api/auth/refresh
```

8. Chiqing va yana bir bor yangilashga harakat qiling.

```bash title="Terminal"
curl -b cookies.txt -X POST http://localhost:3000/api/auth/logout
curl -b cookies.txt -i -X POST http://localhost:3000/api/auth/refresh
```

Birinchi soʻrov 204 beradi, ikkinchisi — 401: refresh-token bekor qilingan, garchi cookie hali ham faylda yotibdi.

:::tip Maslahat
`-c cookies.txt` curl tomonidan olingan cookieni faylga saqlashni soʻraydi, `-b cookies.txt` esa ularni soʻrovga biriktirishni. Brauzer buni avtomatik qiladi, curlga esa buni aniq aytish kerak.
:::

:::warning Ehtiyot boʻling
Oʻquv loyihasida refresh-tokenlar xotirada turadi va server qayta ishga tushirilganda yoʻqoladi: har safar faylni saqlagandan keyin qayta kirishga toʻgʻri keladi. Haqiqiy loyihada ular maʼlumotlar bazasida saqlanadi — foydalanuvchi, amal qilish muddati va qurilma nomi bilan birga.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men access-token nima uchun qisqa, refresh esa nima uchun uzoq qilinishini tushuntira olaman.
- [ ] Mening serverim refresh-tokenni httpOnly cookieda beradi va uning orqali accessni yangilaydi.
- [ ] Chiqishdan keyin refresh-token endi ishlamaydi.
- [ ] Men har bir tokenning klientda qayerda saqlanishini bilaman.
