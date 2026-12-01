---
title: "Sahifalarni yigʻish: kirish formasi, jadval va dialog uch toʻplamda"
duration: 45
summary: "Xuddi shu ekranni — kirish formasi, darslar jadvali va tasdiqlash dialogini — Material UI, Chakra UI va shadcn/ui da yigʻasiz va klaviatura bilan tekshirasiz."
tags: [ui-kit, formalar, jadvallar, qulaylik]
resources:
  - type: docs
    title: "TextField komponenti"
    url: https://mui.com/material-ui/react-text-field/
    lang: en
    note: "Kiritishni tekshirish boʻlimidagi label, error va helperText proplari"
  - type: docs
    title: "Material UI dagi Table komponenti"
    url: https://mui.com/material-ui/react-table/
    lang: en
    note: "Table, TableHead, TableRow, TableCell tarkibiy qismlari va satrga kursor olib borgandagi misol"
  - type: docs
    title: "shadcn/ui dagi Table komponenti"
    url: https://ui.shadcn.com/docs/components/table
    lang: en
    note: "Oddiy table elementi ustiga yigʻilgan tarkibiy qismlardan iborat jadval"
  - type: docs
    title: "shadcn/ui dagi formalar"
    url: https://ui.shadcn.com/docs/components/form
    lang: en
    note: "Label, Input va xato xabari qanday bogʻlangan"
---

Hozirgacha siz alohida bloklarni yigʻdingiz. Endi — butun ekran: kirish formasi, darslar jadvali va tasdiqlash dialogi, uch toʻplamda bir xil. Siz maʼnosi bir xil boʻlgan narsalar qanchalik har xil koʻrinishini koʻrasiz va birga har bir variantni klaviatura bilan tekshirasiz.

## Nazariya

### Bitta ekran — uch toʻplam

Ekran uch qismdan iborat va har biri toʻplamni oʻz «zaif joyida» tekshiradi. Forma — kutubxona yorliqni maydon bilan bogʻlay oladimi va xatoni koʻrsata oladimi. Jadval — u skrinrider kataklarni oʻqiydigan HTML semantikasini saqlaydimi. Dialog — fokusni ushlaydimi va uni oʻrniga qaytaradimi.

### Formalar: yorliq va xato

Boshlovchilarning asosiy xatosi — yorliqsiz maydon, uning xato matni hech narsaga bogʻlanmagan. Uchala toʻplam buni oʻz yoʻli bilan hal qiladi, lekin tagida bir xil: yorliq `for` oladi, maydon — `id`, xato matni esa `aria-describedby` atributi bilan ulanadi.

```tsx title="Maydonni yorliqlashning uch usuli"
<TextField label="E-pochta" error={Boolean(error)} helperText={error} />

<Field label="E-pochta" invalid={Boolean(error)} errorText={error}>
  <Input />
</Field>

<Label htmlFor="email">E-pochta</Label>
<Input id="email" aria-invalid={Boolean(error)} aria-describedby="email-error" />
```

shadcn/ui da bogʻlashni oʻzingiz qoʻlingiz bilan qilasiz — kod sizniki boʻlgani uchun toʻlov. Lekin odatda yashirin boʻlgan hamma narsa koʻrinadi.

:::note Eslab qoling
Xato xabari — maydonning qismi, oddiy paragraf emas. U `aria-describedby` orqali maydon bilan bogʻlanishi kerak, aks holda skrinrider uni oʻqimaydi va foydalanuvchi aynan nima notoʻgʻri ekanligini tushunmaydi.
:::

### Jadvallar: semantikani yoʻqotmang

Koʻrinishdan jadval — bu grid. Lekin yordamchi texnologiyalar uchun jadval faqat haqiqiy `table`, `thead`, `th` va `td` bilan jadval boʻlib qoladi. Material UI va shadcn/ui uni xuddi shu nomli qismlardan yigʻadi, Chakra UI — `Table.Root`, `Table.Header`, `Table.Row`, `Table.Cell` dan. Uchalasi ichida halol HTML render qiladi.

### Dialoglar: fokus va qaytish

Dialog uchta ish qilishi kerak: tugma bilan ochilish, Escape bilan yopilish va fokusni uni ochgan tugmaga qaytarish. Uchala toʻplam buni «qutidan» biladi — Material UI va Chakra UI oʻz mantiqi bilan, shadcn/ui Radix orqali. Sizdan bitta narsa talab qilinadi: buzmaslik. Oynani `display: none` bilan qoʻlda yopmang va sarlavhani olib tashlamang — unga `aria-labelledby` murojaat qiladi.

### Klaviatura bilan tekshirish

Ekranni koʻrsatishdan oldin uni sichqonchasiz oʻting: Tab fokusni tartib bilan oʻtkazadi, Enter formani yuboradi, Escape dialogni yopadi, fokus konturi esa har bir elementda koʻrinadi. Bu bir daqiqa oladi va vizual tekshiruvdan koʻproq muammo topadi.

