# Catatan Implementasi US-31 — Anggaran Bulanan

- Pengguna menetapkan satu batas total pengeluaran untuk setiap bulan kalender dan dapat memilih atau memperbarui bulan tersebut.
- Pengeluaran aktual dihitung dari transaksi FlexiPay milik pengguna yang berstatus terkonfirmasi, diproses, atau selesai. Transaksi yang dibatalkan tidak dihitung.
- Dashboard membandingkan pengeluaran dengan batas bulanan, menampilkan sisa/kelebihan dan progres, serta memberi penanda saat pemakaian mencapai 80% atau lebih.
- Anggaran disimpan terpisah per pengguna dan bulan. Rancangan kategori pada dokumen database belum diaktifkan karena acceptance criteria MVP berfokus pada satu batas total.
- Anggaran dan pengeluaran kosong ditampilkan dengan petunjuk; data contoh tidak digunakan.
