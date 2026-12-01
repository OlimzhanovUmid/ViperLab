---
title: "Xavfsizlik: HTTPS, XSS, CSRF, cheklovlar va haqiqiy loyiha"
duration: 35
summary: "Token avtorizatsiyasining asosiy tahdidlarini koʻrib chiqamiz: toʻsib olish, XSS, CSRF va parollarni tanlab topish, — va serverga soʻrovlar chastotasini cheklashni qoʻshamiz."
tags: [xavfsizlik, xss, csrf, https]
resources:
  - type: docs
    title: "Saytlararo skripting (XSS) haqida MDN maqolasi"
    url: https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS
    lang: en
    note: "Begona skript sahifaga qanday tushadi va u nimalarni oʻgʻirlashi mumkin."
  - type: docs
    title: "Saytlararo soʻrov soxtalashtirish (CSRF) haqida MDN maqolasi"
    url: https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF
    lang: en
    note: "Begona sayt brauzerni foydalanuvchi cookieni biriktirgan holda soʻrov yuborishga qanday majburlaydi."
  - type: docs
    title: "Produksiyada xavfsizlik: Express qoʻllanmasi"
    url: https://expressjs.com/en/advanced/best-practice-security.html
    lang: en
    note: "Internetga chiqishdan oldin nima qilish kerak: HTTPS, cheklovlar, xavfsizlik headerlari."
  - type: docs
    title: "REST xavfsizligi: OWASP tezkor qoʻllanmasi"
    url: https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html
    lang: en
    note: "HTTPS, soʻrovlar chastotasini cheklash va maxfiy kalitlarni saqlash boʻlimlari."
---

Avtorizatsiya ishlaydi, lekin biz uni qulay sharoitda yozganmiz: oʻz kompyuterimiz, http, ishonchan foydalanuvchilar. Tokenlarni qanday oʻgʻirlashga yoki soxtalashtirishga urinishini koʻramiz, serverga soʻrovlar chastotasini cheklashni qoʻshamiz va internetga chiqishdan oldin nima oʻzgarishini aniqlaymiz.

## Nazariya

### HTTPS

Http orqali maʼlumotlar ochiq matn koʻrinishida ketadi. Siz bilan bir Wi-Fi tarmogʻida oʻtirgan har qanday kishi headerlar va cookieni koʻradi — demak, refresh-tokenni oʻgʻirlashi mumkin. HTTPS kanalni shifrlaydi va toʻsib olingan maʼlumot foydasiz boʻladi. Shuning uchun internetda server doim HTTPS orqali ishlaydi, cookiedagi `secure` bayrogʻi (biz uni production rejimida yoqamiz) esa brauzerga cookieni faqat HTTPS orqali yuborishni buyuradi.

### XSS va localStorage

XSS — begona skriptni kiritish. Agar eslatmada `<img src=x onerror="...">` saqlab, keyin uni HTML sifatida chiqarsangiz, skript sahifani ochgan har bir kishida bajriladi. Begona skript sahifa JavaScriptiga tegishli hamma narsaga ega boʻladi: `localStorage` mazmuni, oʻzgaruvchilar, xotiradagi access-token.

Bundan ikki qoida kelib chiqadi. Foydalanuvchi matnini HTML sifatida chiqarmaslik: React uni oʻzi ekranlashtiradi, `dangerouslySetInnerHTML` esa xavfli eshikdir. Va tokenlarni `localStorage` da saqlamaslik: httpOnly cookieni begona skript oʻqiy olmaydi.

:::warning Ehtiyot boʻling
`localStorage` ni sahifadagi har qanday skript oʻqiydi. U yerda dizayn mavzusi va qoralamalarni saqlang, lekin tokenlar va shaxsiy maʼlumotlarni emas.
:::

### CSRF

Brauzer saytga yuboriladigan har bir soʻrovga cookieni oʻzi biriktiradi. Demak, hujumchi sahifasi brauzerni foydalanuvchi cookieni biriktirgan holda bizning serverimizga soʻrov yuborishga majbur qilishi mumkin. Aynan shu CSRFdir — saytlararo soʻrovlarni soxtalashtirish.

Bizni uch narsa himoya qiladi. `SameSite=Strict`: cookie faqat bizning saytimiz soʻrovlari bilan ketadi. `Authorization` headeri: brauzer uni oʻzi qoʻshmaydi, shuning uchun begona sahifa soʻrovni access-token bilan imzolay olmaydi. CORS: soʻrov ketsa ham, yangi tokenli javobni begona sahifa oʻqiy olmaydi.

