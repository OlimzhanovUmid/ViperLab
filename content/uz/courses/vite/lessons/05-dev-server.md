---
title: "Vite dev-serveri: port, proxy va issiq yangilanish"
duration: 45
summary: "API uchun port va proxy sozlaymiz, HMR qanday ishlashini va komponent holati nima uchun saqlanishini koʻrib chiqamiz, xatolarni oʻqishni oʻrganamiz."
tags: [vite, dev-server, proxy, hmr]
resources:
  - type: docs
    title: "Dev-server opsiyalari"
    url: "https://vite.dev/config/server-options"
    lang: en
    note: "Server.port, server.strictPort va server.proxy opsiyalari misollar bilan — amaliyotda ishlatiladigan hamma narsa."
  - type: docs
    title: "Issiq yangilanish APIsi"
    url: "https://vite.dev/guide/api-hmr"
    lang: en
    note: "Hot.accept va hot.dispose boʻlimlari: modul qanday qilib yangilanishlarni oʻzi qabul qiladi va oʻzidan keyin tozalaydi."
  - type: docs
    title: "Muammolarni bartaraf etish"
    url: "https://vite.dev/guide/troubleshooting"
    lang: en
    note: "Muammolar va yechimlar roʻyxatini koʻzdan kechiring — dev-server gʻalati ishlaganda asqotadi."
---

Ishning har daqiqasida siz dev-serverga duch kelasiz: u fayllarni yetkazib beradi, sahifani yangilaydi va xatolar haqida birinchi boʻlib xabar beradi. Bu darsda siz uni oʻzingizga moslaysiz: portni tanlaysiz, proxy orqali haqiqiy APIni ulaysiz va issiq yangilanish qanday ishlashini tushunasiz. Oxirida esa ataylab bir nechta xato ushlaysiz.

## Nazariya

### Dev-server nima qiladi

Dev-server — sizning kompyuteringizda brauzer soʻrovlariga javob beradigan kichik dastur. U loyiha fayllarini joyida oʻzgartirib yetkazib beradi, oʻzgarishlarni kuzatadi va brauzer bilan yangilanishlar keladigan doimiy ulanishni ushlab turadi. Standart holatda server `5173` portda ishga tushadi.

### Port

Port — dastur soʻrovlarni qabul qiladigan «eshik»ning raqami. Agar `5173` band boʻlsa, Vite jimlik keyingi boʻsh portni oladi. Manzil doimiy boʻlishi kerak boʻlganda port qatʼiy belgilanadi:

```ts title="vite.config.ts (fragment)"
server: {
  port: 5174,
  strictPort: true,
},
```

`strictPort: true` bilan band port xatoga olib keladi — buni darhol sezib qolasiz.

### API uchun proxy

Development vaqtida sahifa `localhost`da yotadi, API esa boshqa manzilda. Brauzer sahifaga ixtiyoriy joyga murojaat qilishga ruxsat bermaydi: u begona serverdan aniq ruxsat kutadi. Bu himoya CORS deb ataladi. Proxy muammoni hal qiladi: dev-server oʻzi `/api/...` manzili boʻyicha soʻrovlarni qabul qilib, ularni haqiqiy serverga uzatadi, brauzer uchun esa hamma narsa oʻziga murojaat qilishdek koʻrinadi.

```ts title="Proxyning qisqa yozuvi"
server: {
  proxy: {
    "/api": "http://localhost:3001",
  },
},
```

Qisqa yozuv backend sizning kompyuteringizda ishga tushirilgan va soʻrovlarni oʻsha yoʻl bilan kutganda yetadi. Qolgan hollarda sozlamalar bilan obyekt yoziladi:

```ts title="Proxyning obyektli yozuvi"
server: {
  proxy: {
    "/api": {
      target: "https://jsonplaceholder.typicode.com",
      changeOrigin: true,
      rewrite: (path) => path.replace(/^\/api/, ""),
    },
  },
},
```

Bu yerda `target` — serverning haqiqiy manzili, `changeOrigin` soʻrov sarlavhasini shunday oʻzgartiradiki, begona server uni «oʻziniki» deb qabul qilsin, `rewrite` esa prefiksni olib tashlaydi: `/api/posts` `/posts`ga aylanadi.

