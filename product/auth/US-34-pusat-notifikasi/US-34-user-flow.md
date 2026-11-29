# User Flow FlexiPay

Dokumen user flow individual berdasarkan backlog FlexiPay. Diagram menggunakan Mermaid `flowchart TD`.

- Oval: awal atau akhir proses.
- Persegi: langkah atau proses.
- Belah ketupat: keputusan atau validasi.

---

## US-34 --- Pusat notifikasi aplikasi

``` mermaid
flowchart TD
    A([Mulai]) --> B[Buka pusat notifikasi] --> C[Muat notifikasi] --> D{Ada notifikasi?}
    D -- Tidak --> E[Tampilkan belum ada notifikasi] --> Z([Selesai])
    D -- Ya --> F[Tampilkan notifikasi terbaru] --> G[Pilih notifikasi] --> H[Tandai sudah dibaca] --> I{Ada halaman tujuan?}
    I -- Ya --> J[Buka halaman terkait] --> Z
    I -- Tidak --> K[Tetap di pusat notifikasi] --> Z
```
