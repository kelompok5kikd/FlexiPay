# User Flow FlexiPay

Dokumen user flow individual berdasarkan backlog FlexiPay. Diagram menggunakan Mermaid `flowchart TD`.

- Oval: awal atau akhir proses.
- Persegi: langkah atau proses.
- Belah ketupat: keputusan atau validasi.

---

## US-31 --- Pengaturan dan pemantauan anggaran bulanan

``` mermaid
flowchart TD
    A([Mulai]) --> B[Buka pengaturan anggaran] --> C[Pilih bulan dan nominal] --> D{Nominal valid?}
    D -- Tidak --> E[Tampilkan validasi] --> C
    D -- Ya --> F[Simpan anggaran] --> G[Bandingkan pengeluaran dengan batas] --> H[Tampilkan sisa dan persentase] --> I{Mendekati/melewati batas?}
    I -- Ya --> J[Tampilkan peringatan] --> K([Selesai])
    I -- Tidak --> L[Tampilkan status anggaran] --> K
```
