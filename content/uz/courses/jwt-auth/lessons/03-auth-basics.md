---
title: "Autentifikatsiya va avtorizatsiya: farqi nimada va server sizni qanday eslab qoladi"
duration: 35
summary: "Tizimga kirishning kirish huquqlaridan farqini koʻrib chiqamiz, sessiyalar bilan tokenlarni taqqoslaymiz va cookie asosidagi sessiyalar bilan oʻquv kirish variantini yigʻamiz."
tags: [autentifikatsiya, avtorizatsiya, sessiyalar, cookie]
resources:
  - type: docs
    title: "MDN lugʻatidagi autentifikatsiya"
    url: https://developer.mozilla.org/en-US/docs/Glossary/Authentication
    lang: en
    note: "Qisqa taʼrif: foydalanuvchi oʻzining kimligini isbotlaganda nima boʻladi."
  - type: docs
    title: "Autentifikatsiya: OWASP shpargalkasi"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html
    lang: en
    note: "Tizimga kirishdagi xatolik xabarlari va parolni taxmin qilishdan himoya qilish haqidagi boʻlimlar."
  - type: docs
    title: "Sessiyalarni boshqarish: OWASP shpargalkasi"
    url: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
    lang: en
    note: "Sessiya identifikatorini qayerda saqlash kerakligi va tizimga kirishda hamda tizimdan chiqishda nima boʻlishi kerakligi."
  - type: docs
    title: "MDNdagi HTTP-cookie"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies
    lang: en
    note: "HttpOnly, Secure va SameSite atributlari: ular refresh-tokenlar haqidagi darsda yana tilga olinadi."
---

Oʻtgan darsdagi server qaydlarni hammaga farqsiz beradi: u ularni kim soʻrayotganini bilmaydi. Har bir foydalanuvchida oʻz qaydlari boʻlishi uchun server tizimga kirgandan soʻng uni tanishi kerak. Buni qanday qilishni koʻrib chiqamiz va sessiyalar asosidagi sodda kirishni yigʻamiz — keyingi darslarda uni JWT bilan almashtirish uchun.

## Nazariya

### Autentifikatsiya va avtorizatsiya

Bu soʻzlar tez-tez aralashtiriladi, lekin ular bitta savol bilan farqlanadi. Autentifikatsiya «siz kimsiz?» savoliga javob beradi: foydalanuvchi oʻzi ekanligini isbotlaydi — odatda email va parol bilan. Avtorizatsiya «sizga nima mumkin?» savoliga javob beradi: masalan, qaydni faqat uning muallifi oʻchirishi mumkin.

Har doim avval birinchisi, keyin ikkinchisi keladi: server oldinda kim turganini bilmaguncha, bu odamga nima ruxsat etilishini hal qila olmaydi. 1-darsdagi kod juftligi ham shu yerdan chiqadi: 401 — «biz sizning kimligingizni bilmaymiz», 403 — «bilamiz, lekin mumkin emas».

### Server sizni qanday eslab qoladi

HTTP holatni saqlamaydi: server har bir soʻrovni birinchi deb qabul qiladi. Shuning uchun tizimga kirgandan soʻng server pass beradi — klient har bir soʻrov bilan koʻrsatadigan satrni. Passlar ikki xil boʻladi.

Sessiyalar. Server «123-sonli seans Anyaga tegishli» yozuvini yaratadi, klientga esa faqat raqamni yuboradi — cookieda. Brauzer cookieni har bir soʻrovga oʻzi ilova qiladi, server oʻz roʻyxatidan yozuvni topadi va foydalanuvchini taniydi. Afzalligi: yozuvni oʻchirish mumkin, va pass darhol ishlashni toʻxtatadi. Kamchiligi: server seanslar roʻyxatini saqlashi va har bir soʻrovda unga qarashi shart.

Tokenlar. Server «bu Anya, amal qilish muddati — bir soat» maʼlumotlarini maxfiy kalit bilan imzolaydi va imzolangan satrni klientga beradi. Hech narsani eslab qolish shart emas: kalitsiz imzoni soxtalashtirib boʻlmaydi, shuning uchun bunday passga ishonish mumkin. Kamchiligi: tokenni muddatidan oldin bekor qilish qiyin — u allaqachon klientda.

:::definition Atama
Cookie — server brauzerdan eslab qolishni va shu saytga qilinadigan har bir soʻrovda qaytarib yuborishni soʻraydigan kichik yozuv. `httpOnly` atributi sahifa JavaScriptiga cookieni oʻqishni taqiqlaydi: u faqat server uchun mavjud.
:::

### Uchta stsenariy

Roʻyxatdan oʻtish: maʼlumotlarni tekshirish, email boʻsh ekanligiga ishonch hosil qilish, foydalanuvchini saqlash va darhol pass berish. Tizimga kirish: foydalanuvchini topish, parolni tekshirish, pass berish. Tizimdan chiqish: seansni unutish yoki tokenni bekor qilish va brauzerdan cookieni oʻchirishni soʻrash.

