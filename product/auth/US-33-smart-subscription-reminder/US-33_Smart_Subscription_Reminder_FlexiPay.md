# User Stories

## US-33 Smart Subscription Reminder FlexiPay

- **Prioritas:** Should | **Ukuran:** M | **Sprint:** 8
- **Sebagai** pengguna FlexiPay, **saya ingin** mencatat langganan berkala dan menerima pengingat sebelum tanggal penagihan, **agar** saya dapat mempersiapkan pembayaran dan meninjau langganan secara tepat waktu.

### Acceptance Criteria

1. **Given** pengguna sudah login dan membuka fitur pengingat langganan, **When** halaman dimuat, **Then** sistem menampilkan daftar langganan yang tersimpan atau formulir untuk menambahkan langganan.
2. **Given** pengguna memasukkan nama langganan dan tanggal penagihan berikutnya yang valid, **When** data disimpan, **Then** sistem menyimpan dan menampilkan langganan tersebut.
3. **Given** kolom wajib kosong atau tanggal tidak valid, **When** pengguna menyimpan data, **Then** sistem menolak data dan menunjukkan pesan kesalahan yang jelas.
4. **Given** tanggal pengingat yang dikonfigurasi tercapai dan data langganan masih aktif, **When** fitur pengingat berjalan, **Then** sistem menampilkan pengingat sesuai kanal yang didukung aplikasi.
5. **Given** langganan dihapus atau dinonaktifkan, **When** jadwal pengingat diperbarui, **Then** sistem tidak lagi menampilkan pengingat untuk langganan tersebut.
6. **Given** notifikasi otomatis eksternal belum tersedia, **When** tanggal pengingat tercapai, **Then** sistem hanya menampilkan pengingat dalam aplikasi atau simulasi yang didukung dan tidak mengklaim pesan eksternal telah dikirim.
7. **Given** pengguna belum mencatat langganan, **When** halaman dibuka, **Then** sistem menampilkan keadaan kosong dan petunjuk yang sesuai.

### Referensi

- **PRD:** Bagian 5 Scope MVP, Bagian 6 Fitur dan Prioritas, Bagian 8 Non-Fungsional, Bagian 9 Asumsi dan Risiko.
- **Catatan:** Pengiriman notifikasi eksternal dan deteksi otomatis langganan memerlukan integrasi tambahan.
