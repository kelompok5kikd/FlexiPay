# User Flow FlexiPay

Dokumen user flow individual berdasarkan backlog FlexiPay. Diagram menggunakan Mermaid `flowchart TD`.

- Oval: awal atau akhir proses.
- Persegi: langkah atau proses.
- Belah ketupat: keputusan atau validasi.

---

## US-38 --- Lupa dan reset password

``` mermaid
flowchart TD
    A([Mulai]) --> B[Pilih Lupa Password] --> C[Masukkan email/nomor HP] --> D{Akun dikenali?}
    D -- Tidak --> E[Tampilkan instruksi pemeriksaan data secara aman] --> C
    D -- Ya --> F[Kirim tautan/kode reset] --> G[Verifikasi] --> H{Verifikasi valid?}
    H -- Tidak --> I[Tampilkan gagal atau kirim ulang] --> F
    H -- Ya --> J[Masukkan password baru] --> K{Password memenuhi aturan?}
    K -- Tidak --> L[Tampilkan aturan password] --> J
    K -- Ya --> M[Simpan password baru dan batalkan token reset] --> N[Arahkan ke login] --> Z([Selesai])
```
