# User Flow FlexiPay

Dokumen user flow individual berdasarkan backlog FlexiPay. Diagram menggunakan Mermaid `flowchart TD`.

- Oval: awal atau akhir proses.
- Persegi: langkah atau proses.
- Belah ketupat: keputusan atau validasi.

---

## US-06 --- Verifikasi nomor HP dengan OTP

``` mermaid
flowchart TD
    A([Mulai]) --> B[Masukkan nomor HP] --> C[Kirim OTP] --> D[Masukkan OTP] --> E{OTP benar dan belum kedaluwarsa?}
    E -- Tidak --> F[Tampilkan kesalahan] --> G{Kirim ulang?}
    G -- Ya --> C
    G -- Tidak --> D
    E -- Ya --> H[Tandai nomor terverifikasi] --> I([Selesai])
```
