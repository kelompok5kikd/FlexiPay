# Wireframe — US-29: Detail dan Unduh Bukti Transaksi

## 1. Informasi User Story

- **Aktor:** pengguna FlexiPay
- **Kebutuhan:** melihat detail dan mengunduh bukti transaksi
- **Tujuan:** saya dapat menyimpan informasi transaksi untuk referensi pribadi
- **Prioritas:** Should
- **Ukuran:** M
- **Sprint:** 7

## 2. Tujuan Wireframe

Wireframe ini menggambarkan struktur antarmuka low-fidelity untuk mendukung User Story **US-29**. Rancangan dibatasi pada kebutuhan dan acceptance criteria yang tertulis di sumber; elemen tambahan hanya berupa pola navigasi/umpan balik dasar agar alur dapat dipahami.

## 3. Alur Layar

1. Detail Transaksi

2. Pratinjau Bukti

3. Unduh/Bagikan Bukti

## 4. Rancangan Wireframe

### 1. Detail Transaksi

```text
┌──────────────────────────────────────────┐
│ Detail Transaksi                         │
├──────────────────────────────────────────┤
│ [Status / ringkasan informasi utama]     │
│ [Rincian data sesuai sumber]             │
│ [Keterangan biaya / waktu / status jika  │
│ [Tombol aksi utama]                      │
│ [Tautan: Batalkan / Kembali / Bantuan]   │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Detail Transaksi.
- Konten utama: informasi yang diperlukan untuk kebutuhan **melihat detail dan mengunduh bukti transaksi**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

### 2. Pratinjau Bukti

```text
┌──────────────────────────────────────────┐
│ Pratinjau Bukti                          │
├──────────────────────────────────────────┤
│ [Status / ringkasan informasi utama]     │
│ [Rincian data sesuai sumber]             │
│ [Keterangan biaya / waktu / status jika  │
│ [Tombol aksi utama]                      │
│ [Tautan: Batalkan / Kembali / Bantuan]   │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Pratinjau Bukti.
- Konten utama: informasi yang diperlukan untuk kebutuhan **melihat detail dan mengunduh bukti transaksi**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

### 3. Unduh/Bagikan Bukti

```text
┌──────────────────────────────────────────┐
│ Unduh/Bagikan Bukti                      │
├──────────────────────────────────────────┤
│ [Informasi atau instruksi fitur]         │
│ [Konten / pilihan yang tersedia]         │
│ [Status proses dan umpan balik]          │
│ [Tombol aksi utama]                      │
│ [Aksi sekunder: Kembali / Batalkan]      │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Unduh/Bagikan Bukti.
- Konten utama: informasi yang diperlukan untuk kebutuhan **melihat detail dan mengunduh bukti transaksi**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

## 5. Interaksi dan State

- **Aksi utama:** melihat detail dan mengunduh bukti transaksi.
- **Validasi:** tampilkan pesan inline yang jelas jika input atau data tidak memenuhi ketentuan.
- **Loading:** gunakan indikator proses hanya saat sistem benar-benar sedang memproses.
- **Sukses:** tampilkan hasil sesuai respons/data yang valid.
- **Gagal:** tampilkan alasan yang dapat dipahami; jangan mengubah status menjadi berhasil jika belum terkonfirmasi.
- **Batal/kembali:** hentikan atau tinggalkan alur dengan aman tanpa mengklaim transaksi berhasil.

## 6. Acceptance Criteria yang Harus Dipenuhi

1. **Kondisi:** pengguna sudah login dan membuka riwayat transaksi,<br>
   **Aksi:** pengguna memilih salah satu transaksi,<br>
   **Respons UI:** sistem menampilkan detail transaksi yang sesuai.

2. **Kondisi:** detail transaksi tersedia,<br>
   **Aksi:** halaman detail ditampilkan,<br>
   **Respons UI:** sistem menampilkan informasi yang tersedia, seperti nomor referensi, tanggal, nominal, merchant atau tujuan transaksi, dan status.

3. **Kondisi:** transaksi memiliki bukti yang dapat diunduh,<br>
   **Aksi:** pengguna memilih tombol unduh,<br>
   **Respons UI:** sistem menghasilkan atau mengunduh bukti berdasarkan data transaksi tersebut.

4. **Kondisi:** transaksi belum dikonfirmasi berhasil atau bukti belum tersedia,<br>
   **Aksi:** pengguna membuka detail,<br>
   **Respons UI:** sistem tidak membuat bukti yang menyatakan transaksi berhasil.

5. **Kondisi:** pengguna mencoba membuka transaksi yang bukan miliknya,<br>
   **Aksi:** permintaan diproses,<br>
   **Respons UI:** sistem menolak akses dan tidak membocorkan detail transaksi tersebut.

6. **Kondisi:** proses pembuatan atau unduhan bukti gagal,<br>
   **Aksi:** kegagalan terjadi,<br>
   **Respons UI:** sistem menampilkan pesan kesalahan dan menyediakan opsi mencoba kembali jika aman.

7. **Kondisi:** transaksi merupakan data simulasi,<br>
   **Aksi:** bukti ditampilkan atau diunduh,<br>
   **Respons UI:** bukti diberi label simulasi dan tidak diklaim sebagai bukti pembayaran resmi.

## 7. Catatan Desain dan Batasan

- Konten, label, status, dan tindakan final harus mengikuti data serta aturan bisnis yang ditetapkan pada User Story.
- Jika fitur masih berupa simulasi/data dummy atau belum terintegrasi dengan layanan eksternal, tampilkan label simulasi secara eksplisit.
- Jangan menampilkan status berhasil sebelum ada hasil valid yang mendukungnya.
- Detail visual (warna, tipografi, ikon, spacing) belum ditentukan karena sumber User Story tidak menetapkan design system.

## 8. Referensi

- **Sumber:** User Story US-29 — Detail dan Unduh Bukti Transaksi.
- **Dokumen:** `user stories/US-29_*.md` dalam ZIP User Story FlexiPay.
