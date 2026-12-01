---
title: "Git, 1-dars: versiyalar nima uchun kerak, oʻrnatish, init, add, commit"
duration: 40
summary: "Oʻzgarishlar tarixini saqlash nima uchun kerakligini tushunamiz, Gitni Windows va macOSga oʻrnatamiz va birinchi qadamlarni tashlaymiz: git init, status, add, commit va log."
tags: [git, commit, repozitoriy, terminal]
resources:
  - type: docs
    title: "Gitni yuklab olish"
    url: "https://git-scm.com/downloads"
    lang: en
    note: "Oʻz tizimingizni tanlang: Windows yoki macOS. Oʻrnatuvchi kerakli sozlamalarni oʻzi taklif qiladi."
  - type: docs
    title: "Git nima"
    url: "https://docs.github.com/en/get-started/using-git/about-git"
    lang: en
    note: "Qisqa tushuntirish: versiyalarni boshqarish tizimi, repozitoriy va commit nima."
  - type: docs
    title: "git commit hujjati"
    url: "https://git-scm.com/docs/git-commit"
    lang: en
    note: "Boshlanishi yetarli: buyruq sintaksisi va -m flagi."
  - type: book
    title: "Pro Git kitobi (rus tilida)"
    url: "https://git-scm.com/book/ru/v2"
    lang: ru
    note: "Asoslar haqidagi 1-bob: Git nima, oʻrnatish va dastlabki sozlash."
---

Hozirgacha loyihangizdagi barcha oʻzgarishlar bitta faylda yashardi: tuzatdingiz — eskisi yoʻqoldi. Agar kechagi versiyaga qaytish yoki nima buzilganini tushunish istalsa-chi? Buning uchun Git mavjud — versiyalarni boshqarish tizimi. U loyihaning snapshotlarini eslab qoladi va ulardan istalgan biriga qaytish imkonini beradi.

## Nazariya

### Versiyalar nima uchun kerak

«diplom_final.docx», «diplom_final_2.docx», «diplom_final_aniq_final.docx» fayllari turgan papkani tasavvur qiling. Git muammoni boshqacha hal qiladi: u oʻzgarishlar tarixini saqlaydi, har bir saqlash esa commit deyiladi. Commit — bu nima oʻzgargani haqidagi xabar bilan birga olingan loyiha snapshoti. Git kuzatib turadigan papka repozitoriy deb ataladi.

### Oʻrnatish

Windowsda git-scm.com/downloads saytidan oʻrnatuvchini yuklab oling va standart sozlamalar bilan oʻrnating. U bilan birga Git Bash ham oʻrnatiladi — Git buyruqlari ishlaydigan terminal. macOSda oʻsha sahifadan macOS uchun oʻrnatuvchini yuklab oling va oʻrnating: Git buyruqlari standart «Terminal» ilovasida ishlaydi.

Oʻrnatishni tekshiring:

```bash title="Terminal"
git --version
```

Terminalda taxminan shunday chiqadi:

```text title="Terminal"
git version 2.47.1.windows.1
```

Raqamlar farq qilishi mumkin. Muhimi — versiya koʻrsatilgani, «buyruq topilmadi» xabari emas.

### Birinchi sozlash

Har bir commit nom va e-pochta bilan imzolanadi. Ularni bir marta koʻrsating:

```bash title="Terminal"
git config --global user.name "Anya Petrova"
git config --global user.email "anya@example.com"
git config --global init.defaultBranch main
```

Uchinchi buyruq barcha kelajakdagi repozitoriylarda asosiy branchga `main` nomini beradi.

### git init

`git init` buyrugʻi papkani repozitoriyga aylantiradi.

```bash title="Terminal"
cd todo
git init
```

Git javob beradi:

```text title="Terminal"
Initialized empty Git repository in /c/Users/anya/todo/.git/
```

macOSda yoʻl `/Users/` dan boshlanadi. Papkada yashirin `.git` papkasi paydo boʻladi — butun tarix shu yerda saqlanadi. Uni qoʻlda oʻchirib tashlamang va tahrirlamang.

### git status

Git bilan ish doira boʻylab ketadi: fayllarni oʻzgartirdingiz, holatni koʻrdingiz, tayyorladingiz, saqladingiz.

```bash title="Terminal"
git status
```

```text title="Terminal"
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        index.html
        script.js
        style.css

nothing added to commit but untracked files present (use "git add" to track)
```