### HMR va u qanday ishlaydi

Vite fayllarni kuzatadi. Fayl oʻzgargani hoʻtmay, dev-server faqat uni qayta oʻzgartirib, brauzerga xabar beradi: «falon modul yangilandi». Agar modul yangilanishlarni oʻzi qabul qila olsa, Vite uni joyida almashtiradi. Yoʻqsa — importlar zanjiri boʻylab yuqoriga koʻtariladi, toki yangilanishlarni qabul qila oladigan modul topilguncha. Topilmasa — sahifani butunlay qayta yuklaydi.

React komponentlari buni bajara oladi: buning uchun `@vitejs/plugin-react` plagini javob beradi, u React Fast Refresh mexanizmini yoqadi. Shuning uchun komponentni tuzatgandan keyin uning holati saqlanadi: kiritilgan matn va hisoblagichlar qayta oʻrnatilmaydi. Uslublar yanada sodda yangilanadi — Vite ularni toʻgʻridan-toʻgʻri sahifada almashtiradi.

Baʼzan modul almashtirishdan oldin oʻzidan keyin tozalashi kerak boʻladi: taymerni oʻchirish, ulanishni yopish. Buning uchun `import.meta.hot.dispose` bor:

```ts title="Modulni almashtirishdan oldin tozalash"
if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    console.log("Modulning eski versiyasi xotiradan chiqarildi");
  });
}
```

### Debug va xatolarni boshqarish

- Sintaksis xatosi — Vite sahifa ustida fayl va qator koʻrsatilgan qizil oyna koʻrsatadi. Tur xatolarini dev-server ushlay olmaydi: ularni tahrirchi yoki build vaqtida `tsc -b` koʻrsatadi.
- Ishlash vaqtidagi xato — brauzer konsolina qarang: u yerda fayl va chaqiruvlar steki.
- Tarmoq xatosi — Network varagʻini oching: manzil, javob kodi va javob tanasi eng koʻp narsani aytib beradi.
- Katta oʻzgarishlardan keyingi gʻalat holatlar — dev-serverni qayta ishga tushiring. Yordam bermadi — bogʻliqliklar keshi bilan `node_modules/.vite` papkasini oʻchirib tashlang, Vite uni qaytadan yaratadi.

:::definition Atama
Proxy — vositachi. Dev-server brauzer soʻrovini qabul qiladi, uni boshqa serverga uzatadi va javobni xuddi oʻzi bergandek qaytaradi.
:::

:::tip Maslahat
Development rejimida React StrictMode effektlarni ikki marta ishga tushiradi, shuning uchun Networkda ikkita bir xil soʻrov boʻlishi mumkin. Bu normal, production buildda bunday boʻlmaydi.
:::

## Amaliyot

`my-app`ga haqiqiy APIni ulaymiz — JSONPlaceholderning test yozuvlari. Oʻtgan darsdagi `/api` manzili nihoyat asqotadi: development rejimida soʻrovlar proxy orqali ketadi.

1. Dev-serverni toʻxtating va `vite.config.ts`ni butunlay almashtiring:

   ```ts title="vite.config.ts"
   import { fileURLToPath, URL } from "node:url";
   import react from "@vitejs/plugin-react";
   import { defineConfig } from "vite";

   // https://vite.dev/config/
   export default defineConfig({
     plugins: [react()],
     resolve: {
       alias: {
         "@": fileURLToPath(new URL("./src", import.meta.url)),
       },
     },
     server: {
       port: 5174,
       strictPort: true,
       proxy: {
         "/api": {
           target: "https://jsonplaceholder.typicode.com",
           changeOrigin: true,
           rewrite: (path) => path.replace(/^\/api/, ""),
         },
       },
     },
   });
   ```

2. `src/lib` papkasini yarating, unda esa `api.ts` faylini — ilova server bilan gaplashadigan yagona joy:

   ```ts title="src/lib/api.ts"
   export type Post = {
     id: number;
     title: string;
     body: string;
   };

   export async function fetchPosts(): Promise<Post[]> {
     const base = import.meta.env.VITE_API_BASE;
     const response = await fetch(`${base}/posts?_limit=10`);
     if (!response.ok) {
       throw new Error(`Server ${response.status} kodi bilan javob berdi`);
     }
     return response.json();
   }
   ```

