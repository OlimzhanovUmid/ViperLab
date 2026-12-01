---
title: "Git, 2-dars: branchlar, merge va konfliktlar"
duration: 40
summary: "Parallel ishlashni oʻrganamiz: branch va switch orqali branchlar yaratamiz, merge orqali ularni birlashtiramiz va konfliktlarni qanday hal qilishni koʻrib chiqamiz."
tags: [git, branchlar, merge, konfliktlar]
resources:
  - type: docs
    title: "git branch hujjati"
    url: "https://git-scm.com/docs/git-branch"
    lang: en
    note: "Sintaksis: branch yaratish, branchlar roʻyxati va -d orqali oʻchirish."
  - type: docs
    title: "git merge hujjati"
    url: "https://git-scm.com/docs/git-merge"
    lang: en
    note: "Maqola boshlanishi: merge qanday davom etadi va konflikt nima."
  - type: playground
    title: "Learn Git Branching"
    url: "https://learngitbranching.js.org/"
    lang: ru
    note: "Interaktiv mashq maydonchasi: branchlar va merge haqidagi dastlabki darajalarni oʻting, buyruqlar toʻgʻridan-toʻgʻri brauzerda kiritiladi."
---

Hozirgacha butun tarix bitta chiziq boʻylab ketdi. Lekin haqiqiy loyihalar boshqacha yashaydi: yangi funksiya alohida branchda qilinadi, ishchi versiyaga tegmasdan, soʻng esa u asosiy branchga qoʻshiladi. Bugun siz branchlar yaratishni, ularni birlashtirishni va konfliktlar bilan ishlashni oʻrganasiz.

## Nazariya

### Branch nima

Branch — bu tarixning mustaqil chizigʻi. Asosiy branch odatda `main` deb ataladi. Yangi funksiya oʻz branchini oladi: unda kodni xotirjam oʻzgartirish mumkin, `main` esa ishchi holicha qoladi. Boshqa branchga oʻtganda papkadagi fayllar uning versiyasiga almashadi.

### git branch va git switch

```bash title="Terminal"
git branch                 # branchlarni koʻrsatish, joriy branch yonida yulduzcha
git switch -c new-feature  # branch yaratish va unga oʻtish
git switch main            # asosiy branchga qaytish
```

Git oʻtishni tasdiqlaydi:

```text title="Terminal"
Switched to a new branch 'new-feature'
```

Eski qoʻllanmalarda `git checkout -b` ni uchratasiz — bu aynan shu narsa. `switch` buyrugʻi keyinroq paydo boʻldi va osonroq esda qoladi.

### Branchda commit

Branchdagi commitlar `main` ga taʼsir qilmaydi. Oʻzgarishlar qiling, `git add .` va `git commit -m "..."` ni bajaring — ular faqat joriy branchga tushadi. `main` ga oʻtsangiz, fayllar avvalgi koʻrinishiga qaytadi.

:::tip Maslahat
Branch yaratishdan oldin `git status` toza ekanligini tekshiring. Saqlanmagan oʻzgarishlar «koʻchib» yangi branchga siz bilan birga oʻtadi va nima qayerda oʻzgarganini tushunish qiyinlashadi.
:::

### git merge

Oʻzgarishlarni branchdan `main` ga oʻtkazish uchun `main` da turib, branchni merge qilish kerak.

```bash title="Terminal"
git switch main
git merge new-feature
```

Agar branchlar bir xil satrlarga tegmagan boʻlsa, Git hamma narsani oʻzi birlashtiradi:

```text title="Terminal"
Updating a1b2c3d..e4f5a6b
Fast-forward
 index.html | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

### Konfliktlar

Agar ikkala branch ham bir xil satrni oʻzgartirgan boʻlsa, Git qaysi versiyani qoldirishni bilmaydi.

```text title="Terminal"
Auto-merging index.html
CONFLICT (content): Merge conflict in index.html
Automatic merge failed; fix conflicts and then commit the result.
```

Git bahsli joyni toʻgʻridan-toʻgʻri faylda belgilaydi:

```html title="index.html"
<<<<<<< HEAD
  <h1 class="title">Mening vazifalarim: kuz</h1>
