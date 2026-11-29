# US-37 — Database: Pengaduan/status laporan

**User Story:** US-37 Membuat fitur pengaduan/status laporan.

## Data yang dibutuhkan

### Struktur
`complaints: id uuid PK, user_id uuid FK, ticket_number varchar UNIQUE, category varchar, description text, status varchar, submitted_at timestamptz, resolved_at timestamptz`

### Struktur
`complaint_status_history: id uuid PK, complaint_id uuid FK, status varchar, note text, changed_at timestamptz`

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
