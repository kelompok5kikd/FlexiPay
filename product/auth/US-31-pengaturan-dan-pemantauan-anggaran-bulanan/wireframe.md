# Wireframe — US-31: Pengaturan dan Pemantauan Anggaran Bulanan

## 1. Informasi User Story

- **Aktor:** pengguna FlexiPay
- **Kebutuhan:** menetapkan dan memantau anggaran bulanan
- **Tujuan:** saya dapat membandingkan pengeluaran dengan batas anggaran yang saya tentukan
- **Prioritas:** Should
- **Ukuran:** M
- **Sprint:** 7

## 2. Tujuan Wireframe

Wireframe ini menggambarkan struktur antarmuka low-fidelity untuk mendukung User Story **US-31**. Rancangan dibatasi pada kebutuhan dan acceptance criteria yang tertulis di sumber; elemen tambahan hanya berupa pola navigasi/umpan balik dasar agar alur dapat dipahami.

## 3. Alur Layar

1. Pengaturan Anggaran

2. Pemantauan Anggaran

3. Status Anggaran

## 4. Rancangan Wireframe

### 1. Pengaturan Anggaran

```text
┌──────────────────────────────────────────┐
│ Pengaturan Anggaran                      │
├──────────────────────────────────────────┤
│ [Label field sesuai kebutuhan fitur]     │
│ [Input / pilihan pengguna]               │
│ [Petunjuk format dan validasi]           │
│ [Pesan kesalahan inline bila tidak valid │
│ [Tombol: Lanjutkan / Simpan]             │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Pengaturan Anggaran.
- Konten utama: informasi yang diperlukan untuk kebutuhan **menetapkan dan memantau anggaran bulanan**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

### 2. Pemantauan Anggaran

```text
┌──────────────────────────────────────────┐
│ Pemantauan Anggaran                      │
├──────────────────────────────────────────┤
│ [Informasi atau instruksi fitur]         │
│ [Konten / pilihan yang tersedia]         │
│ [Status proses dan umpan balik]          │
│ [Tombol aksi utama]                      │
│ [Aksi sekunder: Kembali / Batalkan]      │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Pemantauan Anggaran.
- Konten utama: informasi yang diperlukan untuk kebutuhan **menetapkan dan memantau anggaran bulanan**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

### 3. Status Anggaran

```text
┌──────────────────────────────────────────┐
│ Status Anggaran                          │
├──────────────────────────────────────────┤
│ [Status / ringkasan informasi utama]     │
│ [Rincian data sesuai sumber]             │
│ [Keterangan biaya / waktu / status jika  │
│ [Tombol aksi utama]                      │
│ [Tautan: Batalkan / Kembali / Bantuan]   │
└──────────────────────────────────────────┘
```

**Komponen UI:**
- Header/judul halaman: Status Anggaran.
- Konten utama: informasi yang diperlukan untuk kebutuhan **menetapkan dan memantau anggaran bulanan**.
- Aksi pengguna: lanjutkan, kembali, atau batalkan sesuai status proses.
- State yang perlu dirancang: default, loading (jika ada pemrosesan), sukses, gagal, dan data kosong bila relevan.

## 5. Interaksi dan State

- **Aksi utama:** menetapkan dan memantau anggaran bulanan.
- **Validasi:** tampilkan pesan inline yang jelas jika input atau data tidak memenuhi ketentuan.
- **Loading:** gunakan indikator proses hanya saat sistem benar-benar sedang memproses.
- **Sukses:** tampilkan hasil sesuai respons/data yang valid.
- **Gagal:** tampilkan alasan yang dapat dipahami; jangan mengubah status menjadi berhasil jika belum terkonfirmasi.
- **Batal/kembali:** hentikan atau tinggalkan alur dengan aman tanpa mengklaim transaksi berhasil.

## 6. Acceptance Criteria yang Harus Dipenuhi

1. **Kondisi:** pengguna sudah login dan membuka pengaturan anggaran,<br>
   **Aksi:** halaman dimuat,<br>
   **Respons UI:** sistem menampilkan anggaran bulanan yang tersimpan atau formulir untuk membuat anggaran baru.

2. **Kondisi:** pengguna memasukkan nominal anggaran yang valid,<br>
   **Aksi:** pengguna menyimpan pengaturan,<br>
   **Respons UI:** sistem menyimpan nilai anggaran dan menampilkan konfirmasi berhasil.

3. **Kondisi:** nominal kosong, nol, negatif, atau tidak valid,<br>
   **Aksi:** pengguna menyimpan pengaturan,<br>
   **Respons UI:** sistem menolak input dan menampilkan pesan kesalahan.

4. **Kondisi:** anggaran dan data pengeluaran tersedia,<br>
   **Aksi:** pengguna membuka pemantauan anggaran,<br>
   **Respons UI:** sistem menampilkan total pengeluaran dan sisa anggaran berdasarkan data tersebut.

5. **Kondisi:** pengeluaran mencapai atau melebihi batas anggaran,<br>
   **Aksi:** ringkasan diperbarui,<br>
   **Respons UI:** sistem menampilkan kondisi tersebut dengan jelas.

6. **Kondisi:** data pengeluaran belum tersedia,<br>
   **Aksi:** pemantauan dibuka,<br>
   **Respons UI:** sistem menjelaskan bahwa perbandingan belum dapat dihitung.

7. **Kondisi:** pengguna memperbarui anggaran,<br>
   **Aksi:** perubahan berhasil disimpan,<br>
   **Respons UI:** nilai terbaru digunakan pada tampilan pemantauan berikutnya.

8. **Kondisi:** data anggaran berasal dari simulasi,<br>
   **Aksi:** ditampilkan,<br>
   **Respons UI:** sistem memberi label yang sesuai dan hanya menampilkan data akun yang sedang login.

## 7. Catatan Desain dan Batasan

- Konten, label, status, dan tindakan final harus mengikuti data serta aturan bisnis yang ditetapkan pada User Story.
- Jika fitur masih berupa simulasi/data dummy atau belum terintegrasi dengan layanan eksternal, tampilkan label simulasi secara eksplisit.
- Jangan menampilkan status berhasil sebelum ada hasil valid yang mendukungnya.
- Detail visual (warna, tipografi, ikon, spacing) belum ditentukan karena sumber User Story tidak menetapkan design system.

## 8. Referensi

- **Sumber:** User Story US-31 — Pengaturan dan Pemantauan Anggaran Bulanan.
- **Dokumen:** `user stories/US-31_*.md` dalam ZIP User Story FlexiPay.
