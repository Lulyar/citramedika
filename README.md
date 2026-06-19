# 🏥 Klinik Citra Medika — Sistem Manajemen Klinik Premium

Sistem manajemen klinik berbasis web yang modern dan interaktif, dirancang khusus untuk **Klinik Citra Medika**. Sistem ini memiliki fitur pencatatan pasien, rekam medis (fisioterapi), penjadwalan terapi, dan manajemen pengguna yang terintegrasi langsung dengan **Google Spreadsheet** sebagai database real-time.

Aplikasi ini dapat di-host langsung di **GitHub Pages** karena menggunakan arsitektur REST API serverless melalui Google Apps Script.

---

## ✨ Fitur Utama

- **Dashboard Admin**: Insight cepat mengenai total pasien, jadwal hari ini, sesi menunggu, dan sesi selesai.
- **Portal Pasien**: Pasien dapat masuk menggunakan ID Pasien untuk melihat jadwal terapi dan riwayat rekam medis mereka sendiri secara mandiri.
- **Portal Terapis**: Terapis dapat mengelola jadwal terapi dan menginput rekam medis (keluhan, diagnosa, tindakan, catatan perkembangan gerak) pasien.
- **Manajemen User**: Pengaturan peran pengguna (Admin, Terapis, Pasien) dengan pembatasan hak akses yang ketat.
- **Sinkronisasi Otomatis**: Integrasi penuh dengan Google Sheets untuk menyimpan semua data secara persisten dan real-time.
- **Mode Gelap/Terang**: Desain premium glassmorphism dengan UI yang adaptif terhadap preferensi pengguna.

---

## 🛠️ Panduan Instalasi & Deploy

### Langkah 1: Siapkan Google Spreadsheet
1. Buat spreadsheet baru di Google Drive.
2. Buat **4 sheet** di dalam spreadsheet tersebut dengan nama:
   - `Pasien`
   - `RekamMedis`
   - `Jadwal`
   - `Users`
3. Berikan baris pertama (header) sesuai dengan field data masing-masing sheet.

### Langkah 2: Deploy REST API via Google Apps Script
1. Pada spreadsheet, buka menu **Extensions** > **Apps Script**.
2. Salin seluruh kode dari file `Kode.gs` dalam repositori ini dan tempel di editor Apps Script.
3. Klik tombol **Deploy** di bagian kanan atas > pilih **New Deployment**.
4. Pilih tipe deployment **Web App**:
   - *Execute as:* **Me (email Anda)**
   - *Who has access:* **Anyone**
5. Klik **Deploy** dan berikan izin akses ke Google Akun jika diminta.
6. **Salin Web App URL** yang didapatkan (format URL: `https://script.google.com/macros/s/.../exec`).

### Langkah 3: Konfigurasi Frontend
1. Buka file `index.html`.
2. Cari baris berikut di bagian awal script:
   ```javascript
   const APPS_SCRIPT_URL = "https://script.google.com/macros/s/.../exec";
   ```
3. Ganti URL tersebut dengan **Web App URL** yang Anda salin dari Langkah 2.
4. Simpan perubahan.

### Langkah 4: Hosting di GitHub Pages
1. Push file proyek Anda ke repositori GitHub.
2. Masuk ke halaman repositori di GitHub > **Settings** > **Pages**.
3. Pada opsi **Build and deployment**, pilih branch `main` (atau branch default Anda) dan folder `/ (root)`.
4. Klik **Save**.
5. Tunggu beberapa saat, situs Anda akan aktif di alamat `https://username.github.io/nama-repo/`.

---

## 🗃️ Skema Basis Data (Headers Google Sheet)

### Sheet 1: `Pasien`
`ID_Pasien`, `Nama`, `NIK`, `JK`, `Gol_Darah`, `TTL`, `Alamat`, `No_WA`, `Pekerjaan`, `Kontak_Darurat`

### Sheet 2: `RekamMedis`
`ID_Rekam`, `ID_Pasien`, `Tanggal`, `Keluhan`, `Diagnosa`, `Tindakan`, `Catatan_Fisio`, `ID_Fisioterapis`

### Sheet 3: `Jadwal`
`ID_Jadwal`, `ID_Pasien`, `Tanggal_Terapi`, `Jam`, `Status`

### Sheet 4: `Users`
`Username`, `Password`, `Role`, `ID_Pasien_Linked`

---
*Dikembangkan dengan penuh dedikasi untuk Klinik Citra Medika.*
