---
title: "Material UI: oʻrnatish, birinchi komponentlar va ThemeProvider orqali tema"
duration: 40
summary: "Material UI v7ni ulaysiz, kabinetning yuqori qismini, kartalarini va qidiruv maydonini Stack, Box, Card va TextField bilan yigʻasiz va brend ranglarini createTheme orqali belgilaysiz."
tags: [material-ui, react, tema, komponentlar]
resources:
  - type: docs
    title: "Material UI ni oʻrnatish"
    url: https://mui.com/material-ui/getting-started/installation/
    lang: en
    note: "Standart oʻrnatish haqidagi boʻlim: uchta paket va Emotion nima uchun kerak"
  - type: docs
    title: "Material UI dagi temalar"
    url: https://mui.com/material-ui/customization/theming/
    lang: en
    note: "createTheme, ThemeProvider va komponentlarda temani oʻqish uchun useTheme xuki"
  - type: docs
    title: "Palitra"
    url: https://mui.com/material-ui/customization/palette/
    lang: en
    note: "primary va secondary ni oʻz ranglaringiz bilan qanday almashtirish va kontrastli matn bilan nima boʻladi"
  - type: docs
    title: "Stack komponenti"
    url: https://mui.com/material-ui/react-stack/
    lang: en
    note: "spacing, direction, justifyContent tizimli proplari va { xs, md } koʻrinishdagi adaptiv qiymatlar"
---

Kabinetda sinab koʻradigan birinchi toʻplamimiz — Material UI: uchtasining eng kattasi va eng «mustaqil»i. Siz uni alohida loyihaga oʻrnatasiz, yuqori qismni, statistika kartalarini va qidiruv maydonini yigʻasiz, soʻng esa hammasini tema orqali brend yashil rangiga boʻyasiz — bitta komponentga ham tegmasdan.

## Nazariya

### Oʻrnatish

Material UI `@mui/material` paketida yashaydi, uslublarni esa Emotion kutubxonasi orqali yozadi — shuning uchun uning ikki paketi u bilan birga oʻrnatiladi. Toʻplamlar aralashmasligi uchun har bir toʻplam oʻz loyihasini oladi: buni `cabinet-mui` deb ataymiz.

```bash title="Terminal"
npm create vite@latest cabinet-mui -- --template react-ts
cd cabinet-mui
npm install
npm install @mui/material @emotion/react @emotion/styled
```

### Stack va Box: klasssiz joylashtirish

`Box` — bu `sx` propi orqali uslublar uzatiladigan `div`. `Stack` — qator yoki ustun: `spacing` bolalar orasidagi masofani belgilaydi (birligi 8 px ga teng, yaʼni `spacing={2}` — bu 16 px), `direction` — yoʻnalish. Koʻp proplar breakpointlardan iborat obyektni qabul qiladi — shundan adaptivlik hosil boʻladi.

```tsx title="Stack bilan yigʻilgan yuqori qism"
<Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
  <Typography variant="h1">Shaxsiy kabinet</Typography>
  <Button variant="contained">Chiqish</Button>
</Stack>
```

### Button va TextField

`Button` da `variant` — `text`, `contained` yoki `outlined` — va `color` bor: `primary`, `secondary`, `error` va boshqalar. `TextField` — yorliqli tayyor kiritish maydoni: `label`, `value`, `onChange`, tekshirish uchun esa `error` va `helperText`. Maydonlar va formalarni biz 8-darsda batafsil koʻrib chiqamiz.

### Tema: createTheme va ThemeProvider

Tema — oddiy JavaScript obyekti: palitra, tipografiya, shakl. Uni `createTheme` funksiyasi yaratadi, ilovaga esa `ThemeProvider` uzatadi. Provayder ichidagi barcha komponentlar temani oʻqiydi va unga moslashadi.

```tsx title="Tema va provayder"
const theme = createTheme({
  palette: { primary: { main: "#2f8f68" } },
  shape: { borderRadius: 12 },
});

<ThemeProvider theme={theme}>
  <App />
</ThemeProvider>
```

:::note Eslab qoling
Material UI v7da `ThemeProvider` oʻzi bazaviy uslublarni ulaydi: boʻshliqlarni, tipografiyani va fon ranglarini tenglashtiradi. Oddiy loyihada alohida `CssBaseline` komponenti kerak emas.
:::

### Uslublar yetmasa: sx

Har bir komponentda `sx` propi bor — bu yerga temada yoʻq narsalar yoziladi: `sx={{ maxWidth: 360 }}`. Kalitlar — camelCase dagi CSS xususiyatlari, temadagi qiymatlar esa `"grey.100"` kabi qatorlar. Bu Tailwinddagi «uslublar joyida» yondashuvining oʻzi, faqat sintaksis boshqacha.

