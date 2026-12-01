---
title: "CSS Grid asosidagi «Oltita ish» galereyasi"
difficulty: normal
estimate: 90
summary: "Oltita kartadan iborat moslashuvchan setka: ulardan biri butun qatorni egallaydi, va nomlangan sohalarda profil kartasi."
---

## Vazifa

Gridni siz mustaqil yigʻadigan materialda mustahkamlash: ekranning kengligiga qarab qayta quriladigan setka, butun qatorni egallagan keng karta va nomlangan sohalarda profil kartasi. Ishlar toʻqima boʻlishi mumkin — asosiysi, setka har qanday oyna kengligida toʻgʻri ishlashi.

## Nima qilish kerak

- [ ] `gallery.html` sahifasini yarating va `images` papkasida oltita oʻrinbosar rasm tayyorlang.
- [ ] Kartalarni `div class="gallery"` konteyneriga oʻrang va unga `display: grid`ni yoqing.
- [ ] Ustunlarni `repeat(auto-fit, minmax(220px, 1fr))` orqali va 20 piksel oraliqni belgilang.
- [ ] Birinchi kartaga `card--wide` klassini qoʻshing va uni butun qatorga choʻzing — birinchi chiziqdan oxirgisigacha.
- [ ] Kartalarga ichki boʻshliqlar, chegara va burchak yumaloqligini belgilang.
- [ ] Galereyadan yuqorida profil kartasini yigʻing: chapda ikki qatorni egallagan rasm, oʻngda ism va tavsif — `grid-template-areas` orqali.
- [ ] Profilga koʻnikmalar roʻyxati bilan uchinchi qatorni qoʻshing va rasm uchala qatorni egallaganini tekshiring.
- [ ] Oynani sekin toraytiring: ustunlar soni oʻzi oʻzgarishiga va keng karta har doim aynan bitta qatorni egallashiga ishonch hosil qiling.

## Tayyorlik mezonlari

- [ ] Telefonda galereya bitta ustunda, planshetda — ikkitada, noutbukda — uchta va undan koʻproqda.
- [ ] Keng karta hech qayerda chegaradan chiqib ketmaydi va ortiqcha ustun yaratmaydi.
- [ ] Profil rasmi bir necha qatorni egallaydi, ism va tavsif uning oʻng tomonida turadi.
- [ ] Kartalar orasida gorizontal va vertikal boʻyicha bir xil oraliqlar.

## Maslahatlar

:::tip Qayerdan boshlash kerak
Avval setkani chegarali boʻsh toʻrtburchaklar bilan yigʻing — shunda chiziqlar qanday joylashishi osonroq koʻrinadi. Eslatamiz: `grid-column`dagi `-1` setkaning oxirgi chizigʻini bildiradi.
:::

## Qanday topshirish kerak

Loyiha papkasining arxivini va galereyaning uchta skrinshotini yuboring: telefon, planshet va noutbuk kengligida.