3. `src/components/PostList.tsx` faylini yarating — qidiruv maydoni bilan yozuvlar roʻyxati. Faylning boshi:

   ```tsx title="src/components/PostList.tsx — boshi"
   import { useEffect, useState } from "react";
   import { fetchPosts, type Post } from "@/lib/api";

   export function PostList() {
     const [posts, setPosts] = useState<Post[]>([]);
     const [query, setQuery] = useState("");
     const [error, setError] = useState("");

     useEffect(() => {
       fetchPosts()
         .then(setPosts)
         .catch((reason: Error) => setError(reason.message));
     }, []);
   ```

   Shu faylni davom ettiring — xatoni tekshirish va razmetka:

   ```tsx title="src/components/PostList.tsx — davomi"
     if (error) {
       return <p className="error">{error}</p>;
     }

     const visible = posts.filter((post) =>
       post.title.toLowerCase().includes(query.toLowerCase()),
     );

     return (
       <section>
         <input
           className="search"
           value={query}
           placeholder="Sarlavha boʻyicha qidirish"
           onChange={(event) => setQuery(event.target.value)}
         />
         <ul>
           {visible.map((post) => (
             <li key={post.id}>{post.title}</li>
           ))}
         </ul>
       </section>
     );
   }
   ```

4. `src/App.tsx` va `src/App.css` fayllarini almashtiring:

   ```tsx title="src/App.tsx"
   import "./App.css";
   import { AppHeader } from "@/components/AppHeader";
   import { PostList } from "@/components/PostList";

   function App() {
     return (
       <main>
         <AppHeader />
         <PostList />
       </main>
     );
   }

   export default App;
   ```

   ```css title="src/App.css"
   #root {
     max-width: 640px;
     margin: 0 auto;
     padding: 24px 16px;
     text-align: left;
   }

   .search {
     width: 100%;
     box-sizing: border-box;
     padding: 8px 12px;
     margin-bottom: 16px;
   }

   .error {
     color: tomato;
   }
   ```

5. `npm run dev`ni ishga tushiring va `http://localhost:5174` manzilini oching. Sahifada — serverdan kelgan oʻnta yozuv sarlavhasi.

6. Network varagʻini oching va sahifani yangilang. `/api/posts?_limit=10` soʻrovini toping: brauzer oʻzining manziliga murojaat qildi, dev-server esa uni JSONPlaceholderga uzatdi.

7. HMR bilan tajriba. Qidiruv maydoniga `qui` kiriting, soʻng `PostList.tsx`dagi `placeholder` matnini oʻzgartiring va saqlang. Kiritish maydoni yangilanadi, filtr esa yoʻqolmaydi: holat modul almashtirishini bemalol kechirdi. Endi `src/main.tsx`ga istalgan izoh qoʻshing — sahifa butunlay qayta yuklanadi: `main.tsx` ildizda yotadi, undan yuqoriga chiqib boʻlmaydi.

8. Xatolar. `PostList.tsx`dan yopuvchi `</section>` tegini oʻchirib tashlang va saqlang — tavsif bilan qizil oyna paydo boʻladi. Tegni qaytaring. Soʻng sozlamadagi `target`ni `https://example.invalid`ga almashtiring, dev-serverni qayta ishga tushiring va sahifani yangilang: roʻyxat oʻrnida xato xabari paydo boʻladi. Toʻgʻri manzilni qaytaring.

Endi siz development vaqtida haqiqiy APIni ulashni bilasiz va faylni saqlaganingizda nima sodir boʻlishini tushunasiz.

## Oʻz-oʻzini tekshirish

- [ ] Men loyihani kerakli portda ishga tushiraman va `strictPort` nima qilishini bilaman.
- [ ] Men proxy sozladim va `target`, `changeOrigin` va `rewrite` nima uchun kerakligini tushuntira olaman.
- [ ] Men amalda qachon HMR holatni saqlashini, qachon sahifa qayta yuklanishini koʻrdim.
- [ ] Men sintaksis xatosi, ishlash vaqtidagi xato va tarmoq xatosida qayerga qarashni bilaman.
