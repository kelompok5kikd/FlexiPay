# User Flow FlexiPay

Dokumen user flow individual berdasarkan backlog FlexiPay. Diagram menggunakan Mermaid `flowchart TD`.

- Oval: awal atau akhir proses.
- Persegi: langkah atau proses.
- Belah ketupat: keputusan atau validasi.

---

## US-39 --- Pengaturan dan perubahan PIN transaksi

``` mermaid
flowchart TD
    A([Mulai]) --> B[Buka pengaturan PIN] --> C{PIN sudah ada?}
    C -- Ya --> D[Verifikasi PIN lama/identitas]
    C -- Tidak --> E[Verifikasi akun]
    D --> F{Verifikasi berhasil?}
    E --> F
    F -- Tidak --> G[Tampilkan gagal] --> B
    F -- Ya --> H[Masukkan PIN baru] --> I[Konfirmasi PIN baru] --> J{PIN cocok dan memenuhi aturan?}
    J -- Tidak --> K[Tampilkan kesalahan] --> H
    J -- Ya --> L[Simpan PIN secara aman] --> M[Tampilkan konfirmasi] --> Z([Selesai])
```
