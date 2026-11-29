# User Flow FlexiPay

Dokumen user flow individual berdasarkan backlog FlexiPay. Diagram menggunakan Mermaid `flowchart TD`.

- Oval: awal atau akhir proses.
- Persegi: langkah atau proses.
- Belah ketupat: keputusan atau validasi.

---

## US-29 --- Detail dan unduh bukti transaksi

``` mermaid
flowchart TD
    A([Mulai dari riwayat]) --> B[Pilih transaksi] --> C[Tampilkan detail] --> D{Bukti tersedia?}
    D -- Tidak --> E[Tampilkan bukti belum tersedia] --> Z([Selesai])
    D -- Ya --> F[Pilih Unduh Bukti] --> G[Siapkan file] --> H{Berhasil?}
    H -- Tidak --> I[Tampilkan gagal dan coba lagi] --> F
    H -- Ya --> J[Unduh atau simpan bukti] --> Z
```