`Untracked files` — Git hali kuzatmaydigan yangi fayllar. Git qizil rangda hali saqlashga tayyorlanmaganlarni koʻrsatadi.

### git add va git commit

```bash title="Terminal"
git add .
git commit -m "Vazifalar roʻyxatining birinchi versiyasi"
```

`git add .` papkadagi barcha fayllarni saqlashga tayyorlaydi, `git commit` esa `-m` dan keyingi xabar bilan snapshot yasaydi. `add` dan keyin `git status` buyrugʻi fayllarni `Changes to be committed` boʻlimida yashil rangda koʻrsatadi, commit esa shunday javob beradi:

```text title="Terminal"
[main (root-commit) a1b2c3d] Vazifalar roʻyxatining birinchi versiyasi
 3 files changed, 180 insertions(+)
 create mode 100644 index.html
 create mode 100644 script.js
 create mode 100644 style.css
```

`a1b2c3d` — commit xeshi, uning noyob raqami. Sizda u boshqacha boʻladi.

:::tip Maslahat
Commit xabarini nima oʻzgargani tushunarli boʻladigan qilib yozing: «Bajarilgan vazifalar filtri qoʻshildi», «tuzatdim» yoki «final» emas. Bir oydan keyin oʻzingizga rahmat deysiz.
:::

### git log

```bash title="Terminal"
git log --oneline
```

```text title="Terminal"
a1b2c3d (HEAD -> main) Vazifalar roʻyxatining birinchi versiyasi
```

`--oneline` flagi har bir satrda bitta commitni koʻrsatadi: xesh, branch va xabar. U boʻlmasa Git muallifni, sanani va oʻzgarishlarning toʻliq roʻyxatini koʻrsatadi.

### Nimalarni saqlash shart emas

Repozitoriyaning ildiz papkasidagi `.gitignore` fayli Git eʼtibor bermasligi kerak boʻlgan narsalarni sanab oʻtadi.

```text title=".gitignore"
node_modules/
.DS_Store
```

Shunday qilib tarixga bogʻliqliklarning ogʻir papkalari va tizimning xizmat fayllari tushmaydi.

:::warning Ehtiyot boʻling
Windowsda birinchi saqlashda Git «LF will be replaced by CRLF» deb ogohlantirishi mumkin. Bu xato emas, satr oxirlarini oʻzgartirish haqidagi xabar — commit muvaffaqiyatli oʻtdi.
:::

## Amaliyot

«Vazifalar roʻyxati» loyihasi uchun repozitoriy yaratamiz va unda ikkita commit qilamiz.

1. Loyiha papkasida terminalni oching. VS Codeda bu Terminal menyu, New Terminal punkti, Windowsda esa papkaga sichqonchaning oʻng tugmasi bilan bosib Git Bash Here ni tanlash mumkin. `git --version` ni tekshiring va nazariyadagi buyruqlar bilan nomni, pochtani va standart holatdagi branchni belgilang.
2. `git init` ni bajaring, soʻng `git status`: uchta fayl `Untracked files` roʻyxatida paydo boʻladi.
3. `git add .` ni bajaring va yana `git status`. Fayllar `Changes to be committed` boʻlimiga oʻtadi:

```text title="Terminal"
Changes to be committed:
  (use "git rm --cached <file>..." to unstage)
        new file:   index.html
        new file:   script.js
        new file:   style.css
```

4. `git commit -m "Vazifalar roʻyxatining birinchi versiyasi"` ni bajaring. Git xesh va fayllar soni bilan qator javob beradi.
5. `index.html` dagi sarlavhani oʻzgartiring va saqlang. `git status` shuni koʻrsatadi:

```text title="Terminal"
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        modified:   index.html
```

6. Yana `git add .` va `git commit -m "Sahifa sarlavhasini oʻzgartiryapman"` ni bajaring. Soʻng `git log --oneline` deb yozing — ikkita commitni koʻrasiz, yangisi tepada.

## Oʻz-oʻzini tekshirish

- [ ] Men repozitoriy va commit nima ekanligini tushuntiraman.
- [ ] Mening kompyuterimda Git oʻrnatilgan va nom bilan pochta belgilangan.
- [ ] Men `git init`, `git status`, `git add` va `git commit` ni bajaraman.
- [ ] Mening loyihamda ikkita commit bor va `git log` ularni koʻrsatadi.
