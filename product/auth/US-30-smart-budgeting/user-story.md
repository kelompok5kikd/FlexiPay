# User Stories

## US-30 Smart Budgeting

- **Prioritas:** Should | **Ukuran:** M | **Sprint:** 7
- **Sebagai** pengguna FlexiPay, **saya ingin** menggunakan fitur smart budgeting berdasarkan data keuangan yang tersedia, **agar** saya dapat memahami pola pengeluaran dan mengelola anggaran dengan lebih terarah.

### Acceptance Criteria

1. **Given** pengguna sudah login dan membuka fitur smart budgeting, **When** halaman dimuat, **Then** sistem menampilkan ringkasan anggaran berdasarkan data yang tersedia.
2. **Given** pengguna memiliki data pemasukan, pengeluaran, atau anggaran, **When** sistem memproses data tersebut, **Then** sistem menampilkan ringkasan yang sesuai dengan data masukan.
3. **Given** data yang dibutuhkan belum tersedia, **When** pengguna membuka fitur, **Then** sistem menampilkan keadaan kosong atau petunjuk untuk melengkapi data.
4. **Given** sistem menampilkan insight atau saran anggaran, **When** pengguna melihat hasilnya, **Then** saran didasarkan pada data yang tersedia dan tidak dinyatakan sebagai kepastian.
5. **Given** hasil menggunakan data contoh, **When** hasil ditampilkan, **Then** sistem memberi label simulasi atau contoh.
6. **Given** data tidak valid atau gagal diproses, **When** pengguna menjalankan fitur, **Then** sistem menampilkan pesan kesalahan yang jelas dan tidak menampilkan hasil yang menyesatkan.
7. **Given** pengguna melihat ringkasan keuangan, **When** data dimuat, **Then** sistem hanya menampilkan data milik akun yang sedang login.

### Referensi

- **PRD:** Bagian 5 Scope MVP, Bagian 6 Fitur dan Prioritas, Bagian 8 Non-Fungsional, Bagian 9 Asumsi dan Risiko.
- **Catatan:** Aturan perhitungan smart budgeting dan sumber data perlu ditetapkan sebelum implementasi final.
