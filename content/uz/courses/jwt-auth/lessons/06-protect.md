---
title: "Marshrutlarni himoya qilamiz: JWT tekshiruvi, token xatolari va kirish huquqlari"
duration: 40
summary: "Authorization headeridagi JWT tokenini tekshiruvchi middleware yozamiz, token xatolari bilan tanishamiz va faqat oʻz eslatmalarini oʻchirishga ruxsat beramiz."
tags: [jwt, middleware, avtorizatsiya, express]
resources:
  - type: docs
    title: "Authorization headeri haqida MDN maqolasi"
    url: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Authorization
    lang: en
    note: "Bearer sxemasi: token headerda qanday qilib uzatiladi."
  - type: docs
    title: "Express uchun middleware qanday yoziladi"
    url: https://expressjs.com/en/guide/writing-middleware.html
    lang: en
    note: "Oʻz funksiyangizda req, res va next argumentlari qanday ishlaydi."
  - type: docs
    title: "Expressda xatolarni boshqarish"
    url: https://expressjs.com/en/guide/error-handling.html
    lang: en
    note: "Toʻrt argumentli xato ishlovchisi va uning oddiy middleware bilan farqi."
  - type: docs
    title: "REST xavfsizligi: OWASP tezkor qoʻllanmasi"
    url: https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html
    lang: en
    note: "«Aniq ruxsat berilmagan hamma narsa taqiqlanadi» gʻoyasi va har bir soʻrovda huquqlarni tekshirish."
---

Roʻyxatdan oʻtish va tizimga kirish ishlaydi, lekin eslatmalar hali ham hamma uchun ochiq: server ulardan kim soʻrayotganini shunchaki bilmaydi. JWTni tekshiruvchi va ishlovchiga kim kelganini aytib beruvchi middleware qoʻshamiz — va shu bilan birga kirish huquqlarini tekshirishni oʻrganamiz.

## Nazariya

### Authorization headeri

Klient tokenni `Authorization` headerida `Bearer <token>` formatida uzatadi. Bearer soʻzi «taqdim etuvchi» degani: tokenni faqat unga berilgan kishi koʻrsatadi deb hisoblanadi. Fetch soʻrovlarida bu quyidagicha koʻrinadi:

```js title="Token bilan soʻrov"
const response = await fetch("http://localhost:3000/api/notes", {
  headers: { Authorization: "Bearer " + token },
});
```

### Tekshiruvchi middleware

Sxema har qanday loyihada bir xil: tokenni headerdan olish, imzo va muddatni `jwt.verify` orqali tekshirish, payloadni `req.user` ga yozish va `next()` ni chaqirish. Keyingi ishlovchilar tokenlar haqida oʻylamasdan `req.user.userId` ni oʻqiy oladi.

### Token xatolari

Javob doim 401, lekin matni har xil. Header yoʻq yoki u Bearer emas — «Token kerak». Imzo mos kelmadi — «Token yaroqsiz». Muddat tugadi — «Token muddati tugagan». Matndagi farq klientga kerak: «muddati tugagan» javobini olgach, u foydalanuvchiga sezdirmasdan tokenni yangilab, soʻrovni takrorlay oladi — buni 8-darsda qilamiz.

### Kirish huquqlari

Autentifikatsiya «bu Anya» deydi, avtorizatsiya esa «bu eslatma Anyaga tegishli emas, oʻchirish mumkin emas» deydi. Ikkala qarorni ham server qabul qiladi va faqat server: klient — bu begona kompyuter, unga ishonib boʻlmaydi. Eslatmalarni egasi boʻyicha filtrlab tashlaymiz, oʻchirishda esa eslatma muallifini tokendagi foydalanuvchi bilan solishtiramiz.

:::warning Ehtiyot boʻling
Foydalanuvchi identifikatorini faqat `req.user` obyektidan oling — u tekshirilgan tokendan olingan. Agar soʻrov tanasidagi `userId` ga ishonsangiz, istalgan kishi boshqalarning eslatmalarini oʻqiy va oʻchirishi mumkin boʻladi.
:::

## Amaliyot

1. `authResponse` funksiyasidan keyin `auth` funksiyasini qoʻshing — u tekshiruvchi middleware hisoblanadi.

```js title="server.js: tekshiruvchi middleware"
function auth(req, res, next) {
  const [scheme, token] = (req.headers.authorization ?? "").split(" ");
  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ error: "Token kerak" });
  }
  try {
    req.user = jwt.verify(token, secret);
    next();
  } catch (error) {
    const reason = error.name === "TokenExpiredError" ? "Token muddati tugagan" : "Token yaroqsiz";
    res.status(401).json({ error: reason });
  }
}
```

