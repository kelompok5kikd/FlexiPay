# US-39 — Database: Pengaturan/perubahan PIN

**User Story:** US-39 Membuat fitur pengaturan/perubahan pin.

## Data yang dibutuhkan

### Struktur
`user_security_settings: user_id uuid PK/FK users, transaction_pin_hash text, pin_updated_at timestamptz, failed_pin_attempts int, locked_until timestamptz NULL`

### Struktur
`security_audit_logs: id uuid PK, user_id uuid FK, event_type varchar, occurred_at timestamptz`

## Prinsip database
- Gunakan UUID sebagai primary key, `numeric(14,2)` untuk nominal uang, dan `timestamptz` untuk waktu.
- Terapkan foreign key, unique constraint, serta validasi status menggunakan CHECK/enum.
- Password, OTP, PIN, dan token harus disimpan sebagai hash; jangan menyimpan nilai mentah.
- Data identitas dienkripsi dan aksesnya dibatasi.
- File bukti/dokumen disimpan di object storage; database menyimpan metadata atau file reference.
- Catat audit untuk perubahan data sensitif dan status transaksi.

## Relasi/dependensi
- Hubungkan tabel ke entitas inti FlexiPay melalui foreign key sesuai struktur yang disebutkan.
- Pastikan tabel sumber (users, transactions, merchants, financings, installments) tersedia sebelum migrasi fitur ini.

## Catatan implementasi
Dokumen ini merupakan rancangan kebutuhan database per user story. Selaraskan nama kolom dan constraint dengan ERD/migrasi utama sebelum implementasi.
