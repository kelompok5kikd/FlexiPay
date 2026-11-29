# Wireframe — US-33: Smart Subscription Reminder FlexiPay

## 1. Informasi User Story

- **Aktor:** pengguna FlexiPay
- **Kebutuhan:** mencatat langganan berkala dan menerima pengingat sebelum tanggal penagihan
- **Tujuan:** saya dapat mempersiapkan pembayaran dan meninjau langganan secara tepat waktu
- **Prioritas:** Should
- **Ukuran:** M
- **Sprint:** 8

## 2. Tujuan Wireframe

Wireframe ini menggambarkan struktur antarmuka low-fidelity untuk mendukung User Story **US-33**. Rancangan dibatasi pada kebutuhan dan acceptance criteria yang tertulis di sumber; elemen tambahan hanya berupa pola navigasi/umpan balik dasar agar alur dapat dipahami.

## 3. Alur Layar

1. Daftar Langganan

2. Detail Langganan

3. Pengaturan Pengingat

## 4. Rancangan Wireframe

### 1. Daftar Langganan

```text
┌──────────────────────────────────────────┐
│ Daftar Langganan                         │
├──────────────────────────────────────────┤
│ [Ringkasan atau judul halaman]           │
│ [Pencarian / filter bila relevan]        │
│ [Daftar kartu / item data]               │
│ [Empty state jika data tidak tersedia]   │
│ [Navigasi bawah: Beranda | Aktivitas | B │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Daftar Langganan.
- Konten utama: informasi yang diperlukan untuk kebutuhan **mencatat langganan berkala dan menerima pengingat sebelum tanggal penagihan**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

### 2. Detail Langganan

```text
┌──────────────────────────────────────────┐
│ Detail Langganan                         │
├──────────────────────────────────────────┤
│ [Status / ringkasan informasi utama]     │
│ [Rincian data sesuai sumber]             │
│ [Keterangan biaya / waktu / status jika  │
│ [Tombol aksi utama]                      │
│ [Tautan: Batalkan / Kembali / Bantuan]   │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Detail Langganan.
- Konten utama: informasi yang diperlukan untuk kebutuhan **mencatat langganan berkala dan menerima pengingat sebelum tanggal penagihan**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

### 3. Pengaturan Pengingat

```text
┌──────────────────────────────────────────┐
│ Pengaturan Pengingat                     │
├──────────────────────────────────────────┤
│ [Label field sesuai kebutuhan fitur]     │
│ [Input / pilihan pengguna]               │
│ [Petunjuk format dan validasi]           │
│ [Pesan kesalahan inline bila tidak valid │
│ [Tombol: Lanjutkan / Simpan]             │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Pengaturan Pengingat.
- Konten utama: informasi yang diperlukan untuk kebutuhan **mencatat langganan berkala dan menerima pengingat sebelum tanggal penagihan**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

## 5. Interaksi dan State

- **Aksi utama:** mencatat langganan berkala dan menerima pengingat sebelum tanggal penagihan.
- **Validasi:** tampilkan pesan inline yang jelas jika input atau data tidak memenuhi ketentuan.
- **Loading:** gunakan indikator proses hanya saat sistem benar-benar sedang memproses.
- **Sukses:** tampilkan hasil sesuai respons/data yang valid.
- **Gagal:** tampilkan alasan yang dapat dipahami; jangan mengubah status menjadi berhasil jika belum terkonfirmasi.
- **Batal/kembali:** hentikan atau tinggalkan alur dengan aman tanpa mengklaim transaksi berhasil.

## 6. Acceptance Criteria yang Harus Dipenuhi

1. **Kondisi:** pengguna sudah login dan membuka fitur pengingat langganan,<br>
   **Aksi:** halaman dimuat,<br>
   **Respons UI:** sistem menampilkan daftar langganan yang tersimpan atau formulir untuk menambahkan langganan.

2. **Kondisi:** pengguna memasukkan nama langganan dan tanggal penagihan berikutnya yang valid,<br>
   **Aksi:** data disimpan,<br>
   **Respons UI:** sistem menyimpan dan menampilkan langganan tersebut.

3. **Kondisi:** kolom wajib kosong atau tanggal tidak valid,<br>
   **Aksi:** pengguna menyimpan data,<br>
   **Respons UI:** sistem menolak data dan menunjukkan pesan kesalahan yang jelas.

4. **Kondisi:** tanggal pengingat yang dikonfigurasi tercapai dan data langganan masih aktif,<br>
   **Aksi:** fitur pengingat berjalan,<br>
   **Respons UI:** sistem menampilkan pengingat sesuai kanal yang didukung aplikasi.

5. **Kondisi:** langganan dihapus atau dinonaktifkan,<br>
   **Aksi:** jadwal pengingat diperbarui,<br>
   **Respons UI:** sistem tidak lagi menampilkan pengingat untuk langganan tersebut.

6. **Kondisi:** notifikasi otomatis eksternal belum tersedia,<br>
   **Aksi:** tanggal pengingat tercapai,<br>
   **Respons UI:** sistem hanya menampilkan pengingat dalam aplikasi atau simulasi yang didukung dan tidak mengklaim pesan eksternal telah dikirim.

7. **Kondisi:** pengguna belum mencatat langganan,<br>
   **Aksi:** halaman dibuka,<br>
   **Respons UI:** sistem menampilkan keadaan kosong dan petunjuk yang sesuai.

## 7. Catatan Desain dan Batasan

- Konten, label, status, dan tindakan final harus mengikuti data serta aturan bisnis yang ditetapkan pada User Story.
- Jika fitur masih berupa simulasi/data dummy atau belum terintegrasi dengan layanan eksternal, tampilkan label simulasi secara eksplisit.
- Jangan menampilkan status berhasil sebelum ada hasil valid yang mendukungnya.
- Detail visual (warna, tipografi, ikon, spacing) belum ditentukan karena sumber User Story tidak menetapkan design system.

## 8. Referensi

- **Sumber:** User Story US-33 — Smart Subscription Reminder FlexiPay.
- **Dokumen:** `user stories/US-33_*.md` dalam ZIP User Story FlexiPay.