:::note Eslab qoling
`Authorization` bilan soʻrovlar taʼrifi boʻyicha CSRFdan himoyalangan — bu headerni faqat bizning kodimiz qoʻyadi. Xavfli marshrutlar — faqat cookiega tayanganlar, masalan `/api/auth/refresh`. Aynan ular uchun `SameSite` va CORS kerak.
:::

### Soʻrovlar chastotasini cheklash

Parolni birma-bir sinab topish mumkin. bcrypt har bir urinishni sekinlashtiradi, soʻrovlar limiti esa ularning sonini cheklaydi: bitta manzildan daqiqada oʻn muvaffaqiyatsiz urinishdan keyin server 429 Too Many Requests javobini beradi va parolni endi tekshirmaydi.

### Oʻquv va haqiqiy loyiha

| Nima | Bizda | Haqiqiy loyihada |
| --- | --- | --- |
| Foydalanuvchilar va refresh-tokenlar | server xotirasi | maʼlumotlar bazasi |
| Maxfiy kalit | noutbukdagi `.env` | serverdagi `.env` yoki maxfiy kalitlar menejeri, hech qachon gitda emas |
| Protokol | localhostdagi http | hamma joyda HTTPS |
| Cheklovlar | xotiradagi hisoblagich | sinovdan oʻtgan kutubxona, masalan express-rate-limit |
| Parolni tiklash | yoʻq | havola va bir martalik kod bilan xat |
| Emailni tasdiqlash | yoʻq | havola bilan xat |

:::definition Atama
Rate limiting — bitta klientdan maʼlum vaqt birligi ichida keladigan soʻrovlar sonini cheklash. Ortiqcha soʻrovlar 429 kodini oladi.
:::

## Amaliyot

1. `server.js` fayliga urinishlar hisoblagichini va limitni tekshiruvchi middleware qoʻshing — `auth` funksiyasi yonida qulayroq.

```js title="server.js: soʻrovlar chastotasini cheklash"
const attempts = new Map(); // ip -> { count, resetAt }

function rateLimit(req, res, next) {
  const now = Date.now();
  const record = attempts.get(req.ip) ?? { count: 0, resetAt: now + 60_000 };
  if (record.resetAt < now) {
    record.count = 0;
    record.resetAt = now + 60_000;
  }
  record.count += 1;
  attempts.set(req.ip, record);
  if (record.count > 10) {
    return res.status(429).json({ error: "Juda koʻp urinish. Bir daqiqa kuting" });
  }
  next();
}
```

2. Limitni tizimga kirishga ulang: `login` ishlovchisining birinchi satrini almashtiring.

```js title="server.js"
app.post("/api/auth/login", rateLimit, async (req, res) => {
```

3. Ketma-ket oʻn ikki notoʻgʻri kirish yuboring.

```bash title="Terminal"
for i in {1..12}; do
  curl -s -o /dev/null -w "%{http_code}\n" -X POST http://localhost:3000/api/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email": "anya@example.com", "password": "wrong-password"}'
done
```

Oʻn marta 401 koʻrasiz, soʻng ikki marta 429. Daqiqadan keyin hisoblagich nolga qaytadi va kirish yana ishlaydi.

4. HttpOnlyni amalda tekshiring. 8-darsdagi klientda tizimga kiring, DevToolsni oching, Application varagʻi, http://localhost:3000 uchun Cookies boʻlimi: `refreshToken` da HttpOnly katakchasi belgilangan. Soʻng Console varagʻida `document.cookie` ni kiriting — chiqishda refresh-token boʻlmaydi.

5. Maxfiy kalit klientga oʻtmaganiga ishonch hosil qiling. Buyruq — ikkala loyiha joylashgan papkadan.

```bash title="Terminal"
grep -r JWT_SECRET notes-client/src
```

Boʻsh chiqish — hamma narsa joyida: maxfiy kalit faqat serverda bor, klientga u kerak emas.

## Oʻz-oʻzini tekshirish

- [ ] Men HTTPS boʻlmasa tokenlar nima uchun toʻsib olinishini tushuntira olaman.
- [ ] Men refresh-tokenni nima uchun `localStorage` da saqlab boʻlmasligini bilaman.
- [ ] Men `SameSite=Strict` va `Authorization` headeri CSRFdan qanday himoya qilishini tushunaman.
- [ ] Mening serverim oʻn muvaffaqiyatsiz kirish urinishidan keyin 429 javobini beradi.
