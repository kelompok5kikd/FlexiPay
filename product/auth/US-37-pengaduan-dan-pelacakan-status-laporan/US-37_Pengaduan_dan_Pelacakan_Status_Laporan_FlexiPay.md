# User Stories

## US-37 Pengaduan dan Pelacakan Status Laporan

- **Prioritas:** Should | **Ukuran:** M | **Sprint:** 8
- **Sebagai** pengguna FlexiPay, **saya ingin** mengirim pengaduan dan melacak status laporannya, **agar** saya dapat mengetahui perkembangan penanganan masalah yang saya sampaikan.

### Acceptance Criteria

1. **Given** pengguna sudah login dan membuka fitur pengaduan, **When** formulir ditampilkan, **Then** sistem menyediakan kolom yang diperlukan, seperti kategori masalah, uraian, dan informasi pendukung yang relevan.
2. **Given** pengguna mengisi seluruh kolom wajib dengan data valid, **When** pengaduan dikirim, **Then** sistem menyimpan laporan dan menampilkan nomor referensi jika penyimpanan berhasil.
3. **Given** data wajib belum lengkap atau tidak valid, **When** pengguna mengirim pengaduan, **Then** sistem menolak pengiriman dan menjelaskan kesalahan yang harus diperbaiki.
4. **Given** laporan berhasil disimpan, **When** pengguna membuka daftar pengaduan, **Then** sistem menampilkan laporan milik pengguna beserta status terakhir yang tercatat.
5. **Given** pengguna memilih salah satu laporan, **When** detail dibuka, **Then** sistem menampilkan uraian, waktu pengajuan, nomor referensi, dan riwayat status yang tersedia.
6. **Given** status laporan berubah, **When** perubahan tersimpan oleh pihak yang berwenang, **Then** pengguna dapat melihat status terbaru pada halaman pelacakan.
7. **Given** laporan belum memiliki pembaruan, **When** pengguna memeriksa status, **Then** sistem menampilkan status terakhir yang tercatat dan tidak mengarang perkembangan.
8. **Given** pengguna meminta laporan yang bukan miliknya, **When** akses diperiksa, **Then** sistem menolak akses kecuali terdapat kewenangan resmi yang sesuai.
9. **Given** fitur belum terhubung dengan sistem penanganan pengaduan, **When** laporan dikirim dalam prototipe, **Then** sistem menandai simulasi dan tidak mengklaim laporan telah diterima tim operasional.

### Referensi

- **PRD:** Bagian 5 Scope MVP, Bagian 6 Fitur dan Prioritas, Bagian 7 Aturan Bisnis, Bagian 8 Non-Fungsional, Bagian 9 Asumsi dan Risiko.
- **Catatan:** Daftar status laporan, SLA, dan mekanisme eskalasi perlu ditentukan oleh pemilik proses.
