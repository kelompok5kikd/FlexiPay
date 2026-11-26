# Wireframe — US-32: Grafik dan Kategori Pengeluaran

## 1. Informasi User Story

- **Aktor:** pengguna FlexiPay
- **Kebutuhan:** melihat grafik dan kategori pengeluaran
- **Tujuan:** saya dapat memahami distribusi pengeluaran selama periode tertentu
- **Prioritas:** Should
- **Ukuran:** M
- **Sprint:** 7

## 2. Tujuan Wireframe

Wireframe ini menggambarkan struktur antarmuka low-fidelity untuk mendukung User Story **US-32**. Rancangan dibatasi pada kebutuhan dan acceptance criteria yang tertulis di sumber; elemen tambahan hanya berupa pola navigasi/umpan balik dasar agar alur dapat dipahami.

## 3. Alur Layar

1. Analisis Pengeluaran

2. Grafik Kategori

3. Rincian Kategori

## 4. Rancangan Wireframe

### 1. Analisis Pengeluaran

```text
┌──────────────────────────────────────────┐
│ Analisis Pengeluaran                     │
├──────────────────────────────────────────┤
│ [Ringkasan atau judul halaman]           │
│ [Pencarian / filter bila relevan]        │
│ [Daftar kartu / item data]               │
│ [Empty state jika data tidak tersedia]   │
│ [Navigasi bawah: Beranda | Aktivitas | B │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Analisis Pengeluaran.
- Konten utama: informasi yang diperlukan untuk kebutuhan **melihat grafik dan kategori pengeluaran**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

### 2. Grafik Kategori

```text
┌──────────────────────────────────────────┐
│ Grafik Kategori                          │
├──────────────────────────────────────────┤
│ [Informasi atau instruksi fitur]         │
│ [Konten / pilihan yang tersedia]         │
│ [Status proses dan umpan balik]          │
│ [Tombol aksi utama]                      │
│ [Aksi sekunder: Kembali / Batalkan]      │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Grafik Kategori.
- Konten utama: informasi yang diperlukan untuk kebutuhan **melihat grafik dan kategori pengeluaran**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

### 3. Rincian Kategori

```text
┌──────────────────────────────────────────┐
│ Rincian Kategori                         │
├──────────────────────────────────────────┤
│ [Informasi atau instruksi fitur]         │
│ [Konten / pilihan yang tersedia]         │
│ [Status proses dan umpan balik]          │
│ [Tombol aksi utama]                      │
│ [Aksi sekunder: Kembali / Batalkan]      │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Rincian Kategori.
- Konten utama: informasi yang diperlukan untuk kebutuhan **melihat grafik dan kategori pengeluaran**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

## 5. Interaksi dan State

- **Aksi utama:** melihat grafik dan kategori pengeluaran.
- **Validasi:** tampilkan pesan inline yang jelas jika input atau data tidak memenuhi ketentuan.
- **Loading:** gunakan indikator proses hanya saat sistem benar-benar sedang memproses.
- **Sukses:** tampilkan hasil sesuai respons/data yang valid.
- **Gagal:** tampilkan alasan yang dapat dipahami; jangan mengubah status menjadi berhasil jika belum terkonfirmasi.
- **Batal/kembali:** hentikan atau tinggalkan alur dengan aman tanpa mengklaim transaksi berhasil.

## 6. Acceptance Criteria yang Harus Dipenuhi

1. **Kondisi:** pengguna sudah login dan data pengeluaran tersedia,  
   **Aksi:** pengguna membuka analisis pengeluaran,  
   **Respons UI:** sistem menampilkan grafik berdasarkan data yang tersedia.

2. **Kondisi:** transaksi memiliki kategori,  
   **Aksi:** grafik ditampilkan,  
   **Respons UI:** sistem mengelompokkan nominal berdasarkan kategori yang tercatat.

3. **Kondisi:** pengguna memilih periode yang didukung,  
   **Aksi:** periode diterapkan,  
   **Respons UI:** grafik dan ringkasan diperbarui sesuai transaksi pada periode tersebut.

4. **Kondisi:** transaksi belum memiliki kategori,  
   **Aksi:** analisis ditampilkan,  
   **Respons UI:** transaksi ditangani sesuai aturan kategori yang ditetapkan dan tidak dihilangkan secara diam-diam.

5. **Kondisi:** tidak ada data pengeluaran untuk periode yang dipilih,  
   **Aksi:** grafik ditampilkan,  
   **Respons UI:** sistem menampilkan keadaan kosong dan tidak membuat nilai fiktif.

6. **Kondisi:** grafik menggunakan data contoh,  
   **Aksi:** visualisasi ditampilkan,  
   **Respons UI:** sistem memberi label simulasi.

7. **Kondisi:** data gagal diproses,  
   **Aksi:** pengguna membuka analisis,  
   **Respons UI:** sistem menampilkan pesan kesalahan dan tidak menyajikan grafik yang salah seolah-olah valid.

## 7. Catatan Desain dan Batasan

- Konten, label, status, dan tindakan final harus mengikuti data serta aturan bisnis yang ditetapkan pada User Story.
- Jika fitur masih berupa simulasi/data dummy atau belum terintegrasi dengan layanan eksternal, tampilkan label simulasi secara eksplisit.
- Jangan menampilkan status berhasil sebelum ada hasil valid yang mendukungnya.
- Detail visual (warna, tipografi, ikon, spacing) belum ditentukan karena sumber User Story tidak menetapkan design system.

## 8. Referensi

- **Sumber:** User Story US-32 — Grafik dan Kategori Pengeluaran.
- **Dokumen:** `user stories/US-32_*.md` dalam ZIP User Story FlexiPay.
