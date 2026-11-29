# Wireframe — US-38: Lupa dan Reset Password FlexiPay

## 1. Informasi User Story

- **Aktor:** pengguna FlexiPay yang lupa password
- **Kebutuhan:** melakukan reset password melalui proses verifikasi yang aman
- **Tujuan:** saya dapat memperoleh kembali akses ke akun saya
- **Prioritas:** Must
- **Ukuran:** M
- **Sprint:** 9

## 2. Tujuan Wireframe

Wireframe ini menggambarkan struktur antarmuka low-fidelity untuk mendukung User Story **US-38**. Rancangan dibatasi pada kebutuhan dan acceptance criteria yang tertulis di sumber; elemen tambahan hanya berupa pola navigasi/umpan balik dasar agar alur dapat dipahami.

## 3. Alur Layar

1. Lupa Password

2. Verifikasi Pemulihan

3. Buat Password Baru

## 4. Rancangan Wireframe

### 1. Lupa Password

```text
┌──────────────────────────────────────────┐
│ Lupa Password                            │
├──────────────────────────────────────────┤
│ [Informasi atau instruksi fitur]         │
│ [Konten / pilihan yang tersedia]         │
│ [Status proses dan umpan balik]          │
│ [Tombol aksi utama]                      │
│ [Aksi sekunder: Kembali / Batalkan]      │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Lupa Password.
- Konten utama: informasi yang diperlukan untuk kebutuhan **melakukan reset password melalui proses verifikasi yang aman**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

### 2. Verifikasi Pemulihan

```text
┌──────────────────────────────────────────┐
│ Verifikasi Pemulihan                     │
├──────────────────────────────────────────┤
│ [Label field sesuai kebutuhan fitur]     │
│ [Input / pilihan pengguna]               │
│ [Petunjuk format dan validasi]           │
│ [Pesan kesalahan inline bila tidak valid │
│ [Tombol: Lanjutkan / Simpan]             │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Verifikasi Pemulihan.
- Konten utama: informasi yang diperlukan untuk kebutuhan **melakukan reset password melalui proses verifikasi yang aman**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

### 3. Buat Password Baru

```text
┌──────────────────────────────────────────┐
│ Buat Password Baru                       │
├──────────────────────────────────────────┤
│ [Label field sesuai kebutuhan fitur]     │
│ [Input / pilihan pengguna]               │
│ [Petunjuk format dan validasi]           │
│ [Pesan kesalahan inline bila tidak valid │
│ [Tombol: Lanjutkan / Simpan]             │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Buat Password Baru.
- Konten utama: informasi yang diperlukan untuk kebutuhan **melakukan reset password melalui proses verifikasi yang aman**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

## 5. Interaksi dan State

- **Aksi utama:** melakukan reset password melalui proses verifikasi yang aman.
- **Validasi:** tampilkan pesan inline yang jelas jika input atau data tidak memenuhi ketentuan.
- **Loading:** gunakan indikator proses hanya saat sistem benar-benar sedang memproses.
- **Sukses:** tampilkan hasil sesuai respons/data yang valid.
- **Gagal:** tampilkan alasan yang dapat dipahami; jangan mengubah status menjadi berhasil jika belum terkonfirmasi.
- **Batal/kembali:** hentikan atau tinggalkan alur dengan aman tanpa mengklaim transaksi berhasil.

## 6. Acceptance Criteria yang Harus Dipenuhi

1. **Kondisi:** pengguna berada pada halaman login,<br>
   **Aksi:** pengguna memilih opsi lupa password,<br>
   **Respons UI:** sistem menampilkan alur pemulihan akun yang tersedia.

2. **Kondisi:** pengguna memasukkan identitas akun yang diminta,<br>
   **Aksi:** permintaan diproses,<br>
   **Respons UI:** sistem memberikan respons yang tidak mengungkap apakah suatu alamat email atau nomor telepon terdaftar, sesuai rancangan keamanan.

3. **Kondisi:** mekanisme verifikasi pemulihan tersedia,<br>
   **Aksi:** pengguna menyelesaikan verifikasi yang valid,<br>
   **Respons UI:** sistem mengizinkan pengguna membuat password baru.

4. **Kondisi:** kode atau tautan pemulihan tidak valid atau kedaluwarsa,<br>
   **Aksi:** pengguna mengirimkannya,<br>
   **Respons UI:** sistem menolak permintaan dan menampilkan instruksi untuk meminta verifikasi baru.

5. **Kondisi:** pengguna memasukkan password baru yang tidak memenuhi kebijakan password,<br>
   **Aksi:** password disimpan,<br>
   **Respons UI:** sistem menolak password dan menjelaskan persyaratan yang harus dipenuhi.

6. **Kondisi:** password baru memenuhi kebijakan dan verifikasi berhasil,<br>
   **Aksi:** pengguna menyimpan perubahan,<br>
   **Respons UI:** sistem menyimpan password baru dengan mekanisme penyimpanan yang aman dan menampilkan konfirmasi.

7. **Kondisi:** reset password berhasil,<br>
   **Aksi:** proses selesai,<br>
   **Respons UI:** sistem menerapkan kebijakan sesi yang ditetapkan, termasuk pencabutan sesi lama jika diwajibkan.

8. **Kondisi:** layanan email atau SMS pemulihan belum terintegrasi,<br>
   **Aksi:** pengguna menjalankan fitur dalam prototipe,<br>
   **Respons UI:** sistem menandai alur sebagai simulasi dan tidak mengklaim kode atau tautan nyata telah dikirim.

## 7. Catatan Desain dan Batasan

- Konten, label, status, dan tindakan final harus mengikuti data serta aturan bisnis yang ditetapkan pada User Story.
- Jika fitur masih berupa simulasi/data dummy atau belum terintegrasi dengan layanan eksternal, tampilkan label simulasi secara eksplisit.
- Jangan menampilkan status berhasil sebelum ada hasil valid yang mendukungnya.
- Detail visual (warna, tipografi, ikon, spacing) belum ditentukan karena sumber User Story tidak menetapkan design system.

## 8. Referensi

- **Sumber:** User Story US-38 — Lupa dan Reset Password FlexiPay.
- **Dokumen:** `user stories/US-38_*.md` dalam ZIP User Story FlexiPay.
