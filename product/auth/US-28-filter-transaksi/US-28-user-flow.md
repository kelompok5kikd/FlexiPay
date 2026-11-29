# User Flow FlexiPay

Dokumen user flow individual berdasarkan backlog FlexiPay. Diagram menggunakan Mermaid `flowchart TD`.

- Oval: awal atau akhir proses.
- Persegi: langkah atau proses.
- Belah ketupat: keputusan atau validasi.

---

## US-28 --- Filter transaksi berdasarkan tanggal dan status

``` mermaid
flowchart TD
    A([Mulai dari riwayat]) --> B[Buka filter] --> C[Pilih tanggal dan status] --> D{Rentang tanggal valid?}
    D -- Tidak --> E[Tampilkan kesalahan] --> C
    D -- Ya --> F[Terapkan filter] --> G{Hasil ditemukan?}
    G -- Tidak --> H[Tampilkan tidak ada hasil] --> I{Ubah filter?}
    I -- Ya --> C
    I -- Tidak --> Z([Selesai])
    G -- Ya --> J[Tampilkan transaksi sesuai filter] --> Z
```
