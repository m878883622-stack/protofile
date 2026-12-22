# Muhammadqodir Qodirov — Portfolio

React + TypeScript + Vite asosidagi frontend portfolio.

## Ishga tushirish

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

Build natijasi `dist/` papkasida yaratiladi.

## Email xabarlarini real yuborish

GitHub Pages backend ishlatmaydi. Kontakt formasini ishlatish uchun [EmailJS](https://www.emailjs.com/) xizmatidan foydalaning:

1. EmailJS hisobini oching va email service ulang.
2. Email template yarating. Template ichida `{{from_name}}`, `{{reply_to}}`, `{{message}}` maydonlaridan foydalaning.
3. `.env.example` faylidan `.env` yarating va uchta qiymatni to‘ldiring.
4. Lokal tekshirish uchun `npm run dev` ishlating.
5. GitHub Pages build jarayonida shu uchta `VITE_EMAILJS_*` qiymatni GitHub repository Settings → Secrets and variables → Actions → Variables bo‘limiga qo‘shib, workflow build komandasi oldidan environment sifatida uzating.

Vite `VITE_` qiymatlarini frontend bundle ichiga qo‘shadi. EmailJS public key ommaga ko‘rinishi kutiladi; maxfiy parol yoki private key joylamang. EmailJS template va service sozlamalarida spam himoyasini yoqing.

## GitHub Pages

Vite loyihasini GitHub Pages'ga chiqarish uchun GitHub Actions workflow yarating. `vite.config.ts` dagi `base: './'` repository subpath bilan mos asset yo‘llarini yaratadi.

## Muhim eslatma

Kirish oynasi hozircha faqat frontend demo. U haqiqiy login, parol tekshirish, sessiya yoki himoyalangan admin panel bermaydi. Haqiqiy autentifikatsiya uchun server yoki Firebase/Supabase kabi auth xizmati kerak. Demo parolni localStorage'ga saqlamaydi.