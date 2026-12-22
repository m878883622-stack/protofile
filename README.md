# Muhammadqodir Portfolio

Vue 3 + Vite asosidagi frontend-only portfolio.

## Ishga tushirish
```bash
npm install
npm run dev
```

Production build:
```bash
npm run build
```

## GitHub Pages
GitHub Actions workflow orqali `dist` papkasini deploy qiling. Vite `base: './'` bilan sozlangan.

## Muhim cheklov
Backend ishlatilmagani sababli kontakt formasi arizalarni faqat yuborgan odamning brauzeridagi `localStorage` ga saqlaydi. Admin panel ham shu brauzerdagi arizalarni ko‘radi. Boshqa odamning qurilmasidan kelgan arizalar sizga yetib kelmaydi; real-time va umumiy admin kirish uchun backend kerak.

Admin panelni birinchi ochganda parol o‘rnatasiz. Bu faqat mahalliy qulaylik, xavfsiz server autentifikatsiyasi emas.


## Admin yo‘li
GitHub Pages’da admin sahifasi: `/protofile/admin/login/Qodirov@@@20107744`. Bu frontend-only yashirin yo‘l, haqiqiy server autentifikatsiyasi emas.
