# Panduan Kustomisasi Template Master untuk PT / Klien Baru

Template ini dirancang agar Anda bisa menggandakan (clone) folder ini untuk klien travel/rental baru di Pekanbaru hanya dalam **5–10 menit** tanpa perlu membongkar kode layout.

---

## 1. Ganti Identitas PT, Nomor WhatsApp, Rute, & Armada (Cukup 1 File!)
Buka file **`js/data.js`**, lalu edit bagian `TEMPLATE_CONFIG`:

1. **Identitas PT & Kontak (`brand`)**
   ```js
   brand: {
     name: 'Nama Brand Klien',                 // Muncul di Navbar, Footer, & Pesan WA
     companyLegal: 'PT Nama Perusahaan Tbk',   // Muncul di copyright footer
     city: 'Pekanbaru • Riau',                 // Sub-label di bawah logo
     whatsapp: '62812XXXXXXXX',                // WA tanpa "+" dan tanpa angka "0" di depan
     phoneDisplay: '0812-XXXX-XXXX',           // Format tampilan nomor telepon
     email: 'admin@perusahaanklien.co.id',     // Email resmi PT di footer
     address: 'Jl. Alamat Pool Klien, Pekanbaru, Riau',
     hours: 'Buka 24 Jam',
   }
   ```
2. **Rute & Jadwal Travel (`travelRoutes`)**
   - Tambah/hapus rute, ubah `times` (jam keberangkatan), `vehicle`, dan `price` (angka polos tanpa titik, misal `165000`).
   - Perubahan di sini **otomatis** memperbarui **Kalkulator Hero** sekaligus **Papan Jadwal Travel**.
3. **Zona Bandara SSK II (`airportZones`)**
   - Sesuaikan area & tarif antar-jemput bandara.
4. **Daftar Mobil Rental (`fleet`)**
   - Ubah nama mobil, tahun, transmisi, `priceWithDriver` (dengan sopir), dan `priceSelfDrive` (lepas kunci — isi `null` jika unit khusus dengan sopir seperti Hiace).
   - Ganti `image: 'assets/nama-foto.jpg'` sesuai foto mobil asli klien.
5. **Testimoni & FAQ (`testimonials` & `faqs`)**
   - Ganti dengan ulasan pelanggan asli dan syarat rental dari PT klien.

---

## 2. Ganti Foto Armada & Hero
Masukkan foto asli milik PT klien ke folder **`assets/`**:
- `assets/hero-travel.jpg` — Foto utama di Hero (disarankan rasio 4:3, ukuran < 400KB agar ngebut di HP).
- `assets/fleet-*.jpg` — Foto mobil armada (disarankan rasio 16:10 atau 16:9).

---

## 3. Ganti Tema Warna Sesuai Brand PT Klien
Buka file **`css/tokens.css`** dan cukup ubah 3 variabel utama di paling atas:
```css
:root {
  --color-primary: #0f3d3e;        /* Warna utama PT (Navbar pill mobile, heading, tombol teal) */
  --color-primary-hover: #0a2d2e;  /* Versi lebih gelap dari warna utama */
  --color-accent: #c86d3b;         /* Warna tombol CTA "Pesan" */
  --color-accent-hover: #af5b2d;   /* Versi lebih gelap dari tombol CTA */
}
```
> **Tips agar tetap elegan:** Jangan ubah `--surface-canvas` (`#f7f5f0`) menjadi warna mencolok. Biarkan background tetap netral hangat agar warna PT klien terlihat mahal dan nyaman dibaca di HP.

---

## 4. Ganti Logo & Judul Tab Browser (SEO)
Buka file **`index.html`**:
1. Ubah `<title>` dan `<meta name="description">` di bagian `<head>` sesuai nama PT klien.
2. Untuk mengganti ikon logo mobil dengan **logo PNG/SVG milik PT klien**, cari class `.brand__mark` di `index.html` lalu ganti `<svg>...</svg>` di dalamnya dengan:
   ```html
   <img src="assets/logo-klien.png" alt="Logo PT Klien" style="width: 24px; height: 24px; object-fit: contain;" />
   ```
   *(Jika logo klien sudah berbentuk teks+ikon, hapus `<span class="brand__mark">` dan tampilkan `<img>` langsung dengan tinggi `34px`).*

---

## 5. Checklist Sebelum Serah Terima ke Klien
- [ ] Uji klik tombol **Pesan** dari HP — pastikan membuka chat WhatsApp ke nomor klien yang benar.
- [ ] Pastikan nama PT di footer dan judul tab browser sudah berubah.
- [ ] Kompres semua foto mobil di folder `assets/` (format `.jpg` atau `.webp`) agar ringan dibuka lewat jaringan seluler 4G.
