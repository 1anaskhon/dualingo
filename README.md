# ALGORA — Pythonni o‘zbek tilida o‘rganish

ALGORA — telefon va kompyuterga mos, o‘yinlashtirilgan Python ta’lim ilovasi. Loyiha HTML, CSS va Vanilla JavaScript’da yozilgan; tashqi kutubxona yoki server talab qilmaydi.

## Imkoniyatlar

- 5 ta bo‘lim, 20 ta ketma-ket dars va 40 ta interaktiv mashq.
- Natijani topish, kod bloklarini yig‘ish va sintaksisni tuzatish mashqlari.
- To‘g‘ri javob uchun 10 XP, yangi dars yakuni uchun 25 XP.
- 5 ta jon; xato javobda bitta jon kamayadi, har 30 daqiqada bitta jon tiklanadi.
- Dars tugatilgan holati, XP, seriya, jonlar va mavzu tanlovi LocalStorage’da saqlanadi.
- Do‘ppi kiygan qaldirg‘och maskoti, tovush effektlari, confetti animatsiyasi va tungi rejim.
- PWA manifest va Service Worker orqali ilovani bosh ekranga qo‘shish hamda keshlangan fayllarni oflayn ochish.

> Eslatma: reyting sahifasidagi boshqa ishtirokchilar namuna ma’lumotlaridir. Haqiqiy ko‘p foydalanuvchili reyting uchun backend, akkauntlar va internet orqali sinxronlash kerak bo‘ladi. Hozirgi versiyada progress faqat shu brauzer/qurilmada saqlanadi.

## Kompyuterda ishga tushirish

1. ZIP arxivni oching.
2. `algora` papkasiga terminal orqali kiring.
3. Quyidagi buyruqni bajaring:

   ```bash
   python3 -m http.server 8000
   ```

4. Brauzerda `http://localhost:8000` manzilini oching.

Oddiy ko‘rish uchun `index.html` faylini ham ochish mumkin, ammo PWA va Service Worker imkoniyatlari `localhost` yoki HTTPS orqali ishlaydi.

## GitHub Pages’ga joylash

1. GitHub’da yangi repository yarating.
2. `index.html`, `style.css`, `app.js`, `lessons.js`, `manifest.json`, `service-worker.js`, `icon.svg`, `icon-192.png` va `icon-512.png` fayllarini repository’ning asosiy papkasiga yuklang.
3. Repository → **Settings → Pages** bo‘limiga kiring.
4. **Deploy from a branch** ni tanlab, `main` va `/ (root)` ni belgilang.
5. Bir necha daqiqadan so‘ng GitHub bergan HTTPS manzilini oching. Telefon brauzerida **Bosh ekranga qo‘shish / Install app** buyrug‘i ko‘rinadi.

## Android APK yaratish (Capacitor)

Loyihani Android Studio orqali APK’ga aylantirish uchun Node.js, npm va Android Studio o‘rnatilgan bo‘lishi kerak.

1. Terminalda loyiha papkasiga kiring va Capacitor paketlarini o‘rnating:

   ```bash
   npm init -y
   npm install @capacitor/core @capacitor/android
   npm install --save-dev @capacitor/cli
   ```

2. Web fayllari uchun `www` papkasini yarating va kerakli fayllarni nusxalang:

   ```bash
   mkdir -p www
   cp index.html style.css app.js lessons.js manifest.json service-worker.js icon.svg icon-192.png icon-512.png www/
   ```

3. `capacitor.config.json` fayli tayyor. Capacitor’ni ishga tushiring:

   ```bash
   npx cap add android
   npx cap sync android
   npx cap open android
   ```

4. Android Studio ochilgach, **Build → Build Bundle(s) / APK(s) → Build APK(s)** ni tanlang. APK odatda `android/app/build/outputs/apk/debug/` ichida yaratiladi.

Web fayllarini o‘zgartirganingizdan keyin `www/` papkasiga qayta nusxalab, `npx cap sync android` buyrug‘ini takrorlang.

## Muhim fayllar

```text
algora/
├── index.html           # Ilovaning asosiy sahifasi
├── style.css            # Moslashuvchan dizayn va animatsiyalar
├── app.js               # Ilova logikasi, progress va gamifikatsiya
├── lessons.js           # 20 dars va 40 mashq
├── manifest.json        # PWA sozlamalari
├── service-worker.js    # Oflayn kesh
├── icon.svg             # ALGORA ilova belgisi
├── icon-192.png         # PWA belgisi (192×192)
├── icon-512.png         # PWA belgisi (512×512)
├── capacitor.config.json# Android o‘rash sozlamasi
└── README.md            # Ushbu qo‘llanma
```

## Ma’lumotlarni saqlash

Progress `algora.progress.v1` kaliti ostida brauzer LocalStorage xotirasida saqlanadi. Brauzer ma’lumotlarini tozalash yoki boshqa qurilmaga o‘tish progressni o‘chirishi mumkin. Hozircha hisob yaratish yoki bulutga nusxalash funksiyasi yo‘q.
