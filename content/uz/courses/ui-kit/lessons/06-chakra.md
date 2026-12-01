---
title: "Chakra UI: oʻrnatish, style props, komponentlar, Field va Dialog"
duration: 40
summary: "Chakra UI v3 asosida kabinet yigʻasiz: bloklarni style props orqali joylashtirasiz, Field yordamida qidiruv maydonini yasaysiz va chiqishni tasdiqlashni Dialog ga oʻrnatasiz."
tags: [chakra-ui, react, style-props, dialog]
resources:
  - type: docs
    title: "Chakra UI ni oʻrnatish"
    url: https://chakra-ui.com/docs/get-started/installation
    lang: en
    note: "Vite loyihasiga oʻrnatish: ikkita paket va main.tsx faylidagi ChakraProvider"
  - type: docs
    title: "Box komponenti"
    url: https://chakra-ui.com/docs/components/box
    lang: en
    note: "Style props roʻyxati: p, bg, rounded, w — va ular klasslarni qanday almashtiradi"
  - type: docs
    title: "Stack komponenti"
    url: https://chakra-ui.com/docs/components/stack
    lang: en
    note: "gap bilan qatorlar, direction yoʻnalishi va breakpointlar boʻyicha adaptiv qiymatlar"
  - type: docs
    title: "Dialog komponenti"
    url: https://chakra-ui.com/docs/components/dialog
    lang: en
    note: "Root, Trigger, Content tarkibiy qismlari va ActionTrigger orqali oynani yopish"
---

Ikkinchi toʻplam — Chakra UI — Tailwindda siz oʻrganib qolgan yondashuvga eng yaqin: uslublar toʻgʻridan-toʻgʻri JSX ichida qisqa proplar bilan beriladi. Bu darsda siz Chakra UI v3 asosida kabinet yigʻasiz, `Field` yordamida qidiruv maydonini yasaysiz va chiqishni tasdiqlashni `Dialog` ga oʻrnatasiz.

## Nazariya

### Oʻrnatish va provayder

Chakra UI uchun bitta qoʻshimcha paket — Emotion — va ilova ildizida provayder kerak: u komponentlarga temani tarqatadi.

```bash title="Terminal"
npm create vite@latest cabinet-chakra -- --template react-ts
cd cabinet-chakra
npm install
npm install @chakra-ui/react @emotion/react
```

Oʻrnatishdan soʻng `src/index.css` va `src/App.css` fayllarini oʻchirib tashlang, `src/main.tsx` dan esa `import "./index.css"` qatorini olib tashlang.

### Style props

Klasslar qatori oʻrniga — xuddi shu maʼnoda proplar. Shkala ham xuddi shu: qadam 4 px, shuning uchun `p="4"` — bu 16 px.

| Tailwind | Chakra UI |
| --- | --- |
| `p-4` | `p="4"` |
| `bg-slate-100` | `bg="bg.subtle"` |
| `rounded-lg` | `rounded="md"` |
| `text-sm` | `fontSize="sm"` |
| `text-slate-500` | `color="fg.muted"` |

```tsx title="Box asosida karta"
<Box p="4" bg="bg.subtle" rounded="md">
  <Box fontSize="sm" color="fg.muted">Oʻtilgan darslar</Box>
</Box>
```

`bg.subtle` va `fg.muted` kabi qiymatlar — tema tokenlari: «sirt» foni va xira matn. Ular tema bilan birga oʻzgaradi, shuning uchun ularga murojaat qilish aniq rangga murojaat qilishdan yaxshiroq.

:::note Eslab qoling
Chakra UI v3 da nomlar oʻzgardi: `colorScheme` oʻrniga — `colorPalette`, `Modal` oʻrniga — `Dialog`, `FormControl` oʻrniga — `Field`. Internetdagi eski nomlar bilan yozilgan misol — bu v2 uchun misol.
:::

### Button va Input

`Button` da xuddi shu `variant` (`solid`, `subtle`, `outline`, `ghost`, `link`) va `colorPalette` — palitradagi rang nomi: `<Button colorPalette="teal">`. `Input` — oddiy maydon; unga yorliq va xato matnini berish uchun uni `Field` ga oʻraydilar.

### FormControl oʻrniga Field

`Field` yorliqni maydon bilan bogʻlaydi va xatoni oʻzi koʻrsatadi — `invalid` va `errorText` ni uzatish kifoya:

```tsx title="Xatoli maydon"
<Field label="E-pochta" invalid={Boolean(error)} errorText={error}>
  <Input value={email} onChange={(event) => setEmail(event.target.value)} />
</Field>
```

### Modal oʻrniga Dialog

Dialog — tarkibiy komponent: `Dialog.Root` holatni saqlaydi, `Dialog.Trigger` ochadi, `Dialog.Backdrop` fonni qoraytiradi, `Dialog.Positioner` markazga joylashtiradi, `Dialog.Content` ichida esa `Header`, `Body` va `Footer` yotadi. `Dialog.ActionTrigger` dagi tugma oynani oʻzi yopadi.

:::warning Ehtiyot boʻling
`Dialog.Backdrop` va `Dialog.Positioner` majburiy: ostki qatlam boʻlmasa fon qoraymaydi, pozitsioner boʻlmasa esa oyna markazga qoʻyilmaydi.
:::

## Amaliyot

1. Loyihani yarating va bogʻliqliklarni oʻrnating — oʻrnatish boʻlimidagi buyruqlar.

2. Ilovani provayderga oʻrang — `src/main.tsx` ni almashtiring.

