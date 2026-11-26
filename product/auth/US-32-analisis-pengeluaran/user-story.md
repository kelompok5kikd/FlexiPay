# User Stories

## US-32 Grafik dan Kategori Pengeluaran

- **Prioritas:** Should | **Ukuran:** M | **Sprint:** 7
- **Sebagai** pengguna FlexiPay, **saya ingin** melihat grafik dan kategori pengeluaran, **agar** saya dapat memahami distribusi pengeluaran selama periode tertentu.

### Acceptance Criteria

1. **Given** pengguna sudah login dan data pengeluaran tersedia, **When** pengguna membuka analisis pengeluaran, **Then** sistem menampilkan grafik berdasarkan data yang tersedia.
2. **Given** transaksi memiliki kategori, **When** grafik ditampilkan, **Then** sistem mengelompokkan nominal berdasarkan kategori yang tercatat.
3. **Given** pengguna memilih periode yang didukung, **When** periode diterapkan, **Then** grafik dan ringkasan diperbarui sesuai transaksi pada periode tersebut.
4. **Given** transaksi belum memiliki kategori, **When** analisis ditampilkan, **Then** transaksi ditangani sesuai aturan kategori yang ditetapkan dan tidak dihilangkan secara diam-diam.
5. **Given** tidak ada data pengeluaran untuk periode yang dipilih, **When** grafik ditampilkan, **Then** sistem menampilkan keadaan kosong dan tidak membuat nilai fiktif.
6. **Given** grafik menggunakan data contoh, **When** visualisasi ditampilkan, **Then** sistem memberi label simulasi.
7. **Given** data gagal diproses, **When** pengguna membuka analisis, **Then** sistem menampilkan pesan kesalahan dan tidak menyajikan grafik yang salah seolah-olah valid.

### Referensi

- **PRD:** Bagian 4 Tujuan dan Metrik, Bagian 5 Scope MVP, Bagian 6 Fitur dan Prioritas, Bagian 8 Non-Fungsional.
- **Catatan:** Definisi kategori, rentang periode, dan aturan pengelompokan perlu ditetapkan agar hasil grafik konsisten.
