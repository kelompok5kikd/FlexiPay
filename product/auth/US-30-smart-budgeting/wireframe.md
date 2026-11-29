# Wireframe — US-30: Smart Budgeting

## 1. Informasi User Story

- **Aktor:** pengguna FlexiPay
- **Kebutuhan:** menggunakan fitur smart budgeting berdasarkan data keuangan yang tersedia
- **Tujuan:** saya dapat memahami pola pengeluaran dan mengelola anggaran dengan lebih terarah
- **Prioritas:** Should
- **Ukuran:** M
- **Sprint:** 7

## 2. Tujuan Wireframe

Wireframe ini menggambarkan struktur antarmuka low-fidelity untuk mendukung User Story **US-30**. Rancangan dibatasi pada kebutuhan dan acceptance criteria yang tertulis di sumber; elemen tambahan hanya berupa pola navigasi/umpan balik dasar agar alur dapat dipahami.

## 3. Alur Layar

1. Dashboard Anggaran

2. Rincian Anggaran

3. Rekomendasi/Pengingat

## 4. Rancangan Wireframe

### 1. Dashboard Anggaran

```text
┌──────────────────────────────────────────┐
│ Dashboard Anggaran                       │
├──────────────────────────────────────────┤
│ [Ringkasan atau judul halaman]           │
│ [Pencarian / filter bila relevan]        │
│ [Daftar kartu / item data]               │
│ [Empty state jika data tidak tersedia]   │
│ [Navigasi bawah: Beranda | Aktivitas | B │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Dashboard Anggaran.
- Konten utama: informasi yang diperlukan untuk kebutuhan **menggunakan fitur smart budgeting berdasarkan data keuangan yang tersedia**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

### 2. Rincian Anggaran

```text
┌──────────────────────────────────────────┐
│ Rincian Anggaran                         │
├──────────────────────────────────────────┤
│ [Informasi atau instruksi fitur]         │
│ [Konten / pilihan yang tersedia]         │
│ [Status proses dan umpan balik]          │
│ [Tombol aksi utama]                      │
│ [Aksi sekunder: Kembali / Batalkan]      │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Rincian Anggaran.
- Konten utama: informasi yang diperlukan untuk kebutuhan **menggunakan fitur smart budgeting berdasarkan data keuangan yang tersedia**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

### 3. Rekomendasi/Pengingat

```text
┌──────────────────────────────────────────┐
│ Rekomendasi/Pengingat                    │
├──────────────────────────────────────────┤
│ [Informasi atau instruksi fitur]         │
│ [Konten / pilihan yang tersedia]         │
│ [Status proses dan umpan balik]          │
│ [Tombol aksi utama]                      │
│ [Aksi sekunder: Kembali / Batalkan]      │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Rekomendasi/Pengingat.
- Konten utama: informasi yang diperlukan untuk kebutuhan **menggunakan fitur smart budgeting berdasarkan data keuangan yang tersedia**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

## 5. Interaksi dan State

- **Aksi utama:** menggunakan fitur smart budgeting berdasarkan data keuangan yang tersedia.
- **Validasi:** tampilkan pesan inline yang jelas jika input atau data tidak memenuhi ketentuan.
- **Loading:** gunakan indikator proses hanya saat sistem benar-benar sedang memproses.
- **Sukses:** tampilkan hasil sesuai respons/data yang valid.
- **Gagal:** tampilkan alasan yang dapat dipahami; jangan mengubah status menjadi berhasil jika belum terkonfirmasi.
- **Batal/kembali:** hentikan atau tinggalkan alur dengan aman tanpa mengklaim transaksi berhasil.

## 6. Acceptance Criteria yang Harus Dipenuhi

1. **Kondisi:** pengguna sudah login dan membuka fitur smart budgeting,<br>
   **Aksi:** halaman dimuat,<br>
   **Respons UI:** sistem menampilkan ringkasan anggaran berdasarkan data yang tersedia.

2. **Kondisi:** pengguna memiliki data pemasukan, pengeluaran, atau anggaran,<br>
   **Aksi:** sistem memproses data tersebut,<br>
   **Respons UI:** sistem menampilkan ringkasan yang sesuai dengan data masukan.

3. **Kondisi:** data yang dibutuhkan belum tersedia,<br>
   **Aksi:** pengguna membuka fitur,<br>
   **Respons UI:** sistem menampilkan keadaan kosong atau petunjuk untuk melengkapi data.

4. **Kondisi:** sistem menampilkan insight atau saran anggaran,<br>
   **Aksi:** pengguna melihat hasilnya,<br>
   **Respons UI:** saran didasarkan pada data yang tersedia dan tidak dinyatakan sebagai kepastian.

5. **Kondisi:** hasil menggunakan data contoh,<br>
   **Aksi:** hasil ditampilkan,<br>
   **Respons UI:** sistem memberi label simulasi atau contoh.

6. **Kondisi:** data tidak valid atau gagal diproses,<br>
   **Aksi:** pengguna menjalankan fitur,<br>
   **Respons UI:** sistem menampilkan pesan kesalahan yang jelas dan tidak menampilkan hasil yang menyesatkan.

7. **Kondisi:** pengguna melihat ringkasan keuangan,<br>
   **Aksi:** data dimuat,<br>
   **Respons UI:** sistem hanya menampilkan data milik akun yang sedang login.

## 7. Catatan Desain dan Batasan

- Konten, label, status, dan tindakan final harus mengikuti data serta aturan bisnis yang ditetapkan pada User Story.
- Jika fitur masih berupa simulasi/data dummy atau belum terintegrasi dengan layanan eksternal, tampilkan label simulasi secara eksplisit.
- Jangan menampilkan status berhasil sebelum ada hasil valid yang mendukungnya.
- Detail visual (warna, tipografi, ikon, spacing) belum ditentukan karena sumber User Story tidak menetapkan design system.

## 8. Referensi

- **Sumber:** User Story US-30 — Smart Budgeting.
- **Dokumen:** `user stories/US-30_*.md` dalam ZIP User Story FlexiPay.
