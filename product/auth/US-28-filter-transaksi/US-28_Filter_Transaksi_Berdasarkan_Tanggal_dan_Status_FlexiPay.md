# User Stories

## US-28 Filter Transaksi Berdasarkan Tanggal dan Status

- **Prioritas:** Should | **Ukuran:** M | **Sprint:** 7
- **Sebagai** pengguna FlexiPay, **saya ingin** memfilter riwayat transaksi berdasarkan tanggal dan status, **agar** saya dapat menemukan transaksi tertentu dengan lebih mudah.

### Acceptance Criteria

1. **Given** pengguna sudah login dan membuka halaman riwayat transaksi, **When** halaman ditampilkan, **Then** sistem menampilkan daftar transaksi milik akun pengguna.
2. **Given** daftar transaksi tersedia, **When** pengguna memilih rentang tanggal, **Then** sistem menampilkan transaksi yang tanggalnya berada dalam rentang yang dipilih.
3. **Given** daftar transaksi tersedia, **When** pengguna memilih status transaksi, **Then** sistem hanya menampilkan transaksi dengan status yang dipilih.
4. **Given** pengguna memilih tanggal dan status secara bersamaan, **When** filter diterapkan, **Then** sistem menampilkan transaksi yang memenuhi kedua kriteria tersebut.
5. **Given** tidak ada transaksi yang sesuai dengan filter, **When** filter diterapkan, **Then** sistem menampilkan keterangan bahwa transaksi tidak ditemukan.
6. **Given** pengguna menghapus atau mereset filter, **When** reset dilakukan, **Then** sistem menampilkan kembali daftar transaksi sesuai kondisi awal.
7. **Given** tanggal filter tidak valid atau rentang tanggal tidak sesuai, **When** pengguna menerapkan filter, **Then** sistem menolak rentang tersebut dan menampilkan pesan yang jelas.
8. **Given** data transaksi menggunakan data simulasi, **When** hasil filter ditampilkan, **Then** sistem tetap memberi label simulasi sesuai kebutuhan dan tidak mengklaim transaksi sebagai transaksi nyata.

### Referensi

- **PRD:** Bagian 5 Scope MVP, Bagian 6 Fitur dan Prioritas, Bagian 7 Aturan Bisnis, Bagian 8 Non-Fungsional.
- **Catatan:** Nilai status yang tersedia mengikuti status transaksi yang benar-benar digunakan oleh aplikasi.