:::tip Maslahat
Agar fokus «tushib ketsa» — sahifadan tashqarida brauzerga oʻtsa yoki dialogda qolsa, — `tabIndex="-1"` li elementni yoki oʻzingiz qoʻshgan klavishlarni ushlaydigan konteynerni qidiring.
:::

## Amaliyot

### Material UI dagi variant

1. `cabinet-mui` ni oching va `src/data.ts` faylini yarating (agar u allaqachon boʻlsa — toʻldiring).

```ts title="src/data.ts"
export const lessons = [
  { id: 1, title: "Nima uchun Tailwind", status: "Tayyor", date: "12 noy" },
  { id: 2, title: "Joylashtirish va adaptivlik", status: "Jarayonda", date: "14 noy" },
  { id: 3, title: "Tema va tokenlar", status: "Boshlanmagan", date: "—" },
];
```

2. `src/components/LoginForm.tsx` faylini yarating. `component="form"` bilan `Stack` formaga aylanadi, `TextField` esa xatoni `error` va `helperText` orqali koʻrsatadi.

```tsx title="src/components/LoginForm.tsx"
import { useState, type FormEvent } from "react";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(email.includes("@") ? "" : "Haqiqiy e-pochta kiriting");
  }

  return (
    <Stack component="form" spacing={2} onSubmit={handleSubmit} sx={{ maxWidth: 360 }}>
      <TextField
        label="E-pochta"
        value={email}
        error={Boolean(error)}
        helperText={error}
        onChange={(event) => setEmail(event.target.value)}
      />
      <TextField label="Parol" type="password" />
      <Button type="submit" variant="contained">Kirish</Button>
    </Stack>
  );
}
```

3. `src/components/LessonsTable.tsx` faylini yarating. `hover` propi kursor ostidagi satrni yoritadi, `size="small"` jadvalni ixchamroq qiladi.

```tsx title="src/components/LessonsTable.tsx"
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { lessons } from "../data";

export default function LessonsTable() {
  return (
    <Paper sx={{ overflow: "hidden" }}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Dars</TableCell>
            <TableCell>Holat</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {lessons.map((lesson) => (
            <TableRow key={lesson.id} hover>
              <TableCell>{lesson.title}</TableCell>
              <TableCell>{lesson.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
```

4. `src/components/ConfirmDialog.tsx` faylini yarating. Dialog boshqariladigan: ota komponent `open` va `onClose` ni uzatadi, shuning uchun `DialogTitle` `id` oladi, `Dialog` esa unga `aria-labelledby` bilan bogʻlanadi.

```tsx title="src/components/ConfirmDialog.tsx"
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

type ConfirmDialogProps = { open: boolean; onClose: () => void };

export default function ConfirmDialog({ open, onClose }: ConfirmDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} aria-labelledby="confirm-title">
      <DialogTitle id="confirm-title">Darsni oʻchirishmi?</DialogTitle>
      <DialogContent>
        <DialogContentText>Bu amalni bekor qilib boʻlmaydi.</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Bekor qilish</Button>
        <Button onClick={onClose} color="error" variant="contained">Oʻchirish</Button>
      </DialogActions>
    </Dialog>
  );
}
```

5. Ekranni `src/App.tsx` da yigʻing: `open` holati shu yerda yashaydi, tugma dialogni ochadi, uning ichidagi ikkala tugma yopadi.

```tsx title="src/App.tsx"
import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import ConfirmDialog from "./components/ConfirmDialog";
import LoginForm from "./components/LoginForm";
import LessonsTable from "./components/LessonsTable";

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "grey.100", p: { xs: 2, md: 4 } }}>
      <Stack spacing={3} sx={{ maxWidth: 480, mx: "auto" }}>
        <LoginForm />
        <LessonsTable />
        <Button variant="outlined" color="error" onClick={() => setOpen(true)}>
          Darsni oʻchirish
        </Button>
        <ConfirmDialog open={open} onClose={() => setOpen(false)} />
      </Stack>
    </Box>
  );
}
```

### Chakra UI dagi variant

6. `cabinet-chakra` ni oching, xuddi shunday `src/data.ts` faylini yarating, soʻng — forma. Bu yerda `Stack` `as="form"` orqali formaga aylanadi, `Field` esa xatoni maydon bilan oʻzi bogʻlaydi.

```tsx title="src/components/LoginForm.tsx"
import { useState, type FormEvent } from "react";
import { Button, Field, Input, Stack } from "@chakra-ui/react";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(email.includes("@") ? "" : "Haqiqiy e-pochta kiriting");
  }

  return (
    <Stack as="form" gap="4" maxW="360px" onSubmit={handleSubmit}>
      <Field label="E-pochta" invalid={Boolean(error)} errorText={error}>
        <Input value={email} onChange={(event) => setEmail(event.target.value)} />
      </Field>
      <Field label="Parol">
        <Input type="password" />
      </Field>
      <Button type="submit" colorPalette="teal">Kirish</Button>
    </Stack>
  );
}
```

7. Jadval yarating: `striped` bilan `Table.Root` satrlarni bittadan oʻtkazib ranglaydi.

