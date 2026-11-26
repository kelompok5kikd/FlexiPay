# User Flow FlexiPay

Dokumen user flow individual berdasarkan backlog FlexiPay. Diagram menggunakan Mermaid `flowchart TD`.

- Oval: awal atau akhir proses.
- Persegi: langkah atau proses.
- Belah ketupat: keputusan atau validasi.

---

## US-32 --- Grafik dan kategori pengeluaran

``` mermaid
flowchart TD
    A([Mulai]) --> B[Buka analisis pengeluaran] --> C[Pilih periode] --> D[Kelompokkan transaksi per kategori] --> E{Ada data?}
    E -- Tidak --> F[Tampilkan grafik kosong] --> Z([Selesai])
    E -- Ya --> G[Tampilkan grafik dan total kategori] --> H[Pilih kategori] --> I[Tampilkan rincian transaksi] --> Z
```
