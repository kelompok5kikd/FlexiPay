# User Flow FlexiPay

Dokumen user flow individual berdasarkan backlog FlexiPay. Diagram menggunakan Mermaid `flowchart TD`.

- Oval: awal atau akhir proses.
- Persegi: langkah atau proses.
- Belah ketupat: keputusan atau validasi.

---

## US-37 --- Pengaduan dan pelacakan status

``` mermaid
flowchart TD
    A([Mulai]) --> B[Buka Pengaduan] --> C[Isi kategori, deskripsi, bukti] --> D[Kirim laporan] --> E{Data lengkap?}
    E -- Tidak --> F[Minta data dilengkapi] --> C
    E -- Ya --> G[Buat nomor laporan] --> H[Tampilkan konfirmasi] --> I[Buka pelacakan status] --> J[Tampilkan status terbaru] --> K{Laporan selesai?}
    K -- Tidak --> I
    K -- Ya --> L[Tampilkan hasil penyelesaian] --> Z([Selesai])
```
