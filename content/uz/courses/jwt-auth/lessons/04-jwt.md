---
title: "JWT qanday tuzilgan: header, payload va imzo"
duration: 35
summary: "JWTni uch qismga ajratib koʻrib chiqamiz, tokenni jsonwebtoken kutubxonasi bilan imzolaymiz va tekshiramiz, soxtalashtirilgan va muddati oʻtgan token bilan nima boʻlishini koʻramiz."
tags: [jwt, tokenlar, imzo, jsonwebtoken]
resources:
  - type: docs
    title: "Auth0 hujjatlarida JSON Web Tokens"
    url: https://auth0.com/docs/secure/tokens/json-web-tokens
    lang: en
    note: "JWT nimadan iborat va imzo qanday tekshiriladi: token tuzilishi haqidagi boʻlimlar."
  - type: tool
    title: "jwt.io token debuggeri"
    url: https://www.jwt.io/
    lang: en
    note: "Oʻz tokenni qoʻying va dekodlangan header bilan payloadga qarang."
  - type: tool
    title: "jwt.io saytidagi JWT boʻyicha kirish"
    url: https://jwt.io/introduction
    lang: en
    note: "JWT qachon maqbul, qachon esa sessiyalar yaxshiroq mos keladi."
  - type: docs
    title: "node-jsonwebtoken repozitoriyasi"
    url: https://github.com/auth0/node-jsonwebtoken
    lang: en
    note: "jwt.verify() haqidagi boʻlim: u qanday xatoliklar tashlaydi va nima qaytaradi."
---

3-darsda server foydalanuvchi haqidagi maʼlumotlarni imzolashi va ularni klientga pass sifatida berishi mumkinligini aytgan edik. Bunday imzolangan pass JWT — JSON Web Token deb ataladi. Bugun uni qismlarga ajratib koʻrib chiqamiz, tokenni imzolash va tekshirishni oʻrganamiz va uni soxtalashtirib boʻlmasligiga ishonch hosil qilamiz.

## Nazariya

### Uch qism

JWT — nuqtalar bilan ajratilgan uch blokdan iborat satr.

```text title="JWT tuzilishi"
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9  header
.eyJ1c2VySWQiOiJ1MSJ9                   payload
.dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFW  imzo
```

Header qaysi algoritm ishlatilganini aytadi: `{"alg":"HS256","typ":"JWT"}`. Payload — foydali yuk, server tokeniga kiritgan maʼlumotlar: bu kim va qaysi vaqtgacha amal qiladi. Payloadning alohida maydonlari daʼvolar (claims) deb ataladi: `exp` — amal qilish muddati, `iat` — berilish vaqti, `userId` — bizning oʻz maydonimiz.

Imzo — serverning maxfiy kaliti bilan birinchi ikki qism ustida hisoblangan HMAC-SHA256 natijasi. Header yoki payloadda kamida bitta belgi oʻzgarsa — imzo endi mos kelmaydi.

### Imzo va tekshirish

jsonwebtoken kutubxonasi imzolash va tekshirishni biladi:

```js title="Ikki asosiy funksiya"
const token = jwt.sign({ userId: "u1" }, secret, { expiresIn: "1h" });
const payload = jwt.verify(token, secret); // { userId: "u1", iat: ..., exp: ... }
```

`jwt.verify` imzoni xuddi shu kalit bilan qaytadan hisoblaydi. Mos kelmadi — `JsonWebTokenError` xatoligini tashlaydi. Muddat oʻtdi — `TokenExpiredError`. Hammasi joyida — payloadni qaytaradi. Maxfiy kalitni faqat server biladi: unsiz imzoni soxtalashtirib ham, tekshirib ham boʻlmaydi.

### Base64Url

Header va payload Base64Urlda kodlangan — bu har qanday baytni lotin harflari, raqamlar, `-` va `_` belgilari bilan yozish usuli. Bu oʻram, himoya emas: kalitsiz ham har qanday kishi dekodlay oladi. Aynan shuning uchun payloadga maxfiy maʼlumotlarni qoʻyish mumkin emas.

:::definition Atama
Base64Url — baytlarni manzil uchun xavfsiz 64 ta belgidan iborat matn bilan kodlash. Shifrlashdan farqli oʻlaroq, uni sindirish shart emas: uni xohlagan har qanday kishi kodlaydi va dekodlaydi.
:::

### Amal qilish muddati

`expiresIn` opsiyasi `exp` maydoniga aylanadi. Shu vaqtgacha token amal qiladi, keyin esa xuddi shu maxfiy kalitga ega har qanday server uni omborga bir marta ham murojaat qilmasdan rad etadi. Boshqa tomoni: server tokenni muddatidan oldin bekor qila olmaydi. Shuning uchun muddat qisqa qilinadi, uzaytirish uchun esa alohida mexanizmdan foydalaniladi — u 7-darsda boʻladi.

### Payloadga nima qoʻyish mumkin va nima mumkin emas