2. Ikkala eslatma marshrutini almashtiring: endi ular `auth` orqali oʻtadi va faqat joriy foydalanuvchining eslatmalari bilan ishlaydi.

```js title="server.js: himoyalangan eslatmalar"
app.get("/api/notes", auth, (req, res) => {
  const own = notes.filter((note) => note.userId === req.user.userId);
  res.json(own);
});

app.post("/api/notes", auth, (req, res) => {
  const { title } = req.body ?? {};
  if (!title) {
    return res.status(400).json({ error: "title maydoni majburiy" });
  }
  const note = { id: randomUUID(), userId: req.user.userId, title };
  notes.push(note);
  res.status(201).json(note);
});
```

3. Oʻchirishni qoʻshing. Oʻz eslatmasini oʻchirish mumkin, begonanikini — emas.

```js title="server.js: eslatmani oʻchirish"
app.delete("/api/notes/:id", auth, (req, res) => {
  const index = notes.findIndex((note) => note.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: "Eslatma topilmadi" });
  }
  if (notes[index].userId !== req.user.userId) {
    return res.status(403).json({ error: "Bu sizning eslatmangiz emas" });
  }
  notes.splice(index, 1);
  res.status(204).end();
});
```

4. Ikki foydalanuvchini roʻyxatdan oʻtkazing va Anya nomidan eslatma yarating. Tokenlarni javoblardan nusxalab oling.

```bash title="Terminal"
curl -X POST http://localhost:3000/api/auth/register -H "Content-Type: application/json" \
  -d '{"email": "anya@example.com", "password": "password-anya"}'
curl -X POST http://localhost:3000/api/auth/register -H "Content-Type: application/json" \
  -d '{"email": "boris@example.com", "password": "password-boris"}'
```

```bash title="Terminal"
curl -i -X POST http://localhost:3000/api/notes \
  -H "Authorization: Bearer <Anya tokeni>" \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy milk"}'
```

5. Kirish huquqini tekshiring: burchakli qavslar ichidagi matn oʻrniga tokenlarni qoʻying.

```bash title="Terminal"
curl -i http://localhost:3000/api/notes -H "Authorization: Bearer <Anya tokeni>"
curl -i http://localhost:3000/api/notes
curl -i http://localhost:3000/api/notes -H "Authorization: Bearer <Boris tokeni>"
```

Anya oʻz eslatmasini oladi, tokensiz soʻrov — 401 «Token kerak», Boris — boʻsh massiv.

6. Boris Anyaning eslatmasini oʻchirishga harakat qilsin: 4-qadamdagi `id` ni qoʻying.

```bash title="Terminal"
curl -i -X DELETE http://localhost:3000/api/notes/<eslatma id> \
  -H "Authorization: Bearer <Boris tokeni>"
```

Javob — 403 «Bu sizning eslatmangiz emas». Shu soʻrov Anya tokeni bilan 204 beradi, takroriy soʻrov esa allaqachon 404 beradi.

7. Tokenni muddati tugaguncha olib boring: `createAccessToken` funksiyasida `"1h"` oʻrniga `"20s"` qoʻying, qayta kiring, 20 soniya kuting va eslatmalarni soʻrang — 401 «Token muddati tugagan» olasiz. `"1h"` ni qaytaring.

:::note Eslab qoling
Middleware ishlovchidan oldin koʻrsatiladi: `app.get("/api/notes", auth, (req, res) => {...})`. Soʻrov ishlovchiga faqat `auth` `next()` ni chaqirsa yetib boradi.
:::

:::tip Maslahat
401 oldingizmi — `error` maydonidagi matnga qarang. «Token kerak» — headerni unutdingiz, «Token muddati tugagan» — qayta kiring, «Token yaroqsiz» — token buzilgan yoki boshqa kalit bilan imzolangan.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men JWTni tekshiruvchi va foydalanuvchini `req.user` ga uzatuvchi middleware yozdim.
- [ ] Men barcha token xatolari 401, begona eslatma esa 403 ekanligini tushuntira olaman.
- [ ] Mening serverim har bir kishiga faqat uning eslatmalarini beradi va boshqalarning eslatmalarini oʻchirishga ruxsat bermaydi.
- [ ] Men «Token muddati tugagan» javobini haqiqatan koʻrdim.
