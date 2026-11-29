# User Stories

## US-34 Pusat Notifikasi Aplikasi FlexiPay

- **Prioritas:** Should | **Ukuran:** M | **Sprint:** 8
- **Sebagai** pengguna FlexiPay, **saya ingin** melihat notifikasi aplikasi dalam satu pusat notifikasi, **agar** saya dapat meninjau informasi penting terkait akun dan aktivitas saya.

### Acceptance Criteria

1. **Given** pengguna sudah login, **When** pusat notifikasi dibuka, **Then** sistem menampilkan notifikasi yang terkait dengan akun pengguna.
2. **Given** notifikasi tersedia, **When** daftar ditampilkan, **Then** setiap item menampilkan informasi yang tersedia, seperti judul, ringkasan, waktu, dan status dibaca atau belum dibaca.
3. **Given** pengguna memilih notifikasi, **When** notifikasi dibuka, **Then** sistem menampilkan detail atau mengarahkan pengguna ke halaman terkait jika tersedia.
4. **Given** pengguna menandai notifikasi sebagai telah dibaca, **When** perubahan disimpan, **Then** status notifikasi diperbarui.
5. **Given** belum ada notifikasi, **When** pusat notifikasi dibuka, **Then** sistem menampilkan keadaan kosong yang jelas.
6. **Given** notifikasi menggunakan data contoh, **When** daftar ditampilkan, **Then** sistem memberi label simulasi jika diperlukan dan tidak menyatakan bahwa pesan eksternal telah dikirim.
7. **Given** pusat notifikasi memuat data, **When** sistem mengambil data, **Then** hanya notifikasi milik akun yang sedang login yang dapat ditampilkan.
8. **Given** data gagal dimuat, **When** halaman dibuka, **Then** sistem menampilkan pesan kesalahan tanpa membuat notifikasi palsu.

### Referensi

- **PRD:** Bagian 5 Scope MVP, Bagian 6 Fitur dan Prioritas, Bagian 7 Aturan Bisnis, Bagian 8 Non-Fungsional.
- **Catatan:** Push notification, SMS, dan email memerlukan konfigurasi atau integrasi tambahan.
