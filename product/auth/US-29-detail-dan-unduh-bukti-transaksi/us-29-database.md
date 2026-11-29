# US-29 — Database: Detail/unduh bukti

**User Story:** US-29 Membuat fitur detail/unduh bukti.

## Data yang dibutuhkan

### Struktur
`transactions: id uuid PK, user_id uuid FK, merchant_id uuid FK, amount numeric(14,2), status varchar, created_at timestamptz`

### Struktur
`transaction_receipts: id uuid PK, transaction_id uuid FK, receipt_number varchar UNIQUE, file_ref text, generated_at timestamptz`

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
