# User Stories

## US-39 Pengaturan dan Perubahan PIN Transaksi FlexiPay

- **Prioritas:** Should | **Ukuran:** M | **Sprint:** 9
- **Sebagai** pengguna FlexiPay, **saya ingin** mengatur atau mengubah PIN transaksi melalui verifikasi yang sesuai, **agar** saya dapat menjaga keamanan konfirmasi transaksi pada akun saya.

### Acceptance Criteria

1. **Given** pengguna sudah login dan membuka pengaturan keamanan, **When** pengguna memilih pengaturan PIN, **Then** sistem menampilkan alur membuat PIN jika belum ada atau mengubah PIN jika sudah ada.
2. **Given** pengguna membuat PIN baru, **When** PIN dimasukkan sesuai format yang ditetapkan, **Then** sistem meminta konfirmasi PIN dan memeriksa kecocokannya.
3. **Given** PIN dan konfirmasi tidak cocok atau formatnya tidak valid, **When** pengguna menyimpan PIN, **Then** sistem menolak perubahan dan menampilkan pesan yang jelas.
4. **Given** pengguna mengubah PIN yang sudah ada, **When** proses perubahan dimulai, **Then** sistem meminta verifikasi identitas atau PIN lama sesuai kebijakan keamanan.
5. **Given** verifikasi berhasil dan PIN baru valid, **When** pengguna mengonfirmasi perubahan, **Then** sistem menyimpan PIN baru dengan mekanisme aman dan menampilkan konfirmasi berhasil.
6. **Given** terjadi terlalu banyak percobaan verifikasi gagal, **When** batas yang ditetapkan tercapai, **Then** sistem menerapkan pembatasan sesuai kebijakan keamanan.
7. **Given** PIN diproses atau disimpan, **When** sistem menangani data tersebut, **Then** PIN tidak ditampilkan atau disimpan sebagai teks biasa.
8. **Given** pengaturan PIN masih berupa prototipe, **When** pengguna menjalankan alur, **Then** sistem tidak mengklaim PIN telah diamankan di sistem produksi.

### Referensi

- **PRD:** Bagian 5 Scope MVP, Bagian 6 Fitur dan Prioritas, Bagian 7 Aturan Bisnis, Bagian 8 Non-Fungsional.
- **Catatan:** Panjang PIN, batas percobaan, dan mekanisme verifikasi harus ditetapkan dalam spesifikasi keamanan.
