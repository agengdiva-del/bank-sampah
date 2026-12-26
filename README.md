# Bank Sampah Arjawinangun

Aplikasi **Bank Sampah Arjawinangun** dengan kearifan lokal Cirebon untuk memudahkan warga menyetor sampah terpilah, memantau saldo tabungan hijau, melihat riwayat setoran, membaca berita kegiatan, dan belajar pemilahan sampah.

## Logo & Aset APK
- Logo aplikasi resmi (daun daur ulang + motif awan **Mega Mendung** emas Cirebon) tersedia di:
  - `resources/icon.png` (1024×1024 — ikon Android/APK)
  - `resources/icon-foreground.png` & `resources/icon-background.png` (Adaptive Icon Android)
  - `resources/splash.png` (2732×2732 — layar pembuka / splash screen)
  - `public/pwa-192x192.png`, `public/pwa-512x512.png`, `public/pwa-maskable-512x512.png`, `public/apple-touch-icon.png`, `public/favicon.ico`

## Cara Build APK Otomatis di GitHub

1. **Push / Sync project ini ke repository GitHub** (branch `main` atau `master`).
2. Buka repository di GitHub, lalu masuk ke tab **Actions**.
3. Workflow **Build APK Bank Sampah Arjawinangun** akan otomatis berjalan setiap kali ada push (atau klik **Run workflow** secara manual).
4. Setelah proses selesai (±3–5 menit), klik run yang berhasil, lalu unduh **`Bank-Sampah-Arjawinangun-APK`** di bagian **Artifacts**.
5. Ekstrak file ZIP, pindahkan `Bank-Sampah-Arjawinangun.apk` ke HP Android, lalu install.

### Build Release APK Bertanda Tangan (Opsional)
Untuk menghasilkan APK Release bertanda tangan (Play Store / distribusi resmi), tambahkan GitHub Secrets berikut di **Settings → Secrets and variables → Actions**:
- `ANDROID_KEYSTORE_BASE64`: file `.jks`/`.keystore` yang sudah di-encode base64
- `KEYSTORE_PASSWORD`: password keystore
- `KEY_ALIAS`: alias key
- `KEY_PASSWORD`: password key

Lalu jalankan workflow **Run workflow** dengan pilihan `release`.
