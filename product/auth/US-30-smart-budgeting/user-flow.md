# User Flow FlexiPay

Dokumen user flow individual berdasarkan backlog FlexiPay. Diagram menggunakan Mermaid `flowchart TD`.

- Oval: awal atau akhir proses.
- Persegi: langkah atau proses.
- Belah ketupat: keputusan atau validasi.

---

## US-30 --- Smart budgeting

``` mermaid
flowchart TD
    A([Mulai]) --> B[Buka Smart Budgeting] --> C[Muat anggaran dan pengeluaran] --> D{Data mencukupi?}
    D -- Tidak --> E[Minta pengguna memasukkan data] --> F[Isi data] --> C
    D -- Ya --> G[Hitung penggunaan dan sisa anggaran] --> H[Tampilkan ringkasan] --> I([Selesai])
```
