# Wireframe — US-34: Pusat Notifikasi Aplikasi FlexiPay

## 1. Informasi User Story

- **Aktor:** pengguna FlexiPay
- **Kebutuhan:** melihat notifikasi aplikasi dalam satu pusat notifikasi
- **Tujuan:** saya dapat meninjau informasi penting terkait akun dan aktivitas saya
- **Prioritas:** Should
- **Ukuran:** M
- **Sprint:** 8

## 2. Tujuan Wireframe

Wireframe ini menggambarkan struktur antarmuka low-fidelity untuk mendukung User Story **US-34**. Rancangan dibatasi pada kebutuhan dan acceptance criteria yang tertulis di sumber; elemen tambahan hanya berupa pola navigasi/umpan balik dasar agar alur dapat dipahami.

## 3. Alur Layar

1. Pusat Notifikasi

2. Detail Notifikasi

3. Pengaturan Notifikasi

## 4. Rancangan Wireframe

### 1. Pusat Notifikasi

```text
┌──────────────────────────────────────────┐
│ Pusat Notifikasi                         │
├──────────────────────────────────────────┤
│ [Ringkasan atau judul halaman]           │
│ [Pencarian / filter bila relevan]        │
│ [Daftar kartu / item data]               │
│ [Empty state jika data tidak tersedia]   │
│ [Navigasi bawah: Beranda | Aktivitas | B │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Pusat Notifikasi.
- Konten utama: informasi yang diperlukan untuk kebutuhan **melihat notifikasi aplikasi dalam satu pusat notifikasi**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

### 2. Detail Notifikasi

```text
┌──────────────────────────────────────────┐
│ Detail Notifikasi                        │
├──────────────────────────────────────────┤
│ [Status / ringkasan informasi utama]     │
│ [Rincian data sesuai sumber]             │
│ [Keterangan biaya / waktu / status jika  │
│ [Tombol aksi utama]                      │
│ [Tautan: Batalkan / Kembali / Bantuan]   │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Detail Notifikasi.
- Konten utama: informasi yang diperlukan untuk kebutuhan **melihat notifikasi aplikasi dalam satu pusat notifikasi**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

### 3. Pengaturan Notifikasi

```text
┌──────────────────────────────────────────┐
│ Pengaturan Notifikasi                    │
├──────────────────────────────────────────┤
│ [Label field sesuai kebutuhan fitur]     │
│ [Input / pilihan pengguna]               │
│ [Petunjuk format dan validasi]           │
│ [Pesan kesalahan inline bila tidak valid │
│ [Tombol: Lanjutkan / Simpan]             │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Pengaturan Notifikasi.
- Konten utama: informasi yang diperlukan untuk kebutuhan **melihat notifikasi aplikasi dalam satu pusat notifikasi**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

## 5. Interaksi dan State

- **Aksi utama:** melihat notifikasi aplikasi dalam satu pusat notifikasi.
- **Validasi:** tampilkan pesan inline yang jelas jika input atau data tidak memenuhi ketentuan.
- **Loading:** gunakan indikator proses hanya saat sistem benar-benar sedang memproses.
- **Sukses:** tampilkan hasil sesuai respons/data yang valid.
- **Gagal:** tampilkan alasan yang dapat dipahami; jangan mengubah status menjadi berhasil jika belum terkonfirmasi.
- **Batal/kembali:** hentikan atau tinggalkan alur dengan aman tanpa mengklaim transaksi berhasil.

## 6. Acceptance Criteria yang Harus Dipenuhi

1. **Kondisi:** pengguna sudah login,<br>
   **Aksi:** pusat notifikasi dibuka,<br>
   **Respons UI:** sistem menampilkan notifikasi yang terkait dengan akun pengguna.

2. **Kondisi:** notifikasi tersedia,<br>
   **Aksi:** daftar ditampilkan,<br>
   **Respons UI:** setiap item menampilkan informasi yang tersedia, seperti judul, ringkasan, waktu, dan status dibaca atau belum dibaca.

3. **Kondisi:** pengguna memilih notifikasi,<br>
   **Aksi:** notifikasi dibuka,<br>
   **Respons UI:** sistem menampilkan detail atau mengarahkan pengguna ke halaman terkait jika tersedia.

4. **Kondisi:** pengguna menandai notifikasi sebagai telah dibaca,<br>
   **Aksi:** perubahan disimpan,<br>
   **Respons UI:** status notifikasi diperbarui.

5. **Kondisi:** belum ada notifikasi,<br>
   **Aksi:** pusat notifikasi dibuka,<br>
   **Respons UI:** sistem menampilkan keadaan kosong yang jelas.

6. **Kondisi:** notifikasi menggunakan data contoh,<br>
   **Aksi:** daftar ditampilkan,<br>
   **Respons UI:** sistem memberi label simulasi jika diperlukan dan tidak menyatakan bahwa pesan eksternal telah dikirim.

7. **Kondisi:** pusat notifikasi memuat data,<br>
   **Aksi:** sistem mengambil data,<br>
   **Respons UI:** hanya notifikasi milik akun yang sedang login yang dapat ditampilkan.

8. **Kondisi:** data gagal dimuat,<br>
   **Aksi:** halaman dibuka,<br>
   **Respons UI:** sistem menampilkan pesan kesalahan tanpa membuat notifikasi palsu.

## 7. Catatan Desain dan Batasan

- Konten, label, status, dan tindakan final harus mengikuti data serta aturan bisnis yang ditetapkan pada User Story.
- Jika fitur masih berupa simulasi/data dummy atau belum terintegrasi dengan layanan eksternal, tampilkan label simulasi secara eksplisit.
- Jangan menampilkan status berhasil sebelum ada hasil valid yang mendukungnya.
- Detail visual (warna, tipografi, ikon, spacing) belum ditentukan karena sumber User Story tidak menetapkan design system.

## 8. Referensi

- **Sumber:** User Story US-34 — Pusat Notifikasi Aplikasi FlexiPay.
- **Dokumen:** `user stories/US-34_*.md` dalam ZIP User Story FlexiPay.
