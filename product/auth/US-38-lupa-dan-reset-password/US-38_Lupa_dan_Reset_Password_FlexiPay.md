# User Stories

## US-38 Lupa dan Reset Password FlexiPay

- **Prioritas:** Must | **Ukuran:** M | **Sprint:** 9
- **Sebagai** pengguna FlexiPay yang lupa password, **saya ingin** melakukan reset password melalui proses verifikasi yang aman, **agar** saya dapat memperoleh kembali akses ke akun saya.

### Acceptance Criteria

1. **Given** pengguna berada pada halaman login, **When** pengguna memilih opsi lupa password, **Then** sistem menampilkan alur pemulihan akun yang tersedia.
2. **Given** pengguna memasukkan identitas akun yang diminta, **When** permintaan diproses, **Then** sistem memberikan respons yang tidak mengungkap apakah suatu alamat email atau nomor telepon terdaftar, sesuai rancangan keamanan.
3. **Given** mekanisme verifikasi pemulihan tersedia, **When** pengguna menyelesaikan verifikasi yang valid, **Then** sistem mengizinkan pengguna membuat password baru.
4. **Given** kode atau tautan pemulihan tidak valid atau kedaluwarsa, **When** pengguna mengirimkannya, **Then** sistem menolak permintaan dan menampilkan instruksi untuk meminta verifikasi baru.
5. **Given** pengguna memasukkan password baru yang tidak memenuhi kebijakan password, **When** password disimpan, **Then** sistem menolak password dan menjelaskan persyaratan yang harus dipenuhi.
6. **Given** password baru memenuhi kebijakan dan verifikasi berhasil, **When** pengguna menyimpan perubahan, **Then** sistem menyimpan password baru dengan mekanisme penyimpanan yang aman dan menampilkan konfirmasi.
7. **Given** reset password berhasil, **When** proses selesai, **Then** sistem menerapkan kebijakan sesi yang ditetapkan, termasuk pencabutan sesi lama jika diwajibkan.
8. **Given** layanan email atau SMS pemulihan belum terintegrasi, **When** pengguna menjalankan fitur dalam prototipe, **Then** sistem menandai alur sebagai simulasi dan tidak mengklaim kode atau tautan nyata telah dikirim.

### Referensi

- **PRD:** Bagian 5 Scope MVP, Bagian 6 Fitur dan Prioritas, Bagian 7 Aturan Bisnis, Bagian 8 Non-Fungsional.
- **Catatan:** Kanal pemulihan, kebijakan password, masa berlaku token, dan aturan sesi harus ditetapkan dalam spesifikasi keamanan.
