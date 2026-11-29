# Wireframe — US-28: Filter Transaksi Berdasarkan Tanggal dan Status

## 1. Informasi User Story

- **Aktor:** pengguna FlexiPay
- **Kebutuhan:** memfilter riwayat transaksi berdasarkan tanggal dan status
- **Tujuan:** saya dapat menemukan transaksi tertentu dengan lebih mudah
- **Prioritas:** Should
- **Ukuran:** M
- **Sprint:** 7

## 2. Tujuan Wireframe

Wireframe ini menggambarkan struktur antarmuka low-fidelity untuk mendukung User Story **US-28**. Rancangan dibatasi pada kebutuhan dan acceptance criteria yang tertulis di sumber; elemen tambahan hanya berupa pola navigasi/umpan balik dasar agar alur dapat dipahami.

## 3. Alur Layar

1. Riwayat Transaksi

2. Panel Filter

3. Hasil Filter

## 4. Rancangan Wireframe

### 1. Riwayat Transaksi

```text
┌──────────────────────────────────────────┐
│ Riwayat Transaksi                        │
├──────────────────────────────────────────┤
│ [Ringkasan atau judul halaman]           │
│ [Pencarian / filter bila relevan]        │
│ [Daftar kartu / item data]               │
│ [Empty state jika data tidak tersedia]   │
│ [Navigasi bawah: Beranda | Aktivitas | B │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Riwayat Transaksi.
- Konten utama: informasi yang diperlukan untuk kebutuhan **memfilter riwayat transaksi berdasarkan tanggal dan status**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

### 2. Panel Filter

```text
┌──────────────────────────────────────────┐
│ Panel Filter                             │
├──────────────────────────────────────────┤
│ [Informasi atau instruksi fitur]         │
│ [Konten / pilihan yang tersedia]         │
│ [Status proses dan umpan balik]          │
│ [Tombol aksi utama]                      │
│ [Aksi sekunder: Kembali / Batalkan]      │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Panel Filter.
- Konten utama: informasi yang diperlukan untuk kebutuhan **memfilter riwayat transaksi berdasarkan tanggal dan status**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

### 3. Hasil Filter

```text
┌──────────────────────────────────────────┐
│ Hasil Filter                             │
├──────────────────────────────────────────┤
│ [Status / ringkasan informasi utama]     │
│ [Rincian data sesuai sumber]             │
│ [Keterangan biaya / waktu / status jika  │
│ [Tombol aksi utama]                      │
│ [Tautan: Batalkan / Kembali / Bantuan]   │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Hasil Filter.
- Konten utama: informasi yang diperlukan untuk kebutuhan **memfilter riwayat transaksi berdasarkan tanggal dan status**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

## 5. Interaksi dan State

- **Aksi utama:** memfilter riwayat transaksi berdasarkan tanggal dan status.
- **Validasi:** tampilkan pesan inline yang jelas jika input atau data tidak memenuhi ketentuan.
- **Loading:** gunakan indikator proses hanya saat sistem benar-benar sedang memproses.
- **Sukses:** tampilkan hasil sesuai respons/data yang valid.
- **Gagal:** tampilkan alasan yang dapat dipahami; jangan mengubah status menjadi berhasil jika belum terkonfirmasi.
- **Batal/kembali:** hentikan atau tinggalkan alur dengan aman tanpa mengklaim transaksi berhasil.

## 6. Acceptance Criteria yang Harus Dipenuhi

1. **Kondisi:** pengguna sudah login dan membuka halaman riwayat transaksi,<br>
   **Aksi:** halaman ditampilkan,<br>
   **Respons UI:** sistem menampilkan daftar transaksi milik akun pengguna.

2. **Kondisi:** daftar transaksi tersedia,<br>
   **Aksi:** pengguna memilih rentang tanggal,<br>
   **Respons UI:** sistem menampilkan transaksi yang tanggalnya berada dalam rentang yang dipilih.

3. **Kondisi:** daftar transaksi tersedia,<br>
   **Aksi:** pengguna memilih status transaksi,<br>
   **Respons UI:** sistem hanya menampilkan transaksi dengan status yang dipilih.

4. **Kondisi:** pengguna memilih tanggal dan status secara bersamaan,<br>
   **Aksi:** filter diterapkan,<br>
   **Respons UI:** sistem menampilkan transaksi yang memenuhi kedua kriteria tersebut.

5. **Kondisi:** tidak ada transaksi yang sesuai dengan filter,<br>
   **Aksi:** filter diterapkan,<br>
   **Respons UI:** sistem menampilkan keterangan bahwa transaksi tidak ditemukan.

6. **Kondisi:** pengguna menghapus atau mereset filter,<br>
   **Aksi:** reset dilakukan,<br>
   **Respons UI:** sistem menampilkan kembali daftar transaksi sesuai kondisi awal.

7. **Kondisi:** tanggal filter tidak valid atau rentang tanggal tidak sesuai,<br>
   **Aksi:** pengguna menerapkan filter,<br>
   **Respons UI:** sistem menolak rentang tersebut dan menampilkan pesan yang jelas.

8. **Kondisi:** data transaksi menggunakan data simulasi,<br>
   **Aksi:** hasil filter ditampilkan,<br>
   **Respons UI:** sistem tetap memberi label simulasi sesuai kebutuhan dan tidak mengklaim transaksi sebagai transaksi nyata.

## 7. Catatan Desain dan Batasan

- Konten, label, status, dan tindakan final harus mengikuti data serta aturan bisnis yang ditetapkan pada User Story.
- Jika fitur masih berupa simulasi/data dummy atau belum terintegrasi dengan layanan eksternal, tampilkan label simulasi secara eksplisit.
- Jangan menampilkan status berhasil sebelum ada hasil valid yang mendukungnya.
- Detail visual (warna, tipografi, ikon, spacing) belum ditentukan karena sumber User Story tidak menetapkan design system.

## 8. Referensi

- **Sumber:** User Story US-28 — Filter Transaksi Berdasarkan Tanggal dan Status.
- **Dokumen:** `user stories/US-28_*.md` dalam ZIP User Story FlexiPay.
