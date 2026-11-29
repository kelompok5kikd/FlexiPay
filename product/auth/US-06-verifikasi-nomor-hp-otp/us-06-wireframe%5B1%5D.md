# Wireframe — US-06: Verifikasi Nomor HP Menggunakan OTP

## 1. Informasi User Story

- **Aktor:** pengguna FlexiPay
- **Kebutuhan:** memverifikasi nomor HP menggunakan kode OTP
- **Tujuan:** saya dapat memastikan bahwa nomor yang saya masukkan dapat saya akses
- **Prioritas:** Should
- **Ukuran:** M
- **Sprint:** 3

## 2. Tujuan Wireframe

Wireframe ini menggambarkan struktur antarmuka low-fidelity untuk mendukung User Story **US-06**. Rancangan dibatasi pada kebutuhan dan acceptance criteria yang tertulis di sumber; elemen tambahan hanya berupa pola navigasi/umpan balik dasar agar alur dapat dipahami.

## 3. Alur Layar

1. Input Nomor HP

2. Verifikasi OTP

3. Hasil Verifikasi

## 4. Rancangan Wireframe

### 1. Input Nomor HP

```text
┌──────────────────────────────────────────┐
│ Input Nomor HP                           │
├──────────────────────────────────────────┤
│ [Label field sesuai kebutuhan fitur]     │
│ [Input / pilihan pengguna]               │
│ [Petunjuk format dan validasi]           │
│ [Pesan kesalahan inline bila tidak valid │
│ [Tombol: Lanjutkan / Simpan]             │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Input Nomor HP.
- Konten utama: informasi yang diperlukan untuk kebutuhan **memverifikasi nomor HP menggunakan kode OTP**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

### 2. Verifikasi OTP

```text
┌──────────────────────────────────────────┐
│ Verifikasi OTP                           │
├──────────────────────────────────────────┤
│ [Label field sesuai kebutuhan fitur]     │
│ [Input / pilihan pengguna]               │
│ [Petunjuk format dan validasi]           │
│ [Pesan kesalahan inline bila tidak valid │
│ [Tombol: Lanjutkan / Simpan]             │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Verifikasi OTP.
- Konten utama: informasi yang diperlukan untuk kebutuhan **memverifikasi nomor HP menggunakan kode OTP**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

### 3. Hasil Verifikasi

```text
┌──────────────────────────────────────────┐
│ Hasil Verifikasi                         │
├──────────────────────────────────────────┤
│ [Label field sesuai kebutuhan fitur]     │
│ [Input / pilihan pengguna]               │
│ [Petunjuk format dan validasi]           │
│ [Pesan kesalahan inline bila tidak valid │
│ [Tombol: Lanjutkan / Simpan]             │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Hasil Verifikasi.
- Konten utama: informasi yang diperlukan untuk kebutuhan **memverifikasi nomor HP menggunakan kode OTP**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

## 5. Interaksi dan State

- **Aksi utama:** memverifikasi nomor HP menggunakan kode OTP.
- **Validasi:** tampilkan pesan inline yang jelas jika input atau data tidak memenuhi ketentuan.
- **Loading:** gunakan indikator proses hanya saat sistem benar-benar sedang memproses.
- **Sukses:** tampilkan hasil sesuai respons/data yang valid.
- **Gagal:** tampilkan alasan yang dapat dipahami; jangan mengubah status menjadi berhasil jika belum terkonfirmasi.
- **Batal/kembali:** hentikan atau tinggalkan alur dengan aman tanpa mengklaim transaksi berhasil.

## 6. Acceptance Criteria yang Harus Dipenuhi

1. **Kondisi:** pengguna berada di halaman verifikasi nomor HP,<br>
   **Aksi:** halaman dibuka,<br>
   **Respons UI:** sistem menampilkan kolom nomor HP dan instruksi verifikasi.

2. **Kondisi:** pengguna memasukkan nomor HP dengan format yang diterima,<br>
   **Aksi:** pengguna meminta kode OTP,<br>
   **Respons UI:** sistem menjalankan alur pengiriman OTP atau simulasi OTP sesuai kemampuan MVP.

3. **Kondisi:** nomor HP kosong atau formatnya tidak valid,<br>
   **Aksi:** pengguna meminta OTP,<br>
   **Respons UI:** sistem tidak melanjutkan proses dan menampilkan pesan kesalahan.

4. **Kondisi:** kode OTP telah tersedia,<br>
   **Aksi:** pengguna memasukkan kode yang benar dan mengirimkannya,<br>
   **Respons UI:** sistem menampilkan status nomor HP terverifikasi sesuai mekanisme yang digunakan.

5. **Kondisi:** pengguna memasukkan kode OTP yang salah,<br>
   **Aksi:** pengguna mengirim kode,<br>
   **Respons UI:** sistem menolak verifikasi dan menampilkan pesan yang jelas.

6. **Kondisi:** kode OTP kedaluwarsa atau tidak lagi berlaku,<br>
   **Aksi:** pengguna mencoba menggunakannya,<br>
   **Respons UI:** sistem menolak kode tersebut dan memberikan opsi meminta kode baru jika fitur tersedia.

7. **Kondisi:** MVP tidak terhubung ke layanan SMS/OTP sungguhan,<br>
   **Aksi:** pengguna menjalankan alur verifikasi,<br>
   **Respons UI:** sistem secara jelas memperlakukan proses sebagai simulasi dan tidak mengklaim SMS benar-benar dikirim.

8. **Kondisi:** verifikasi berhasil atau gagal,<br>
   **Aksi:** hasil ditampilkan,<br>
   **Respons UI:** sistem menunjukkan status yang sesuai dengan hasil proses sebenarnya.

## 7. Catatan Desain dan Batasan

- Konten, label, status, dan tindakan final harus mengikuti data serta aturan bisnis yang ditetapkan pada User Story.
- Jika fitur masih berupa simulasi/data dummy atau belum terintegrasi dengan layanan eksternal, tampilkan label simulasi secara eksplisit.
- Jangan menampilkan status berhasil sebelum ada hasil valid yang mendukungnya.
- Detail visual (warna, tipografi, ikon, spacing) belum ditentukan karena sumber User Story tidak menetapkan design system.

## 8. Referensi

- **Sumber:** User Story US-06 — Verifikasi Nomor HP Menggunakan OTP.
- **Dokumen:** `user stories/US-06_*.md` dalam ZIP User Story FlexiPay.