Mumkin: foydalanuvchi identifikatori, rol, amal qilish vaqti — hammasi kichik va maxfiy boʻlmagan narsalar. Mumkin emas: parollar, kalitlar, telefon va manzil kabi shaxsiy maʼlumotlar, boshqa xizmatlarning tokenlari. Payloadni tokenni qoʻlga kiritgan har qanday kishi oʻqiydi.

:::warning Ehtiyot boʻling
`jwt.decode` faqat payloadni oʻqiydi va imzoni tekshirmaydi. Soxtalashtirilgan tokenni u xatosiz oʻqiydi. Soʻrovni oʻtkazish-yoʻqligini faqat `jwt.verify`dan keyin hal qilish mumkin.
:::

## Amaliyot

Maxfiy kalit va test skripti `notes-server` loyihasida yashaydi — jsonwebtoken u yerda allaqachon oʻrnatilgan.

1. Maxfiy kalitni — uzun tasodifiy satrni — yarating.

```bash title="Terminal"
node --input-type=commonjs -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

2. Loyiha ildizida `.env` faylini yarating va maxfiy kalitni `JWT_SECRET=...` koʻrinishidagi bitta satr bilan, qoʻshtirnoqsiz yozing. Yonida `.gitignore` yarating, shunda maxfiy kalit repozitoriyaga tushib qolmaydi.

```text title=".gitignore"
node_modules
.env
```

3. `.env`ni oʻqiydigan paketni oʻrnating va `jwt-demo.js` faylini yarating.

```bash title="Terminal"
npm install dotenv
```

4. Faylning birinchi qismi: importlar, maxfiy kalit va tekshirish funksiyasi. Ishga tushirilganda `dotenv` konsolga `.env` faylini yuklaganini yozishi mumkin — bu normal holat.

```js title="jwt-demo.js: 1-qism"
import "dotenv/config";
import jwt from "jsonwebtoken";

const secret = process.env.JWT_SECRET;
if (!secret) throw new Error("JWT_SECRET berilmagan: .env faylini tekshiring");

function check(label, token) {
  try {
    console.log(label, "— yaxshi, ichida:", jwt.verify(token, secret));
  } catch (error) {
    console.log(label, "— xatolik:", error.name);
  }
}
```

5. Xuddi shu faylga toʻrtta token va tekshiruvlarni qoʻshing.

```js title="jwt-demo.js: 2-qism"
// Haqiqiy token, uni server tizimga kirishdan soʻng beradi.
const good = jwt.sign({ userId: "u1" }, secret, { expiresIn: "1h" });

// Soxtalashtirish: userIdni oʻzgartiramiz, imzoni esa eski holicha qoldiramiz.
const [header, , signature] = good.split(".");
const forged = Buffer.from(JSON.stringify({ userId: "u2" })).toString("base64url");
const tampered = [header, forged, signature].join(".");

// Server bilmaydigan kalit bilan imzolangan token.
const foreign = jwt.sign({ userId: "u1" }, secret + "-attacker");

// Amal qilish muddati allaqachon tugagan token.
const now = Math.floor(Date.now() / 1000);
const expired = jwt.sign({ userId: "u1", exp: now - 1 }, secret);

console.log("Bizning token:", good);
check("Haqiqiy", good);
check("Soxtalashtirilgan", tampered);
check("Begona kalit", foreign);
check("Muddati oʻtgan", expired);
console.log("jwt.decode soxtalashtirilganni tekshirsiz oʻqiydi:", jwt.decode(tampered));
```

6. Skriptni ishga tushiring va chiqishni oʻqing.

```bash title="Terminal"
node jwt-demo.js
```

Haqiqiy token tekshiruvdan oʻtadi. Soxtalashtirilgan va begona kalitli token `JsonWebTokenError` beradi, muddati oʻtgan — `TokenExpiredError`. Oxirgi satr `jwt.decode`ning soxta `userId`ni tinchgina oʻqishini koʻrsatadi.

7. «Bizning token» satridan tokenni nusxalang va jwt.ioga qoʻying: header va payload hech qanday maxfiy kalitsiz dekodlanadi. Payloadda `userId`, `iat` va `exp`ni koʻrasiz.

8. `.env`dan maxfiy kalit yozilgan satrni oʻchirib tashlang va skriptni yana ishga tushiring: u bizning xatolik xabarimiz bilan toʻxtaydi. Bu kutubxona ichidagi tushunarsiz uzilishdan halolroq. Maxfiy kalitni oʻrniga qaytaring.

:::tip Maslahat
`jwt-demo.js` faylini oʻzingizga qoldiring: keyingi darslarda biror narsa mos kelmaganda, imzo va muddatni kichik misolda tekshirish qulay.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men JWTning uch qismini nomlay olaman va imzo qayerdan kelishini tushuntira olaman.
- [ ] Men `jwt.verify` `jwt.decode`dan qanday farq qilishini bilaman.
- [ ] Men skriptni ishga tushirganman va `JsonWebTokenError` va `TokenExpiredError` xatoliklarini koʻrganman.
- [ ] Men payloadda parollar va shaxsiy maʼlumotlar boʻlmasligi kerakligining sababini tushunaman.
