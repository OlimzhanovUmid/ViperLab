---
title: "Massivlar: indekslar, length, push va pop, birma-bir oʻtish"
duration: 35
summary: "Qiymatlar roʻyxatini bitta oʻzgaruvchida saqlashni oʻrganamiz: indeks boʻyicha murojaat qilish, element qoʻshish va oʻchirish, massivni birma-bir oʻtish va massivlarni ichma-ich joylashtirish."
tags: [javascript, massivlar, indekslar, birma-bir oʻtish]
resources:
  - type: tutorial
    title: "Massivlar"
    url: "https://learn.javascript.ru/array"
    lang: ru
    note: "Eʼlon qilish, indekslar, length, push, pop, shift va unshift haqida oʻqing."
  - type: tutorial
    title: "Massiv metodlari"
    url: "https://learn.javascript.ru/array-methods"
    lang: ru
    note: "Hozircha faqat indexOf va includes haqidagi boʻlimlar kerak. Qolgan metodlarni 12-darsda koʻrib chiqamiz."
---

Ishlar roʻyxati, savatdagi mahsulotlar, hafta kunlari nomlari — bularning barchasi qiymatlar toʻplami. Har birini alohida oʻzgaruvchida saqlash noqulay. Massiv butun roʻyxatni bitta oʻzgaruvchida ushlab turish va uning bilan yagona butunlik sifatida ishlash imkonini beradi. Shu darsdan boshlab bizning asosiy loyihamiz — «Ishlar roʻyxati» boshlanadi.

## Nazariya

### Eʼlon qilish va indekslar

```js title="Konsol"
const tasks = ["Uy vazifasini qilish", "Gullarni sugʻorish", "Kitob oʻqish"];

console.log(tasks[0]);                // Uy vazifasini qilish — raqamlash noldan boshlanadi
console.log(tasks[2]);                // Kitob oʻqish
console.log(tasks[5]);                // undefined — bunday element yoʻq
console.log(tasks.length);            // 3 — elementlar soni
console.log(tasks[tasks.length - 1]); // oxirgi element
```

Elementlar vergul bilan ajratiladi, raqamlash esa noldan boshlanadi. Indeks boʻyicha faqat oʻqish emas, elementni oʻzgartirish ham mumkin: `tasks[0] = "Matematikani qilish"`.

Massiv turli turlardagi qiymatlarni saqlashi mumkin, lekin bitta massivda bitta turdagi maʼlumotlarni saqlash qabul qilingan: satrlar roʻyxati yoki sonlar roʻyxati bilan ishlash aralashma bilan ishlashdan koʻra osonroq.

### Qoʻshish va oʻchirish

`const` orqali eʼlon qilingan massivni baribir oʻzgartirish mumkin: elementlarni almashtirish, qoʻshish va oʻchirish. `const` oʻzgaruvchining oʻzini qayta qiymat berishdan himoya qiladi, uning mazmunini emas.

```js title="Konsol"
tasks.push("Sayr qilish");        // oxiriga qoʻshish
tasks.unshift("Nonushta qilish"); // boshiga qoʻshish
console.log(tasks.length);     // 5

const last = tasks.pop();      // oxirgisini olib tashlaydi va qaytaradi
const first = tasks.shift();   // birinchisini olib tashlaydi va qaytaradi
console.log(last);             // Sayr qilish
console.log(first);            // Nonushta qilish
```

### Massivni birma-bir oʻtish

Klassik `for` — element raqami kerak boʻlganda qulay. `for...of` — faqat qiymat kerak boʻlganda.

```js title="Konsol"
for (let i = 0; i < tasks.length; i++) {
  console.log((i + 1) + ". " + tasks[i]);
}

for (const task of tasks) {
  console.log("- " + task);
}
```

`for` da shart `length` orqali yoziladi: unda sikl massiv oʻlchamiga oʻzi moslashadi.

Yana `forEach` metodi ham bor, u siklsiz massivni birma-bir oʻtadi — u haqida 12-darsda aytib beramiz. Hozircha sikllar kifoya: ular har qadamda nima sodir boʻlayotganini koʻrsatadi.