=======
  <h1 class="title">Hafta uchun vazifalar roʻyxati</h1>
>>>>>>> new-feature
```

`HEAD` — joriy branchning versiyasi, pastda esa merge qilinayotgan branchning versiyasi. Konfliktni hal qilish uchun kerakli variantni qoldiring yoki ikkalasini birlashtiring, barcha belgilarni oʻchirib tashlang, soʻng `git add` va `git commit` ni bajaring.

:::warning Ehtiyot boʻling
Agar konflikt chalkashtirib yuborsa, merge ni `git merge --abort` buyrugʻi bilan bekor qiling — fayllar merge dan oldingi holatga qaytadi. Konfliktlarni tahrirchida hal qilish qulayroq: VS Code versiyalardan birini qabul qilish tugmalarini taklif qiladi.
:::

### Branchni oʻchirish

Merge dan keyin branchni `git branch -d new-feature` buyrugʻi bilan oʻchiradilar. Branchlar qanday ajralib va qoʻshilishini `git log --oneline --graph` koʻrsatib beradi.

## Amaliyot

Yangi sarlavha bilan branch yasaymiz, soʻng esa haqiqiy konflikt yaratamiz va hal qilamiz.

1. `main` da turganingizni va `git status` toza ekanligini tekshiring. `git switch -c feature-title` buyrugʻi bilan `feature-title` branchini yarating.
2. `index.html` da `<h1 class="title">Mening vazifalarim</h1>` satrini `<h1 class="title">Hafta uchun vazifalar roʻyxati</h1>` bilan almashtiring. `git add .` va `git commit -m "Sarlavhani oʻzgartiramiz"` ni bajaring.
3. `git switch main` buyrugʻi bilan `main` ga qayting. `index.html` ni oching — sarlavha avvalgi holicha: oʻzgarishlar faqat branchda yashaydi. Oʻsha satrni `<h1 class="title">Mening vazifalarim: kuz</h1>` ga oʻzgartiring va `git add .` ni unutmasdan `git commit -m "Sarlavhani aniqlashtiramiz"` commitini qiling.
4. `git merge feature-title` ni bajaring. Git konflikt haqida xabar beradi:

```text title="Terminal"
CONFLICT (content): Merge conflict in index.html
Automatic merge failed; fix conflicts and then commit the result.
```

5. `index.html` ni oching, `<h1 class="title">Kuz uchun vazifalar roʻyxati</h1>` satrini qoldiring va `<<<<<<<`, `=======` va `>>>>>>>` belgilarini oʻchirib tashlang. `git add index.html` va `git commit -m "Sarlavhalarni birlashtiramiz"` ni bajaring.
6. Merge qilingan branchni oʻchiring va tarixni koʻring:

```bash title="Terminal"
git branch -d feature-title
git log --oneline --graph
```

```text title="Terminal"
*   9f8e7d6 (HEAD -> main) Sarlavhalarni birlashtiramiz
|\
| * e4f5a6b Sarlavhani oʻzgartiramiz
* | c7d8e9f Sarlavhani aniqlashtiramiz
|/
* a1b2c3d Vazifalar roʻyxatining birinchi versiyasi
```

Xeshlar boshqacha boʻladi, shakl esa oʻsha: branch qayerda ajralgani va qayerda qoʻshilgani koʻrinadi.

## Oʻz-oʻzini tekshirish

- [ ] Men branch yarataman, branchlar orasida oʻtaman va merge qilingan branchni oʻchiraman.
- [ ] Men branchni `git merge` orqali birlashtiraman.
- [ ] Men konflikt nima uchun yuzaga kelishini tushuntiraman va uni hal qilaman.
- [ ] Mening loyiham tarixida branchning merge qilinishi koʻrinadi.
