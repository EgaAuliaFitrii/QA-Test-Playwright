# QA Automation — Playwright Test Gercep

Skrip ini merupakan pengujian end-to-end menggunakan Playwright untuk halaman [vcgamers.com/gercep](https://vcgamers.com/gercep), mencakup validasi URL dan judul halaman, interaksi pencarian, serta navigasi ke detail brand.

Untuk menjalankan tes:

1. Pastikan Node.js sudah terinstal.
2. Clone repositori ini dan masuk ke folder proyek.
3. Jalankan `npm install` untuk mengunduh dependensi.
4. Jalankan `npx playwright install` untuk menginstal browser yang dibutuhkan.
5. Jalankan tes dengan perintah `npx playwright test`. Tambahkan `--headed` jika ingin melihat proses di browser.

Tes berada di file `tests/gercep.spec.js` dan menggunakan locator berbasis teks dan atribut semantik agar stabil. Tidak menggunakan Page Object Model agar tetap sederhana dan mudah dibaca.

Tes berjalan dalam mode headless secara default dan tidak memerlukan konfigurasi tambahan.