### Qidiruv va tekshirish

```js title="Konsol"
console.log(tasks.includes("Gullarni sugʻorish")); // true
console.log(tasks.indexOf("Gullarni sugʻorish")); // 1
console.log(tasks.indexOf("Uxlash"));         // -1 — topilmadi
```

### Ichma-ich massivlar

Massiv elementi boshqa massiv boʻlishi mumkin. Unga ikkita indeks orqali murojaat qilinadi.

```js title="Konsol"
const week = [
  ["du", "matematika"],
  ["se", "rasm chizish"],
  ["cho", "dasturlash"]
];

console.log(week[2][0]); // cho
console.log(week[2][1]); // dasturlash
```

:::tip Maslahat
Massiv uzunligi doim oxirgi element indeksidan bitta katta. `tasks.length` — elementlar soni, `tasks.length - 1` esa oxirgisining raqami. Va `push` ni `pop` bilan adashtirmang: birinchisi element qoʻshadi va massivning yangi uzunligini qaytaradi, ikinchisi oʻchiradi va oʻchirilgan elementni qaytaradi.
:::

:::task Mashq qiling
Kodni ishga tushirmasdan har bir satr nima chiqarishini ayting, soʻng konsolda oʻzingizni tekshiring.

```js title="Konsol"
const colors = ["qizil", "yashil", "koʻk"];
console.log(colors[colors.length - 1]);
console.log(colors.indexOf("yashil"));
colors.push("sariq");
console.log(colors.length);
```
:::

## Amaliyot

Ishlar roʻyxatini massivda yigʻamiz: ishlarni qoʻshamiz, almashtiramiz va oʻchiramiz, raqamlangan roʻyxat va haftalik jadval chiqaramiz.

1. `script.js` ni oching va hamma narsani olib tashlang. Uchta ishdan iborat massiv yarating.
2. Indeks boʻyicha ishni almashtiring, yangilarini oxiriga va boshiga qoʻshing, oxirgisini `pop` orqali olib tashlang.
3. Ishlarni raqamlangan roʻyxat koʻrinishida chiqaring va `includes` orqali roʻyxatda kitob oʻqish qolganini tekshiring.
4. Yakuniy `script.js` toʻliq:

```js title="script.js"
const tasks = ["Uy vazifasini qilish", "Gullarni sugʻorish", "Kitob oʻqish"];

tasks[1] = "Barcha gullarni sugʻorish";
tasks.push("It bilan sayr qilish");
tasks.push("Idishlarni yuvish");
tasks.unshift("Yotoqni yigʻish");

const done = tasks.pop();
console.log("Bajarildi va olib tashlandi: " + done);
console.log("Jami ishlar: " + tasks.length);

for (let i = 0; i < tasks.length; i++) {
  console.log((i + 1) + ". " + tasks[i]);
}

if (tasks.includes("Kitob oʻqish")) {
  console.log("Kitobni unutmaymiz");
}

const timetable = [
  ["dushanba", "matematika", "fizika"],
  ["seshanba", "rasm chizish", "musiqa"],
  ["chorshanba", "dasturlash", "ingliz tili"]
];

for (const day of timetable) {
  console.log(day[0] + ": " + day[1] + ", " + day[2]);
}
```

5. Sahifani yangilang: konsolda besh ta ish, birinchisi — «Yotoqni yigʻish», «Idishlarni yuvish» satri esa gʻoyib boʻldi, chunki uni `pop` olib ketdi. Jadvalga toʻrtinchi kunni qoʻshing va u ham chop etilishini tekshiring.

## Oʻz-oʻzini tekshirish

- [ ] Men elementlarga indeks boʻyicha murojaat qilaman va raqamlash noldan boshlanishini esda tutaman.
- [ ] Men `push`, `pop`, `shift` va `unshift` orqali element qoʻshaman va oʻchiraman.
- [ ] Men massivni `for` va `for...of` orqali birma-bir oʻtaman.
- [ ] Men ichma-ich massivdan qiymatlarni olaman.
- [ ] Mening konsolimda raqamlangan ishlar roʻyxati va jadval chop etiladi.
