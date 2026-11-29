# User Stories

## US-29 Detail dan Unduh Bukti Transaksi

- **Prioritas:** Should | **Ukuran:** M | **Sprint:** 7
- **Sebagai** pengguna FlexiPay, **saya ingin** melihat detail dan mengunduh bukti transaksi, **agar** saya dapat menyimpan informasi transaksi untuk referensi pribadi.

### Acceptance Criteria

1. **Given** pengguna sudah login dan membuka riwayat transaksi, **When** pengguna memilih salah satu transaksi, **Then** sistem menampilkan detail transaksi yang sesuai.
2. **Given** detail transaksi tersedia, **When** halaman detail ditampilkan, **Then** sistem menampilkan informasi yang tersedia, seperti nomor referensi, tanggal, nominal, merchant atau tujuan transaksi, dan status.
3. **Given** transaksi memiliki bukti yang dapat diunduh, **When** pengguna memilih tombol unduh, **Then** sistem menghasilkan atau mengunduh bukti berdasarkan data transaksi tersebut.
4. **Given** transaksi belum dikonfirmasi berhasil atau bukti belum tersedia, **When** pengguna membuka detail, **Then** sistem tidak membuat bukti yang menyatakan transaksi berhasil.
5. **Given** pengguna mencoba membuka transaksi yang bukan miliknya, **When** permintaan diproses, **Then** sistem menolak akses dan tidak membocorkan detail transaksi tersebut.
6. **Given** proses pembuatan atau unduhan bukti gagal, **When** kegagalan terjadi, **Then** sistem menampilkan pesan kesalahan dan menyediakan opsi mencoba kembali jika aman.
7. **Given** transaksi merupakan data simulasi, **When** bukti ditampilkan atau diunduh, **Then** bukti diberi label simulasi dan tidak diklaim sebagai bukti pembayaran resmi.

### Referensi

- **PRD:** Bagian 5 Scope MVP, Bagian 6 Fitur dan Prioritas, Bagian 7 Aturan Bisnis, Bagian 8 Non-Fungsional.
- **Catatan:** Format berkas unduhan dan elemen bukti transaksi perlu ditetapkan dalam spesifikasi produk.
