# Implementasi US-38

Model login FlexiPay saat ini memakai email dan PIN, bukan password. Sesuai keputusan untuk mempertahankan model login tersebut, implementasi yang tersedia adalah pemulihan PIN dengan kode sekali pakai, penggantian hash PIN, dan pencabutan sesi lama. Alur ini tidak mengatur ulang password login.

Untuk mencegah kode pemulihan terekspos melalui endpoint publik, permintaan reset PIN dinonaktifkan pada build produksi sampai layanan pengiriman kode tepercaya dikonfigurasi. Alur kode dalam aplikasi hanya tersedia untuk pengujian lokal.
