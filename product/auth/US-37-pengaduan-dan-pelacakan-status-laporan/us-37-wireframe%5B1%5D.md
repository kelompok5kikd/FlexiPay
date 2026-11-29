# Wireframe — US-37: Pengaduan dan Pelacakan Status Laporan

## 1. Informasi User Story

- **Aktor:** pengguna FlexiPay
- **Kebutuhan:** mengirim pengaduan dan melacak status laporannya
- **Tujuan:** saya dapat mengetahui perkembangan penanganan masalah yang saya sampaikan
- **Prioritas:** Should
- **Ukuran:** M
- **Sprint:** 8

## 2. Tujuan Wireframe

Wireframe ini menggambarkan struktur antarmuka low-fidelity untuk mendukung User Story **US-37**. Rancangan dibatasi pada kebutuhan dan acceptance criteria yang tertulis di sumber; elemen tambahan hanya berupa pola navigasi/umpan balik dasar agar alur dapat dipahami.

## 3. Alur Layar

1. Form Pengaduan

2. Konfirmasi Laporan

3. Pelacakan Status Laporan

## 4. Rancangan Wireframe

### 1. Form Pengaduan

```text
┌──────────────────────────────────────────┐
│ Form Pengaduan                           │
├──────────────────────────────────────────┤
│ [Label field sesuai kebutuhan fitur]     │
│ [Input / pilihan pengguna]               │
│ [Petunjuk format dan validasi]           │
│ [Pesan kesalahan inline bila tidak valid │
│ [Tombol: Lanjutkan / Simpan]             │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Form Pengaduan.
- Konten utama: informasi yang diperlukan untuk kebutuhan **mengirim pengaduan dan melacak status laporannya**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

### 2. Konfirmasi Laporan

```text
┌──────────────────────────────────────────┐
│ Konfirmasi Laporan                       │
├──────────────────────────────────────────┤
│ [Status / ringkasan informasi utama]     │
│ [Rincian data sesuai sumber]             │
│ [Keterangan biaya / waktu / status jika  │
│ [Tombol aksi utama]                      │
│ [Tautan: Batalkan / Kembali / Bantuan]   │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Konfirmasi Laporan.
- Konten utama: informasi yang diperlukan untuk kebutuhan **mengirim pengaduan dan melacak status laporannya**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

### 3. Pelacakan Status Laporan

```text
┌──────────────────────────────────────────┐
│ Pelacakan Status Laporan                 │
├──────────────────────────────────────────┤
│ [Status / ringkasan informasi utama]     │
│ [Rincian data sesuai sumber]             │
│ [Keterangan biaya / waktu / status jika  │
│ [Tombol aksi utama]                      │
│ [Tautan: Batalkan / Kembali / Bantuan]   │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Pelacakan Status Laporan.
- Konten utama: informasi yang diperlukan untuk kebutuhan **mengirim pengaduan dan melacak status laporannya**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

## 5. Interaksi dan State

- **Aksi utama:** mengirim pengaduan dan melacak status laporannya.
- **Validasi:** tampilkan pesan inline yang jelas jika input atau data tidak memenuhi ketentuan.
- **Loading:** gunakan indikator proses hanya saat sistem benar-benar sedang memproses.
- **Sukses:** tampilkan hasil sesuai respons/data yang valid.
- **Gagal:** tampilkan alasan yang dapat dipahami; jangan mengubah status menjadi berhasil jika belum terkonfirmasi.
- **Batal/kembali:** hentikan atau tinggalkan alur dengan aman tanpa mengklaim transaksi berhasil.

## 6. Acceptance Criteria yang Harus Dipenuhi

1. **Kondisi:** pengguna sudah login dan membuka fitur pengaduan,<br>
   **Aksi:** formulir ditampilkan,<br>
   **Respons UI:** sistem menyediakan kolom yang diperlukan, seperti kategori masalah, uraian, dan informasi pendukung yang relevan.

2. **Kondisi:** pengguna mengisi seluruh kolom wajib dengan data valid,<br>
   **Aksi:** pengaduan dikirim,<br>
   **Respons UI:** sistem menyimpan laporan dan menampilkan nomor referensi jika penyimpanan berhasil.

3. **Kondisi:** data wajib belum lengkap atau tidak valid,<br>
   **Aksi:** pengguna mengirim pengaduan,<br>
   **Respons UI:** sistem menolak pengiriman dan menjelaskan kesalahan yang harus diperbaiki.

4. **Kondisi:** laporan berhasil disimpan,<br>
   **Aksi:** pengguna membuka daftar pengaduan,<br>
   **Respons UI:** sistem menampilkan laporan milik pengguna beserta status terakhir yang tercatat.

5. **Kondisi:** pengguna memilih salah satu laporan,<br>
   **Aksi:** detail dibuka,<br>
   **Respons UI:** sistem menampilkan uraian, waktu pengajuan, nomor referensi, dan riwayat status yang tersedia.

6. **Kondisi:** status laporan berubah,<br>
   **Aksi:** perubahan tersimpan oleh pihak yang berwenang,<br>
   **Respons UI:** pengguna dapat melihat status terbaru pada halaman pelacakan.

7. **Kondisi:** laporan belum memiliki pembaruan,<br>
   **Aksi:** pengguna memeriksa status,<br>
   **Respons UI:** sistem menampilkan status terakhir yang tercatat dan tidak mengarang perkembangan.

8. **Kondisi:** pengguna meminta laporan yang bukan miliknya,<br>
   **Aksi:** akses diperiksa,<br>
   **Respons UI:** sistem menolak akses kecuali terdapat kewenangan resmi yang sesuai.

9. **Kondisi:** fitur belum terhubung dengan sistem penanganan pengaduan,<br>
   **Aksi:** laporan dikirim dalam prototipe,<br>
   **Respons UI:** sistem menandai simulasi dan tidak mengklaim laporan telah diterima tim operasional.

## 7. Catatan Desain dan Batasan

- Konten, label, status, dan tindakan final harus mengikuti data serta aturan bisnis yang ditetapkan pada User Story.
- Jika fitur masih berupa simulasi/data dummy atau belum terintegrasi dengan layanan eksternal, tampilkan label simulasi secara eksplisit.
- Jangan menampilkan status berhasil sebelum ada hasil valid yang mendukungnya.
- Detail visual (warna, tipografi, ikon, spacing) belum ditentukan karena sumber User Story tidak menetapkan design system.

## 8. Referensi

- **Sumber:** User Story US-37 — Pengaduan dan Pelacakan Status Laporan.
- **Dokumen:** `user stories/US-37_*.md` dalam ZIP User Story FlexiPay.
