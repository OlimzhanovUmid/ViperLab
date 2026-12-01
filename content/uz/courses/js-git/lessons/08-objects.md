---
title: "Obyektlar: xususiyatlar, metodlar, this va destrukturizatsiya"
duration: 40
summary: "Biror narsani bitta obyekt bilan tasvirlashni oʻrganamiz: xususiyatlar va metodlar, nuqta va qavslar orqali murojaat, ichma-ichlik, destrukturizatsiya va this haqida asosiy tushuncha."
tags: [javascript, obyektlar, metodlar, destrukturizatsiya, this]
resources:
  - type: tutorial
    title: "Obyektlar"
    url: "https://learn.javascript.ru/object"
    lang: ru
    note: "Literal yozuv, nuqta va qavslar orqali murojaat, xususiyatlarni oʻchirish haqida oʻqing."
  - type: tutorial
    title: "Obyekt metodlari va this"
    url: "https://learn.javascript.ru/object-methods"
    lang: ru
    note: "Maqolaning boshi: metod nima va this nuqtadan oldingi obyektni qanday oladi."
  - type: tutorial
    title: "Destrukturizatsiya"
    url: "https://learn.javascript.ru/destructuring"
    lang: ru
    note: "Obyektni destrukturizatsiya qilish haqidagi boʻlim: standart qiymatlar va ichma-ich obyektlar."
---

Massiv roʻyxatni saqlaydi, lekin biror narsaning koʻp turli xarakteristikasi boʻlsa nima qilish kerak: ism, yosh, shahar, koʻnikmalar? Buning uchun obyektlar bor — «nom: qiymat» xususiyatlari toʻplami. Aynan obyektlar bilan foydalanuvchilar, mahsulotlar, postlar va serverdan keladigan deyarli hamma narsa tasvirlanadi.

## Nazariya

### Obyekt — xususiyatlar toʻplami

```js title="Konsol"
const profile = {
  name: "Anya",
  age: 14,
  city: "Kazan"
};

console.log(profile.name);    // Anya
console.log(profile["city"]); // Kazan
```

Ikki nuqtaning chap tomonida — kalit, oʻng tomonida — qiymat. Murojaat nuqta yoki toʻrtburchak qavslar orqali olinadi. Qavslar kalit oʻzgaruvchida saqlangan boʻlganda kerak boʻladi.

Xususiyatning qiymati istalgan narsa boʻlishi mumkin: satr, son, massiv, boshqa obyekt va hatto funksiya. Kalitlarni qoʻshtirnoq ichida faqat ularda probel yoki defis boʻlganda yozadi.

```js title="Konsol"
const key = "age";

console.log(profile[key]); // 14
```

### Oʻzgartirish, qoʻshish va oʻchirish

```js title="Konsol"
profile.age = 15;             // oʻzgartirish
profile.hobby = "rasm chizish";  // yangi xususiyat qoʻshish
delete profile.city;          // oʻchirish

console.log(profile); // { name: "Anya", age: 15, hobby: "rasm chizish" }
```

:::note Eslab qoling
Obyekt uchun `const` «oʻzgarimas» degani emas. Faqat oʻzgaruvchining oʻziga qayta qiymat berish mumkin emas: `profile = {}` xato chiqaradi, `profile.age = 15` esa yoʻq.
:::

### Ichma-ichlik

Xususiyatning qiymati boshqa obyekt yoki massiv boʻlishi mumkin.

```js title="Konsol"
const profile = {
  name: "Anya",
  address: { city: "Kazan", street: "Baumana" },
  skills: ["HTML", "CSS"]
};

console.log(profile.address.city);      // Kazan
console.log(profile.skills[0]);         // HTML
console.log(profile.address["street"]); // Baumana
```

Ichma-ich xususiyatga murojaat chapdan oʻngga oʻqiladi: avval `profile` ni olamiz, keyin uning `address` ini va faqat shundan soʻng `city` ni. Agar yoʻldagi biror boʻgʻin boʻlmasa, brauzer xato chiqaradi.

### Metodlar va this

Metod — qiymati funksiya boʻlgan xususiyat. Metod ichida `this` shu metod chaqirilgan obyektga ishora qiladi.

