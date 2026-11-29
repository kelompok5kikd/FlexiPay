# Wireframe — US-39: Pengaturan dan Perubahan PIN Transaksi FlexiPay

## 1. Informasi User Story

- **Aktor:** pengguna FlexiPay
- **Kebutuhan:** mengatur atau mengubah PIN transaksi melalui verifikasi yang sesuai
- **Tujuan:** saya dapat menjaga keamanan konfirmasi transaksi pada akun saya
- **Prioritas:** Should
- **Ukuran:** M
- **Sprint:** 9

## 2. Tujuan Wireframe

Wireframe ini menggambarkan struktur antarmuka low-fidelity untuk mendukung User Story **US-39**. Rancangan dibatasi pada kebutuhan dan acceptance criteria yang tertulis di sumber; elemen tambahan hanya berupa pola navigasi/umpan balik dasar agar alur dapat dipahami.

## 3. Alur Layar

1. Input PIN

2. Validasi PIN

3. Hasil Autentikasi

## 4. Rancangan Wireframe

### 1. Input PIN

```text
┌──────────────────────────────────────────┐
│ Input PIN                                │
├──────────────────────────────────────────┤
│ [Label field sesuai kebutuhan fitur]     │
│ [Input / pilihan pengguna]               │
│ [Petunjuk format dan validasi]           │
│ [Pesan kesalahan inline bila tidak valid │
│ [Tombol: Lanjutkan / Simpan]             │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Input PIN.
- Konten utama: informasi yang diperlukan untuk kebutuhan **mengatur atau mengubah PIN transaksi melalui verifikasi yang sesuai**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

### 2. Validasi PIN

```text
┌──────────────────────────────────────────┐
│ Validasi PIN                             │
├──────────────────────────────────────────┤
│ [Informasi atau instruksi fitur]         │
│ [Konten / pilihan yang tersedia]         │
│ [Status proses dan umpan balik]          │
│ [Tombol aksi utama]                      │
│ [Aksi sekunder: Kembali / Batalkan]      │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Validasi PIN.
- Konten utama: informasi yang diperlukan untuk kebutuhan **mengatur atau mengubah PIN transaksi melalui verifikasi yang sesuai**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

### 3. Hasil Autentikasi

```text
┌──────────────────────────────────────────┐
│ Hasil Autentikasi                        │
├──────────────────────────────────────────┤
│ [Status / ringkasan informasi utama]     │
│ [Rincian data sesuai sumber]             │
│ [Keterangan biaya / waktu / status jika  │
│ [Tombol aksi utama]                      │
│ [Tautan: Batalkan / Kembali / Bantuan]   │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Hasil Autentikasi.
- Konten utama: informasi yang diperlukan untuk kebutuhan **mengatur atau mengubah PIN transaksi melalui verifikasi yang sesuai**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

## 5. Interaksi dan State

- **Aksi utama:** mengatur atau mengubah PIN transaksi melalui verifikasi yang sesuai.
- **Validasi:** tampilkan pesan inline yang jelas jika input atau data tidak memenuhi ketentuan.
- **Loading:** gunakan indikator proses hanya saat sistem benar-benar sedang memproses.
- **Sukses:** tampilkan hasil sesuai respons/data yang valid.
- **Gagal:** tampilkan alasan yang dapat dipahami; jangan mengubah status menjadi berhasil jika belum terkonfirmasi.
- **Batal/kembali:** hentikan atau tinggalkan alur dengan aman tanpa mengklaim transaksi berhasil.

## 6. Acceptance Criteria yang Harus Dipenuhi

1. **Kondisi:** pengguna sudah login dan membuka pengaturan keamanan,  
   **Aksi:** pengguna memilih pengaturan PIN,  
   **Respons UI:** sistem menampilkan alur membuat PIN jika belum ada atau mengubah PIN jika sudah ada.

2. **Kondisi:** pengguna membuat PIN baru,  
   **Aksi:** PIN dimasukkan sesuai format yang ditetapkan,  
   **Respons UI:** sistem meminta konfirmasi PIN dan memeriksa kecocokannya.

3. **Kondisi:** PIN dan konfirmasi tidak cocok atau formatnya tidak valid,  
   **Aksi:** pengguna menyimpan PIN,  
   **Respons UI:** sistem menolak perubahan dan menampilkan pesan yang jelas.

4. **Kondisi:** pengguna mengubah PIN yang sudah ada,  
   **Aksi:** proses perubahan dimulai,  
   **Respons UI:** sistem meminta verifikasi identitas atau PIN lama sesuai kebijakan keamanan.

5. **Kondisi:** verifikasi berhasil dan PIN baru valid,  
   **Aksi:** pengguna mengonfirmasi perubahan,  
   **Respons UI:** sistem menyimpan PIN baru dengan mekanisme aman dan menampilkan konfirmasi berhasil.

6. **Kondisi:** terjadi terlalu banyak percobaan verifikasi gagal,  
   **Aksi:** batas yang ditetapkan tercapai,  
   **Respons UI:** sistem menerapkan pembatasan sesuai kebijakan keamanan.

7. **Kondisi:** PIN diproses atau disimpan,  
   **Aksi:** sistem menangani data tersebut,  
   **Respons UI:** PIN tidak ditampilkan atau disimpan sebagai teks biasa.

8. **Kondisi:** pengaturan PIN masih berupa prototipe,  
   **Aksi:** pengguna menjalankan alur,  
   **Respons UI:** sistem tidak mengklaim PIN telah diamankan di sistem produksi.

## 7. Catatan Desain dan Batasan

- Konten, label, status, dan tindakan final harus mengikuti data serta aturan bisnis yang ditetapkan pada User Story.
- Jika fitur masih berupa simulasi/data dummy atau belum terintegrasi dengan layanan eksternal, tampilkan label simulasi secara eksplisit.
- Jangan menampilkan status berhasil sebelum ada hasil valid yang mendukungnya.
- Detail visual (warna, tipografi, ikon, spacing) belum ditentukan karena sumber User Story tidak menetapkan design system.

## 8. Referensi

- **Sumber:** User Story US-39 — Pengaturan dan Perubahan PIN Transaksi FlexiPay.
- **Dokumen:** `user stories/US-39_*.md` dalam ZIP User Story FlexiPay.
