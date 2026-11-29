# User Stories

## US-31 Pengaturan dan Pemantauan Anggaran Bulanan

- **Prioritas:** Should | **Ukuran:** M | **Sprint:** 7
- **Sebagai** pengguna FlexiPay, **saya ingin** menetapkan dan memantau anggaran bulanan, **agar** saya dapat membandingkan pengeluaran dengan batas anggaran yang saya tentukan.

### Acceptance Criteria

1. **Given** pengguna sudah login dan membuka pengaturan anggaran, **When** halaman dimuat, **Then** sistem menampilkan anggaran bulanan yang tersimpan atau formulir untuk membuat anggaran baru.
2. **Given** pengguna memasukkan nominal anggaran yang valid, **When** pengguna menyimpan pengaturan, **Then** sistem menyimpan nilai anggaran dan menampilkan konfirmasi berhasil.
3. **Given** nominal kosong, nol, negatif, atau tidak valid, **When** pengguna menyimpan pengaturan, **Then** sistem menolak input dan menampilkan pesan kesalahan.
4. **Given** anggaran dan data pengeluaran tersedia, **When** pengguna membuka pemantauan anggaran, **Then** sistem menampilkan total pengeluaran dan sisa anggaran berdasarkan data tersebut.
5. **Given** pengeluaran mencapai atau melebihi batas anggaran, **When** ringkasan diperbarui, **Then** sistem menampilkan kondisi tersebut dengan jelas.
6. **Given** data pengeluaran belum tersedia, **When** pemantauan dibuka, **Then** sistem menjelaskan bahwa perbandingan belum dapat dihitung.
7. **Given** pengguna memperbarui anggaran, **When** perubahan berhasil disimpan, **Then** nilai terbaru digunakan pada tampilan pemantauan berikutnya.
8. **Given** data anggaran berasal dari simulasi, **When** ditampilkan, **Then** sistem memberi label yang sesuai dan hanya menampilkan data akun yang sedang login.

### Referensi

- **PRD:** Bagian 5 Scope MVP, Bagian 6 Fitur dan Prioritas, Bagian 7 Aturan Bisnis, Bagian 8 Non-Fungsional.
- **Catatan:** Periode perhitungan, kategori, dan aturan pembaruan anggaran perlu ditetapkan dalam spesifikasi produk.