```js title="Konsol"
const profile = {
  name: "Anya",
  age: 14,
  introduce() {
    return "Men " + this.name + ", yoshim " + this.age;
  }
};

console.log(profile.introduce()); // Men Anya, yoshim 14
```

`this` — chaqirilish paytida nuqtadan oldin turuvchi obyekt. Oʻq funksiyalarda oʻzining `this` i yoʻq, shuning uchun obyekt metodlarini yuqoridagidek oddiy qisqa yozuvda yozadilar.

:::definition Atama
Metod — qiymati funksiya boʻlgan obyekt xususiyati. Metod nuqta orqali chaqiriladi: `profile.introduce()`. Metod ichida `this` shu metod chaqirilgan obyektga ishora qiladi.
:::

### Destrukturizatsiya

Uzun `profile.name` larni yozmaslik uchun xususiyatlarni darhol oʻzgaruvchilarga chiqarish mumkin.

```js title="Konsol"
const user = {
  name: "Anya",
  age: 14,
  address: { city: "Kazan" }
};

const { name, age } = user;
const { city } = user.address;
const { hobby = "yoʻq" } = user; // standart qiymat

console.log(name, age, city, hobby); // Anya 14 Kazan yoʻq
```

Jingalak qavslar ichida xususiyat nomlari sanab oʻtiladi — shu nomlar bilan oʻzgaruvchilar oʻzidan yaratiladi. Ichma-ich obyekt uchun destrukturizatsiya unga qoʻllanadi.

:::task Mashq qiling
Bu kod nima chiqarishini ayting, soʻng konsolda oʻzingizni tekshiring.

```js title="Konsol"
const book = { title: "Kichik shahzoda", author: { name: "Sent-Ekzyuperi" } };
const { title } = book;
const { name } = book.author;
console.log(title, name);
```
:::

## Amaliyot

Profil kartochkasini ichma-ich manzil, koʻnikmalar massivi va ikkita metod bilan bitta obyekt sifatida yigʻamiz.

1. `script.js` ni oching va hamma narsani olib tashlang. Profil obyektini tasvirlang va unga metodlar qoʻshing.

```js title="script.js"
const profile = {
  name: "Anya",
  age: 14,
  city: "Kazan",
  skills: ["HTML", "CSS"],
  address: {
    street: "Baumana",
    house: 10
  },
  introduce() {
    return "Men " + this.name + ", yoshim " + this.age + ", shahar " + this.city;
  },
  addSkill(skill) {
    this.skills.push(skill);
  }
};
```

2. Fayl oxiriga obyekt bilan ishlashni qoʻshing: xususiyatlarni oʻzgartirish, metodlarni chaqirish va destrukturizatsiya.

```js title="script.js"
profile.age += 1;
profile.addSkill("JavaScript");
profile.hobby = "rasm chizish";

const { name, skills } = profile;
const { street } = profile.address;

console.log(profile.introduce());
console.log(name + " " + street + " koʻchasida yashaydi");
console.log("Koʻnikmalar: " + skills.join(", "));

for (const key in profile) {
  console.log(key + ": " + typeof profile[key]);
}
```

3. Sahifani yangilang: konsolda oʻzini tanishtirish matni, manzil, vergul bilan ajratilgan koʻnikmalar va barcha kalitlar roʻyxati paydo boʻladi. `join(", ")` metodi massiv elementlarini satrga birlashtiradi.
4. `age` ni 1 ga oshiruvchi `haveBirthday()` metodini qoʻshing, uni ikki marta chaqiring va `profile.introduce()` ni yana chop eting.

## Oʻz-oʻzini tekshirish

- [ ] Men obyekt yarataman va xususiyatlarni nuqta va qavslar orqali oʻqiyman.
- [ ] Men xususiyatlarni oʻzgartiraman, qoʻshaman va oʻchiraman hamda ichma-ich obyektlardan qiymatlarni olaman.
- [ ] Men obyekt metodi yozaman va `this` nima ekanligini tushuntiraman.
- [ ] Men destrukturizatsiyadan foydalanaman.
- [ ] Mening konsolimda profil tanishuvi chop etiladi.
