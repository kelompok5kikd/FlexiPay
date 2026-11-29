# Catatan Implementasi US-30 — Smart Budgeting

- Ringkasan dan insight memakai transaksi FlexiPay milik akun yang sedang login; transaksi yang dibatalkan tidak dihitung.
- Untuk bulan berjalan, insight memperkirakan pengeluaran sampai akhir bulan dari rata-rata pengeluaran harian. Jika anggaran tersedia, aplikasi juga menampilkan panduan rata-rata batas belanja harian untuk sisa bulan.
- Untuk bulan yang sudah lewat, insight menyoroti kategori dengan pengeluaran terbesar. Untuk bulan tanpa transaksi, aplikasi menampilkan keadaan kosong dan tidak membuat data contoh.
- Proyeksi diberi label sebagai perkiraan, bukan kepastian atau nasihat keuangan. Fitur tidak mengklaim menggunakan AI dan tidak memakai data pemasukan yang belum terhubung ke sumber transaksi.
- Pengaturan batas anggaran bulanan dan pemantauannya merupakan bagian US-31; US-30 menyajikan insight dari data yang sama agar tidak menduplikasi analisis US-32.
