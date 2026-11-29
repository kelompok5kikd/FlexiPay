# User Flow FlexiPay

Dokumen user flow individual berdasarkan backlog FlexiPay. Diagram menggunakan Mermaid `flowchart TD`.

- Oval: awal atau akhir proses.
- Persegi: langkah atau proses.
- Belah ketupat: keputusan atau validasi.

---

## US-33 --- Smart subscription reminder

``` mermaid
flowchart TD
    A([Pemeriksaan jadwal dimulai]) --> B[Ambil langganan dan tanggal tagih] --> C{Ada langganan mendekati tanggal tagih?}
    C -- Tidak --> Z([Selesai siklus ini])
    C -- Ya --> D[Periksa preferensi pengingat] --> E{Pengingat aktif?}
    E -- Tidak --> Z
    E -- Ya --> F[Kirim pengingat langganan] --> G[Catat hasil] --> Z
```