```tsx title="src/components/LessonsTable.tsx"
import { Table } from "@chakra-ui/react";
import { lessons } from "../data";

export default function LessonsTable() {
  return (
    <Table.Root size="sm" striped>
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeader>Dars</Table.ColumnHeader>
          <Table.ColumnHeader>Holat</Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {lessons.map((lesson) => (
          <Table.Row key={lesson.id}>
            <Table.Cell>{lesson.title}</Table.Cell>
            <Table.Cell>{lesson.status}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
}
```

8. Dialogni 6-darsdan oling: `LogoutDialog.tsx` ni `ConfirmDialog.tsx` ga nusxalang, matnlarni «Darsni oʻchirishmi?» va «Oʻchirish» ga almashtiring, trigger-tugmaning `colorPalette` sini esa `red` ga.

9. Ekranni `src/App.tsx` da yigʻing.

```tsx title="src/App.tsx"
import { Box, Stack } from "@chakra-ui/react";
import ConfirmDialog from "./components/ConfirmDialog";
import LoginForm from "./components/LoginForm";
import LessonsTable from "./components/LessonsTable";

export default function App() {
  return (
    <Box minH="100vh" bg="bg.subtle" p={{ base: 4, md: 8 }}>
      <Box maxW="480px" mx="auto">
        <Stack gap="6">
          <LoginForm />
          <LessonsTable />
          <ConfirmDialog />
        </Stack>
      </Box>
    </Box>
  );
}
```

### shadcn/ui dagi variant

10. `cabinet` ni oching, `npx shadcn@latest add label table` buyrugʻini bajaring, `src/data.ts` faylini yarating, soʻng — forma. `htmlFor`, `aria-invalid` va `aria-describedby` bogʻlanishlari qoʻlda joylashtirilgan.

```tsx title="src/components/LoginForm.tsx"
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(email.includes("@") ? "" : "Haqiqiy e-pochta kiriting");
  }
  return (
    <form className="max-w-sm space-y-4" onSubmit={handleSubmit}>
      <div className="space-y-2">
        <Label htmlFor="email">E-pochta</Label>
        <Input
          id="email"
          aria-invalid={Boolean(error)}
          aria-describedby="email-error"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        {error && <p id="email-error" className="text-sm text-destructive">{error}</p>}
      </div>
      <Label htmlFor="password">Parol</Label>
      <Input id="password" type="password" />
      <Button type="submit" className="w-full">Kirish</Button>
    </form>
  );
}
```

11. Jadval yarating: tarkibiy qismlar HTML dagidek deyarli xuddi shu nomlanadi, aylantirishli oʻram esa allaqachon `Table` ichiga joylashgan.

```tsx title="src/components/LessonsTable.tsx"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { lessons } from "../data";
export default function LessonsTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Dars</TableHead>
          <TableHead>Holat</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {lessons.map((lesson) => (
          <TableRow key={lesson.id}>
            <TableCell>{lesson.title}</TableCell>
            <TableCell>{lesson.status}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
```

12. `src/components/ConfirmDialog.tsx` faylini yarating. Bu yerda oʻz holati yoʻq: `DialogTrigger` oynani ochadi, `DialogClose` yopadi, `DialogDescription` ni skrinrider oʻqiydi.

```tsx title="src/components/ConfirmDialog.tsx"
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
export function ConfirmDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive">Darsni oʻchirish</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Darsni oʻchirishmi?</DialogTitle>
        <DialogDescription>Bu amalni bekor qilib boʻlmaydi.</DialogDescription>
        <div className="flex justify-end gap-2">
          <DialogClose asChild>
            <Button variant="outline">Bekor qilish</Button>
          </DialogClose>
          <DialogClose asChild>
            <Button variant="destructive">Oʻchirish</Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
```

13. Ekranni `src/App.tsx` da yigʻing va uchala loyihani ishga tushiring.

```tsx title="src/App.tsx"
import ConfirmDialog from "./components/ConfirmDialog";
import LoginForm from "./components/LoginForm";
import LessonsTable from "./components/LessonsTable";

export default function App() {
  return (
    <main className="mx-auto min-h-screen max-w-md p-4 sm:p-8">
      <div className="space-y-6">
        <LoginForm />
        <LessonsTable />
        <ConfirmDialog />
      </div>
    </main>
  );
}
```

:::task Mashq qiling
Uchala loyihaning har birida ekranni faqat klaviatura bilan oʻting: «Kirish» tugmasigacha Tab, boʻsh formani yuborish, xatoli maydonga qaytish, dialogni ochish, Escape. Qaysi toʻplamda bu eng silliq oʻtganini va qayerda qoʻshimcha ishlash kerak boʻlganini yozib oling.
:::

## Oʻz-oʻzini tekshirish

- [ ] Men forma, jadval va dialogdan iborat bir xil ekranni uch toʻplamda yigʻdim
- [ ] Men yorliq, maydon va xato matni qanday bogʻlanganini tushuntira olaman
- [ ] Men dialogning uchta majburiy xususiyatini bilaman: tugma bilan ochilish, Escape bilan yopilish, fokusni qaytarish
- [ ] Men uchala variantni klaviatura bilan tekshirdim va kamida bitta farq topdim