| | Sessiyalar | Tokenlar |
| --- | --- | --- |
| Server nima saqlaydi | seanslar roʻyxati | faqat maxfiy kalit |
| Klient nima saqlaydi | cookiedagi seans raqami | imzolangan token |
| Bekor qilish mumkinmi | ha, yozuvni oʻchirish orqali | qiyin |
| Tekshiruv narxi | roʻyxatga murojaat | imzoni tekshirish |

### Biz nima tanlaymiz

Haqiqiy loyihalarda ikkala usul tez-tez birlashtiriladi: soʻrovlar uchun qisqa token va uni yangilash uchun serverdagi seans. Biz ham shunday qilamiz — 7-darsda. Bugun esa mexanizmni his qilish uchun sessiyalar asosidagi kirishni yigʻamiz.

## Amaliyot

1. Soʻrovlardagi cookieni tahlil qiluvchi paketni oʻrnating.

```bash title="Terminal"
npm install cookie-parser
```

2. `server.js` boshini almashtiring — qaydlar marshrutlaridan yuqoridagi hamma narsani.

```js title="server.js: fayl boshlanishi"
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { randomUUID } from "node:crypto";

const app = express();
app.use(express.json());
app.use(cors());
app.use(cookieParser());

const notes = [{ id: randomUUID(), title: "Birinchi qayd" }];
const users = [{ id: "u1", email: "anya@example.com" }];
const sessions = new Map(); // sessionId -> userId
```

3. Tizimga kirish marshrutini qoʻshing. U qaydlar marshrutlaridan keyin, lekin `app.listen`dan yuqorida qoʻyiladi.

```js title="server.js: tizimga kirish"
app.post("/api/auth/login", (req, res) => {
  const { email } = req.body ?? {};
  const user = users.find((item) => item.email === email);
  if (!user) {
    return res.status(401).json({ error: "Email yoki parol notoʻgʻri" });
  }
  const sessionId = randomUUID();
  sessions.set(sessionId, user.id);
  res.cookie("sessionId", sessionId, { httpOnly: true, sameSite: "strict" });
  res.json({ user });
});
```

4. Yana ikkita marshrut qoʻshing: «men kimsiz» va tizimdan chiqish.

```js title="server.js: men kimsiz va tizimdan chiqish"
app.get("/api/me", (req, res) => {
  const userId = sessions.get(req.cookies.sessionId);
  const user = users.find((item) => item.id === userId);
  if (!user) {
    return res.status(401).json({ error: "Tizimga kirish kerak" });
  }
  res.json({ user });
});

app.post("/api/auth/logout", (req, res) => {
  sessions.delete(req.cookies.sessionId);
  res.clearCookie("sessionId");
  res.status(204).end();
});
```

5. Server allaqachon oʻzi qayta ishga tushdi. Tizimga kiring va cookieni faylga saqlang.

```bash title="Terminal"
curl -c cookies.txt -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "anya@example.com"}'
```

6. Endi cookieni serverga koʻrsating.

```bash title="Terminal"
curl -b cookies.txt http://localhost:3000/api/me
```

`-c` flagi curldan olingan cookieni faylga saqlashni soʻraydi, `-b` esa ularni soʻrovga ilova qiladi. Brauzer xuddi shuni avtomatik ravishda qiladi.

7. Rad etishlarni tekshiring: `-b` flagsiz server 401 javob beradi, boshqa email bilan kirish ishlamaydi. Soʻng tizimdan chiqing va yana `/api/me`ga soʻrov yuboring — yana 401, seans bekor qilindi.

```bash title="Terminal"
curl -b cookies.txt -X POST http://localhost:3000/api/auth/logout
```

:::warning Ehtiyot boʻling
Faqat email bilan kirish — vaqtinchalik oʻquv stubi: begona manzilni bilgan har qanday kishi tizimga kira oladi. Parolni tekshirishni 5-darsda qoʻshamiz, soʻng bu marshrutlarni JWT asosidagi versiya almashtiradi.
:::

:::note Eslab qoling
Notoʻgʻri email va notoʻgʻri parolda bir xil javob beriladi: «Email yoki parol notoʻgʻri». Agar «bunday foydalanuvchi yoʻq» deb yozilsa, hujumkor taxmin qilish orqali kim roʻyxatdan oʻtganini aniqlab oladi.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men autentifikatsiya bilan avtorizatsiya oʻrtasidagi farqni tushuntira olaman.
- [ ] Men sessiyalar va tokenlarning har biri boʻyicha bittadan afzallik va kamchilikni nomlay olaman.
- [ ] Mening serverim tizimga kirishda cookieni beradi, uning yordamida foydalanuvchini taniydi va tizimdan chiqishda uni bekor qiladi.
- [ ] Men curl orqali cookiesiz server 401 javob berishini tekshirdim.
