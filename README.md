# Muhammadqodir Qodirov — Portfolio

React + TypeScript + Vite asosidagi portfolio. GitHub Pages uchun avtomatik deploy workflow qo‘shilgan.

## GitHub'ga joylash

1. ZIP faylni oching.
2. Ichidagi `muhammadqodir-portfolio` papkasiga kiring.
3. Shu papka ICHIDAGI barcha fayl va papkalarni GitHub repository (`protofile`) ning asosiy joyiga yuklang. `src`, `public` (bo‘lsa), `index.html`, `package.json`, `vite.config.ts` va `.github` papkalari repository root'da turishi kerak.
4. GitHub repository → **Settings → Pages → Build and deployment → Source** bo‘limida **GitHub Actions** ni tanlang.
5. **Actions** bo‘limini oching. `Deploy Portfolio to GitHub Pages` jarayoni tugashini kuting. Yashil belgi chiqqach sayt yangilanadi.

Workflow `main` branch'ga push qilinganda avtomatik ishlaydi. Repository branch'i `main` bo‘lishi kerak. Agar sizda branch nomi boshqacha bo‘lsa, `.github/workflows/deploy.yml` ichidagi `branches: [main]` ni o‘sha nomga almashtiring.

## Kompyuterda ishga tushirish (ixtiyoriy)

Node.js 20 yoki undan yangisini o‘rnating, loyiha papkasida terminal ochib:

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

Natija `dist/` papkasida yaratiladi.

## Kontakt formasini emailga yuborish

GitHub Pages backend ishlatmaydi. Kontakt formasidan haqiqiy email yuborish uchun EmailJS hisobini sozlash kerak. `.env.example` faylidan `.env` yarating va EmailJS qiymatlarini kiriting. GitHub Actions orqali build qilishda kerakli `VITE_EMAILJS_*` qiymatlarini repository Settings → Secrets and variables → Actions orqali workflow'ga uzatish kerak.

## Login haqida

Login oynasi frontend demo hisoblanadi. Haqiqiy foydalanuvchi autentifikatsiyasi yoki xavfsiz akkaunt tizimi emas.
