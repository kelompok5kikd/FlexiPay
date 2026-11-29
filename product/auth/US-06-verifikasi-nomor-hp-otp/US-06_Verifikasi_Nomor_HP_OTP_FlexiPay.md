# User Stories

## US-06 Verifikasi Nomor HP Menggunakan OTP

- **Prioritas:** Should | **Ukuran:** M | **Sprint:** 3
- **Sebagai** pengguna FlexiPay, **saya ingin** memverifikasi nomor HP menggunakan kode OTP, **agar** saya dapat memastikan bahwa nomor yang saya masukkan dapat saya akses.

### Acceptance Criteria

1. **Given** pengguna berada di halaman verifikasi nomor HP, **When** halaman dibuka, **Then** sistem menampilkan kolom nomor HP dan instruksi verifikasi.
2. **Given** pengguna memasukkan nomor HP dengan format yang diterima, **When** pengguna meminta kode OTP, **Then** sistem menjalankan alur pengiriman OTP atau simulasi OTP sesuai kemampuan MVP.
3. **Given** nomor HP kosong atau formatnya tidak valid, **When** pengguna meminta OTP, **Then** sistem tidak melanjutkan proses dan menampilkan pesan kesalahan.
4. **Given** kode OTP telah tersedia, **When** pengguna memasukkan kode yang benar dan mengirimkannya, **Then** sistem menampilkan status nomor HP terverifikasi sesuai mekanisme yang digunakan.
5. **Given** pengguna memasukkan kode OTP yang salah, **When** pengguna mengirim kode, **Then** sistem menolak verifikasi dan menampilkan pesan yang jelas.
6. **Given** kode OTP kedaluwarsa atau tidak lagi berlaku, **When** pengguna mencoba menggunakannya, **Then** sistem menolak kode tersebut dan memberikan opsi meminta kode baru jika fitur tersedia.
7. **Given** MVP tidak terhubung ke layanan SMS/OTP sungguhan, **When** pengguna menjalankan alur verifikasi, **Then** sistem secara jelas memperlakukan proses sebagai simulasi dan tidak mengklaim SMS benar-benar dikirim.
8. **Given** verifikasi berhasil atau gagal, **When** hasil ditampilkan, **Then** sistem menunjukkan status yang sesuai dengan hasil proses sebenarnya.

### Referensi

- **PRD:** Bagian 5 Scope MVP, Bagian 6 Fitur dan Prioritas, Bagian 7 Aturan Bisnis, Bagian 8 Non-Fungsional, Bagian 9 Asumsi dan Risiko.
- **Aturan bisnis terkait:** BR-02 (status sesuai data), BR-03 (data dummy), BR-05 (umpan balik input tidak valid), BR-06 (tidak mengklaim proses nyata tanpa integrasi).
- **Catatan:** Pengiriman SMS/OTP sungguhan tidak termasuk dalam PRD awal. Alur OTP dapat berupa simulasi sampai integrasi disepakati.
