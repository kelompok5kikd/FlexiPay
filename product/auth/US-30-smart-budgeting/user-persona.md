# User Persona — US-30

## 1. Identitas Persona

- **Nama persona:** Persona US-30: Smart Budgeting
- **Peran dalam User Story:** pengguna FlexiPay
- **Konteks:** Persona ini mewakili kebutuhan pengguna pada fitur **Smart Budgeting** di FlexiPay.
- **Prioritas User Story:** Should
- **Ukuran:** M
- **Sprint:** 7

> **Catatan metodologi:** Ini adalah *proto-persona* yang diturunkan dari User Story dan acceptance criteria, bukan persona hasil wawancara atau riset lapangan. Sumber tidak menetapkan nama pribadi, usia, pekerjaan, pendapatan, lokasi, maupun karakter demografis; karena itu detail tersebut tidak dibuat-buat.

## 2. Tujuan Utama

saya dapat memahami pola pengeluaran dan mengelola anggaran dengan lebih terarah

## 3. Kebutuhan dan Ekspektasi

Persona ini membutuhkan kemampuan berikut:

- menggunakan fitur smart budgeting berdasarkan data keuangan yang tersedia
- Mendapatkan umpan balik yang jelas ketika data tidak lengkap, tidak valid, atau proses gagal.
- Melihat status atau hasil berdasarkan data yang benar-benar tersedia, bukan informasi yang dibuat-buat.
- Memahami langkah berikutnya setelah menyelesaikan atau membatalkan proses pada fitur ini.
- Mendapat perlindungan data dan akses sesuai konteks fitur, sebagaimana ditentukan dalam acceptance criteria.

## 4. Motivasi

- Menyelesaikan kebutuhan yang dinyatakan dalam User Story **US-30**.
- Menggunakan fitur FlexiPay dengan alur yang dapat dipahami.
- Mendapat kepastian mengenai hasil tindakan yang dilakukan di dalam aplikasi.

## 5. Hambatan atau Pain Points

Berdasarkan kebutuhan dan kondisi pada User Story, hambatan yang perlu diantisipasi adalah:

- Informasi atau instruksi yang kurang jelas pada saat menggunakan fitur.
- Data yang tidak lengkap atau format input yang tidak sesuai.
- Kegagalan proses tanpa penjelasan atau arahan pemulihan yang memadai.
- Status proses yang tidak diperbarui atau tidak sesuai dengan data sebenarnya.

## 6. Perilaku Penggunaan yang Relevan

Perilaku berikut merupakan **asumsi desain yang perlu divalidasi**, bukan fakta demografis:

- Mengikuti alur fitur sesuai instruksi yang ditampilkan.
- Memeriksa kembali informasi sebelum mengirim atau mengonfirmasi tindakan.
- Mengharapkan pesan kesalahan yang spesifik dan dapat ditindaklanjuti.
- Membutuhkan konfirmasi yang mudah dikenali ketika proses berhasil.

## 7. Kriteria Pengalaman yang Berhasil

Pengalaman persona dianggap berhasil apabila:

1. **Kondisi:** pengguna sudah login dan membuka fitur smart budgeting,<br>
   **Tindakan:** halaman dimuat,<br>
   **Hasil yang diharapkan:** sistem menampilkan ringkasan anggaran berdasarkan data yang tersedia.
2. **Kondisi:** pengguna memiliki data pemasukan, pengeluaran, atau anggaran,<br>
   **Tindakan:** sistem memproses data tersebut,<br>
   **Hasil yang diharapkan:** sistem menampilkan ringkasan yang sesuai dengan data masukan.
3. **Kondisi:** data yang dibutuhkan belum tersedia,<br>
   **Tindakan:** pengguna membuka fitur,<br>
   **Hasil yang diharapkan:** sistem menampilkan keadaan kosong atau petunjuk untuk melengkapi data.
4. **Kondisi:** sistem menampilkan insight atau saran anggaran,<br>
   **Tindakan:** pengguna melihat hasilnya,<br>
   **Hasil yang diharapkan:** saran didasarkan pada data yang tersedia dan tidak dinyatakan sebagai kepastian.
5. **Kondisi:** hasil menggunakan data contoh,<br>
   **Tindakan:** hasil ditampilkan,<br>
   **Hasil yang diharapkan:** sistem memberi label simulasi atau contoh.
6. **Kondisi:** data tidak valid atau gagal diproses,<br>
   **Tindakan:** pengguna menjalankan fitur,<br>
   **Hasil yang diharapkan:** sistem menampilkan pesan kesalahan yang jelas dan tidak menampilkan hasil yang menyesatkan.
7. **Kondisi:** pengguna melihat ringkasan keuangan,<br>
   **Tindakan:** data dimuat,<br>
   **Hasil yang diharapkan:** sistem hanya menampilkan data milik akun yang sedang login.

## 8. Aturan Bisnis dan Catatan Implementasi

- **Aturan bisnis terkait:** Tidak ada aturan bisnis khusus yang dicantumkan pada User Story ini.
- **Catatan dari User Story:** Aturan perhitungan smart budgeting dan sumber data perlu ditetapkan sebelum implementasi final.

## 9. Hubungan dengan User Story

- **ID:** US-30
- **Judul:** Smart Budgeting
- **Aktor asli:** pengguna FlexiPay
- **Kebutuhan asli:** menggunakan fitur smart budgeting berdasarkan data keuangan yang tersedia
- **Tujuan asli:** saya dapat memahami pola pengeluaran dan mengelola anggaran dengan lebih terarah

---

*Dokumen ini hanya menggambarkan satu persona kebutuhan untuk satu User Story. Persona-persona dalam kumpulan ini dapat memiliki karakteristik yang tumpang tindih karena satu pengguna nyata dapat menjalankan beberapa peran dan menggunakan beberapa fitur FlexiPay.*