:::tip Maslahat
Komponentlarni toʻgʻridan-toʻgʻri fayllardan import qiling — `@mui/material/Button`, umumiy `@mui/material` dan emas. Shunda Vite ishlanma davomida loyihani tezroq qayta yigʻadi.
:::

## Amaliyot

1. Loyihani yarating va bogʻliqliklarni oʻrnating — buyruqlar oʻrnatish boʻlimidan.

2. `src/index.css` va `src/App.css` ni oʻchirib tashlang, `src/main.tsx` dan esa `import "./index.css"` qatorini olib tashlang. Bazaviy uslublarni endi Material UI oʻz zimmasiga oladi.

3. `src/theme.ts` ni yarating: brend ranglari, shrift va yumaloq burchak. `h1` tipografiyasi kichraytirilgan, chunki sarlavha standart holatda yuqori qism uchun juda katta.

```ts title="src/theme.ts"
import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: { main: "#2f8f68" },
    secondary: { main: "#1d5c43" },
  },
  typography: {
    fontFamily: "Inter, system-ui, sans-serif",
    h1: { fontSize: "1.5rem", fontWeight: 700 },
  },
  shape: { borderRadius: 12 },
});
```

4. Ilovani provayderga oʻrang — `src/main.tsx` ni almashtiring.

```tsx title="src/main.tsx"
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@mui/material/styles";
import App from "./App";
import { theme } from "./theme";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>
  </StrictMode>,
);
```

5. `src/data.ts` ni yarating — Tailwinddagi kabinetdagi oʻsha maʼlumotlar.

```ts title="src/data.ts"
export const stats = [
  { label: "Oʻtilgan darslar", value: "4" },
  { label: "Mashgʻulot soatlari", value: "12" },
  { label: "Yechilgan masalalar", value: "27" },
];
```

6. `src/components/StatCard.tsx` ni yarating. `Card` — soyali oq sirt, `CardContent` — uning boʻshliqlari, `Typography` — temadagi oʻlchamdagi matn.

```tsx title="src/components/StatCard.tsx"
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

type StatCardProps = {
  label: string;
  value: string;
};

export default function StatCard({ label, value }: StatCardProps) {
  return (
    <Card>
      <CardContent>
        <Typography variant="body2" color="text.secondary">
          {label}
        </Typography>
        <Typography variant="h4" component="p" mt={1}>
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}
```

7. `src/components/SearchField.tsx` ni yarating — yorligʻi va pastda koʻrsatmasi bor maydon. Koʻrsatma kiritishga qarab oʻzgaradi.

```tsx title="src/components/SearchField.tsx"
import { useState } from "react";
import TextField from "@mui/material/TextField";

export default function SearchField() {
  const [query, setQuery] = useState("");

  return (
    <TextField
      label="Darsni qidirish"
      placeholder="Masalan: joylashtirish"
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      helperText={query ? `Qidirilmoqda: ${query}` : "Dars nomini kiriting"}
      sx={{ maxWidth: 360 }}
    />
  );
}
```

8. `src/App.tsx` ni yigʻing. `direction={{ xs: "column", md: "row" }}` ga eʼtibor bering: telefonda kartalar ustun bilan ketadi, 900 px dan — yonma-yon.

```tsx title="src/App.tsx"
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import SearchField from "./components/SearchField";
import StatCard from "./components/StatCard";
import { stats } from "./data";

export default function App() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "grey.100", p: { xs: 2, md: 4 } }}>
      <Stack spacing={3} sx={{ maxWidth: 1024, mx: "auto" }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h1">Shaxsiy kabinet</Typography>
          <Button variant="contained" color="secondary">Chiqish</Button>
        </Stack>
        <SearchField />
        <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
          {stats.map((stat) => (
            <StatCard key={stat.label} label={stat.label} value={stat.value} />
          ))}
        </Stack>
      </Stack>
    </Box>
  );
}
```

9. `npm run dev` ni ishga tushiring. Tugma va urgʻular yashil, kartalar esa 12 px yumaloq burchakli boʻlishi kerak.

:::task Mashq qiling
Temada `shape.borderRadius` ni 0 ga, soʻng 24 ga oʻzgartiring — barcha kartalar va maydonlar bir vaqtda oʻzgaradi. Bundan soʻng palitraga `error: { main: "#b3261e" }` qoʻshing va chiqish tugmasini `color="error"` orqali qizil qiling.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men Material UI ga nima uchun ikkita Emotion paketi kerakligini tushuntira olaman
- [ ] Men kabinetni `Stack`, `Box`, `Card`, `Button` va `TextField` da yigʻdim
- [ ] Men brend rangini, shriftni va yumaloq burchakni `createTheme` va `ThemeProvider` orqali belgiladim
- [ ] Men `sx` ni qachon, temani qachon ishlatishni bilaman