```tsx title="src/main.tsx"
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ChakraProvider } from "@chakra-ui/react";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ChakraProvider>
      <App />
    </ChakraProvider>
  </StrictMode>,
);
```

3. `src/data.ts` faylini yarating — Tailwind kabinetidagi xuddi shu maʼlumotlar.

```ts title="src/data.ts"
export const stats = [
  { label: "Oʻtilgan darslar", value: "4" },
  { label: "Mashgʻulot soatlari", value: "12" },
  { label: "Yechilgan masalalar", value: "27" },
];
```

4. `src/components/StatCard.tsx` faylini yarating. Bu yerda hammasi style props ustiga qurilgan: boʻshliq, fon, yumaloq burchak, soya, matn oʻlchamlari.

```tsx title="src/components/StatCard.tsx"
import { Box } from "@chakra-ui/react";

type StatCardProps = {
  label: string;
  value: string;
};

export default function StatCard({ label, value }: StatCardProps) {
  return (
    <Box p="5" bg="bg" rounded="md" shadow="sm">
      <Box fontSize="sm" color="fg.muted">
        {label}
      </Box>
      <Box mt="1" fontSize="2xl" fontWeight="semibold" color="teal.700">
        {value}
      </Box>
    </Box>
  );
}
```

5. `src/components/SearchField.tsx` faylini yarating: `Field` tepada yorliqni, pastda yordamchi matnni koʻrsatadi, `Input` kiritilgan qatorni saqlaydi.

```tsx title="src/components/SearchField.tsx"
import { useState } from "react";
import { Field, Input } from "@chakra-ui/react";

export default function SearchField() {
  const [query, setQuery] = useState("");

  return (
    <Field label="Darsni qidirish" helperText={query ? `Qidirilyapti: ${query}` : undefined} maxW="360px">
      <Input
        placeholder="Masalan: joylashtirish"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
    </Field>
  );
}
```

6. `src/components/LogoutDialog.tsx` faylini yarating. «Chiqish» tugmasi — trigger, `Dialog.Footer` dagi ikkala tugma — `ActionTrigger`, ular oynani yopadi.

```tsx title="src/components/LogoutDialog.tsx"
import { Button, Dialog } from "@chakra-ui/react";

export default function LogoutDialog() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button colorPalette="teal">Chiqish</Button>
      </Dialog.Trigger>
      <Dialog.Backdrop />
      <Dialog.Positioner>
        <Dialog.Content>
          <Dialog.Header>Kabinetdan chiqasizmi?</Dialog.Header>
          <Dialog.Body>Saqlanmagan oʻzgarishlar yoʻqoladi.</Dialog.Body>
          <Dialog.Footer>
            <Dialog.ActionTrigger asChild>
              <Button variant="ghost">Bekor qilish</Button>
            </Dialog.ActionTrigger>
            <Dialog.ActionTrigger asChild>
              <Button colorPalette="red">Chiqish</Button>
            </Dialog.ActionTrigger>
          </Dialog.Footer>
          <Dialog.CloseTrigger />
        </Dialog.Content>
      </Dialog.Positioner>
    </Dialog.Root>
  );
}
```

7. `src/App.tsx` ni yigʻing. Sahifa boʻshliqlari breakpointlar boʻyicha oʻzgaradi: telefonda 16 px, 768 px dan boshlab — 32 px.

```tsx title="src/App.tsx"
import { Box, Stack } from "@chakra-ui/react";
import Header from "./components/Header";
import SearchField from "./components/SearchField";
import StatCard from "./components/StatCard";
import { stats } from "./data";

export default function App() {
  return (
    <Box minH="100vh" bg="bg.subtle" p={{ base: 4, md: 8 }}>
      <Box maxW="5xl" mx="auto">
        <Stack gap="6">
          <Header />
          <Stack direction={{ base: "column", md: "row" }} gap="4">
            {stats.map((stat) => (
              <StatCard key={stat.label} label={stat.label} value={stat.value} />
            ))}
          </Stack>
          <SearchField />
        </Stack>
      </Box>
    </Box>
  );
}
```

8. `src/components/Header.tsx` faylini yarating: chapda sarlavha, oʻngda chiqish dialogi.

```tsx title="src/components/Header.tsx"
import { Box } from "@chakra-ui/react";
import LogoutDialog from "./LogoutDialog";

export default function Header() {
  return (
    <Box display="flex" justifyContent="space-between" alignItems="center" gap="4" mb="6">
      <Box as="h1" fontSize="2xl" fontWeight="bold">
        Shaxsiy kabinet
      </Box>
      <LogoutDialog />
    </Box>
  );
}
```

9. `npm run dev` ni ishga tushiring. «Chiqish» tugmasini bosing: ostki qatlamli oyna ochilishi kerak. U Escape tugmasi bilan va oynadan tashqariga bosilganda yopilishini tekshiring.

:::tip Maslahat
Style prop nomiga ishonchingiz komil boʻlmasa, Box sahifasini oching: u yerda proplarning toʻliq jadvali bor. Deyarli har bir CSS xususiyatining qisqa muqobili bor va deyarli barchasi adaptivlik uchun `{ base: ..., md: ... }` obyektini qabul qiladi.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men style props nimada utilit klasslardan farq qilishini va ularning nima umumiy borligʻini tushuntira olaman
- [ ] Men `Box`, `Stack`, `Button`, `Input` va `Field` yordamida kabinet yigʻdim
- [ ] Men `Dialog.Root` asosida dialog yasadim va `Backdrop` bilan `Positioner` nima uchun kerakligini bilaman
- [ ] Men v3 dagi uchta nom oʻzgarishini eslab qoldim: `colorPalette`, `Dialog`, `Field`
