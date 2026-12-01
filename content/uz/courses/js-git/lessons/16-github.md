---
title: "Git, 3-dars: GitHub, masofaviy repozitoriy, push, pull request va Pages"
duration: 45
summary: "Loyihani internetga chiqaramiz: GitHubda hisob, lokal repozitoriyni masofaviy bilan bogʻlash, push orqali commitlarni yuborish, pull request yaratish va saytni GitHub Pagesda chop etish."
tags: [git, github, pull request, pages]
resources:
  - type: docs
    title: "GitHub bilan ishni boshlash"
    url: "https://docs.github.com/en/get-started"
    lang: en
    note: "Repozitoriy yaratish va hisobni dastlabki sozlash haqidagi boʻlim."
  - type: docs
    title: "Pull request yaratish"
    url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request"
    lang: en
    note: "Rasmlar bilan qadam-baqadam koʻrsatma: branchdan Create pull request tugmasigacha."
  - type: docs
    title: "GitHub Pagesda sayt yaratish"
    url: "https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site"
    lang: en
    note: "Creating your site boʻlimi: repozitoriy sozlamalarida Pagesni yoqish."
  - type: docs
    title: "GitHub Pages hujjati (rus tilida)"
    url: "https://docs.github.com/ru/pages"
    lang: ru
    note: "GitHub Pages nima ekanligi va qanday saytlarni joylashtirish mumkinligi haqida qisqacha."
---

Loyiha tarixi sizning kompyuteringizda saqlanadi, agar u buzilib qolsa-chi? GitHub — bu Git-repozitoriylar uchun internet-xazinasi: u yerda tarixning nusxasi saqlanadi, loyihaning butun yoʻli koʻrinadi, GitHub esa saytlarni chop eta oladi. Bugun siz «Vazifalar roʻyxati» ni tarmoqqa yuborasiz va ommaviy havola olasiz.

## Nazariya

### GitHub nima

GitHub — Git-repozitoriylarni saqlash uchun servis. Sizning lokal repozitoriyingiz kompyuterda qoladi, GitHubda esa masofaviy nusxa paydo boʻladi. GitHubdagi nusxani `origin` deb atash qabul qilingan.

### GitHubda repozitoriy yaratamiz

GitHubda roʻyxatdan oʻting, New repository ni bosing, nom kiriting, masalan `todo-app`, Public ni tanlang va Create repository ni bosing. Add a README file belgichasini qoʻymang: fayllar sizda allaqachon bor.

### Repozitoriylarni bogʻlaymiz

GitHub mavjud loyiha uchun buyruqlarni koʻrsatadi.

```bash title="Terminal"
git remote add origin https://github.com/USERNAME/todo-app.git
git branch -M main
git push -u origin main
```

`git remote add` lokal papkani masofaviy repozitoriy bilan bogʻlaydi. `git branch -M main` joriy branchni `main` deb qayta nomlaydi. `git push` tarixni yuboradi, `-u` flagi esa bogʻlanishni eslab qoladi, shunda keyin shunchaki `git push` deb yozish mumkin. `USERNAME` ni oʻz loginingiz bilan almashtiring.

Birinchi `push` da GitHubga kirish oynasi ochiladi — brauzerda kiring, Git kirish huquqini eslab qoladi. Terminalda shunday chiqadi:

```text title="Terminal"
To https://github.com/USERNAME/todo-app.git
 * [new branch]      main -> main
```

### push va pull

`git push` yangi commitlarni GitHubga yuboradi. `git pull` GitHubda oʻzgarishlar paydo boʻlsa, masalan pull request merge qilingandan keyin, ularni oladi.

### Pull request

Pull request — branchni `main` ga merge qilish taklifi. Avval oʻzgarishlarni koʻrib, muhokama qilishadi, soʻng Merge ni bosishadi. Jamoalar shunday ishlaydi, biz ham kichik oʻzgarish uchun oʻsha yoʻlni bosib oʻtamiz.

```bash title="Terminal"
git switch -c add-readme
git push -u origin add-readme
```

`push` dan keyin GitHub Compare & pull request ni taklif qiladi. Bosing, tavsif qoʻshing va Create pull request, soʻng Merge pull request ni bosing. Natijani olish uchun `main` ga qayting va `git pull` ni bajaring.

### GitHub Pages

GitHub Pages statik saytlarni bepul toʻgʻridan-toʻgʻri repozitoriydan chop etadi. Settings ni oching, soʻng Pages, Branch boʻlimida `main` branchini va `/ (root)` papkasini tanlang va Save ni bosing. Bir daqiqadan keyin sahifa `https://USERNAME.github.io/todo-app/` koʻrinishidagi manzilda mavjud boʻladi.

:::tip Maslahat
Agar sayt paydo boʻlmasa, bir-ikki daqiqa kuting va sozlamalar sahifasini yangilang: u yerda havolali yashil belgi paydo boʻladi. Asosiysi — repozitoriyaning ildiz papkasida `index.html` turishi kerak.
:::

:::warning Ehtiyot boʻling
Ommaviy repozitoriy hamma uchun koʻrinadi. Yuborishdan oldin loyihada parol, token va shaxsiy maʼlumotlar yoʻqligini tekshiring.
:::

## Amaliyot

«Vazifalar roʻyxati» ni toʻliq sikldan oʻtkazamiz: GitHubga yuborish, pull request va chop etish.

1. GitHubda nazariyadagi koʻrsatma boʻyicha `todo-app` repozitoriysini yarating. Soʻng terminalda, loyiha papkasida, uni masofaviy bilan bogʻlang va `main` branchini `git remote add`, `git branch -M main` va `git push -u origin main` buyruqlari bilan yuboring.
2. Loyiha papkasida tavsif bilan `README.md` faylini yarating:

```md title="README.md"
# Vazifalar roʻyxati

«JavaScript + Git» kursining oʻquv loyihasi.

## Nima qila oladi

- vazifalarni qoʻshish va oʻchirish;
- bajarilganlarini belgilash;
- holat boʻyicha filtrlash.
```

3. Branch yarating, README ni commit qiling va uni GitHubga yuboring:

```bash title="Terminal"
git switch -c add-readme
git add README.md
git commit -m "Loyiha tavsifini qoʻshyapman"
git push -u origin add-readme
```

4. Repozitoriy sahifasida Compare & pull request tugmasi paydo boʻladi. Uni bosing, «README qoʻshyapman» sarlavhasini yozing va Create pull request, soʻng Merge pull request ni bosing.
5. Terminalga qayting, `main` ga oʻting, oʻzgarishlarni oling va merge qilingan branchni oʻchiring:

```bash title="Terminal"
git switch main
git pull
git branch -d add-readme
```

6. GitHubda Settings, soʻng Pages ni oching. Branch boʻlimida `main` branchini va `/ (root)` papkasini tanlang, Save ni bosing. Bir-ikki daqiqadan keyin sozlamalar ustida `https://USERNAME.github.io/todo-app/` koʻrinishidagi havola paydo boʻladi — bu sizning chop etilgan saytingiz. Uni oching va vazifalar roʻyxatini tekshiring.

## Oʻz-oʻzini tekshirish

- [ ] Mening lokal loyiham bilan bogʻlangan GitHub repozitoriyam bor.
- [ ] Men oʻzgarishlarni `git push` orqali yuboraman va `git pull` orqali olaman.
- [ ] Men pull request yaratdim va uni merge qildim.
- [ ] Mening vazifalar roʻyxatim GitHub Pagesdagi ommaviy havola orqali ochiladi.
