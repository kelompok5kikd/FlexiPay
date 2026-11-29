# Catatan Implementasi US-39

- Form perubahan PIN tersedia di dalam mode **Edit profil** pada dashboard nasabah.
- Pengguna harus memasukkan PIN saat ini, PIN baru, dan konfirmasi PIN baru; seluruh PIN dibatasi menjadi 6 angka.
- Nilai PIN tidak ditampilkan kembali dan tidak disimpan sebagai teks biasa. Hash yang dipakai untuk autentikasi tetap berada di `users.pin_hash` dengan scrypt dan salt acak.
- `user_security_settings` menyimpan waktu perubahan, jumlah kegagalan, jendela percobaan, dan waktu penguncian; `security_audit_logs` mencatat hasil perubahan tanpa menyimpan nilai PIN.
- Lima PIN saat ini yang salah dalam jendela 15 menit mengunci percobaan perubahan PIN selama 15 menit.
- Schema production menggunakan PostgreSQL/Neon. Hash PIN tetap satu sumber kebenaran di `users.pin_hash` agar login dan transaksi yang sudah ada tetap bekerja.
